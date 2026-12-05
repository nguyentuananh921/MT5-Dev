"""One engine for every strategy (Concept.md: a strategy is how its events are combined), as the EA's CStrategyEngine (UseCases\\Strategies\\StrategyEngine.mqh).
The EA (CStrategyManager) writes the strategy: its slots with the params of their indicators (Setting_StrategyIndicator) and its conditions (Setting_StrategyCondition),
read through the IStrategyRepository port implemented by Infrastructure. Each condition row asks the rule of its slot for the event on each bar (RULES, one per CConditionJudge):
  signal           the basic signal of the slot: the flips of signals.directions (the rows of SignalsCollection the EA reads from its CSignal)
  last_fractal     the newest fractal, known 2 bars after its middle, looked back FRACTAL_BACK bars: down = BUY, up = SELL, a down one of the same bar wins
                   (from shift 3, not 2 as the source EA of Profitunity: why at CSetting_Profitunity, condition last_fractal)
  close_cross_jaw  the close crosses buffer 0 (the Jaw of Alligator): jaw[1] < close(1) && jaw[2] > close(2) = BUY, the other way = SELL
  rising           buffer 0 against the bar before: >= = BUY, < = SELL
  ma_cross         buffer 0 of the slot crosses buffer 0 of the slot SlowMA: fast > slow and fast before <= slow before = BUY, the other way = SELL
  pivot_pattern    a slot of Bar information (SERIES_RULES): the bar confirms the last pivot of its pivot pattern (CONFIRM) or completes its Pivot Point
                   Reversal (FOUND), the side of the pattern
  band_touch       the close at or below buffer 2 (the lower band) = BUY, at or above buffer 1 (the upper band) = SELL (a state)
  kumo_breakout    the close beyond both Senkou spans, the Kumo on the other side: Senkou A < B and close above both = BUY,
                   Senkou A > B and close below both = SELL (a state; Python only, the EA has no judge: Setting_KumoBreakout.mqh)
A slot with its own tf (Setting_StrategyIndicator.tf_enum) is judged on the bars of that tf, read at the newest one closed when the bar of the pair closes.
A bar with a value of a row not there (the warm-up) is not judged, as the EA (WRONG_VALUE). Entry: every entry row of a side holds (BUY first).
Exit: the other side is open (the entry of the bar counted) and every exit row of a side holds (an AO SELL closes every BUY)."""
import time
import numpy as np

import indicators
from Domain.ports import IMarketDataRepository
import pivot_patterns
import signals

FRACTAL_BACK = 500   # the bars looked back for the newest fractal (CONDITION_FRACTAL_BACK of ConditionLastFractal.mqh)
_not_known = set()   # the rules told once: no rule of that name, the row never holds (CStrategyEngine prints the same)


def _known(values):
    """A value there: not NaN (EMPTY_VALUE of MT5) and not 0 (CConditionJudge::Known)."""
    return ~np.isnan(values) & (values != 0.0)


def _previous(values):
    out = np.empty_like(values)
    out[0] = np.nan
    out[1:] = values[:-1]
    return out


def _side(buy, sell):
    return np.where(buy, signals.BUY, np.where(sell, signals.SELL, signals.NONE)).astype(np.int8)


def _signal(slot, buffers, bars, buffers_of=None):
    _, params = indicators.from_template(slot["type_name"], len(indicators.PARAM_KEYS[slot["type_name"]]), slot["params"] or "")
    levels = (slot["level_high"] or 0.0, slot["level_low"] or 0.0)
    side = signals.flips(signals.directions(slot["type_name"], buffers, bars, params, levels))
    return side, np.ones(len(side), dtype=bool)


