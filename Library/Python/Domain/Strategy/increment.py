"""Increment of the Profitunity strategy, as the EA keeps its indicators on RAM: a new bar is judged from the state the bars before it left
(Domain/indicators.py Profitunity), not by calculating the whole window again. The same rules as engine.calculate (last_fractal, close_cross_jaw,
rising, signal), the same entry and exit walk (buys / sells open), but one bar at a time. A strategy that is not Profitunity (another rule, a slot
with its own tf, a pattern, two slots of one type) keeps engine.calculate: supported() says which.
The indicators themselves are in Domain/indicators_increment.py (this module only judges the rules on them).
Tests: tests/test_increment.py (the same moves as engine.calculate on random bars)."""
import numpy as np

from Domain import indicators, indicators_increment as inc
import signals
from Domain.Strategy import engine

RULE_SLOT = {"last_fractal": "FRACTALS", "close_cross_jaw": "ALLIGATOR", "rising": "AC", "signal": "AO"}   # rule -> the type of its slot


def supported(strategy, timeframes=None, market_data=None):
    """True when the strategy has an increment judge (make): Profitunity, MA Crossover, Signal Pulse."""
    return make(strategy, timeframes, market_data) is not None


def make(strategy, timeframes=None, market_data=None):
    """The increment judge of the strategy, None when engine.calculate keeps it (the one place that picks the judge)."""
    if profitunity_supported(strategy):
        return Judge(strategy)
    if kumo_supported(strategy):
        return KumoJudge(strategy)
    if ma_cross_supported(strategy):
        return MaCrossJudge(strategy)
    if signal_pulse_supported(strategy) and timeframes is not None:
        return SignalPulseJudge(strategy, timeframes, market_data)
    return None


def ma_cross_supported(strategy):
    """True when every condition is ma_cross, on the two slots of SMA on the close (no shift, no own tf, no pattern): FastMA and SlowMA."""
    slots = {slot["slot"]: slot for slot in strategy["slots"]}
    if not strategy["conditions"] or any(row["rule"] != "ma_cross" for row in strategy["conditions"]):
        return False
    if set(slots) != {"FastMA", engine.MA_CROSS_SLOW} or any(slot.get("pattern") is not None or slot.get("tf_enum") for slot in slots.values()):
        return False
    for slot in slots.values():
        if slot["type_name"] != "MA":
            return False
        _, params = indicators.from_template("MA", len(indicators.PARAM_KEYS["MA"]), slot["params"] or "")
        if params["shift"] not in ("0", "") or params["method"].upper() != "SMA" or params["applied"].replace("PRICE_", "").upper() != "CLOSE":
            return False
    return True


def signal_pulse_supported(strategy):
    """True when every condition is band_touch on a BANDS slot or level on a STOCHASTIC slot, each slot with its own tf and no pattern."""
    slots = {slot["slot"]: slot for slot in strategy["slots"]}
    if not strategy["conditions"]:
        return False
    for row in strategy["conditions"]:
        slot = slots.get(row["slot"])
        want = {"band_touch": "BANDS", "level": "STOCHASTIC"}.get(row["rule"])
        if slot is None or want is None or slot["type_name"] != want or slot.get("pattern") is not None or not slot.get("tf_enum"):
            return False
    return True


def kumo_supported(strategy):
    """True when the strategy is Kumo Breakout's form: kumo_breakout on the ICHIMOKU slot and signal on the AO slot, no tf of its own, no pattern."""
    types = {slot["slot"]: slot["type_name"] for slot in strategy["slots"]}
    if not strategy["conditions"] or set(types.values()) != {"AO", "ICHIMOKU"} or len(types) != 2:
        return False
    for slot in strategy["slots"]:
        if slot.get("pattern") is not None or slot.get("tf_enum"):
            return False
    return all(RULE_SLOT_KUMO.get(row["rule"]) == types.get(row["slot"]) for row in strategy["conditions"])


RULE_SLOT_KUMO = {"kumo_breakout": "ICHIMOKU", "signal": "AO"}


