"""Signal Pulse on bar 0 (increment.TickJudge, stepped like the tick worker) must give the same entries as tick_engine.calculate on the whole range."""
import numpy as np
import pandas as pd

from Domain.Strategy import increment, tick_engine

TIMEFRAMES = {"M1": 1, "M5": 5, "M15": 15}


class _TickMarket:
    def __init__(self, t, bid):
        self.t, self.bid = np.asarray(t, dtype=np.int64), np.asarray(bid, dtype=float)

    def tf_seconds(self, tf):
        return int(tf[1:]) * 60

    def fetch_ticks_range(self, symbol, start, end):
        keep = (self.t >= start) & (self.t < end)
        return self.t[keep], self.bid[keep]

    def fetch_closed_bars_since(self, symbol, tf, from_time):
        sec = self.tf_seconds(tf)
        group = self.t - self.t % sec
        frame = pd.DataFrame({"g": group, "t": self.t, "b": self.bid}).sort_values("t")
        grouped = frame.groupby("g")
        out = pd.DataFrame({"time": grouped["b"].first().index.to_numpy(dtype=np.int64),
                            "close": grouped["b"].last().to_numpy(dtype=float)})
        out = out[out["time"] >= from_time].reset_index(drop=True)
        out.attrs.update({"tf": tf})
        return out


def _strategy():
    def slot(name, kind, tf, params, high=0.0, low=0.0):
        return {"slot": name, "type_name": kind, "params": params, "tf_enum": tf, "pattern": None, "level_high": high, "level_low": low}
    conditions = []
    for side in ("BUY", "SELL"):
        conditions += [{"rule": "band_touch", "slot": "BB_M5", "role": "entry", "signal_direction": side},
                       {"rule": "level", "slot": "Stoch_M5", "role": "entry", "signal_direction": side},
                       {"rule": "band_touch", "slot": "BB_M15", "role": "entry", "signal_direction": side},
                       {"rule": "level", "slot": "Stoch_M15", "role": "entry", "signal_direction": side}]
    return {"name": "Signal Pulse", "conditions": conditions, "slots": [
        slot("BB_M5", "BANDS", 5, "14,0,2.0,CLOSE"), slot("BB_M15", "BANDS", 15, "14,0,2.0,CLOSE"),
        slot("Stoch_M5", "STOCHASTIC", 5, "14,3,3,SMA,CLOSE/CLOSE", 80.0, 20.0),
        slot("Stoch_M15", "STOCHASTIC", 15, "14,3,3,SMA,CLOSE/CLOSE", 80.0, 20.0)]}


def _ticks(n, seed):
    rng = np.random.default_rng(seed)
    t = 1_700_000_000 + np.cumsum(rng.integers(1, 6, n))
    bid = 20000 + np.cumsum(rng.normal(0, 8, n))
    return t, bid


def test_tick_judge_matches_tick_engine():
    t, bid = _ticks(60000, 9)
    market = _TickMarket(t, bid)
    strategy = _strategy()
    assert increment.tick_supported(strategy)
    start, end = int(t[0]) + 1500, int(t[-1]) - 10
    want = tick_engine.calculate(strategy, "TEST", start, end, market_data=market, timeframes=TIMEFRAMES)
    judge = increment.tick_judge(strategy, "TEST", TIMEFRAMES, market)
    got = []
    step = 3600
    for a in range(start, end, step):
        got += judge.run(a, min(a + step, end))
    assert want, "no entries to compare"
    assert got == want, (len(got), len(want))


if __name__ == "__main__":
    test_tick_judge_matches_tick_engine()
    print("PASS test_tick_judge_matches_tick_engine")
