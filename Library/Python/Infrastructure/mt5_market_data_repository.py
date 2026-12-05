"""MT5-backed market data repository implementing the domain calculation port."""
from typing import Callable, ContextManager, Tuple, TypeVar

import numpy as np
import pandas as pd

from Domain.ports import IMarketDataRepository
from Infrastructure import mt5_gateway

T = TypeVar("T")


class MT5MarketDataRepository(IMarketDataRepository):
    def __init__(self, terminal_lock: ContextManager[object] | None = None):
        self._terminal_lock = terminal_lock

    def _call(self, operation: Callable[[], T]) -> T:
        if self._terminal_lock is None:
            return operation()
        with self._terminal_lock:
            return operation()

    def tf_seconds(self, tf_text: str) -> int:
        return mt5_gateway.tf_seconds(tf_text)

    def fetch_closed_bars(self, symbol: str, tf_text: str, count: int = 0) -> pd.DataFrame:
        return self._call(lambda: mt5_gateway.fetch_closed_bars(symbol, tf_text, count))

    def fetch_last_closed_time(self, symbol: str, tf_text: str) -> int | None:
        return self._call(lambda: mt5_gateway.fetch_last_closed_time(symbol, tf_text))

    def fetch_closed_bars_since(self, symbol: str, tf_text: str, from_time: int) -> pd.DataFrame:
        return self._call(lambda: mt5_gateway.fetch_closed_bars_since(symbol, tf_text, from_time))

    def fetch_ticks_range(self, symbol: str, start: int, end: int) -> Tuple[np.ndarray, np.ndarray]:
        return self._call(lambda: mt5_gateway.fetch_ticks_range(symbol, start, end))

    def fetch_first_tick_time(self, symbol: str, start: int) -> int | None:
        return self._call(lambda: mt5_gateway.fetch_first_tick_time(symbol, start))
