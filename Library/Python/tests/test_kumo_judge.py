"""Kumo Breakout judged bar by bar (increment.KumoJudge) must give the same moves as engine.calculate on the whole window."""
import numpy as np
import pandas as pd

from Domain.Strategy import engine, increment


class _Market:
    def tf_seconds(self, tf):
        return 60


def _strategy():
    conditions = [{"role": "entry", "signal_direction": side, "slot": "AO", "rule": "signal"} for side in ("BUY", "SELL")]
    conditions += [{"role": "entry", "signal_direction": side, "slot": "Ichimoku", "rule": "kumo_breakout"} for side in ("BUY", "SELL")]
    conditions += [{"role": "exit", "signal_direction": side, "slot": "AO", "rule": "signal"} for side in ("BUY", "SELL")]
    return {"name": "Kumo Breakout", "conditions": conditions, "slots": [
        {"slot": "AO", "type_name": "AO", "params": None, "tf_enum": None, "pattern": None, "level_high": 0.0, "level_low": 0.0},
        {"slot": "Ichimoku", "type_name": "ICHIMOKU", "params": "8,29,34", "tf_enum": None, "pattern": None, "level_high": 0.0, "level_low": 0.0}]}


def test_kumo_judge_matches_engine():
    rng = np.random.default_rng(21)
    n = 1500
    close = 20000 + np.cumsum(rng.normal(0, 20, n))
    df = pd.DataFrame({"time": 1_700_000_000 + 60 * np.arange(n), "open": close, "close": close,
                       "high": close + np.abs(rng.normal(0, 15, n)), "low": close - np.abs(rng.normal(0, 15, n))})
    df.attrs.update({"symbol": "TEST", "tf": "M1"})
    strategy = _strategy()
    assert increment.kumo_supported(strategy)
    want = engine.calculate(strategy, df, 0, None, market_data=_Market(), timeframes={}, structure_lookback=10, price_basis_wick=0)
    judge = increment.make(strategy)
    for end in range(200, n + 1, 37):
        judge.feed(df.iloc[:end])
    assert want, "no moves to compare"
    assert sorted(judge.moves) == sorted(want), (len(judge.moves), len(want))


if __name__ == "__main__":
    test_kumo_judge_matches_engine()
    print("PASS test_kumo_judge_matches_engine")
