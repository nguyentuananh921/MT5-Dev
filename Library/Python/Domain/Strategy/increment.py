"""Increment of the Profitunity strategy, as the EA keeps its indicators on RAM: a new bar is judged from the state the bars before it left
(Domain/indicators.py Profitunity), not by calculating the whole window again. The same rules as engine.calculate (last_fractal, close_cross_jaw,
rising, signal), the same entry and exit walk (buys / sells open), but one bar at a time. A strategy that is not Profitunity (another rule, a slot
with its own tf, a pattern, two slots of one type) keeps engine.calculate: supported() says which.
Tests: tests/test_increment.py (the same moves as engine.calculate on random bars)."""
import numpy as np

from Domain import indicators
import signals
from Domain.Strategy import engine

RULE_SLOT = {"last_fractal": "FRACTALS", "close_cross_jaw": "ALLIGATOR", "rising": "AC", "signal": "AO"}   # rule -> the type of its slot


def supported(strategy):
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


class Judge:
    """The state of one strategy on one pair. feed(bars) judges the bars newer than the ones fed before; the first call feeds the whole window (its warm-up)."""

    def __init__(self, strategy):
        self.strategy = strategy
        self.rows = strategy["conditions"]
        alligator = next((s for s in strategy["slots"] if s["type_name"] == "ALLIGATOR"), None)
        params = indicators.from_template("ALLIGATOR", len(indicators.PARAM_KEYS["ALLIGATOR"]), alligator["params"] or "")[1] if alligator else None
        self.ind = indicators.Profitunity(params or {})
        self.rules = {row["rule"] for row in self.rows}
        self.last_time = None
        self.k = 0                       # bars fed
        self.prev_close = self.prev_jaw = self.prev_ac = self.prev_ao = np.nan
        self.prev_direction = signals.NONE
        self.last_cand, self.last_cand_at = signals.NONE, -1
        self.buys = self.sells = 0
        self.moves = []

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
            direction = signals.NONE
            if ao > 0 and self.prev_ao <= 0:
                direction = signals.BUY
            elif ao < 0 and self.prev_ao >= 0:
                direction = signals.SELL
            side = direction if direction != signals.NONE and direction != self.prev_direction and k > 0 else signals.NONE
            self.prev_direction = direction
            out["signal"] = (side, True)
        self.prev_close, self.prev_jaw, self.prev_ac, self.prev_ao = close, jaw, ac, ao
        return out

    def _judge(self, values, time):
        """The walk of engine.calculate on one bar: entries, then exits of the other side."""
        if not all(ready for _, ready in values.values()):
            return []
        want = {"BUY": signals.BUY, "SELL": signals.SELL}

        def holds(role, side_text):
            mine = [values[row["rule"]][0] == want[side_text] for row in self.rows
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
            self.moves += self._judge(self._side_values(close[i], high[i], low[i]), int(times[i]))
        if len(times):
            self.last_time = int(times[-1])

    def found(self, role, since=0, until=None):
        """The moves of one role with since < time (< until), as the job's calculate returns them: (bar_time, side)."""
        return [(time, side) for time, found_role, side in self.moves if found_role == role and time > since and (until is None or time < until)]
