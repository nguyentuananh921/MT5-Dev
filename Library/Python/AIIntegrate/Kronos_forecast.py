"""Standalone Kronos forecast command; the live loop is an Application use case."""
import argparse
import os
import time

import pandas as pd

from Application.kronos_forecast import FORECAST_BARS
from Infrastructure import mt5_gateway
from Infrastructure.kronos_model import MAX_CONTEXT, MODEL, TOKENIZER, forecast, forecast_of, predictor

__all__ = ["MAX_CONTEXT", "MODEL", "TOKENIZER", "forecast", "forecast_of", "predictor"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (as main.py): its table timeframes")
    parser.add_argument("--symbol", default="XAUUSD")
    parser.add_argument("--tf", default="M15", help="a name of the table timeframes")
    parser.add_argument("--bars", type=int, default=FORECAST_BARS, help="how many bars to foretell")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database
    mt5_gateway.connect(args.terminal)
    try:
        started = time.perf_counter()
        predictor()
        loaded = time.perf_counter()
        pred = forecast(args.symbol, args.tf, args.bars)
        done = time.perf_counter()
        print(f"Kronos_forecast.py: {args.bars} bars of {args.symbol} {args.tf} after {MAX_CONTEXT} closed bars, model {MODEL} on {predictor().device}: "
              f"load {loaded - started:.1f} s, forecast {done - loaded:.1f} s")
        pred["time"] = pd.to_datetime(pred["time"], unit="s")
        print(pred.to_string(index=False))
    finally:
        mt5_gateway.disconnect()


if __name__ == "__main__":
    main()
