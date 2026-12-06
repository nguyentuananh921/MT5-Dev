"""A Profitunity judge restored at a time from the saved moves before it (open buys and sells, as SQLiteStrategyRepository.open_positions)
must give the same moves after that time as one judge that ran from the start."""
import numpy as np
import pandas as pd

from Domain.Strategy import increment
from tests.test_profitunity_judge import _strategy, _Market  # noqa: F401  (same strategy and market as the parity test)


def _open(moves, until):
    buys = sells = 0
    for t, role, side in sorted(moves):
        if t > until:
            continue
        if role == "entry":
            buys += side == "BUY"
            sells += side == "SELL"
        else:
            buys = 0 if side == "BUY" else buys
            sells = 0 if side == "SELL" else sells
    return buys, sells


def test_restored_judge_continues_like_full():
    rng = np.random.default_rng(11)
    n = 1500
    close = 20000 + np.cumsum(rng.normal(0, 20, n))
    df = pd.DataFrame({"time": 1_700_000_000 + 60 * np.arange(n), "open": close, "close": close,
                       "high": close + np.abs(rng.normal(0, 15, n)), "low": close - np.abs(rng.normal(0, 15, n))})
    df.attrs.update({"symbol": "TEST", "tf": "M1"})
    strategy = _strategy()
    full = increment.make(strategy)
    for end in range(200, n + 1, 37):
        full.feed(df.iloc[:end])
    split = int(df["time"].iloc[700])
    first = increment.make(strategy)
    for end in range(200, 701, 37):
        first.feed(df.iloc[:end])
    saved = [m for m in first.moves if m[0] <= split]
    again = increment.make(strategy)
    again.restore(*_open(saved, split), split)
    window = df.iloc[400:]   # what the worker reads at the restart: the context before split, then the new bars
    for end in range(len(window) - 300, len(window) + 1, 37):
        again.feed(window.iloc[:end])
    want = [m for m in full.moves if m[0] > split]
    got = [m for m in again.moves if m[0] > split]
    assert want, "no moves after the split to compare"
    assert sorted(got) == sorted(want), (len(got), len(want))


if __name__ == "__main__":
    test_restored_judge_continues_like_full()
    print("PASS test_restored_judge_continues_like_full")
