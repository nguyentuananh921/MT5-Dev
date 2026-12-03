"""tick_engine.py: a strategy judged on bar 0 at each tick (Setting_Strategy.bar0), as CStrategyCollection::CalculateTick, for the tick workers of main.py.
Bar 0 of each slot tf is the bar of the tick, its close the Bid. Entry: a slot on the smallest tf turns to the side (Event of its Base) and every row of the side holds.
Only the rules below are known; another one: the strategy is not calculated (told once)."""
from datetime import datetime, timezone

import MetaTrader5 as mt5
import numpy as np
from numpy.lib.stride_tricks import sliding_window_view

import data
import indicators
import libdb
from Strategy import engine   # event_tf

BUY, SELL = "BUY", "SELL"
_told = set()


def _params(slot):
    keys = indicators.PARAM_KEYS[slot["type_name"]]
    return indicators.from_template(slot["type_name"], len(keys), slot["params"] or "")[1]


def _window(values, size, end):
    """min and max of `size` values ending at index end (inclusive) of values, for each end (end >= size - 1)."""
    w = sliding_window_view(values, size)
    start = end - size + 1
    return w.min(axis=1)[start], w.max(axis=1)[start]


def _bar0(slot, symbol, tf, t, bid, start):
    """(the closed bars before bar 0 of each tick: their index k, the bars) of the tf of the slot."""
    sec = data.tf_seconds(tf)
    bars = data.fetch_closed_bars_since(symbol, tf, start - 200 * sec)
    opens = bars["time"].to_numpy(np.int64)
    k = np.searchsorted(opens, (t // sec) * sec, side="left")   # the bars [0, k) are closed at the tick
    return k, bars


def _band_touch(slot, symbol, tf, t, bid, start):
    p = _params(slot)
    if str(p.get("applied", "CLOSE")).upper() != "CLOSE":
        return None
    n, dev = int(p["period"]), float(p["deviation"])
    k, bars = _bar0(slot, symbol, tf, t, bid, start)
    c = bars["close"].to_numpy(float)
    ok = k >= n
    kk = np.where(ok, k, n)
    cs, cs2 = np.concatenate([[0.0], np.cumsum(c)]), np.concatenate([[0.0], np.cumsum(c * c)])
    s, q = cs[kk] - cs[kk - (n - 1)], cs2[kk] - cs2[kk - (n - 1)]
    mean = (s + bid) / n
    std = np.sqrt(np.maximum((q + bid * bid) / n - mean * mean, 0.0))
    side = np.where(ok & (bid <= mean - dev * std), 1, np.where(ok & (bid >= mean + dev * std), -1, 0))
    return side


def _level(slot, symbol, tf, t, bid, start):
    if slot["type_name"] != "STOCHASTIC":
        return None
    p = _params(slot)
    if str(p.get("method", "SMA")).upper() != "SMA":
        return None
    kn, slow = int(p["k"]), int(p["slowing"])
    k, bars = _bar0(slot, symbol, tf, t, bid, start)
    close_only = str(p["field"]).upper().startswith("CLOSE")
    c = bars["close"].to_numpy(float)
    h, l = (c, c) if close_only else (bars["high"].to_numpy(float), bars["low"].to_numpy(float))
    ok = k >= kn + slow
    kk = np.where(ok, k, kn + slow)
    #--- bar 0: its high / low so far (LOW/HIGH) or its close (CLOSE/CLOSE): the Bid
    if close_only:
        h0, l0 = bid, bid
    else:
        sec = data.tf_seconds(tf)
        group = (t // sec)
        new = np.r_[True, group[1:] != group[:-1]]
        idx = np.maximum.accumulate(np.where(new, np.arange(len(t)), 0))
        h0, l0 = np.empty_like(bid), np.empty_like(bid)
        for s0, e0 in zip(np.flatnonzero(new), np.r_[np.flatnonzero(new)[1:], len(t)]):
            h0[s0:e0], l0[s0:e0] = np.maximum.accumulate(bid[s0:e0]), np.minimum.accumulate(bid[s0:e0])
    lo_prev, hi_prev = sliding_window_view(l, kn - 1).min(axis=1)[kk - (kn - 1)], sliding_window_view(h, kn - 1).max(axis=1)[kk - (kn - 1)]
    ll0, hh0 = np.minimum(lo_prev, l0), np.maximum(hi_prev, h0)
    num, den = bid - ll0, hh0 - ll0
    for j in range(1, slow):   # the closed bars of the slowing: bar j before bar 0
        llj, _ = _window(l, kn, kk - j)
        _, hhj = _window(h, kn, kk - j)
        num, den = num + (c[kk - j] - llj), den + (hhj - llj)
    with np.errstate(divide="ignore", invalid="ignore"):
        kv = np.where(den > 0, 100.0 * num / den, 100.0)
    high, low = float(slot.get("level_high") or 0.0), float(slot.get("level_low") or 0.0)
    return np.where(ok & (kv < low), 1, np.where(ok & (kv > high), -1, 0))


RULES = {"band_touch": _band_touch, "level": _level}


def ticks(symbol, start, end):
    """(time in seconds, Bid) of the ticks start .. end (server time read as UTC, as data.py)."""
    data.select_symbol(symbol, "M1")
    got = mt5.copy_ticks_range(symbol, datetime.fromtimestamp(start, timezone.utc), datetime.fromtimestamp(end, timezone.utc), mt5.COPY_TICKS_ALL)
    if got is None or len(got) == 0:
        return np.empty(0, np.int64), np.empty(0, float)
    bid = got["bid"].astype(float)
    keep = bid > 0
    return (got["time_msc"].astype(np.int64) // 1000)[keep], bid[keep]


def first_tick(symbol, start):
    """The time of the first tick of the history at or after start (seconds), None when MT5 gives none (its tick history is not loaded yet: ask again later)."""
    data.select_symbol(symbol, "M1")
    got = mt5.copy_ticks_from(symbol, datetime.fromtimestamp(start, timezone.utc), 1, mt5.COPY_TICKS_ALL)
    return int(got["time_msc"][0] // 1000) if got is not None and len(got) > 0 else None


def calculate(strategy, symbol, start, end, warm=600):
    """[(time, "BUY" / "SELL")] of the ticks start <= time < end; None when a rule is not known. `warm` seconds before start set the state before."""
    names = {value: name for name, value in libdb.timeframes().items()}
    slots = {slot["slot"]: slot for slot in strategy["slots"]}
    t, bid = ticks(symbol, start - warm, end)
    if len(t) == 0:
        return []
    event_tf = engine.event_tf(strategy)
    holds = {BUY: np.ones(len(t), bool), SELL: np.ones(len(t), bool)}
    fired = {BUY: np.zeros(len(t), bool), SELL: np.zeros(len(t), bool)}
    rows = {BUY: 0, SELL: 0}
    for row in strategy["conditions"]:
        if row["role"] != "entry":
            continue
        rule, slot = RULES.get(row["rule"]), slots.get(row["slot"])
        tf = names.get(int(slot["tf_enum"])) if slot is not None and slot.get("tf_enum") else None
        side = rule(slot, symbol, tf, t, bid, start - warm) if rule is not None and tf is not None and slot.get("type_name") else None
        if side is None:
            key = (strategy["name"], row["rule"], row["slot"])
            if key not in _told:
                _told.add(key)
                print(f"tick_engine: {strategy['name']}: rule {row['rule']} of the slot {row['slot']} is not known on bar 0: the strategy is not calculated")
            return None
        want = 1 if row["signal_direction"] == BUY else -1
        on = (side == want)
        holds[row["signal_direction"]] &= on
        if tf == event_tf:
            fired[row["signal_direction"]] |= on & ~np.r_[False, side[:-1] == want]   # Event: turns to the side at this tick
        rows[row["signal_direction"]] += 1
    out = []
    for name in (BUY, SELL):
        if rows[name] == 0:
            continue
        ticks_at = np.flatnonzero(fired[name] & holds[name])
        out += [(int(t[i]), name) for i in ticks_at if t[i] >= start]
    return sorted(set(out))