def _last_fractal(slot, buffers, bars, buffers_of=None):
    upper, lower = _known(np.asarray(buffers[0], dtype=float)), _known(np.asarray(buffers[1], dtype=float))
    total = len(upper)
    side = np.zeros(total, dtype=np.int8)
    if total < 3:
        return side, np.ones(total, dtype=bool)
    # the fractal of each middle bar (lower first, as before), and the newest middle bar at or before each middle (vectorised: no per-bar loop)
    cand = np.where(lower, signals.BUY, np.where(upper, signals.SELL, signals.NONE)).astype(np.int8)
    last = np.maximum.accumulate(np.where(cand != signals.NONE, np.arange(total), -1))
    middle = np.arange(total - 2)
    newest = last[middle]
    side[2:] = np.where((newest >= 0) & (middle - newest < FRACTAL_BACK), cand[np.maximum(newest, 0)], signals.NONE)
    return side, np.ones(total, dtype=bool)


def _close_cross_jaw(slot, buffers, bars, buffers_of=None):
    jaw, close = np.asarray(buffers[0], dtype=float), bars["close"].to_numpy(dtype=float)
    jaw_before, close_before = _previous(jaw), _previous(close)
    with np.errstate(invalid="ignore"):
        side = _side((jaw < close) & (jaw_before > close_before), (jaw > close) & (jaw_before < close_before))
    return side, _known(jaw) & _known(jaw_before)


def _rising(slot, buffers, bars, buffers_of=None):
    value = np.asarray(buffers[0], dtype=float)
    before = _previous(value)
    with np.errstate(invalid="ignore"):
        side = _side(value >= before, value < before)
    return side, ~np.isnan(value) & ~np.isnan(before)   # a value of 0 is a value


MA_CROSS_SLOW = "SlowMA"   # the slot the fast MA of a ma_cross row is compared with (CONDITION_MA_CROSS_SLOW of ConditionMACross.mqh)


def _ma_cross(slot, buffers, bars, buffers_of=None):
    """FixedMACrossover_Part7 ReadSignal: fast[1] > slow[1] and fast[2] <= slow[2] = BUY, the other way = SELL."""
    slow_buffers = buffers_of(MA_CROSS_SLOW) if buffers_of is not None else None
    total = len(bars)
    if slow_buffers is None:
        return np.zeros(total, dtype=np.int8), np.zeros(total, dtype=bool)
    fast, slow = np.asarray(buffers[0], dtype=float), np.asarray(slow_buffers[0], dtype=float)
    fast_before, slow_before = _previous(fast), _previous(slow)
    with np.errstate(invalid="ignore"):
        side = _side((fast > slow) & (fast_before <= slow_before), (fast < slow) & (fast_before >= slow_before))
    return side, _known(fast) & _known(fast_before) & _known(slow) & _known(slow_before)


BAND_UPPER, BAND_LOWER = 1, 2   # the buffers of the bands (indicators.bands: middle, upper, lower, as iBands; CONDITION_BAND_* of ConditionBandTouch.mqh)


def _band_touch(slot, buffers, bars, buffers_of=None):
    """New 2026-11-28 (CConditionBandTouch, Signal Pulse): the close at or below the lower band = BUY, at or above the upper band = SELL (a state)."""
    upper, lower = np.asarray(buffers[BAND_UPPER], dtype=float), np.asarray(buffers[BAND_LOWER], dtype=float)
    close = bars["close"].to_numpy(dtype=float)
    with np.errstate(invalid="ignore"):
        side = _side(close <= lower, close >= upper)
    return side, _known(upper) & _known(lower)


def _level(slot, buffers, bars, buffers_of=None):
    """2026-11-29 (CConditionLevel): buffer 0 below the oversold level of the slot = BUY, above its overbought level = SELL (a state)."""
    value = np.asarray(buffers[0], dtype=float)
    high, low = float(slot.get("level_high") or 0.0), float(slot.get("level_low") or 0.0)
    with np.errstate(invalid="ignore"):
        side = _side(value < low, value > high)
    return side, ~np.isnan(value)


KUMO_SENKOU_A, KUMO_SENKOU_B = 2, 3   # the buffers of the spans (indicators.ichimoku: Tenkan, Kijun, Senkou A, Senkou B, Chikou)


