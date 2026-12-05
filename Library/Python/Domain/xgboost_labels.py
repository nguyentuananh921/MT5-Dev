"""Pure entry-outcome labeling rules for the XGBoost training dataset."""
from typing import Iterable

import numpy as np

LOOKAHEAD = 2000
PriceSeries = tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray, np.ndarray]


def stop_price(bases: Iterable[tuple[str, np.ndarray]], index: int, entry: float, direction: int,
               atr_multiplier: float) -> float:
    """Return the nearest valid stop of the enabled PSAR/ATR bases, or zero when none is valid."""
    best = 0.0
    for name, values in bases:
        value = values[index]
        if np.isnan(value) or value <= 0:
            continue
        stop = entry - direction * value * atr_multiplier if name == "ATR" else value
        if stop <= 0 or (direction == 1 and stop >= entry) or (direction == -1 and stop <= entry):
            continue
        if best == 0.0 or (direction == 1 and stop > best) or (direction == -1 and stop < best):
            best = stop
    return best


def entry_price(prices: PriceSeries, start: int, direction: int) -> float:
    """Return the next bar's open, including spread for a BUY, or zero when no next bar exists."""
    _, _, open_, _, spread = prices
    if start + 1 >= len(open_):
        return 0.0
    return open_[start + 1] + (spread[start + 1] if direction == 1 else 0.0)


def label_entry_outcome(prices: PriceSeries, start: int, direction: int, stop: float, ratio: float,
                        exits: np.ndarray, lookahead: int = LOOKAHEAD) -> int | None:
    """Return 1 for profit, 0 for loss, or None when no exit occurs within the lookahead."""
    high, low, open_, close, spread = prices
    entry = entry_price(prices, start, direction)
    if entry <= 0:
        return None
    target = entry + direction * abs(entry - stop) * ratio if stop > 0 else 0.0
    place = np.searchsorted(exits, start + 1)
    exit_bar = int(exits[place]) if place < len(exits) else len(open_)
    for index in range(start + 1, min(start + 1 + lookahead, len(open_))):
        ask_high, ask_low = high[index] + spread[index], low[index] + spread[index]
        if stop > 0 and ((direction == 1 and low[index] <= stop) or (direction == -1 and ask_high >= stop)):
            return 0
        if target > 0 and ((direction == 1 and high[index] >= target) or (direction == -1 and ask_low <= target)):
            return 1
        if index == exit_bar:
            close_price = close[index] + (spread[index] if direction == -1 else 0.0)
            return int(direction * (close_price - entry) > 0)
    return None
