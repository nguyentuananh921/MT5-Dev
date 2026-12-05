"""NewTick source object: the tick contract shared with CNewTickObj."""
import time

TICK_PAUSE_SECONDS = 60


class NewTick:
    server_offset = None

    def __init__(self, symbol, fetch_last_tick):
        self.symbol = symbol
        self.fetch_last_tick = fetch_last_tick
        self.prev = None
        self.paused = False

    def is_new_tick(self):
        tick = self.fetch_last_tick(self.symbol)
        if tick is None:
            return False
        offset = tick[0] / 1000.0 - time.time()
        if NewTick.server_offset is None or offset > NewTick.server_offset:
            NewTick.server_offset = offset
        if self.prev is None:
            self.prev = tick
            return False
        if tick[0] != self.prev[0]:
            self.prev = tick
            resumed = self.paused
            self.paused = False
            if resumed:
                print(f"{self.symbol} ticks again: resume")
            return True
        if not self.paused and time.time() + NewTick.server_offset - self.prev[1] >= TICK_PAUSE_SECONDS:
            self.paused = True
            print(f"{self.symbol} has no tick: pause")
        return False