def profitunity_supported(strategy):
    """True when every condition is one of RULE_SLOT on a slot of its type (one slot per type, no own tf, no pattern) and the alligator is SMMA on the median."""
    slots = {slot["slot"]: slot for slot in strategy["slots"]}
    types = [slot["type_name"] for slot in strategy["slots"]]
    if not strategy["conditions"] or len(set(types)) != len(types):
        return False
    for row in strategy["conditions"]:
        slot = slots.get(row["slot"])
        if slot is None or RULE_SLOT.get(row["rule"]) != slot["type_name"] or slot.get("pattern") is not None or slot.get("tf_enum"):
            return False
    for slot in strategy["slots"]:
        if slot["type_name"] == "ALLIGATOR":
            template = indicators.from_template(slot["type_name"], len(indicators.PARAM_KEYS[slot["type_name"]]), slot["params"] or "")
            if template is None or template[1]["applied"].replace("PRICE_", "") != "MEDIAN" or template[1]["method"] != "SMMA":
                return False
    return True


def _known(value):
    """A value there: not NaN and not 0 (engine._known)."""
    return not np.isnan(value) and value != 0.0


class Walk:
    """The state of one strategy on one pair. feed(bars) judges the bars newer than the ones fed before; the first call feeds the whole window (its warm-up).
    The walk of engine.calculate (entries, exits, buys and sells open) is here; a judge gives the side of each rule of a bar (_side_values)."""

    def __init__(self, strategy):
        self.strategy = strategy
        self.rows = strategy["conditions"]
        self.last_time = None
        self.buys = self.sells = 0
        self.skip_until = None   # bars up to this time only warm the indicators (their moves are saved already)
        self.moves = []

    def restore(self, buys, sells, since):
        """The state of the saved results at since: the open buys and sells. The bars up to since feed the indicators, their moves are not judged again."""
        self.buys, self.sells, self.skip_until = buys, sells, since

    def _key(self, row):
        """The key of the row's side in the values of a bar (the rule; a judge with several slots of one rule uses (slot, rule))."""
        return row["rule"]

    def _judge(self, values, time):
        """The walk of engine.calculate on one bar: entries, then exits of the other side."""
        if not all(ready for _, ready in values.values()):
            return []
        want = {"BUY": signals.BUY, "SELL": signals.SELL}

        def holds(role, side_text):
            mine = [values[self._key(row)][0] == want[side_text] for row in self.rows
                    if row["role"] == role and row["signal_direction"] == side_text]
            return bool(mine) and all(mine)

        moves = []
        if holds("entry", "BUY"):
            moves.append(("entry", "BUY"))
            self.buys += 1
        elif holds("entry", "SELL"):
            moves.append(("entry", "SELL"))
            self.sells += 1
        if self.buys and holds("exit", "SELL"):
            moves.append(("exit", "BUY"))
            self.buys = 0
        elif self.sells and holds("exit", "BUY"):
            moves.append(("exit", "SELL"))
            self.sells = 0
        return [(time, role, side) for role, side in moves]

    def feed(self, bars):
        """Judge the bars newer than the ones fed before (a gap or the first call: the whole window). Keeps the moves (time, role, side)."""
        times = bars["time"].to_numpy(dtype=np.int64)
        start = 0
        if self.last_time is not None:
            if times[0] > self.last_time:   # a gap: the window does not reach the bar fed last, it is a new warm-up
                self.__init__(self.strategy)
            else:
                start = int(np.searchsorted(times, self.last_time, side="right"))
        close, high, low = bars["close"].to_numpy(dtype=float), bars["high"].to_numpy(dtype=float), bars["low"].to_numpy(dtype=float)
        for i in range(start, len(times)):
            values = self._side_values(close[i], high[i], low[i])
            if self.skip_until is None or times[i] > self.skip_until:
                self.moves += self._judge(values, int(times[i]))
        if len(times):
            self.last_time = int(times[-1])

    def found(self, role, since=0, until=None):
        """The moves of one role with since < time (< until), as the job's calculate returns them: (bar_time, side)."""
        return [(time, side) for time, found_role, side in self.moves if found_role == role and time > since and (until is None or time < until)]


