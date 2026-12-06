"""One-port TCP, HTTP, and WebSocket server for the EA and web View.
Client subscriptions and line-protocol routing live in communication_hub.py; this module handles transport and server lifecycle.
A worker of main.py (role "server"): the EA starts Python, Python starts it, it stops with them. Alone: python -m Infrastructure.communication_server --database "<file under MQL5\\Files>".
GET / -> the web View built (npm run build in EA V5\\Web; the web_folder of Setting_PythonBridge)
GET /symbols -> the symbols of the account (table symbols): the list of the symbol button of the web View
GET /timeframes -> the names of the table timeframes (M1 .. MN1)
GET /strategies -> the Strategy repository: Setting_Strategy, each with its slots (Setting_StrategyIndicator + indicators, param_keys of indicators.PARAM_KEYS) and conditions (Setting_StrategyCondition)
GET /bars?symbol=XAUUSD&tf=M15&limit=500[&before=<ms>] -> [{time (ms), open, high, low, close, volume}], oldest first; without before the forming bar is the last.
The forecasts of Kronos (Application.kronos_forecast: every pair in the order of Current, the chart first, about 13 s a pair on the CPU) are pushed, as V3 pushed to the EA:
lines ended by \\n, fields split by |, kept in RAM only (a forecast changes at every new bar: not kept in the database). The same lines go to every client, on one port
(socket_port of Setting_PythonBridge, PYTHON_PORT of the EA); each client takes them out of its own way:
    the EA: the lines as they are (TCP, V3)    the web View: the lines in the text frames of a WebSocket on GET /socket (a browser has no TCP socket)
    client -> Python:  watch|XAUUSD|M15[|EURUSD|H1...]        the pairs it shows (the EA: the chart + Setting_SymbolTF; the web View: one); the kept forecasts at once
    Python -> client:  forecast|XAUUSD|M15|<from_time>|<bar_time>|open|high|low|close|volume   one line a bar, times in seconds (server time, as MT5)
                       forecast_end|XAUUSD|M15|<from_time>|<bars>                              the forecast is whole
    a worker -> Python server client -> client:  the rows a worker calculated, as events with all their data (python_server_client.py): the columns of the table, then is_new
                       BarTimeSeriesCollection|<name>|<tf_enum>|<type_infor>|<bar_time>|<signal_direction>|<is_new>
                       SignalsCollection|<name>|<tf_enum>|<type_enum>|<params>|<bar_time>|<signal_direction>|<is_new>
                       StrategyCollection|<name>|<tf_enum>|<strategy_id>|<role>|<bar_time>|<signal_direction>|<is_new>
    test-only: main.py --measure-communication uses watch_test; result rows are wrapped for that client only, production clients keep the row unchanged
    the Python server client -> the EAs:  milestone|<name>   a milestone of Current / History (sqlite_gateway.MILESTONES), its row milestone_<name> of Setting_PythonBridge too
    the EA -> the parent of Python:  jobs|<event id> <sparam>   a template, a pair, a strategy or a slot changed (the parent said jobs_listen): Current runs again
Without the EA (2026-11-30): Python started by hand (python main.py, skills\\Notes\\Command.md) starts this server too: the web View connects and analyzes as usual."""
import argparse
import base64
import hashlib
import json
import mimetypes
import os
import socket
import socketserver
import sqlite3
import struct
import threading
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import MetaTrader5 as mt5

from Domain import indicators
from Infrastructure import communication_hub as hub, python_server_client, sqlite_gateway, mt5_gateway
from Infrastructure.sqlite_strategy_repository import SQLiteStrategyRepository
from Application.kronos_forecast import run as run_kronos_forecast
from Infrastructure.kronos_model import KronosForecastModel
from Infrastructure.mt5_market_data_repository import MT5MarketDataRepository
from Infrastructure.sqlite_worker_adapters import SQLiteWorkerSettingsRepository

