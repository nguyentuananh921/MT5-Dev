"""Incremental indicators: each one takes the bars one at a time and keeps only its state, as the EA keeps its indicators on RAM
(a new bar costs its own calculation, not the whole window). Each one gives the same values as its full-window function in indicators.py
(tests/test_increment.py, tests/test_tick_judge.py). The strategies (Domain/Strategy/increment.py) judge the rules on these values; this module does not know the rules."""
from collections import deque

import numpy as np


class Bands:
    """BANDS (talib.BBANDS, population deviation): (middle, upper, lower) of the last `period` values, NaN until the window is full.
    Keeps the sums of the window (sum, sum of squares) so that peek does not add the window up again."""

    def __init__(self, period, deviation):
        self.period, self.deviation = int(period), float(deviation)
        self.window = deque(maxlen=self.period)
        self.total = self.squares = 0.0

    def push(self, x):
        self.window.append(x)
        self.total = sum(self.window)   # added again per closed bar (not per tick): no drift over the bars
        self.squares = sum(v * v for v in self.window)
        if len(self.window) < self.period:
            return np.nan, np.nan, np.nan
        middle = self.total / self.period
        spread = self.deviation * np.sqrt(max(self.squares / self.period - middle * middle, 0.0))
        return middle, middle + spread, middle - spread

    def peek(self, bid):
        """The bands if the forming bar closed at bid: the last period-1 closed bars and bid (state unchanged); NaN until they are there."""
        n = self.period
        if len(self.window) < n - 1:
            return np.nan, np.nan, np.nan
        total, squares = self.total + bid, self.squares + bid * bid
        if len(self.window) == n:   # the window is full: its oldest bar is left out, as period-1 bars + bid
            old = self.window[0]
            total, squares = total - old, squares - old * old
        middle = total / n
        spread = self.deviation * np.sqrt(max(squares / n - middle * middle, 0.0))
        return middle, middle + spread, middle - spread


class StochK:
    """STOCHASTIC %K (the main line, buffer 0) with close as both high and low (CLOSE/CLOSE): NaN until the sums of `slowing` are full, as indicators.stochastic."""

    def __init__(self, k_period, slowing):
        self.k_period, self.slowing = int(k_period), int(slowing)
        self.closes = deque(maxlen=self.k_period)
        self.below = deque(maxlen=self.slowing)
        self.spread = deque(maxlen=self.slowing)
        self.below_sum = self.spread_sum = 0.0

    def push(self, close):
        self.closes.append(close)
        if len(self.closes) < self.k_period:
            return np.nan
        low, high = min(self.closes), max(self.closes)
        self.below.append(close - low)
        self.spread.append(high - low)
        self.below_sum, self.spread_sum = sum(self.below), sum(self.spread)   # per closed bar, not per tick: no drift
        if len(self.below) < self.slowing:
            return np.nan
        return self.below_sum / self.spread_sum * 100 if self.spread_sum > 0 else 100.0

    def peek(self, bid):
        """%K if the forming bar closed at bid (its close is the newest of the window): the last k-1 closed bars and bid; the state is unchanged. NaN until full."""
        if len(self.closes) < self.k_period - 1 or len(self.below) < self.slowing - 1:
            return np.nan
        window = list(self.closes)[len(self.closes) - (self.k_period - 1):] + [bid]
        low, high = min(window), max(window)
        below, spread = self.below_sum + (bid - low), self.spread_sum + (high - low)
        if len(self.below) == self.slowing:   # the oldest entry of the slowing is left out, as slowing-1 entries + bar 0
            below, spread = below - self.below[0], spread - self.spread[0]
        return below / spread * 100 if spread > 0 else 100.0


class Sma:
    """SMA of the last `period` values: NaN until the window is full (talib.SMA, as indicators.sma)."""

    def __init__(self, period):
        self.period = int(period)
        self.window = deque(maxlen=self.period)

    def push(self, x):
        self.window.append(x)   # the sum of the window itself, not a running total (no drift over the bars)
        return sum(self.window) / self.period if len(self.window) == self.period else np.nan


class Smma:
    """SMMA: the seed is the mean of the first `period` values, then (prev*(period-1)+x)/period. Keeps only the seed window."""

    def __init__(self, period):
        self.period = period
        self.seed = []
        self.last = np.nan

    def push(self, x):
        if len(self.seed) < self.period:
            self.seed.append(x)
            if len(self.seed) == self.period:
                self.last = sum(self.seed) / self.period
            return self.last
        self.last = (self.last * (self.period - 1) + x) / self.period
        return self.last


class Shifted:
    """The MT5 shift: the value shown at bar i is the raw value of bar i - shift."""

    def __init__(self, shift):
        self.shift = int(float(shift))
        self.history = deque([np.nan] * (self.shift + 1), maxlen=self.shift + 1)

    def push(self, raw):
        self.history.append(raw)
        return self.history[0]


