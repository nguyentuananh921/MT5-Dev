"""Bar calculation coordination shared by the Current, Live, and History workers."""
from typing import Callable

from Application.ports import ICalculationCatalog
from Domain.ports import IMarketDataRepository


class Round:
    """Fetch each symbol/timeframe bar window at most once in a worker pass."""
    def __init__(
        self,
        catalog: ICalculationCatalog,
        market_data: IMarketDataRepository,
        timed: Callable,
    ):
        self.db = catalog
        self.market_data = market_data
        self.timed = timed
        self.cache = {}
        self.closed = {}
        self.library = catalog.library_pairs()

    def bars(self, pair, count):
        key = (pair[0], pair[1], count)
        if key not in self.cache:
            with self.timed("terminal"):
                self.cache[key] = self.market_data.fetch_closed_bars(pair[0], pair[2], count)
        return self.cache[key]

    def last_closed(self, pair):
        """Return the newest closed bar time, querying the terminal once per pass."""
        key = (pair[0], pair[1])
        if key not in self.closed:
            with self.timed("terminal"):
                self.closed[key] = self.market_data.fetch_last_closed_time(pair[0], pair[2])
        return self.closed[key]


def bars_needed(rnd: Round, pair, jobs, limit: int) -> int:
    """Calculate the window after the oldest synced bar plus each job's context."""
    states = [rnd.db.state(job.source, pair[0], pair[1]) for job in jobs]
    if not jobs or any(state is None for state in states):
        return limit
    last_closed = rnd.last_closed(pair)
    if last_closed is None:
        return limit
    new = max(0, int((last_closed - min(state[0] for state in states)) //
                     rnd.market_data.tf_seconds(pair[2]))) + 1
    return min(limit, new) + max(job.context + job.right for job in jobs)
