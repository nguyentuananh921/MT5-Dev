"""Profitunity judged bar by bar (Domain/Strategy/increment.Judge) must give the same moves as engine.calculate on the whole window."""
import numpy as np
import pandas as pd

from Domain.Strategy import engine, increment


class _Market:
    def tf_seconds(self, tf):
        return 60


def _slot(name, type_name, params=""):
    return {"slot": name, "type_name": type_name, "params": params, "tf_enum": None, "pattern": None, "level_high": None, "level_low": None}


def _row(rule, slot, role, side):
    return {"rule": rule, "slot": slot, "role": role, "signal_direction": side}


def _strategy():
    conditions = []
    for side in ("BUY", "SELL"):
        conditions += [_row("last_fractal", "F", "entry", side), _row("close_cross_jaw", "A", "entry", side),
                       _row("rising", "AC", "entry", side), _row("signal", "AO", "entry", side)]
    conditions += [_row("signal", "AO", "exit", "SELL"), _row("signal", "AO", "exit", "BUY")]
    return {"name": "Profitunity", "slots": [_slot("F", "FRACTALS"), _slot("A", "ALLIGATOR", "13,8,8,5,5,3,SMMA,MEDIAN"), _slot("AO", "AO"), _slot("AC", "AC")],
            "conditions": conditions}


def test_judge_matches_engine():
    rng = np.random.default_rng(11)
    n = 1500
    close = 20000 + np.cumsum(rng.normal(0, 20, n))
    df = pd.DataFrame({"time": 1_700_000_000 + 60 * np.arange(n), "open": close, "close": close,
                       "high": close + np.abs(rng.normal(0, 15, n)), "low": close - np.abs(rng.normal(0, 15, n))})
    df.attrs.update({"symbol": "TEST", "tf": "M1"})
    strategy = _strategy()
    assert increment.supported(strategy)
    want = engine.calculate(strategy, df, 0, None, market_data=_Market(), timeframes={}, structure_lookback=10, price_basis_wick=0)
    judge = increment.Judge(strategy)
    for end in range(200, n + 1, 37):   # the bars come in steps, as the live worker reads them
        judge.feed(df.iloc[:end])
    assert want, "no moves to compare"
    assert sorted(judge.moves) == sorted(want), (len(judge.moves), len(want))


def _ma_strategy():
    conditions = [{"role": "entry", "signal_direction": "BUY", "slot": "FastMA", "rule": "ma_cross"},
                  {"role": "entry", "signal_direction": "SELL", "slot": "FastMA", "rule": "ma_cross"}]
    return {"name": "MA Crossover", "slots": [{"slot": "FastMA", "type_name": "MA", "params": "10,0,SMA,CLOSE", "tf_enum": None, "pattern": None},
                                             {"slot": "SlowMA", "type_name": "MA", "params": "20,0,SMA,CLOSE", "tf_enum": None, "pattern": None}],
            "conditions": conditions}


def test_ma_cross_judge_matches_engine():
    rng = np.random.default_rng(5)
    n = 1500
    close = 20000 + np.cumsum(rng.normal(0, 20, n))
    df = pd.DataFrame({"time": 1_700_000_000 + 60 * np.arange(n), "open": close, "close": close, "high": close, "low": close})
    df.attrs.update({"symbol": "TEST", "tf": "M1"})
    strategy = _ma_strategy()
    assert increment.make(strategy) is not None
    want = engine.calculate(strategy, df, 0, None, market_data=_Market(), timeframes={}, structure_lookback=10, price_basis_wick=0)
    judge = increment.make(strategy)
    for end in range(200, n + 1, 37):
        judge.feed(df.iloc[:end])
    assert want, "no moves to compare"
    assert sorted(judge.moves) == sorted(want), (len(judge.moves), len(want))


if __name__ == "__main__":
    test_judge_matches_engine()
    print("PASS test_judge_matches_engine")
    test_ma_cross_judge_matches_engine()
    print("PASS test_ma_cross_judge_matches_engine")
