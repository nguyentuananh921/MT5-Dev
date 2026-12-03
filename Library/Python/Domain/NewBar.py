"""NewBar source object: closed-bar contract shared with CNewBarObj."""

import data


class NewBar:
    def __init__(self, symbol, timeframe):
        self.symbol = symbol
        self.timeframe = timeframe
        self.prev = None

    def is_new_bar(self):
        bar_time = data.fetch_last_closed_time(self.symbol, self.timeframe)
        if bar_time is None:
            return False
        if self.prev is None:
            self.prev = bar_time
            return False
        if bar_time != self.prev:
            self.prev = bar_time
            return True
        return False

    @property
    def bar_time(self):
        return self.prev