class MaCrossJudge(Walk):
    """MA Crossover: ma_cross on the fast and the slow SMA (FixedMACrossover_Part7), each SMA kept as its window (indicators_increment.Sma)."""

    def __init__(self, strategy):
        super().__init__(strategy)
        slots = {slot["slot"]: slot for slot in strategy["slots"]}
        self.fast = inc.Sma(self._period(slots["FastMA"]))
        self.slow = inc.Sma(self._period(slots[engine.MA_CROSS_SLOW]))
        self.prev_fast = self.prev_slow = np.nan

    @staticmethod
    def _period(slot):
        return int(indicators.from_template("MA", len(indicators.PARAM_KEYS["MA"]), slot["params"] or "")[1]["period"])

    def _side_values(self, close, high, low):
        fast, slow = self.fast.push(close), self.slow.push(close)
        before_fast, before_slow = self.prev_fast, self.prev_slow
        self.prev_fast, self.prev_slow = fast, slow
        side = signals.NONE
        if fast > slow and before_fast <= before_slow:
            side = signals.BUY
        elif fast < slow and before_fast >= before_slow:
            side = signals.SELL
        ready = all(_known(v) for v in (fast, before_fast, slow, before_slow))
        return {"ma_cross": (side, ready)}


class SignalPulseJudge(Walk):
    """Signal Pulse: band_touch (BANDS) and level (STOCHASTIC %K), each slot on its own tf. A slot's indicator is fed its closed bars that are new (kept by time),
    then the slot values go onto the bars of the pair with engine._align (no look-ahead): the same judge as engine.calculate. Both rules are states."""

    def __init__(self, strategy, timeframes, market_data):
        super().__init__(strategy)
        self.timeframes, self.market = timeframes, market_data
        self.slots = {slot["slot"]: slot for slot in strategy["slots"]}
        self.ind, self.seen, self.fed = {}, {}, {}
        for name, slot in self.slots.items():
            kind = slot["type_name"]
            params = indicators.from_template(kind, len(indicators.PARAM_KEYS[kind]), slot["params"] or "")[1]
            self.ind[name] = inc.Bands(params["period"], params["deviation"]) if kind == "BANDS" else inc.StochK(params["k"], params["slowing"])
            self.seen[name], self.fed[name] = {}, None

    def _key(self, row):
        return (row["slot"], row["rule"])

    def _slot_values(self, name, slot_bars):
        """(side, ready) of each closed bar of the slot in slot_bars, feeding its indicator only with the bars not fed yet."""
        slot, ind, seen = self.slots[name], self.ind[name], self.seen[name]
        high_level, low_level = float(slot.get("level_high") or 0.0), float(slot.get("level_low") or 0.0)
        for t, close in zip(slot_bars["time"].to_numpy(dtype=np.int64), slot_bars["close"].to_numpy(dtype=float)):
            if self.fed[name] is not None and t <= self.fed[name]:
                continue
            self.fed[name] = int(t)
            if slot["type_name"] == "BANDS":
                _, upper, lower = ind.push(close)
                side = signals.BUY if close <= lower else signals.SELL if close >= upper else signals.NONE
                seen[int(t)] = (side, not np.isnan(upper) and not np.isnan(lower))
            else:
                value = ind.push(close)
                side = signals.BUY if value < low_level else signals.SELL if value > high_level else signals.NONE
                seen[int(t)] = (side, not np.isnan(value))
        times = slot_bars["time"].to_numpy(dtype=np.int64)
        return np.array([seen[int(t)][0] for t in times], dtype=np.int8), np.array([seen[int(t)][1] for t in times], dtype=bool)

    def feed(self, bars):
        """Judges the bars of the pair newer than the ones fed before. A gap (the window does not reach the last bar fed): a new warm-up."""
        from Domain.Strategy import engine   # the slots as engine.calculate takes them: tf, bars, alignment
        times = bars["time"].to_numpy(dtype=np.int64)
        if self.last_time is not None and times[0] > self.last_time:
            self.__init__(self.strategy, self.timeframes, self.market)
        start = 0 if self.last_time is None else int(np.searchsorted(times, self.last_time, side="right"))
        if start >= len(times):
            return
        warmup = engine.context(self.strategy, 10)
        aligned = {}
        for name, slot in self.slots.items():
            tf = engine._slot_tf(slot, bars, self.timeframes)   # None: the slot is on the tf of the pair (engine: the bars of the pair)
            slot_bars = engine._slot_bars(tf, bars, warmup, self.market) if tf else bars
            tf = tf or bars.attrs["tf"]
            side, ready = self._slot_values(name, slot_bars)
            aligned[name] = engine._align(side, ready, slot_bars, tf, bars, self.market.tf_seconds, False)
        for i in range(start, len(times)):
            values = {self._key(row): (aligned[row["slot"]][0][i], bool(aligned[row["slot"]][1][i])) for row in self.rows}
            if self.skip_until is None or times[i] > self.skip_until:
                self.moves += self._judge(values, int(times[i]))
        self.last_time = int(times[-1])


