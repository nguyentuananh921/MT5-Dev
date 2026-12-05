"""timing_measure.py: where the time of a Python process goes, told to Debug\Python_Timing.txt of the EA and to the console.
The workers are sized on these lines (UpdatePython.md). The file is set by the process at start (open_file); the states of the workers are in the rows worker_<name>."""
import time

REPORT_SECONDS = 30.0   # how often a worker tells where its time went

_timing_file = None   # the file of the lines about the time, every worker of the process appends to it


def open_file(path):
    """The file the lines go to (Debug\Python_Timing.txt of the EA): the process sets it once at start."""
    global _timing_file
    _timing_file = path


def log_file_only(text):
    """MY DEBUG: the line goes to the file only (not the console). Remove after measuring."""
    if _timing_file is None:
        return
    try:
        with open(_timing_file, "a", encoding="utf-8") as handle:
            handle.write(time.strftime("%H:%M:%S") + " " + text + chr(10))
    except OSError:
        pass

def log_timing(text):
    """The line goes to the console and to the file: the console is too fast to be read."""
    print(text)
    if _timing_file is None:
        return
    try:
        with open(_timing_file, "a", encoding="utf-8") as handle:
            handle.write(time.strftime("%H:%M:%S") + " " + text + "\n")
    except OSError:
        pass


class PollMeter:
    """How long a worker works in each round of its poll. A round is begin() .. end(worked); every REPORT_SECONDS one line: the poll,
    the rounds (with work), the work of a round with work (avg / max ms), the share of the time spent working (busy %)."""
    def __init__(self, name, poll_seconds, unit="round"):
        self.name, self.poll, self.unit = name, poll_seconds, unit
        self.clock = None
        self.reset()

    def reset(self):
        self.since, self.rounds, self.worked, self.ms, self.max = time.monotonic(), 0, 0, 0.0, 0.0

    def begin(self):
        self.clock = time.perf_counter()

    def end(self, worked=True):
        if self.clock is None:
            return
        ms = (time.perf_counter() - self.clock) * 1000.0
        self.clock = None
        self.rounds += 1
        if worked:
            self.worked += 1
            self.ms += ms
            self.max = max(self.max, ms)
        if time.monotonic() - self.since >= REPORT_SECONDS:
            seconds = time.monotonic() - self.since
            log_timing(f"{self.name}: poll {self.poll * 1000:.0f} ms, {self.rounds} {self.unit}s ({self.worked} with work), work {(self.ms / self.worked if self.worked else 0):.1f} ms avg, "
                       f"{self.max:.1f} ms max a {self.unit}, busy {self.ms / 10.0 / seconds:.0f}% of {seconds:.0f} s")
            self.reset()