def _kumo_breakout(slot, buffers, bars, buffers_of=None):
    """CSetting_KumoBreakout (02. 16657 Kumo_Breakout_EA: isBuy_Signal / isSell_Signal): the close beyond both Senkou spans, the
    Kumo on the other side; equal values hold none, as the source EA."""
    senkou_a, senkou_b = np.asarray(buffers[KUMO_SENKOU_A], dtype=float), np.asarray(buffers[KUMO_SENKOU_B], dtype=float)
    close = bars["close"].to_numpy(dtype=float)
    with np.errstate(invalid="ignore"):
        side = _side((senkou_a < senkou_b) & (close > senkou_a) & (close > senkou_b),
                     (senkou_a > senkou_b) & (close < senkou_a) & (close < senkou_b))
    return side, _known(senkou_a) & _known(senkou_b)


RULES = {"level": _level, "signal": _signal, "last_fractal": _last_fractal, "close_cross_jaw": _close_cross_jaw, "rising": _rising, "ma_cross": _ma_cross,
         "band_touch": _band_touch, "kumo_breakout": _kumo_breakout}   # Setting_StrategyCondition.rule


def _pivot_pattern(slot, bars, structure_lookback, price_basis_wick):
    """CConditionPivotPattern (CBarControl::PatternEntry): the side of the pattern of the slot at the bar that confirms the swing of its last pivot D
    (CONFIRM, first) or completes the Pivot Point Reversal of D (FOUND, the bar after D; none when the type Pivot Point Reversal is not there, as the EA)."""
    name, params, high_params, low_params, ppr_params = slot["pattern"]
    side = np.zeros(len(bars), dtype=np.int8)
    found = pivot_patterns.founds(name, bars, params, high_params, low_params, ppr_params,
                                  structure_lookback, price_basis_wick) if ppr_params is not None else []
    for i, _, text in found + pivot_patterns.confirms(name, bars, params, high_params, low_params,
                                                       structure_lookback, price_basis_wick):   # CONFIRM last: it wins on its bar
        side[i] = signals.BUY if text == "BUY" else signals.SELL
    return side, np.ones(len(bars), dtype=bool)


# the rules on a slot of Bar information (collection_series): main.build_jobs sets slot["pattern"] = (name, params, Swing High params, Swing Low params,
# Pivot Point Reversal params or None)
SERIES_RULES = {"pivot_pattern": _pivot_pattern}


def _buffers(slot, bars):
    """The buffers of an indicator slot, with its params (the strategy's, else the standard of the table indicators)."""
    name = slot["type_name"]
    _, params = indicators.from_template(name, len(indicators.PARAM_KEYS[name]), slot["params"] or "")
    buffers, _ = indicators.compute(name, bars, params)
    return [np.asarray(b, dtype=float) for b in buffers]


def context(strategy, structure_lookback):
    """The bars before a bar the strategy needs: its indicators warm up, a fractal is looked back FRACTAL_BACK bars, a position opened before the bars judged can still close in them."""
    out = FRACTAL_BACK
    for slot in strategy["slots"]:
        if slot.get("pattern") is not None:
            out = max(out, pivot_patterns.context(slot["pattern"][2], slot["pattern"][3], structure_lookback))
            continue
        keys = indicators.PARAM_KEYS.get(slot["type_name"] or "")
        template = indicators.from_template(slot["type_name"], len(keys), slot["params"] or "") if keys else None
        if template is not None:
            out = max(out, indicators.context(template[1]))
    return out


EVENT_RULES = {"signal", "ma_cross", "close_cross_jaw", "pivot_pattern"}   # 2026-11-29: Events (CConditionJudge::IsEvent), the others are states


