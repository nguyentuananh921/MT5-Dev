"""process_host.py: OS/console support and commands for Python worker processes."""
import ctypes
import os
import subprocess
import sys
from pathlib import Path

from Infrastructure import python_server_client

PYTHON_DIR = Path(__file__).resolve().parents[1]   # Python\ : main.py and Infrastructure\


def keep_awake():
    """Windows goes to sleep (Modern Standby) when nobody touches the PC: everything stops, and a worker that was writing stopped all the others for 12 minutes. While the
    parent runs, the system is asked not to sleep (the display may go off). The request ends when the parent ends."""
    if os.name != "nt":
        return
    try:
        ES_CONTINUOUS, ES_SYSTEM_REQUIRED = 0x80000000, 0x00000001
        ctypes.windll.kernel32.SetThreadExecutionState(ES_CONTINUOUS | ES_SYSTEM_REQUIRED)
    except Exception:
        pass


def disable_quick_edit():
    """A click in the console selects text, and the console then holds every print (so the process) until Enter: switched off."""
    if os.name != "nt":
        return
    try:
        kernel32 = ctypes.windll.kernel32
        handle = kernel32.GetStdHandle(-10)   # STD_INPUT_HANDLE
        mode = ctypes.c_uint32()
        if kernel32.GetConsoleMode(handle, ctypes.byref(mode)):
            kernel32.SetConsoleMode(handle, (mode.value & ~0x0040) | 0x0080)   # no ENABLE_QUICK_EDIT_MODE, ENABLE_EXTENDED_FLAGS
    except Exception:
        pass


class Tee:
    """What the process prints goes to the console and to its file."""
    def __init__(self, console, handle):
        self.console, self.handle = console, handle

    def write(self, text):
        self.console.write(text)
        try:
            self.handle.write(text)
        except (OSError, ValueError):
            pass
        return len(text)

    def flush(self):
        self.console.flush()
        try:
            self.handle.flush()
        except (OSError, ValueError):
            pass


class LinePrefix:
    """The workers share the console of the parent: each line a worker prints starts with its symbol."""
    def __init__(self, stream, prefix):
        self.stream, self.prefix, self.at_start = stream, prefix, True

    def write(self, text):
        for part in text.splitlines(True):
            self.stream.write((self.prefix if self.at_start else "") + part)
            self.at_start = part.endswith("\n")
        return len(text)

    def flush(self):
        self.stream.flush()


def python_running(pid):
    """Is the process a Python one that still runs (a hung Python of the EA)?"""
    try:
        out = subprocess.run(["tasklist", "/FI", f"PID eq {pid}", "/FO", "CSV", "/NH"], capture_output=True, text=True, timeout=10).stdout.lower()
    except Exception:
        return False
    return "python" in out


def worker_command(terminal, role, symbol=None):
    """Build the command for a calculation worker or the communication server."""
    if role == "server":
        command = [sys.executable, "-m", "Infrastructure.communication_server", "--parent-pid", str(os.getpid())]
        if python_server_client.measurement_enabled():
            command.append("--test-mode")
    else:
        command = [sys.executable, str(PYTHON_DIR / "main.py"), "--parent-pid", str(os.getpid())]
        command += ["--symbol", symbol] if role == "history" else ["--" + role.replace("_", "-")]   # history_tick -> --history-tick
    if terminal:
        command += ["--terminal", terminal]
    return command
