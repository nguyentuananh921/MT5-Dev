"""Smoke test for Python Domain.NewTick and Domain.NewBar."""
import argparse
import ctypes
import os
import socket
import subprocess
import sys
import time
from pathlib import Path

from Infrastructure import sqlite_gateway, mt5_gateway
from Domain.NewTick import NewTick
from Domain.NewBar import NewBar


def uptime_ms():
    get_tick_count64 = ctypes.windll.kernel32.GetTickCount64
    get_tick_count64.restype = ctypes.c_ulonglong
    return int(get_tick_count64())


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--symbol", default="XAUUSD")
    parser.add_argument("--tf", default="M1")
    parser.add_argument("--seconds", type=int, default=180)
    parser.add_argument("--database", default=os.environ.get("LIBDB_FILE"),
                        help="database path relative to MQL5\\Files or absolute; defaults to LIBDB_FILE")
    args = parser.parse_args()

    if not args.database:
        raise SystemExit("--database is required unless LIBDB_FILE is set")
    os.environ["LIBDB_FILE"] = args.database
    mt5_gateway.connect()
    tcp = None
    server_process = None
    try:
        port = sqlite_gateway.setting_int("socket_port")
        try:
            tcp = socket.create_connection(("127.0.0.1", port), timeout=0.5)
            print(f"PYTHON using existing Python server on 127.0.0.1:{port}")
        except OSError:
            server_process = subprocess.Popen(
                [sys.executable, "-m", "Infrastructure.communication_server", "--database", args.database, "--test-mode"],
                cwd=str(Path(__file__).resolve().parent),
            )
            print(f"PYTHON started test-only Python server pid={server_process.pid}")
            deadline = time.monotonic() + 30
            while tcp is None:
                if server_process.poll() is not None:
                    raise RuntimeError(f"test communication server exited with code {server_process.returncode}")
                if time.monotonic() >= deadline:
                    raise TimeoutError(f"test communication server did not listen on 127.0.0.1:{port} within 30 seconds")
                try:
                    tcp = socket.create_connection(("127.0.0.1", port), timeout=0.5)
                except OSError:
                    time.sleep(0.25)
        tick = NewTick(args.symbol, mt5_gateway.fetch_last_tick)
        bar = NewBar(args.symbol, args.tf, mt5_gateway.fetch_last_closed_time)
        tick.is_new_tick()
        bar.is_new_bar()
        deadline = time.monotonic() + args.seconds
        ticks = bars = 0
        while time.monotonic() < deadline:
            if tick.is_new_tick():
                ticks += 1
                server_now_ms = int((time.time() + (NewTick.server_offset or 0)) * 1000)
                detect_ms = max(0, server_now_ms - tick.prev[0])
                print(f"PYTHON NewTick symbol={args.symbol} time_msc={tick.prev[0]} bid={tick.prev[2]} detect_ms={detect_ms}")
                stamp_ms = uptime_ms()
                tcp.sendall(f"source_test|python|{args.symbol}|{args.tf}|tick|{tick.prev[0]}|{stamp_ms}\n".encode("utf-8"))
                tcp.settimeout(1.0)
                echo = tcp.recv(4096).decode("utf-8", "replace").strip()
                print(f"PYTHON server roundtrip_ms={uptime_ms()-stamp_ms} echo={echo}")
            if bar.is_new_bar():
                bars += 1
                server_now_ms = int((time.time() + (NewTick.server_offset or 0)) * 1000)
                closed_ms = (bar.bar_time + mt5_gateway.tf_seconds(args.tf)) * 1000
                detect_ms = max(0, server_now_ms - closed_ms)
                print(f"PYTHON NewBar symbol={args.symbol} tf={args.tf} closed_bar_time={bar.bar_time} detect_ms={detect_ms}")
                stamp_ms = uptime_ms()
                tcp.sendall(f"source_test|python|{args.symbol}|{args.tf}|bar|{bar.bar_time}|{stamp_ms}\n".encode("utf-8"))
                tcp.settimeout(1.0)
                echo = tcp.recv(4096).decode("utf-8", "replace").strip()
                print(f"PYTHON server roundtrip_ms={uptime_ms()-stamp_ms} echo={echo}")
            time.sleep(0.016)
        print(f"PYTHON RESULT NewTick={ticks} NewBar={bars}")
    finally:
        if tcp is not None:
            tcp.close()
        if server_process is not None:
            if server_process.poll() is None:
                server_process.terminate()
                try:
                    server_process.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    server_process.kill()
                    server_process.wait()
        mt5_gateway.disconnect()


if __name__ == "__main__":
    main()