def event_tf(strategy, timeframes, tf_seconds):
    """2026-11-29 (Concepts.md, Strategy: the Events of the Objects of its slots, on their tf), as CStrategySetting::EventTimeframe: every slot on a tf of its
    own -> the smallest of them (one list of entries for the symbol, calculated on that tf only); a slot with no tf -> None (every Period its own)."""
    names = {value: name for name, value in timeframes.items()}
    out = None
    for slot in strategy["slots"]:
        if not slot.get("tf_enum"):
            return None
        tf = names.get(int(slot["tf_enum"]))
        if tf is not None and (out is None or tf_seconds(tf) < tf_seconds(out)):
            out = tf
    return out


def _slot_tf(slot, bars, timeframes):
    """New 2026-11-28 (Concepts.md, TF của Slot): the tf (text) of a slot that has its own, other than the tf of the bars; None: the bars of the pair."""
    tf_enum = slot.get("tf_enum")
    if not tf_enum or "tf" not in bars.attrs:
        return None
    names = {value: name for name, value in timeframes.items()}
    tf = names.get(int(tf_enum))
    return tf if tf is not None and tf != bars.attrs["tf"] else None


def _slot_bars(tf, bars, warmup, market_data):
    """The closed bars of the tf of a slot over the bars of the pair (warmup bars before them), the ones closed when the newest bar of the pair closes."""
    seconds = market_data.tf_seconds(tf)
    out = market_data.fetch_closed_bars_since(bars.attrs["symbol"], tf, int(bars["time"].iloc[0]) - warmup * seconds)
    end = int(bars["time"].iloc[-1]) + market_data.tf_seconds(bars.attrs["tf"])
    kept = out[out["time"].astype(np.int64) + seconds <= end].reset_index(drop=True)
    kept.attrs.update(out.attrs)
    return kept


def _align(side, ready, slot_bars, tf, bars, tf_seconds, event=False):
    """The value of a slot on its tf onto the bars of the pair, as CStrategyEngine::Calculate: at each bar of the pair, the newest bar of the slot closed
    when that bar closes (no look-ahead); none yet: not judged. 2026-11-29: an Event (EVENT_RULES) only at the bar of the pair that closes with the bar of
    the slot, once (was: at each bar of the pair while that bar of the slot was the newest: an M5 cross 5 entries on M1); a state holds."""
    closed = bars["time"].to_numpy(dtype=np.int64) + tf_seconds(bars.attrs["tf"])
    slot_closed = slot_bars["time"].to_numpy(dtype=np.int64) + tf_seconds(tf)
    j = np.searchsorted(slot_closed, closed, side="right") - 1
    there = j >= 0
    out_side, out_ready = np.zeros(len(bars), dtype=np.int8), np.zeros(len(bars), dtype=bool)
    out_side[there], out_ready[there] = side[j[there]], ready[j[there]]
    if event:
        out_side[there & (slot_closed[np.maximum(j, 0)] != closed)] = signals.NONE
    return out_side, out_ready


