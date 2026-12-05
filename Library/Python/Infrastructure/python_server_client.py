"""python_server_client.py: Python workers send calculated results and events to the communication server over TCP (socket_port of Setting_PythonBridge):
the columns of the result table and is_new, one line each (the protocol handled by communication_server.py). The EA stores them in RAM and fires its events; the web View shows them.
In communication-measure mode, result lines carry an internal timing envelope; communication_server.py strips it for production clients. It never waits: if the server is unavailable,
the lines are dropped; the database has them (Save Calculation), a listener loads what it misses (Load on demand)."""
import ctypes
import os
import socket
import time

HOST = "127.0.0.1"              # communication_server.py listens here (PYTHON_HOST of the EA)
CONNECT_SECONDS = 0.2           # a connection attempt waits at most this long
RETRY_SECONDS = 5.0             # unavailable server: tried again this much later, not at every line
MEASURE_ENV = "EA_COMMUNICATION_MEASURE"
_socket = None
_last_try = 0.0
_port_provider = None
_result_tables = frozenset()


def configure(port_provider, result_tables):
    global _port_provider, _result_tables
    _port_provider = port_provider
    _result_tables = frozenset(result_tables)


def measurement_enabled():
    return os.environ.get(MEASURE_ENV) == "1"


def uptime_ms():
    if os.name == "nt":
        get_tick_count64 = ctypes.windll.kernel32.GetTickCount64
        get_tick_count64.restype = ctypes.c_ulonglong
        return int(get_tick_count64())
    return int(time.monotonic() * 1000)


def connect(timeout=CONNECT_SECONDS):
    """A new connection to the communication server (raises OSError while it is unavailable). The one place that knows HOST and the port of the EA."""
    return socket.create_connection((HOST, _port_provider()), timeout=timeout)


def _connection():
    """The connection to the communication server, None while unavailable (retried after RETRY_SECONDS)."""
    global _socket, _last_try
    if _port_provider is None:
        raise RuntimeError("python_server_client has not been configured by its composition root")
    if _socket is not None or time.monotonic() - _last_try < RETRY_SECONDS:
        return _socket
    _last_try = time.monotonic()
    try:
        _socket = connect()
    except (OSError, KeyError, ValueError):
        _socket = None
    return _socket


def send(lines, new_bar_detected_uptime_ms=None):
    """Send protocol lines to the server without blocking the calculation worker."""
    global _socket
    connection = _connection() if lines else None
    if connection is None:
        return
    try:
        measured = measurement_enabled()
        result_tables = _result_tables if measured else ()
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
        connection.sendall("".join(line + "\n" for line in outgoing).encode("utf-8"))
    except OSError:
        connection.close()
        _socket = None


