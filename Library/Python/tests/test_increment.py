"""Profitunity increment must match the full-window indicator functions (random bars, tolerance 1e-9)."""
import numpy as np
import pandas as pd

from Domain import indicators as I
from Domain import indicators_increment as INC

ALLI = {"jaw_period": 13, "jaw_shift": 8, "teeth_period": 8, "teeth_shift": 5, "lips_period": 5, "lips_shift": 3}


def test_increment_matches_full():
    rng = np.random.default_rng(7)
    n = 1500
    close = 20000 + np.cumsum(rng.normal(0, 20, n))
    high = close + np.abs(rng.normal(0, 15, n))
    low = close - np.abs(rng.normal(0, 15, n))
    df = pd.DataFrame({"open": close, "high": high, "low": low, "close": close})
    p = {"applied": "PRICE_MEDIAN", "method": "SMMA", **ALLI}
    (ao_full,), _ = I.awesome(df, p)
    (ac_full,), _ = I.accelerator(df, p)
    jaw_full, teeth_full, lips_full = I.alligator_lines(df, p)
    (up_full, low_full), _ = I.fractals(df, p)
    inc = INC.Profitunity(ALLI)
    rows = [inc.push(h, l) for h, l in zip(high, low)]
    got = {k: np.array([r[i] for r in rows]) for i, k in enumerate(["ao", "ac", "jaw", "teeth", "lips"])}
    want = {"ao": ao_full, "ac": ac_full, "jaw": jaw_full, "teeth": teeth_full, "lips": lips_full}
    for k in want:
        assert np.array_equal(np.isnan(got[k]), np.isnan(want[k])), k
        ok = ~np.isnan(want[k])
        assert np.max(np.abs(got[k][ok] - want[k][ok])) < 1e-9, k
    assert np.array_equal(np.isnan(INC.middle_aligned(inc.fractal_upper, n)), np.isnan(up_full))
    assert np.array_equal(INC.middle_aligned(inc.fractal_upper, n), up_full, equal_nan=True)
    assert np.array_equal(INC.middle_aligned(inc.fractal_lower, n), low_full, equal_nan=True)


if __name__ == "__main__":
    test_increment_matches_full()
    print("PASS test_increment_matches_full")
