"""Client registry and line-protocol routing shared by the EA TCP and WebSocket transports."""
import ctypes
import os
import threading
import time

from Infrastructure import mt5_gateway, sqlite_gateway

RESULT_TABLES = (sqlite_gateway.TABLE_RESULT, sqlite_gateway.TABLE_IND_RESULT, sqlite_gateway.TABLE_STRATEGY_RESULT)
_forecasts = {}
_clients = set()
_hub_lock = threading.Lock()


def uptime_ms():
    """Windows uptime shared with MQL5 GetTickCount64, used for local latency tests."""
    if os.name == "nt":
        get_tick_count64 = ctypes.windll.kernel32.GetTickCount64
        get_tick_count64.restype = ctypes.c_ulonglong
        return int(get_tick_count64())
    return int(time.monotonic() * 1000)


class Client:
    """One EA (TCP), one web View (WebSocket) or one worker that sends (python_server_client.py): the pairs it shows, (symbol, tf name), and how a text goes to it (one writer at a
    time: Kronos, the workers and its own thread all send)."""
    def __init__(self, send_text, is_web=False):
        self.send_text, self.watching, self.lock = send_text, set(), threading.Lock()
        self.is_web = is_web   # a web View (WebSocket): open_web_unless_shown looks for one
        self.jobs_listener = False   # 2026-11-30: the parent of Python said jobs_listen: the jobs|... of the EA go to it
        self.measure_results = False

    def send(self, lines):
        with self.lock:
            self.send_text("".join(line + "\n" for line in lines))

def forecast_lines(symbol, tf_text, from_time, pred):
    """The lines of a forecast (the protocol at the top of the file). Only the future: the first bar foretold opens with the forming bar, the chart has the real one."""
    forming = from_time + mt5_gateway.tf_seconds(tf_text)
    lines = [f"forecast|{symbol}|{tf_text}|{from_time}|{int(r['time'])}|{r['open']}|{r['high']}|{r['low']}|{r['close']}|{r['volume']}"
             for r in pred.to_dict("records") if int(r["time"]) > forming]
    return lines + [f"forecast_end|{symbol}|{tf_text}|{from_time}|{len(lines)}"]

def connect(client):
    with _hub_lock:
        _clients.add(client)

def disconnect(client):
    with _hub_lock:
        _clients.discard(client)


def client_count():
    with _hub_lock:
        return len(_clients)


def web_view_connected():
    with _hub_lock:
        return any(client.is_web for client in _clients)


def receive(client, line):
    """A line of a client. watch|<symbol>|<tf>... : the pairs it shows now, their kept forecasts go at once. A row of a worker (RESULT_TABLES): passed on as it is."""
    line = line.strip()
    part = line.split("|")
    if part[0] == "source_test" and len(part) == 7:
        stamp=int(part[6])
        now_ms=uptime_ms()
        done=f"source_test_done|{part[1]}|{part[2]}|{part[3]}|{part[4]}|{part[5]}|{stamp}|{now_ms}"
        client.send([done])
        if part[1] == "python":
            publish((part[2], part[3]), [done])
        return
    if part[0] == "live_measurement" and len(part) == 7:
        try:
            bar_time, detected_ms, calculated_ms, sent_ms = map(int, part[3:7])
        except ValueError:
            print("communication_hub: invalid live_measurement envelope", flush=True)
            return
        if detected_ms > calculated_ms or calculated_ms > sent_ms:
            print("communication_hub: invalid live_measurement timestamps", flush=True)
            return
        publish_live_measurement((part[1], part[2]), line)
        return
    if part[0] == "measured_result":
        fields = line.split("|", 3)
        if len(fields) != 4:
            print("communication_hub: invalid measured_result envelope", flush=True)
            return
        try:
            detected_uptime_ms, sent_uptime_ms = int(fields[1]), int(fields[2])
            row = fields[3]
            row_fields = row.split("|")
            if len(row_fields) < 7 or row_fields[0] not in RESULT_TABLES:
                raise ValueError
            symbol, tf_enum = row_fields[1], int(row_fields[2])
        except ValueError:
            print("communication_hub: invalid measured_result row", flush=True)
            return
        names = {value: name for name, value in sqlite_gateway.timeframes().items()}
        tf_name = names.get(tf_enum)
        if tf_name is None:
            print("communication_hub: measured_result has unknown timeframe", flush=True)
            return
        publish_measured((symbol, tf_name), row, detected_uptime_ms, sent_uptime_ms)
        return
    if part[0] in RESULT_TABLES and len(part) > 3:
        names = {tf_enum: name for name, tf_enum in sqlite_gateway.timeframes().items()}
        relay_uptime_ms = uptime_ms()
        publish_measured((part[1], names.get(int(part[2]), "")), line, relay_uptime_ms, relay_uptime_ms)
        return
    #--- 2026-11-30: the test tick|... / tick_listen / tick_done|... (the EA told Python each tick) is gone: Python runs on its own, its tick workers ask the terminal
    #--- 2026-11-30 (UpdatePython.md, Bỏ kênh File): jobs_listen: the parent of Python (Infrastructure/jobs_listener.py JobsListen); jobs|... of the EA goes to it; milestone|... of a worker goes to the EAs
    if part[0] == "jobs_listen":
        client.jobs_listener = True
        return
    if part[0] in ("jobs", "milestone"):
        with _hub_lock:
            targets = [c for c in _clients if (c.jobs_listener if part[0] == "jobs" else (c.watching and not c.is_web))]
        for target in targets:
            try:
                target.send([line])
            except OSError:
                disconnect(target)
        return
    if part[0] not in ("watch", "watch_test") or len(part) < 3 or len(part) % 2 == 0:
        return
    with _hub_lock:
        client.measure_results = part[0] == "watch_test"
        client.watching = {(part[i], part[i + 1]) for i in range(1, len(part), 2)}
        kept = [_forecasts[pair][1] for pair in client.watching if pair in _forecasts]
    for lines in kept:
        client.send(lines)

def publish(pair, lines):
    """The lines go to every client that shows the pair (symbol, tf name)."""
    with _hub_lock:
        watchers = [client for client in _clients if pair in client.watching]
    for client in watchers:
        try:
            client.send(lines)
        except OSError:
            disconnect(client)   # gone: its thread ends on its next read

def publish_measured(pair, row, detected_uptime_ms, sent_uptime_ms):
    with _hub_lock:
        watchers = [client for client in _clients if pair in client.watching]
    for client in watchers:
        try:
            if client.measure_results:
                line = f"measured_result|{detected_uptime_ms}|{sent_uptime_ms}|{row}"
            else:
                line = row
            client.send([line])
        except OSError:
            disconnect(client)

def publish_live_measurement(pair, line):
    with _hub_lock:
        watchers = [client for client in _clients if client.measure_results and pair in client.watching]
    for client in watchers:
        try:
            client.send([line])
        except OSError:
            disconnect(client)

def kept_from(symbol, tf_text):
    """Application.kronos_forecast asks for the closed bar (s) of the kept pair forecast, None for none."""
    with _hub_lock:
        kept = _forecasts.get((symbol, tf_text))
    return kept[0] if kept else None

def store(symbol, tf_text, from_time, pred):
    """Application.kronos_forecast publishes a forecast: kept in RAM and pushed to clients showing the pair."""
    lines = forecast_lines(symbol, tf_text, from_time, pred)
    with _hub_lock:
        _forecasts[(symbol, tf_text)] = (from_time, lines)
    publish((symbol, tf_text), lines)