def calculate(strategy, bars, since=0, until=None, *, market_data: IMarketDataRepository, timeframes, structure_lookback, price_basis_wick):
    """The entries and exits on the bars, a list of (bar time, "entry" or "exit", "BUY" or "SELL": the side opened or closed), of the bars with
    since < time (< until when it is given). The bars are closed: the newest one is shift 1. Change 2026-11-28: a slot with its own tf is judged on the
    bars of its tf, then aligned to the bars of the pair (_align). Was: every slot on the bars of the pair (Python AGENTS.md, Việc chưa làm)."""
    _t0 = time.perf_counter()   # MY DEBUG: temporary segment timing, remove after measuring
    slots = {slot["slot"]: slot for slot in strategy["slots"]}
    total = len(bars)
    buffers, rows, own = {}, [], {}
    warmup = context(strategy, structure_lookback)

    def bars_of(name):
        """(the bars a slot is judged on, its tf or None: the bars of the pair)."""
        if name not in own:
            tf = _slot_tf(slots[name], bars, timeframes)
            own[name] = (_slot_bars(tf, bars, warmup, market_data), tf) if tf else (bars, None)
        return own[name]

    def judged(name, side, ready, rule_name):
        slot_bars, tf = bars_of(name)
        return _align(side, ready, slot_bars, tf, bars, market_data.tf_seconds, rule_name in EVENT_RULES) if tf else (side, ready)

    def buffers_of(name, on=None):
        """The buffers of another slot of the strategy (a rule on two slots, as ma_cross) on the bars of the row, None when it has none."""
        other = slots.get(name)
        if other is None or other["type_name"] is None:
            return None
        return _buffers(other, on if on is not None else bars)

    for row in strategy["conditions"]:
        rule, slot = RULES.get(row["rule"]), slots.get(row["slot"])
        series_rule = SERIES_RULES.get(row["rule"])
        if series_rule is not None and slot is not None and slot.get("pattern") is not None:
            side, ready = _pivot_pattern(slot, bars_of(row["slot"])[0], structure_lookback, price_basis_wick)
            rows.append((row, *judged(row["slot"], side, ready, row["rule"])))
            continue
        if rule is None or slot is None or slot["type_name"] is None:
            key = (strategy["name"], row["rule"], row["slot"])
            if key not in _not_known:
                _not_known.add(key)
                print(f"{strategy['name']}: no rule {row['rule']} of the slot {row['slot']}: the row never holds")
            rows.append((row, np.zeros(total, dtype=np.int8), np.ones(total, dtype=bool)))
            continue
        slot_bars = bars_of(row["slot"])[0]
        if row["slot"] not in buffers:
            buffers[row["slot"]] = _buffers(slot, slot_bars)
        side, ready = rule(slot, buffers[row["slot"]], slot_bars, lambda name, on=slot_bars: buffers_of(name, on))
        rows.append((row, *judged(row["slot"], side, ready, row["rule"])))
    want = {"BUY": signals.BUY, "SELL": signals.SELL}

    def holds(role, side_text):
        """2026-11-30: every row of (role, side) holds, on every bar at once (numpy). Was: built and checked again at each bar (11612 calls, 43 of 122 ms of a pair)."""
        mine = [side for row, side, _ in rows if row["role"] == role and row["signal_direction"] == side_text]
        if not mine:
            return [False] * total
        return np.logical_and.reduce([side == want[side_text] for side in mine]).tolist()

    _t1 = time.perf_counter()   # MY DEBUG
    ready = (np.logical_and.reduce([r for _, _, r in rows]) if rows else np.zeros(total, dtype=bool)).tolist()
    entry_buy, entry_sell, exit_sell, exit_buy = holds("entry", "BUY"), holds("entry", "SELL"), holds("exit", "SELL"), holds("exit", "BUY")
    _t2 = time.perf_counter()   # MY DEBUG
    times = bars["time"].to_numpy().tolist()
    buys = sells = 0   # the entries open (an exit closes every one of its side): the walk starts at the oldest bar of the context for it
    out = []
    for i in range(total):
        if not ready[i]:
            continue   # a value not there: the bar is not judged (CStrategyEngine::Calculate returns WRONG_VALUE)
        moves = []
        if entry_buy[i]:
            moves.append(("entry", "BUY"))
            buys += 1
        elif entry_sell[i]:
            moves.append(("entry", "SELL"))
            sells += 1
        if buys and exit_sell[i]:
            moves.append(("exit", "BUY"))
            buys = 0
        elif sells and exit_buy[i]:
            moves.append(("exit", "SELL"))
            sells = 0
        if moves and times[i] > since and (until is None or times[i] < until):
            out += [(int(times[i]), role, side) for role, side in moves]
    _t3 = time.perf_counter()   # MY DEBUG
    with open("D:/MT5-Dev/Library/Python_segments.txt", "a", encoding="utf-8") as f:   # MY DEBUG: remove after measuring
        f.write(f"{strategy['name']} total {len(bars)} bars: rules {(_t1-_t0)*1000:.1f} ms, holds+ready {(_t2-_t1)*1000:.1f} ms, judge loop {(_t3-_t2)*1000:.1f} ms"+chr(10))
    return out
