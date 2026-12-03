"""hub.py: a worker sends what it calculated to the hub of server.py (one port: socket_port of Setting_PythonBridge), as events with all their data (Working with Event):
the columns of the result table and is_new, one line each (the protocol at the top of server.py). The EA stores them in RAM and fires its events; the web View shows them.
In communication-measure mode, result lines carry an internal timing envelope; server.py strips it for production clients. It never waits: no hub (server.py not up yet, gone),
the lines are dropped; the database has them (Save Calculation), a listener loads what it misses (Load on demand)."""
import ctypes
import os
import socket
import time

import libdb

HOST = "127.0.0.1"              # server.py listens here (PYTHON_HOST of the EA)
CONNECT_SECONDS = 0.2           # a connection to the hub is tried this long at most
RETRY_SECONDS = 5.0             # no hub: tried again this much later, not at every line
MEASURE_ENV = "EA_COMMUNICATION_MEASURE"
_socket = None
_last_try = 0.0


def measurement_enabled():
    return os.environ.get(MEASURE_ENV) == "1"


def uptime_ms():
    if os.name == "nt":
        get_tick_count64 = ctypes.windll.kernel32.GetTickCount64
        get_tick_count64.restype = ctypes.c_ulonglong
        return int(get_tick_count64())
    return int(time.monotonic() * 1000)


def _hub():
    """The connection to the hub, None while there is none (tried again RETRY_SECONDS later)."""
    global _socket, _last_try
    if _socket is not None or time.monotonic() - _last_try < RETRY_SECONDS:
        return _socket
    _last_try = time.monotonic()
    try:
        _socket = socket.create_connection((HOST, libdb.setting_int("socket_port")), timeout=CONNECT_SECONDS)
    except (OSError, KeyError, ValueError):
        _socket = None
    return _socket


def send(lines, new_bar_detected_uptime_ms=None):
    """The lines go to the hub, or nowhere: the worker goes on at once."""
    global _socket
    hub = _hub() if lines else None
    if hub is None:
        return
    try:
        measured = measurement_enabled()
        result_tables = (libdb.TABLE_RESULT, libdb.TABLE_IND_RESULT, libdb.TABLE_STRATEGY_RESULT) if measured else ()
        outgoing = []
        for line in lines:
            line_type = line.partition("|")[0]
            if line_type == "live_measurement":
                outgoing.append(f"{line}|{uptime_ms()}")
            elif line_type in result_tables:
                sent_uptime_ms = uptime_ms()
                detected_uptime_ms = new_bar_detected_uptime_ms
                if detected_uptime_ms is None:
                    detected_uptime_ms = sent_uptime_ms
                outgoing.append(f"measured_result|{detected_uptime_ms}|{sent_uptime_ms}|{line}")
            else:
                outgoing.append(line)
        hub.sendall("".join(line + "\n" for line in outgoing).encode("utf-8"))
    except OSError:
        hub.close()
        _socket = None


def result_lines(source, symbol, tf_enum, found, is_new):
    """The rows of a result table as lines: <table>|<name>|<tf_enum>|<key values>|<bar_time>|<signal_direction>|<is_new> (the columns of write_result)."""
    keys = "|".join(str(value) for value in source.key_values)
    return [f"{source.result_table}|{symbol}|{tf_enum}|{keys}|{int(bar_time)}|{libdb.signal_direction(side)}|{int(is_new)}" for bar_time, side in found]