HOST = python_server_client.HOST
HTTP_STARTS = (b"GET ", b"HEAD", b"POST", b"PUT ", b"DELE", b"OPTI", b"PATC")   # the first 4 bytes of an HTTP request: the web View; any other: an EA
FIRST_BYTES_SECONDS = 10.0    # a connection that says nothing this long is closed
PARENT_CHECK_SECONDS = 5.0    # a worker of main.py looks at its parent at this pace (WORKER_CHECK_SECONDS of main.py)
TERMINAL = threading.Lock()   # the MetaTrader5 package is not thread safe: one call to the terminal at a time
KRONOS_ON = True              # 2026-12-02: the user asked for the forecasts of Kronos again (1.7 core of the CPU measured, 2026-11-30 it was off while only the strategies were calculated)
strategy_repository = SQLiteStrategyRepository()
WEBSOCKET_GUID ="258EAFA5-E914-47DA-95CA-C5AB0DC85B11"   # RFC 6455: the key of the handshake
WEB_WAIT_SECONDS = 5.0        # a web View still open connects again within SOCKET_RETRY_MS of main.ts (2 s): waited this long before a new one is opened
WEB_SEEN_SECONDS = 600.0      # a web View connected this recently is taken as still open (a tab in the background may reconnect a minute late)
WEB_SEEN_TOUCH_SECONDS = 30.0 # the mark of a connected web View is kept fresh at this pace


def bars_of(rates):
    return [{"time": int(r["time"]) * 1000, "open": float(r["open"]), "high": float(r["high"]),
             "low": float(r["low"]), "close": float(r["close"]), "volume": float(r["tick_volume"])} for r in rates]


@mt5_gateway.with_link
def recent_rates(symbol, tf_text, limit):
    """The newest `limit` bars, the forming one last (PollingAdapter follows it)."""
    mt5_gateway.select_symbol(symbol, tf_text)
    return mt5_gateway.ask_history(lambda: mt5.copy_rates_from_pos(symbol, sqlite_gateway.timeframes()[tf_text], 0, limit))


def symbols():
    """The symbols of the account (table symbols, the EA writes it: CSymbolTFManager; sqlite_gateway.symbols, the ones Python keeps a worker for): what the web chooses from."""
    db = sqlite_gateway.LibDatabase()
    try:
        return db.symbols()
    finally:
        db.close()


