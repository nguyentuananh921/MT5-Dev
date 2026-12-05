"""NewBar source object: closed-bar contract shared with CNewBarObj."""

class NewBar:
    def __init__(self, symbol, timeframe, fetch_last_closed_time):
        self.symbol = symbol
        self.timeframe = timeframe
        self.fetch_last_closed_time = fetch_last_closed_time
        self.prev = None

    def is_new_bar(self):
        bar_time = self.fetch_last_closed_time(self.symbol, self.timeframe)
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