def ao_signal(ao, prev_ao, prev_direction, k):
    """The rule signal of AO (zero cross, a flip of the direction; the first bar no flip): (side, direction of this bar)."""
    direction = signals.NONE
    if ao > 0 and prev_ao <= 0:
        direction = signals.BUY
    elif ao < 0 and prev_ao >= 0:
        direction = signals.SELL
    side = direction if direction != signals.NONE and direction != prev_direction and k > 0 else signals.NONE
    return side, direction


class KumoJudge(Walk):
    """Kumo Breakout: kumo_breakout (the close beyond both Senkou spans of Ichimoku, the Kumo on the other side: a state) and signal (AO).
    Ichimoku and Awesome as their increment classes; the walk as Profitunity's."""

    def __init__(self, strategy):
        super().__init__(strategy)
        slots = {slot["slot"]: slot for slot in strategy["slots"]}
        tenkan, kijun, senkou = indicators.from_template("ICHIMOKU", 3, slots["Ichimoku"]["params"] or "")[1].values()
        self.ichimoku = inc.Ichimoku(tenkan, kijun, senkou)
        self.awesome = inc.Awesome()
        self.rules = {row["rule"] for row in self.rows}
        self.k = 0
        self.prev_ao = np.nan
        self.prev_direction = signals.NONE

    def _side_values(self, close, high, low):
        k = self.k
        self.k += 1
        _, _, span_a, span_b = self.ichimoku.push(high, low)
        ao, _ = self.awesome.push(high, low)
        out = {}
        if "kumo_breakout" in self.rules:
            with np.errstate(invalid="ignore"):
                buy = span_a < span_b and close > span_a and close > span_b
                sell = span_a > span_b and close < span_a and close < span_b
            side = signals.BUY if buy else signals.SELL if sell else signals.NONE
            out["kumo_breakout"] = (side, _known(span_a) and _known(span_b))
        if "signal" in self.rules:
            side, self.prev_direction = ao_signal(ao, self.prev_ao, self.prev_direction, k)
            out["signal"] = (side, True)
        self.prev_ao = ao
        return out


