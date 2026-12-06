"""Signal Pulse judged bar by bar (increment.SignalPulseJudge) must give the same moves as engine.calculate on the whole window (slots on M5 and M15)."""
import numpy as np
import pandas as pd

from Domain.Strategy import engine, increment

TIMEFRAMES = {"M1": 1, "M5": 5, "M15": 15}


class _Market:
    """Closed bars of any tf from one M1 series (as the market gives them: the bar time is its open)."""

    def __init__(self, m1):
        self.m1 = m1

    def tf_seconds(self, tf):
        return int(tf[1:]) * 60

    def fetch_closed_bars_since(self, symbol, tf, from_time):
        seconds = self.tf_seconds(tf)
        t = self.m1["time"].to_numpy(dtype=np.int64)
        keep = t - t % seconds
        grouped = self.m1.groupby(keep)
        out = pd.DataFrame({"time": grouped["time"].first().index.to_numpy(dtype=np.int64),
                            "open": grouped["open"].first().to_numpy(), "high": grouped["high"].max().to_numpy(),
                            "low": grouped["low"].min().to_numpy(), "close": grouped["close"].last().to_numpy()})
        out = out[out["time"] >= from_time].reset_index(drop=True)
        out.attrs.update({"symbol": self.m1.attrs["symbol"], "tf": tf})
        return out


def _slot(name, type_name, tf_enum, params, high=0.0, low=0.0):
    return {"slot": name, "type_name": type_name, "params": params, "tf_enum": tf_enum, "pattern": None, "level_high": high, "level_low": low}


def _row(rule, slot, role, side):
    return {"rule": rule, "slot": slot, "role": role, "signal_direction": side}


def _strategy():
    conditions = []
    for side in ("BUY", "SELL"):
        conditions += [_row("band_touch", "BB_M5", "entry", side), _row("level", "Stoch_M5", "entry", side),
                       _row("band_touch", "BB_M15", "entry", side), _row("level", "Stoch_M15", "entry", side)]
    conditions += [_row("level", "Stoch_M5", "exit", "SELL"), _row("level", "Stoch_M5", "exit", "BUY")]
    return {"name": "Signal Pulse", "conditions": conditions, "slots": [
        _slot("BB_M5", "BANDS", 5, "14,0,2.0,CLOSE"), _slot("BB_M15", "BANDS", 15, "14,0,2.0,CLOSE"),
        _slot("Stoch_M5", "STOCHASTIC", 5, "14,3,3,SMA,CLOSE/CLOSE", 80.0, 20.0),
        _slot("Stoch_M15", "STOCHASTIC", 15, "14,3,3,SMA,CLOSE/CLOSE", 80.0, 20.0)]}


def _m1(n, seed):
    rng = np.random.default_rng(seed)
    close = 20000 + np.cumsum(rng.normal(0, 20, n))
    df = pd.DataFrame({"time": 1_700_000_000 + 60 * np.arange(n), "open": close, "close": close,
                       "high": close + 5, "low": close - 5})
    df.attrs.update({"symbol": "TEST", "tf": "M1"})
    return df


def test_signal_pulse_judge_matches_engine():
    df = _m1(4000, 7)
    market = _Market(df)
    strategy = _strategy()
    assert increment.supported(strategy, TIMEFRAMES, market)
    window = df.iloc[:].reset_index(drop=True)
    window.attrs.update(df.attrs)
    want = engine.calculate(strategy, window, 0, None, market_data=market, timeframes=TIMEFRAMES, structure_lookback=10, price_basis_wick=0)
    judge = increment.make(strategy, TIMEFRAMES, market)
    for end in range(400, len(df) + 1, 97):   # the bars come in steps, as the live worker reads them
        part = df.iloc[:end].reset_index(drop=True)
        part.attrs.update(df.attrs)
        judge.feed(part)
    assert want, "no moves to compare"
    assert sorted(judge.moves) == sorted(want), (len(judge.moves), len(want))


if __name__ == "__main__":
    test_signal_pulse_judge_matches_engine()
    print("PASS test_signal_pulse_judge_matches_engine")