class Awesome:
    """AO = SMA5 - SMA34 of the median price (h+l)/2; AC = AO - SMA5 of AO. NaN until the windows are full (as indicators.awesome / accelerator)."""

    def __init__(self):
        self.median = deque(maxlen=34)
        self.ao_valid = deque(maxlen=5)

    def push(self, high, low):
        """One closed bar. Returns (ao, ac) of this bar."""
        self.median.append((high + low) / 2)
        if len(self.median) == 34:
            values = np.fromiter(self.median, dtype=float)
            ao = values[-5:].mean() - values.mean()
        else:
            ao = np.nan
        ac = np.nan
        if not np.isnan(ao):
            self.ao_valid.append(ao)
            if len(self.ao_valid) == 5:
                ac = ao - np.mean(self.ao_valid)
        return ao, ac


class Ichimoku:
    """Tenkan, Kijun (the middle of the highest high and the lowest low over the period), Senkou A = (Tenkan + Kijun) / 2 and Senkou B,
    both shown kijun bars ahead (MT5 shift, as indicators.ichimoku). Chikou is not kept: no rule of a strategy reads it."""

    def __init__(self, tenkan, kijun, senkou_b):
        self.tenkan_n, self.kijun_n, self.senkou_n = int(tenkan), int(kijun), int(senkou_b)
        self.highs, self.lows = deque(maxlen=max(self.tenkan_n, self.kijun_n, self.senkou_n)), deque(maxlen=max(self.tenkan_n, self.kijun_n, self.senkou_n))
        self.span_a = Shifted(self.kijun_n)
        self.span_b = Shifted(self.kijun_n)

    def _middle(self, period):
        if len(self.highs) < period:
            return np.nan
        highs = list(self.highs)[-period:]
        lows = list(self.lows)[-period:]
        return (max(highs) + min(lows)) / 2

    def push(self, high, low):
        """One closed bar. Returns (tenkan, kijun, senkou_a, senkou_b) of this bar (the spans shown kijun bars ahead)."""
        self.highs.append(high)
        self.lows.append(low)
        tenkan, kijun = self._middle(self.tenkan_n), self._middle(self.kijun_n)
        senkou_a = self.span_a.push((tenkan + kijun) / 2)
        senkou_b = self.span_b.push(self._middle(self.senkou_n))
        return tenkan, kijun, senkou_a, senkou_b


class Profitunity:
    """Median price (h+l)/2 -> AO (SMA5 - SMA34) -> AC (AO - SMA5 of AO); Alligator jaw/teeth/lips; fractals of the newest bars."""

    def __init__(self, alligator):
        # alligator: {"jaw_period","jaw_shift","teeth_period",...} as the setting gives them (applied PRICE_MEDIAN, SMMA)
        self.awesome = Awesome()
        self.high = deque(maxlen=5)
        self.low = deque(maxlen=5)
        self.jaw = Smma(int(alligator["jaw_period"]))
        self.teeth = Smma(int(alligator["teeth_period"]))
        self.lips = Smma(int(alligator["lips_period"]))
        self.jaw_shift = Shifted(alligator["jaw_shift"])
        self.teeth_shift = Shifted(alligator["teeth_shift"])
        self.lips_shift = Shifted(alligator["lips_shift"])
        self.count = 0
        self.ao = np.nan
        self.ac = np.nan
        self.fractal_upper = []   # per middle bar, NaN if none
        self.fractal_lower = []

    def push(self, high, low):
        """One new closed bar. Returns (ao, ac, jaw, teeth, lips) of this bar; fractals of the middle bar two bars back go to the lists."""
        self.count += 1
        median = (high + low) / 2
        self.high.append(high)
        self.low.append(low)
        self.ao, self.ac = self.awesome.push(high, low)
        jaw = self.jaw_shift.push(self.jaw.push(median))
        teeth = self.teeth_shift.push(self.teeth.push(median))
        lips = self.lips_shift.push(self.lips.push(median))
        self._fractal()
        return self.ao, self.ac, jaw, teeth, lips

    def _fractal(self):
        # the middle bar two back is decided by the newest bar (MT5: >= with the older side, > with the newer side)
        if len(self.high) < 5:
            self.fractal_upper.append(np.nan)
            self.fractal_lower.append(np.nan)
            return
        h, l = list(self.high), list(self.low)
        h0, h1, h2, h3, h4 = h
        l0, l1, l2, l3, l4 = l
        upper = h2 if (h2 > h3 and h2 > h4 and h2 >= h1 and h2 >= h0) else np.nan
        lower = l2 if (l2 < l3 and l2 < l4 and l2 <= l1 and l2 <= l0) else np.nan
        self.fractal_upper.append(upper)
        self.fractal_lower.append(lower)


def middle_aligned(decided_at_bar, n):
    """The list is written at the newest bar; a fractal belongs to the middle bar two back: index m is the decision of bar m + 2."""
    out = np.full(n, np.nan)
    values = np.asarray(decided_at_bar, dtype=float)
    out[: len(values) - 2] = values[2:]
    return out