def fetch_bars(symbol, tf_text, limit, before_ms):
    if before_ms:
        with TERMINAL:
            df = mt5_gateway.fetch_bars_before(symbol, tf_text, before_ms // 1000, limit)
        return [] if df is None else bars_of(df.to_dict("records"))
    with TERMINAL:
        rates = recent_rates(symbol, tf_text, limit)
    return [] if rates is None else bars_of(rates)






















class EAHandler(socketserver.StreamRequestHandler):
    """One EA (V3: CPythonBridge::TryConnect) or one worker that sends (python_server_client.py) on the TCP socket: lines in, lines out."""
    def handle(self):
        client = hub.Client(lambda text: self.wfile.write(text.encode("utf-8")))
        hub.connect(client)
        print(f"communication_server: a client of lines connected ({hub.client_count()} clients)", flush=True)
        try:
            for raw in self.rfile:
                hub.receive(client, raw.decode("utf-8", "replace"))
        except OSError:
            pass
        finally:
            hub.disconnect(client)
            print(f"communication_server: a client of lines left ({hub.client_count()} clients)", flush=True)


class Server(ThreadingHTTPServer):
    """One port for every client: a connection that starts with an HTTP request is the web View (its page, /bars, the WebSocket), any other is an EA (lines, V3)."""
    daemon_threads = True         # a WebSocket or an EA does not hold the end of the process
    allow_reuse_address = False   # a second communication server must fail on the port, not share it (Windows lets two listen on it)

    def finish_request(self, request, client_address):
        request.settimeout(FIRST_BYTES_SECONDS)
        try:
            head = request.recv(4, socket.MSG_PEEK)   # looked at, left in the socket for the handler
        except OSError:
            return   # nothing said: not a client of ours
        request.settimeout(None)
        (Handler if head in HTTP_STARTS else EAHandler)(request, client_address, self)


def run_kronos():
    """Compose the live forecast use case with SQLite, MT5, model, and hub adapters."""
    try:
        run_kronos_forecast(
            sqlite_gateway.LibDatabase(),
            SQLiteWorkerSettingsRepository(),
            MT5MarketDataRepository(TERMINAL),
            KronosForecastModel(),
            hub.kept_from,
            hub.store,
        )
    except Exception as error:   # the thread would end silently: the bars are still served, the forecasts stop
        print(f"communication_server: Kronos stopped: {error!r}", flush=True)


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"   # the 101 of a WebSocket handshake must be HTTP/1.1

    def do_GET(self):
        url = urlparse(self.path)
        query = {k: v[0] for k, v in parse_qs(url.query).items()}
        try:
            if url.path == "/socket":
                return self.web_socket()
            if url.path == "/timeframes":
                return self.answer(200, list(sqlite_gateway.timeframes()))
            if url.path == "/symbols":   # V5: the symbols of the account (table symbols), the list of the symbol button of the web
                return self.answer(200, symbols())
            if url.path == "/strategies":   # each slot with the names of its params (the inputs of the strategy on the web chart)
                return self.answer(200, [dict(s, slots=[dict(slot, param_keys=list(indicators.PARAM_KEYS.get(slot["type_name"], ()))) for slot in s["slots"]])
                                         for s in strategy_repository.list_strategies()])
            if url.path != "/bars":
                return self.send_web_file(url.path)
            bars = fetch_bars(query["symbol"], query["tf"], int(query.get("limit", 500)), int(query.get("before", 0)))
            self.answer(200, bars)
        except (KeyError, ValueError) as error:
            self.answer(400, {"error": str(error)})
        except RuntimeError as error:
            self.answer(500, {"error": str(error)})

    def answer(self, status, body):
        payload = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")   # the web runs on another port (Vite)
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def web_socket(self):
        """The web View on a WebSocket (RFC 6455): the same lines as the EA, a text frame for each send."""
        key = self.headers.get("Sec-WebSocket-Key")
        if not key:
            return self.answer(400, {"error": "a WebSocket is asked here"})
        accept = base64.b64encode(hashlib.sha1((key + WEBSOCKET_GUID).encode()).digest()).decode()
        self.send_response(101)
        self.send_header("Upgrade", "websocket")
        self.send_header("Connection", "Upgrade")
        self.send_header("Sec-WebSocket-Accept", accept)
        self.end_headers()
        self.wfile.flush()
        client = hub.Client(lambda text: self.write_frame(0x1, text.encode("utf-8")), is_web=True)
        hub.connect(client)
        try:
            while True:
                opcode, payload = self.read_frame()
                if opcode == 0x8:   # close
                    break
                if opcode == 0x9:   # ping
                    with client.lock:
                        self.write_frame(0xA, payload)
                elif opcode == 0x1:
                    for line in payload.decode("utf-8", "replace").splitlines():
                        hub.receive(client, line)
        except (OSError, ConnectionError, struct.error):
            pass
        finally:
            hub.disconnect(client)
            forget_closed_web()
            self.close_connection = True

    def read_frame(self):
        """One frame of the browser (always masked): (opcode, payload)."""
        head = self.rfile.read(2)
        if len(head) < 2:
            raise ConnectionError("closed")
        opcode, length = head[0] & 0x0F, head[1] & 0x7F
        if length == 126:
            length = struct.unpack(">H", self.rfile.read(2))[0]
        elif length == 127:
            length = struct.unpack(">Q", self.rfile.read(8))[0]
        mask = self.rfile.read(4) if head[1] & 0x80 else b"\0\0\0\0"
        data_ = self.rfile.read(length)
        return opcode, bytes(b ^ mask[i % 4] for i, b in enumerate(data_))

    def write_frame(self, opcode, payload):
        """One frame to the browser (never masked)."""
        length = len(payload)
        head = bytes([0x80 | opcode]) + (bytes([length]) if length < 126 else bytes([126]) + struct.pack(">H", length) if length < 65536 else bytes([127]) + struct.pack(">Q", length))
        self.wfile.write(head + payload)
        self.wfile.flush()

    def send_web_file(self, path):
        """A file of the web View built (web_folder of Setting_PythonBridge, the EA writes it): / is its index.html. Nothing outside the folder is served."""
        folder = web_folder()
        if folder is None:
            return self.answer(404, {"error": "no web View built: npm run build in EA V5\\Web"})
        file = (folder / (path.lstrip("/") or "index.html")).resolve()
        if folder not in file.parents or not file.is_file():
            return self.answer(404, {"error": f"no route {path}"})
        payload = file.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mimetypes.guess_type(file.name)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def log_message(self, format, *args):
        pass   # one line per poll would flood the console


def web_folder():
    """The web View built (web_folder of Setting_PythonBridge), None when the EA has not written it or it is not built yet."""
    try:
        folder = Path(sqlite_gateway.setting("web_folder")).resolve()
    except (KeyError, sqlite3.OperationalError):
        return None
    return folder if (folder / "index.html").is_file() else None


def web_seen_file():
    """The mark of the last time a web View was connected (its time of change), in the folder of the program (MQL5\\Files\\<program>): it outlives a restart
    of Python and a database deleted by hand (the database is in its Database folder)."""
    return sqlite_gateway.database_path().parent.parent / "web_seen.flag"


def forget_closed_web():
    """V5: a web View gone while the server runs was closed by the user (a server that stops is killed with its threads: this does not run), so the mark goes and
    the next server opens one; another web View still connected keeps it."""
    shown = hub.web_view_connected()
    if not shown:
        try:
            web_seen_file().unlink(missing_ok=True)
        except OSError:
            pass


def open_web_unless_shown(url):
    """The web View is opened once when the server starts, unless one is connected after WEB_WAIT_SECONDS or was connected less than WEB_SEEN_SECONDS ago
    (a tab in the background reconnects late: the browser slows its timers). While one is connected, the mark is kept fresh."""
    mark = web_seen_file()
    seen_before = mark.exists() and time.time() - mark.stat().st_mtime < WEB_SEEN_SECONDS
    time.sleep(WEB_WAIT_SECONDS)
    shown = hub.web_view_connected()
    if shown or seen_before:
        print("communication_server: a web View is open (or was a moment ago): no new one", flush=True)
    else:
        webbrowser.open(url)
    while True:
        shown = hub.web_view_connected()
        if shown:
            mark.touch()
        time.sleep(WEB_SEEN_TOUCH_SECONDS)


def watch_parent(parent_pid):
    """A worker of main.py (--parent-pid): the server stops when the parent is gone, like the other workers (the EA is closed, its Python with it)."""
    db = sqlite_gateway.LibDatabase()
    db.ensure()
    while True:
        time.sleep(PARENT_CHECK_SECONDS)
        if not db.parent_alive_python_bridge(parent_pid):
            print("communication_server: the Python that started this one is gone: it stops", flush=True)
            os._exit(0)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (as main.py): its table timeframes")
    parser.add_argument("--port", type=int, default=0, help="alone: the port; with the EA it is socket_port of Setting_PythonBridge (PYTHON_PORT)")
    parser.add_argument("--parent-pid", type=int, default=0, help="a worker of main.py: the process of the parent Python (the server stops when it is gone)")
    parser.add_argument("--test-mode", action="store_true", help="serve the communication test without Kronos or opening the web View")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database
    mt5_gateway.connect(args.terminal)   # first: the database is found through the terminal (MQL5\Files)
    try:
        port = args.port
        if not port:
            try:
                port = sqlite_gateway.setting_int("socket_port")   # the EA decides it (PYTHON_PORT): no copy of it here
            except (KeyError, ValueError, sqlite3.OperationalError):
                print("communication_server: no socket_port in Setting_PythonBridge (run the EA first, or give --port): it stops", flush=True)
                return
        server = Server((HOST, port), Handler)   # the port taken: it fails here, before Kronos loads
        if args.parent_pid:
            threading.Thread(target=watch_parent, args=(args.parent_pid,), daemon=True).start()
        if args.test_mode:
            print("communication_server: communication test mode (Kronos and web View are off)", flush=True)
        elif KRONOS_ON:
            threading.Thread(target=run_kronos, daemon=True).start()
        else:
            print("communication_server: Kronos is off (KRONOS_ON, 2026-11-30: only the strategies are calculated)", flush=True)
        url = f"http://{HOST}:{port}"
        print(f"communication_server: one port for the web View ({url}, WebSocket {url}/socket) and the EA ({HOST}:{port}): the bars of MT5 and the forecasts of Kronos, "
              f"{len(sqlite_gateway.timeframes())} timeframes of the table timeframes" + ("" if web_folder() else " (no web View built: npm run build in EA V5\\Web)"), flush=True)
        if not args.test_mode and web_folder():   # in a thread: the old web View can connect only while the server serves
            threading.Thread(target=open_web_unless_shown, args=(url,), daemon=True).start()
        server.serve_forever()
    finally:
        mt5_gateway.disconnect()


if __name__ == "__main__":
    main()