class Judge(Walk):
    """The state of one Profitunity on one pair: its indicators (Domain/indicators_increment.Profitunity) and the rules of its conditions."""

    def __init__(self, strategy):
        super().__init__(strategy)
        alligator = next((s for s in strategy["slots"] if s["type_name"] == "ALLIGATOR"), None)
        params = indicators.from_template("ALLIGATOR", len(indicators.PARAM_KEYS["ALLIGATOR"]), alligator["params"] or "")[1] if alligator else None
        self.ind = inc.Profitunity(params or {})
        self.rules = {row["rule"] for row in self.rows}
        self.k = 0                       # bars fed
        self.prev_close = self.prev_jaw = self.prev_ac = self.prev_ao = np.nan
        self.prev_direction = signals.NONE
        self.last_cand, self.last_cand_at = signals.NONE, -1

    def _side_values(self, close, high, low):
        """The side and the ready of each rule on this bar (bar k of the feed)."""
        ao, ac, jaw, _, _ = self.ind.push(high, low)
        k = self.k
        self.k += 1
        out = {}
        if "last_fractal" in self.rules:
            if k >= 2:
                up, down = self.ind.fractal_upper[k], self.ind.fractal_lower[k]   # the middle bar k - 2 is decided now
                middle = k - 2
                if not np.isnan(down) or not np.isnan(up):
                    self.last_cand = signals.BUY if not np.isnan(down) else signals.SELL
                    self.last_cand_at = middle
                fresh = self.last_cand_at >= 0 and middle - self.last_cand_at < engine.FRACTAL_BACK
                out["last_fractal"] = (self.last_cand if fresh else signals.NONE, True)
            else:
                out["last_fractal"] = (signals.NONE, True)
        if "close_cross_jaw" in self.rules:
            side = signals.NONE
            if jaw < close and self.prev_jaw > self.prev_close:
                side = signals.BUY
            elif jaw > close and self.prev_jaw < self.prev_close:
                side = signals.SELL
            out["close_cross_jaw"] = (side, _known(jaw) and _known(self.prev_jaw))
        if "rising" in self.rules:
            side = signals.NONE
            if not np.isnan(ac) and not np.isnan(self.prev_ac):
                side = signals.BUY if ac >= self.prev_ac else signals.SELL
            out["rising"] = (side, not np.isnan(ac) and not np.isnan(self.prev_ac))
        if "signal" in self.rules:
            side, self.prev_direction = ao_signal(ao, self.prev_ao, self.prev_direction, k)
            out["signal"] = (side, True)
        self.prev_close, self.prev_jaw, self.prev_ac, self.prev_ao = close, jaw, ac, ao
        return out


def tick_supported(strategy):
    """True when the bar-0 strategy is a Signal Pulse that TickJudge takes: band_touch on CLOSE, level on CLOSE/CLOSE with SMA (the forms peek covers)."""
    if not signal_pulse_supported(strategy):
        return False
    for slot in strategy["slots"]:
        params = indicators.from_template(slot["type_name"], len(indicators.PARAM_KEYS[slot["type_name"]]), slot["params"] or "")[1]
        if slot["type_name"] == "BANDS" and params["applied"].replace("PRICE_", "").upper() != "CLOSE":
            return False
        if slot["type_name"] == "STOCHASTIC" and (params["field"].upper() != "CLOSE/CLOSE" or params["method"].upper() != "SMA"):
            return False
    return True


class TickJudge:
    """Signal Pulse on bar 0 (tick_engine.calculate, kept as the state of one strategy and one symbol). The closed bars of each slot's tf are pushed
    once, when the bar 0 of that tf moves on; the forming bar takes the bid of each tick (indicators peek). Entry as tick_engine: every entry row holds
    on the tick, and an Event row (smallest tf) has turned to its side at this tick. The ticks must come in order (run: the next step only)."""

    def __init__(self, strategy, symbol, timeframes, market_data):
        self.strategy, self.symbol, self.timeframes, self.market = strategy, symbol, timeframes, market_data
        self.names = {value: name for name, value in timeframes.items()}
        self.slots = {slot["slot"]: slot for slot in strategy["slots"]}
        self.entry = [row for row in strategy["conditions"] if row["role"] == "entry"]
        self.event_tf = engine.event_tf(strategy, timeframes, market_data.tf_seconds)
        self.state = {}
        for name, slot in self.slots.items():
            kind = slot["type_name"]
            p = indicators.from_template(kind, len(indicators.PARAM_KEYS[kind]), slot["params"] or "")[1]
            tf = self.names[int(slot["tf_enum"])]
            ind = inc.Bands(p["period"], p["deviation"]) if kind == "BANDS" else inc.StochK(p["k"], p["slowing"])
            need = int(p["period"]) if kind == "BANDS" else int(p["k"]) + int(p["slowing"])
            self.state[name] = {"tf": tf, "sec": market_data.tf_seconds(tf), "ind": ind, "need": need, "closed": 0, "fed_to": None, "bar0": None,
                                "low": float(slot.get("level_low") or 0.0), "high": float(slot.get("level_high") or 0.0)}
        self.prev = [False] * len(self.entry)
        self.next_start = None
        self.moves = []

    def _push_closed(self, name, bar0):
        """The closed bars of the slot's tf before its bar 0 (open < bar0), the ones not pushed yet (200 bars back at first, as tick_engine)."""
        st = self.state[name]
        from_time = st["fed_to"] + 1 if st["fed_to"] is not None else bar0 - 200 * st["sec"]
        bars = self.market.fetch_closed_bars_since(self.symbol, st["tf"], from_time)
        for t, close in zip(bars["time"].to_numpy(dtype=np.int64), bars["close"].to_numpy(dtype=float)):
            if t >= bar0 or (st["fed_to"] is not None and t <= st["fed_to"]):
                continue
            st["ind"].push(close)
            st["closed"] += 1
            st["fed_to"] = int(t)

    def _sides(self, t, bid):
        """The side (1 BUY, -1 SELL, 0 none) of each entry row on the tick t at bid."""
        for name, st in self.state.items():
            bar0 = (t // st["sec"]) * st["sec"]
            if st["bar0"] != bar0:
                self._push_closed(name, bar0)
                st["bar0"] = bar0
        sides = []
        for row in self.entry:
            st = self.state[row["slot"]]
            value = st["ind"].peek(bid)
            ready = st["closed"] >= st["need"]
            if isinstance(value, tuple):
                _, upper, lower = value
                ok = ready and not np.isnan(upper) and not np.isnan(lower)
                side = 1 if bid <= lower else -1 if bid >= upper else 0
            else:
                ok = ready and not np.isnan(value)
                side = 1 if value < st["low"] else -1 if value > st["high"] else 0
            sides.append(side if ok else 0)
        return sides

    def _tick(self, t, bid, out_from):
        sides = self._sides(t, bid)
        holds, fired, rows = {1: True, -1: True}, {1: False, -1: False}, {1: 0, -1: 0}
        for j, row in enumerate(self.entry):
            want = 1 if row["signal_direction"] == "BUY" else -1
            on = sides[j] == want
            holds[want] &= on
            rows[want] += 1
            if self.slots[row["slot"]]["tf_enum"] and self.names[int(self.slots[row["slot"]]["tf_enum"])] == self.event_tf:
                fired[want] |= on and not self.prev[j]
            self.prev[j] = on
        if t >= out_from:
            for want, name in ((1, "BUY"), (-1, "SELL")):
                if rows[want] and holds[want] and fired[want]:
                    self.moves.append((int(t), name))

    def run(self, start, end):
        """The entries of the ticks start <= time < end. Continues the state when start is the end of the last step; else starts again (a warm-up of 600 s)."""
        if self.next_start is None or start != self.next_start:
            self.__init__(self.strategy, self.symbol, self.timeframes, self.market)
            t, bid = self.market.fetch_ticks_range(self.symbol, start - 600, end)
        else:
            t, bid = self.market.fetch_ticks_range(self.symbol, start, end)
        before = len(self.moves)
        for ti, bi in zip(t, bid):
            self._tick(int(ti), float(bi), start)
        self.next_start = end
        return sorted(set((time, side) for time, side in self.moves[before:] if start <= time < end))   # tick_engine: a set (ticks of one second)


def tick_judge(strategy, symbol, timeframes, market_data):
    """The bar-0 judge of a strategy on a symbol, None when tick_engine keeps it."""
    return TickJudge(strategy, symbol, timeframes, market_data) if tick_supported(strategy) else None
