"""main.py: Python calculates what is on the bars and writes it to the database; the EA only shows it. 2026-11-30: the pairs are the pairs of Setting_SymbolTF
(was every symbol of ours on every TF of the table timeframes: Python AGENTS.md, Avoid Bug), what is calculated for each pair is the strategies ON (ONLY_STRATEGIES;
was too: a type of information of Setting_BarInformation and every indicator template of Setting_IndicatorTemplate). The bars are taken from the terminal (none in the database, V5), what was found goes to
StrategyCollection (BarTimeSeriesCollection / SignalsCollection while ONLY_STRATEGIES is off), how far to Setting_Sync. It takes as many bars as the terminal has: the newest ones first, then, whenever
it has nothing else to do, a chunk of older bars at a time, back history_years.
The EA starts ONE Python (the parent: the mark of life, the Market Watch) and the parent starts three kinds of worker:
Current (--current, one): the first chunk (the newest bars) of every pair, the pair of the chart first.
Live (--live, one): the new bars of every pair (V5 Calculation Rule: only Python saves to the database, the Library judges the same bars on RAM only), from where Current finished.
History (--symbol S --parent-pid P, one for every symbol of Setting_SymbolTF): the steps back in the history of the pairs, back history_years (Setting_PythonBridge; 0: the first bar), from where Current started; a worker
that has nothing left helps the pairs of the others.
The order to write to the database: the EA and the Library (their settings only, never a result), then Current and Live, then History (libdb.urgent).
A worker gathers what it finds and stands in the line to write when write_rows results have gathered (Setting_PythonBridge: EA_PYTHON_WRITE_ROWS of the EA). Every worker tells where
its time goes (terminal, calculation, what it wrote, the wait for its turn) every REPORT_SECONDS.
Run the EA first (it makes the tables), or let the EA start it:
python main.py   (--terminal "C:\\Program Files\\MetaTrader 5\\terminal64.exe" when there are several terminals)
2026-11-30: started by hand with --train-xgboost, the parent also trains XGBoost (AIIntegrate.xgboost_train) once, when the data is in the database (the history is all
there, or history_on 0 and Current done). The EA starts it without: no training (skills\\Notes\\Command.md, Python Library)."""
import argparse
import contextlib
import ctypes
import faulthandler
import os
import socket
import sqlite3
import subprocess
import sys
import threading
import time
import traceback
import zlib
from pathlib import Path

import pandas as pd

import data
import hub
import indicators
import libdb
import momentum
import patterns
import pivot_patterns
import signals
import structure
import swing
from Domain.NewTick import NewTick
from Domain.NewBar import NewBar
from Strategy import engine   # V5: one engine for every strategy (was Strategy\Profitunity.py, one module per strategy)
from Strategy import tick_engine   # strategies on bar 0, the tick workers

CHUNK_BARS = 20000      # the bars of the first load of a pair (the newest ones, so that what the chart shows comes first); Current asks fewer when the pair has a newest bar synced (bars_needed)
REALTIME_BARS = 5000    # the newest bars the Live worker asks at most when a bar closed (bars_needed)
HISTORY_STEP_BARS = 100000   # the bars of each step back in the history of a pair (every job of the pair judges them)
POLL_SECONDS = 0.2      # how often a new bar is looked for: asking the terminal for the last closed bar costs 0.1 ms
LIVE_POLL_SECONDS = 0.016   # 2026-11-30 (UpdatePython.md, Đồng bộ với EA bước 2): Live looks for a new tick at the pace of the EA (EA_TIMER_MS), was POLL_SECONDS 0.2 s
TICK_POLL_SECONDS = 0.016   # 2026-11-29: how often the CurrentPythonTickWorker looks for a new tick, as EA_TIMER_MS of the EA (fetch_last_tick ~0.1 ms)
TICK_PAUSE_SECONDS = 60   # no tick for this long: the symbol rests, a closed market (the Library: TICK_PAUSE_SECONDS of CNewTickObj)
BUSY_SECONDS = 0.01     # a step of the history was made: the next one follows at once, a new bar is looked at between two steps
BEAT_SECONDS = 1.0      # how often the dead-or-alive mark is written (the EA looks at it every 5 s)
TABLES_WAIT_SECONDS = 5.0
WATCHDOG_SECONDS = 90.0   # a loop that made no progress for this long is stuck in a call of the terminal: the process ends, the EA starts it again
REARM_SECONDS = 0.5       # the watchdog is set again at most this often (a pass has thousands of jobs)
WORKER_CHECK_SECONDS = 5.0   # how often the parent looks for a symbol that has no worker, and a worker looks at its parent
REPORT_SECONDS = 30.0     # how often a worker tells where its time went
FINISHED_FORGET_SECONDS = 60.0   # a pair a worker found with no history left is looked at again after this long
SLEEP_SECONDS = 5.0       # a worker whose history is all there looks again at this pace (a new template, a new symbol wake it)
ONLY_STRATEGIES = True   # 2026-11-30 (UpdatePython.md, Vấn đề 6): only the strategies are calculated; the 47 types of the bars and the 12 signals of the templates are read by no strategy
ERROR_FILE = "Python_Error.txt"   # 2026-11-30: the one text file kept: the errors of every process (Debug folder of the EA)
CURRENT_ID = "0"            # the id of the Current worker in the files history_done_N.flag (no symbol has it): it sleeps when every pair has its first chunk

_progress = time.monotonic()   # the last time the loop went round
_beat = -BEAT_SECONDS          # the last time the mark of life was written (monotonic)
_beat_db = None                # the database the mark of life goes to
_not_calculated = set()        # the templates Python cannot calculate (yet), told once
_spent = {"terminal": 0.0, "calculation": 0.0}   # the seconds of this process by where they went (what it wrote: libdb.SPENT, the wait for its turn: libdb.QUEUE_SECONDS)
_write_rows = None   # none: the EA says how many results make a worker stand in the line to write (write_rows of Setting_PythonBridge)
_db = None                     # the database of this worker: what waits in it is written when the process stops
_started = time.monotonic()    # when this process started
_report_at = time.monotonic()  # the last time the seconds were told
_locked = 0                    # how many writes of this process found the database locked (the pass is made again)
_timing_file = None            # the file of the lines about the time (Debug\\Python_Timing.txt of the EA), every worker appends to it
_error_file = None             # 2026-11-30: Debug\\Python_Error.txt, one file for every process: the errors and the traceback of the watchdog (no log of each process any more)
_name = "parent"               # this process: its row worker_<name> of Setting_PythonBridge, the prefix of its errors
_status_db = None              # the database its state goes to (status)
_status_since = time.strftime("%Y-%m-%d %H:%M:%S")   # when it started


def keep_awake():
    """Windows goes to sleep (Modern Standby) when nobody touches the PC: everything stops, and a worker that was writing stopped all the others for 12 minutes. While the
    parent runs, the system is asked not to sleep (the display may go off). The request ends when the parent ends."""
    if os.name != "nt":
        return
    try:
        ES_CONTINUOUS, ES_SYSTEM_REQUIRED = 0x80000000, 0x00000001
        ctypes.windll.kernel32.SetThreadExecutionState(ES_CONTINUOUS | ES_SYSTEM_REQUIRED)
    except Exception:
        pass


def disable_quick_edit():
    """A click in the console selects text, and the console then holds every print (so the process) until Enter: switched off."""
    if os.name != "nt":
        return
    try:
        kernel32 = ctypes.windll.kernel32
        handle = kernel32.GetStdHandle(-10)   # STD_INPUT_HANDLE
        mode = ctypes.c_uint32()
        if kernel32.GetConsoleMode(handle, ctypes.byref(mode)):
            kernel32.SetConsoleMode(handle, (mode.value & ~0x0040) | 0x0080)   # no ENABLE_QUICK_EDIT_MODE, ENABLE_EXTENDED_FLAGS
    except Exception:
        pass


class Tee:
    """What the process prints goes to the console and to its file."""
    def __init__(self, console, handle):
        self.console, self.handle = console, handle

    def write(self, text):
        self.console.write(text)
        try:
            self.handle.write(text)
        except (OSError, ValueError):
            pass
        return len(text)

    def flush(self):
        self.console.flush()
        try:
            self.handle.flush()
        except (OSError, ValueError):
            pass


def start_log(name, db=None):
    """2026-11-30 (UpdatePython.md): what it prints goes to the console only; its errors to Debug\\Python_Error.txt (shared by every process, opened for appending),
    its state to its row worker_<name> of Setting_PythonBridge (status). Was: a file Debug\\Python_<name>.txt of each process with all it printed."""
    global _error_file, _name, _status_db
    _name, _status_db = name, db
    _error_file = open(libdb.debug_path(ERROR_FILE), "a", encoding="utf-8", buffering=1)
    sys.stderr = Tee(sys.stderr, _error_file)   # what is not caught
    status(f"started (process {os.getpid()})")


def log_error(text):
    """An error: to the console and to Python_Error.txt, with the time and the process."""
    print(text)
    line = f"{time.strftime('%Y-%m-%d %H:%M:%S')} [{_name} {os.getpid()}] {text}\n"
    try:
        if _error_file is not None:
            _error_file.write(line)
        else:
            with open(libdb.debug_path(ERROR_FILE), "a", encoding="utf-8") as handle:
                handle.write(line)
    except OSError:
        pass


def status(text):
    """2026-11-30: the state of this process (when it started, how far it is) to its row worker_<name> of Setting_PythonBridge, and to the console. Was: lines of Python_Timing.txt."""
    print(text)
    if _status_db is None:
        return
    try:
        _status_db.status_python_bridge(_name, f"{text} | started {_status_since}, {time.strftime('%H:%M:%S')}")
    except Exception:
        pass   # the database is locked for a moment: the next state goes


def arm_watchdog():
    """The watchdog of faulthandler: the traceback of a hung process goes to Python_Error.txt (written from C: no line of its own, the process is in the state row)."""
    faulthandler.dump_traceback_later(WATCHDOG_SECONDS, exit=True, file=_error_file if _error_file is not None else sys.__stderr__)


def mark_progress():
    """The loop is alive: the watchdog is set again. It is the one of faulthandler (C code, a thread of its own): a call of the MetaTrader5 package that does not
    return holds the GIL, so a thread of Python would never run to end the process. Ended, the traceback of where it hung is in the log and the EA starts a new one.
    The mark of life goes with it, once a second, also in the middle of a long step, and only while the place in Setting_PythonBridge is this Python's: the EA starts
    Python when the mark is old (PYTHON_ALIVE_MS) and no busy Python runs, and it clears the place when it is closed (this Python then stops)."""
    global _progress, _beat
    now = time.monotonic()
    if now - _progress >= REARM_SECONDS:
        _progress = now
        arm_watchdog()
    if _beat_db is not None and now - _beat >= BEAT_SECONDS:
        _beat = now
        try:
            if not _beat_db.heartbeat_python_bridge():
                print("the place of this Python in Setting_PythonBridge is gone (the EA is closed and cleared it, or another Python took it): it stops with its workers")
                raise SystemExit(0)   # run_parent ends its workers in its finally
        except Exception:
            log_error(f"the mark of life is not written: {traceback.format_exc()}")   # the database is locked for a moment: the loop goes on


@contextlib.contextmanager
def timed(name):
    """The seconds of the block go to _spent[name]."""
    clock = time.perf_counter()
    try:
        yield
    finally:
        _spent[name] += time.perf_counter() - clock


def log_timing(text):
    """The line goes to the console and to Python_Timing.txt: the console is too fast to be read. 2026-11-30: the measures only (to size the workers, UpdatePython.md),
    dropped when the workers are decided; the states are in the rows worker_<name> (status), the errors in Python_Error.txt (log_error)."""
    print(text)
    if _timing_file is None:
        return
    try:
        with open(_timing_file, "a", encoding="utf-8") as handle:
            handle.write(time.strftime("%H:%M:%S") + " " + text + "\n")
    except OSError:
        pass


class PollMeter:
    """2026-11-30 (UpdatePython.md: the workers are sized on it): how long a worker works in each round of its poll. A round is begin() .. end(worked); every
    REPORT_SECONDS one line: the poll, the rounds (with work), the work of a round with work (avg / max ms), the share of the time spent working (busy %)."""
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


def open_database():
    """The database of a worker: it gathers batch_rows results (write_rows of the EA) before it stands in the line to write."""
    global _db
    _db = libdb.LibDatabase()
    if _write_rows is not None:
        _db.batch_rows = _write_rows
    _db.ensure()
    return _db


def flush_pending():
    """What waits to be written is written before the process stops (it stands in the line like any write)."""
    if _db is not None and _db.acc is not None:
        try:
            _db.flush_results()
        except Exception:
            log_error(f"what waited was not written: {traceback.format_exc()}")


def report(label):
    """Where the time of this process went since it started (the rest is the waiting between two passes and the reading of Setting_Sync)."""
    global _report_at
    now = time.monotonic()
    if now - _report_at < REPORT_SECONDS:
        return
    _report_at = now
    elapsed = now - _started
    spent = libdb.SPENT
    written = spent["rows"] + spent["marks"]
    log_timing(f"{label}: {elapsed:.0f} s since start: calculation {_spent['calculation']:.1f} s | written in the database {written:.1f} s (rows {spent['rows']:.1f}, "
               f"marks {spent['marks']:.1f}) | waiting for its turn to write {libdb.QUEUE_SECONDS[0]:.1f} s | terminal {_spent['terminal']:.1f} s | "
               f"the rest {elapsed - _spent['calculation'] - written - libdb.QUEUE_SECONDS[0] - _spent['terminal']:.1f} s | database locked {_locked} times")


class LinePrefix:
    """The workers share the console of the parent: each line a worker prints starts with its symbol."""
    def __init__(self, stream, prefix):
        self.stream, self.prefix, self.at_start = stream, prefix, True

    def write(self, text):
        for part in text.splitlines(True):
            self.stream.write((self.prefix if self.at_start else "") + part)
            self.at_start = part.endswith("\n")
        return len(text)

    def flush(self):
        self.stream.flush()


def python_running(pid):
    """Is the process a Python one that still runs (a hung Python of the EA)?"""
    try:
        out = subprocess.run(["tasklist", "/FI", f"PID eq {pid}", "/FO", "CSV", "/NH"], capture_output=True, text=True, timeout=10).stdout.lower()
    except Exception:
        return False
    return "python" in out


class Job:
    """One thing calculated for every pair: its source (the key of its rows), how many bars before a bar it needs (context) and after it (right: a swing
    is known `strength` bars later), and the calculation itself: calculate(bars, since, until)."""
    def __init__(self, label, source, context, calculate, right=0):
        self.label, self.source, self.context, self.calculate, self.right = label, source, context, calculate, right


def build_jobs(db):
    """What is calculated now: the types of information (Momentum Candle, the patterns, the swings) and one job for every indicator template. Asked each
    time: a change of the user counts at the next new bar. 2026-11-30 (ONLY_STRATEGIES): the strategies only."""
    jobs = []
    types, all_params = db.types(), db.all_params()

    def source(type_infor):
        return libdb.Source(libdb.TABLE_RESULT, libdb.setting_int("collection_series"), ("type_infor",), (type_infor,))
    if not ONLY_STRATEGIES:
        jobs += _information_jobs(db, types, all_params, source)
    return jobs + _strategy_jobs(types, all_params)


def _information_jobs(db, types, all_params, source):
    """The types of Setting_BarInformation (BarTimeSeriesCollection) and the templates of Setting_IndicatorTemplate (SignalsCollection): no strategy reads them
    (engine.calculate makes its slots from the bars); off while ONLY_STRATEGIES (2026-11-30)."""
    jobs = []
    if momentum.NAME in types:
        params = all_params.get(types[momentum.NAME], {})
        jobs.append(Job(momentum.NAME, source(types[momentum.NAME]), momentum.context(params),
                        lambda bars, since, until, params=params: momentum.calculate(bars, params, since, until)))
    for name in patterns.PATTERNS:
        if name in types:
            params = all_params.get(types[name], {})
            jobs.append(Job(name, source(types[name]), patterns.CONTEXT,
                            lambda bars, since, until, name=name, params=params: patterns.calculate(name, bars, params, since, until)))
    for name, high in ((swing.NAME_HIGH, True), (swing.NAME_LOW, False)):
        if name in types:
            params = all_params.get(types[name], {})
            jobs.append(Job(name, source(types[name]), swing.context(params),
                            lambda bars, since, until, high=high, params=params: swing.calculate(high, bars, params, since, until), right=swing.context(params)))
    if swing.NAME_HIGH in types and swing.NAME_LOW in types:   # BOS / CHoCH break the swings of Swing High / Swing Low (their parameters)
        high_params, low_params = all_params.get(types[swing.NAME_HIGH], {}), all_params.get(types[swing.NAME_LOW], {})
        for name, bos in ((structure.NAME_BOS, True), (structure.NAME_CHOCH, False)):
            if name in types:
                jobs.append(Job(name, source(types[name]), structure.context(high_params, low_params),
                                lambda bars, since, until, bos=bos, hp=high_params, lp=low_params: structure.calculate(bos, bars, hp, lp, since, until)))
        for name in pivot_patterns.RULES:   # V5: the pivot patterns (Harmonic, Chart Pattern) are made of the swings too; CONFIRM only (FOUND is the EA's, live)
            if name in types:
                params = all_params.get(types[name], {})
                jobs.append(Job(name, source(types[name]), pivot_patterns.context(high_params, low_params),
                                lambda bars, since, until, name=name, params=params, hp=high_params, lp=low_params:
                                    pivot_patterns.calculate(name, bars, params, hp, lp, since, until),
                                right=pivot_patterns.right(high_params, low_params)))
    # for type_enum, display, params_text, type_name, params_total in db.templates():
    for type_enum, display, params_text, type_name, params_total, level_high, level_low in db.templates():   # V5: the levels of the rule (table indicators)
        template = indicators.from_template(type_name, params_total, params_text)   # the type from the table indicators (the EA makes it), not from the display text
        if template is None:
            if display not in _not_calculated:
                _not_calculated.add(display)
                print(f"{display}: not calculated, its params do not fit the table indicators (or Python has no function for it)")
            continue
        name, params = template
        jobs.append(Job(display, libdb.Source(libdb.TABLE_IND_RESULT, libdb.setting_int("collection_signals"), ("type_enum", "params"), (type_enum, params_text)), indicators.context(params),
                        # lambda bars, since, until, name=name, params=params: signals.found(name, bars, params, since, until)))
                        lambda bars, since, until, name=name, params=params, levels=(level_high, level_low): signals.found(name, bars, params, since, until, levels)))
    return jobs


def _strategy_jobs(types, all_params):
    """V5: the strategies of the EA (CStrategyManager), each by Strategy\\engine.py from its conditions: two jobs, the entries and the exits (key strategy_id, role)."""
    jobs = []
    series, names =libdb.setting_int("collection_series"), {type_infor: name for name, type_infor in types.items()}
    for strategy in libdb.strategies():
        if not (strategy["strategy_enabled"] and strategy["strategy_available"]):
            continue   # Change 2026-11-28: enabled (the first layer of the strategy) and available, as CStrategySetting::IsLive. Was: available only
        if strategy.get("bar0"):
            continue   # bar 0: the tick workers (tick_jobs)
        for slot in strategy["slots"]:   # V5: a slot of a pivot pattern (rule pivot_pattern, CSetting_PivotPattern): its params, the swings it is made of, the PPR of its FOUND
            name = names.get(slot["source_id"]) if slot["collection"] == series else None
            if name in pivot_patterns.RULES and swing.NAME_HIGH in types and swing.NAME_LOW in types:
                ppr = all_params.get(types[patterns.PPR_NAME], {}) if patterns.PPR_NAME in types else None
                slot["pattern"] = (name, all_params.get(types[name], {}), all_params.get(types[swing.NAME_HIGH], {}), all_params.get(types[swing.NAME_LOW], {}), ppr)
        #--- 2026-11-29 (Concepts.md, Strategy: the Events of the Objects of its slots, on their tf): every slot on a tf -> calculated on the smallest of them only
        #--- (engine.event_tf, as CStrategySetting::EventTimeframe: one list of entries for the symbol); the other Periods of the symbol get none
        tf = engine.event_tf(strategy)
        last = {}   # 2026-11-30: the entries and the exits come from one engine.calculate on the same bars (were two: one for each job, 2 x the time)

        def judged(bars, since, until, strategy=strategy, last=last):
            if last.get("bars") is not bars or last.get("span") != (since, until):   # the bars object itself is kept: an id could be given again to new bars
                last["bars"], last["span"], last["found"] = bars, (since, until), engine.calculate(strategy, bars, since, until)
            return last["found"]
        for role in ("entry", "exit"):
            jobs.append(Job(f"{strategy['name']} {role}", libdb.Source(libdb.TABLE_STRATEGY_RESULT, libdb.setting_int("collection_strategy"), ("strategy_id", "role"), (strategy["strategy_id"], role)),
                            engine.context(strategy),
                            lambda bars, since, until, role=role, tf=tf, judged=judged:
                                [] if tf is not None and bars.attrs.get("tf") not in (None, tf) else
                                [(bar_time, side) for bar_time, found_role, side in judged(bars, since, until) if found_role == role]))
    return jobs


class Round:
    """One pass of the loop: the bars asked to the terminal once for all the jobs of a pair."""
    def __init__(self, db):
        self.db, self.cache, self.closed = db, {}, {}
        self.library = db.library_pairs()   # the pairs of Setting_SymbolTF: Current makes their first chunk first (V5: Live saves their new bars too)

    def bars(self, pair, count):
        key = (pair[0], pair[1], count)
        if key not in self.cache:
            with timed("terminal"):
                bars = data.fetch_closed_bars(pair[0], pair[2], count)
            # self.db.write_bars(pair[0], pair[1], bars)   # Removed in V5: no bar is kept in the DB
            self.cache[key] = bars
        return self.cache[key]

    def last_closed(self, pair):
        """The open time of the newest closed bar of the pair, asked to the terminal once in a pass."""
        key = (pair[0], pair[1])
        if key not in self.closed:
            with timed("terminal"):
                self.closed[key] = data.fetch_last_closed_time(pair[0], pair[2])
        return self.closed[key]


def bars_needed(rnd, pair, jobs, limit):
    """The bars a pass asks for a pair, the rule of every worker: the bars after the oldest newest bar synced of its jobs, plus what a job needs before a bar (context)
    and after it (right: a swing confirmed now sits `right` bars back and needs `context` bars before it). `limit` caps the new bars only, the context is always added:
    more new bars than `limit` is a gap. A job with nothing synced yet: `limit` (the first chunk). The bars of a TF are counted by its length, a weekend counts too:
    it is never fewer than the terminal has."""
    states = [rnd.db.state(job.source, pair[0], pair[1]) for job in jobs]
    if not jobs or any(state is None for state in states):
        return limit
    last_closed = rnd.last_closed(pair)
    if last_closed is None:
        return limit
    new = max(0, int((last_closed - min(state[0] for state in states)) // data.tf_seconds(pair[2]))) + 1
    return min(limit, new) + max(job.context + job.right for job in jobs)


def calculate_new(rnd, pair, job, live, count, new_bar_detected_uptime_ms=None):
    """The newest bars of a pair for a job. The Current worker (`live` False): the first chunk of a pair that has none (the newest bars, so that what the chart shows comes
    first; what is before the chunk is missing for the History workers), or the bars since the newest bar synced when the machine was off (a chunk that does not reach it leaves
    a gap for the History workers). The Live worker (`live` True): what a bar that closed brings, every pair that Current has made (V5: the pairs of Setting_SymbolTF too,
    only Python saves). Returns how many were found, -1 when the pair is not ready for the Live worker (Current has not made its chunk or its gap yet).
    `count`: the bars asked for the pair (bars_needed), the same for every job of the pair. What is found waits in the line of the database until the rows have gathered (write_result)."""
    db = rnd.db
    symbol, tf_enum, tf_text = pair
    state = db.state(job.source, symbol, tf_enum)
    if state is None:   # nothing synced yet
        if live:
            return -1
        db.delete_result(job.source, symbol, tf_enum)   # the rows of the old parameters go: INSERT OR IGNORE would keep them
        bars = rnd.bars(pair, CHUNK_BARS)
        with timed("calculation"):
            found = job.calculate(bars, 0, None)
        judged = min(job.context, len(bars) - 1)   # the oldest bars have not the bars before them: they are judged in the next step back
        lost = (0, 0) if len(bars) < CHUNK_BARS else (0, int(bars["time"].iloc[judged]))
        db.write_result(job.source, symbol, tf_enum, found, last_update=int(bars["time"].iloc[-1]), lost=lost, defer=True)
        return len(found)
    last_closed = rnd.last_closed(pair)
    if last_closed is None or last_closed <= state[0]:
        return 0
    if live:
        bars = rnd.bars(pair, count)
        if int(bars["time"].iloc[0]) > state[0] and len(bars) >= count:
            return -1   # the window does not reach the newest bar synced: it is a gap, the Current worker fills the chunk and the History workers the rest
        with timed("calculation"):
            found = job.calculate(bars, state[0], None)
        db.write_result(job.source, symbol, tf_enum, found, last_update=int(bars["time"].iloc[-1]), defer=True)
        #--- V5: the event with its data goes at once (the EA, the web View), the rows wait for their turn in the database; is_new as the EA: judged at one new bar
        hub.send(hub.result_lines(job.source, symbol, tf_enum, found, len(bars) > 1 and state[0] == int(bars["time"].iloc[-2])),
                 new_bar_detected_uptime_ms)
        return len(found)
    bars = rnd.bars(pair, count)
    if int(bars["time"].iloc[0]) <= state[0] or len(bars) < count:   # the bars reach the newest bar synced (or the terminal has no more): no gap
        with timed("calculation"):
            found = job.calculate(bars, state[0], None)
        db.write_result(job.source, symbol, tf_enum, found, last_update=int(bars["time"].iloc[-1]), defer=True)
        return len(found)
    with timed("calculation"):
        found = job.calculate(bars, 0, None)
    first_time = int(bars["time"].iloc[min(job.context, len(bars) - 1)])
    missing = state[2] > state[1]   # a history that was not finished is missing too: the gap and what was before it become one piece, back to the first bar
    lost = (0, first_time) if missing else (state[0], first_time)
    db.write_result(job.source, symbol, tf_enum, found, last_update=int(bars["time"].iloc[-1]), lost=lost, defer=True)
    return len(found)


def calculate_older(rnd, pair, jobs):
    """One step back for all the jobs of a pair together, in what is missing (lost_from_time .. lost_to_time of Setting_Sync): the bars are asked to the terminal and written once,
    every job judges them. True when a step was made, False when there is nothing to do (nothing is missing), None when the terminal did not answer. What the step found is written
    before it returns: another worker may take the next step of this pair."""
    db = rnd.db
    symbol, tf_enum, tf_text = pair
    written_before = libdb.SPENT["rows"] + libdb.SPENT["marks"]
    states = {}
    for job in jobs:
        state = db.state(job.source, symbol, tf_enum)
        if state is not None and state[2] > state[1]:   # the first chunk is done, something is missing before it
            states[job] = state
    if not states:
        return False
    end = max(state[2] for state in states.values())   # the chunk ends before the youngest of the oldest bars judged: a job that went further back is skipped for it
    #--- New 2026-11-28: back history_years only (Setting_PythonBridge, the user edits it), not to the first bar: M1 since 1971 of 15 pairs made the DB 32 GB
    oldest = libdb.history_oldest()
    if end <= oldest:
        for job in states:
            db.write_result(job.source, symbol, tf_enum, [], lost=(0, 0), defer=True)
        db.flush_results()
        print(f"{symbol} {tf_text}: the history is all there, back to {time.strftime('%Y-%m-%d %H:%M', time.gmtime(end))} (history_years) ({len(states)} jobs)")
        return True
    ask = HISTORY_STEP_BARS
    if all(state[1] > 0 for state in states.values()):   # a gap, not the whole history: the bars of the gap and the bars the jobs need before it
        ask = min(ask, int((end - min(state[1] for state in states.values())) // data.tf_seconds(tf_text)) + 1 + max(job.context for job in states))
    clock = time.perf_counter()
    bars = data.fetch_bars_before(symbol, tf_text, end, ask)
    if bars is None:
        return None   # the terminal did not answer: the next pass asks again
    spent_fetch = time.perf_counter() - clock
    _spent["terminal"] += spent_fetch
    if len(bars) == 0:
        for job in states:
            db.write_result(job.source, symbol, tf_enum, [], lost=(0, 0), defer=True)
        db.flush_results()
        print(f"{symbol} {tf_text}: the history is all there, back to {time.strftime('%Y-%m-%d %H:%M', time.gmtime(end))} ({len(states)} jobs)")
        return True
    # spent_bars = db.write_bars(symbol, tf_enum, bars)   # Removed in V5: no bar is kept in the DB
    start = int(bars["time"].iloc[0])
    done = len(bars) < ask or start <= oldest   # fewer than asked: the first bar of the history is in it; or history_years is reached
    total = 0
    spent_calculate = spent_write = 0.0
    for job, state in states.items():
        mark_progress()
        if state[2] <= start:   # this job went back further than the chunk starts: nothing in it is new for it
            if done:
                db.write_result(job.source, symbol, tf_enum, [], lost=(0, 0), defer=True)
            continue
        judged = min(job.context, len(bars) - 1)
        first_time = min(int(bars["time"].iloc[judged]), state[2])
        part = bars
        if job.right:   # what is judged by the bars after it (a swing): the bars after the chunk, from the terminal
            point = bars.attrs.get("point")
            after_time = int(bars["time"].iloc[-1]) + 1
            after = data.fetch_bars_after(symbol, tf_text, after_time, job.right)
            if after is None:
                continue   # the terminal did not answer: the job is judged again at the next pass (its state did not move)
            part = pd.concat([bars, after], ignore_index=True)
            part.attrs.update(bars.attrs)   # 2026-11-28: point, and symbol / tf (Strategy\engine.py: the tf of a slot)
            part.attrs["point"] = point
        clock = time.perf_counter()
        found = job.calculate(part, oldest, state[2])   # nothing older than history_years (oldest 0: all)
        spent_calculate += time.perf_counter() - clock
        finished = done or first_time <= state[1]   # the first bar, or the end of the gap, is reached: nothing is missing any more
        db.write_result(job.source, symbol, tf_enum, found, lost=(0, 0) if finished else (state[1], first_time), defer=True)
        total += len(found)
    _spent["calculation"] += spent_calculate
    db.flush_results()
    spent_write = libdb.SPENT["rows"] + libdb.SPENT["marks"] - written_before   # what was written while the step went on (the rows wait until enough have gathered)
    print(f"{symbol} {tf_text}: back to {time.strftime('%Y-%m-%d %H:%M', time.gmtime(start))}, {total} found by {len(states)} jobs, {len(bars)} bars in {spent_fetch + spent_calculate + spent_write:.1f} s "
          f"(terminal {spent_fetch:.1f}, calculation {spent_calculate:.1f}, rows {spent_write:.1f})" + (" (the first bar)" if done else ""))
    return True


def count_locked(pair, label, error):
    """A write waited for the other writers longer than BUSY_MS and was refused: nothing was marked as done, the next pass makes it again. One line, not a traceback."""
    global _locked
    _locked += 1
    print(f"{pair[0]} {pair[2]} {label}: {error} (the next pass tries again)")


def worker_command(terminal, role, symbol=None):
    """The command of a worker: the Current one, the Live one (role "current", "live"), the History one of a symbol (role "history") or the web one (role "server":
    server.py, the bars for the web View and Kronos; V5)."""
    if role == "server":
        command = [sys.executable, str(Path(__file__).resolve().parent / "server.py"), "--parent-pid", str(os.getpid())]
        if hub.measurement_enabled():
            command.append("--test-mode")
    else:
        command = [sys.executable, str(Path(__file__).resolve()), "--parent-pid", str(os.getpid())]
        command += ["--symbol", symbol] if role == "history" else ["--" + role.replace("_", "-")]   # history_tick -> --history-tick
    if terminal:
        command += ["--terminal", terminal]
    return command


def rotate_logs():
    """The logs of the last run are kept as Python_*.prev.txt (one run back, the one read after a hang or a crash), the new run writes new files: Debug does not grow run after run.
    A file still open (another Python running) cannot be renamed on Windows: it is left as it is. 2026-11-30: only Python_Error.txt and Python_Timing.txt are written now;
    the files of each process of before (Python_<name>.txt) and every older .prev.txt go."""
    folder = libdb.debug_path(ERROR_FILE).parent
    kept = {ERROR_FILE, "Python_Timing.txt"}
    for path in folder.glob("Python_*.txt"):
        try:
            if path.name.endswith(".prev.txt"):
                if path.name.replace(".prev.txt", ".txt") not in kept:
                    path.unlink()
            elif path.name in kept:
                path.replace(path.with_name(path.stem + ".prev.txt"))
            else:
                path.unlink()
        except OSError:
            pass


class JobsListen:
    """2026-11-30 (UpdatePython.md, Bỏ kênh File; was the file Python_Jobs.flag): the parent is a client of server.py (jobs_listen), the EA sends jobs|<event id> <sparam>
    when a template, a pair, a strategy or a slot changed. A thread keeps the news; changed() tells it once. No server.py yet: connected again RETRY seconds later
    (the EA sends only while it is connected: what it changed before is in the database, the Current worker starts with it)."""
    RETRY = 2.0

    def __init__(self):
        self._news = threading.Event()
        threading.Thread(target=self._run, daemon=True).start()

    def changed(self):
        if not self._news.is_set():
            return False
        self._news.clear()
        return True

    def _run(self):
        while True:
            try:
                with socket.create_connection((hub.HOST, libdb.setting_int("socket_port")), timeout=hub.CONNECT_SECONDS) as link:
                    link.settimeout(None)
                    link.sendall(b"jobs_listen\n")
                    for raw in link.makefile("r", encoding="utf-8", errors="replace"):
                        if raw.startswith("jobs|"):
                            self._news.set()
            except (OSError, KeyError, ValueError):
                pass
            time.sleep(self.RETRY)


def run_parent(terminal, train=False):
    """The Python the EA starts: it writes the mark of life, reads the Market Watch and keeps a worker running for every symbol of ours.
    train (--train-xgboost, by hand): XGBoost is trained once, when the data is in the database."""
    global _timing_file
    keep_awake()
    db = libdb.LibDatabase()
    db.ensure()
    while not db.tables_ready():
        print(f"the tables are not there yet: run the EA first (waiting {TABLES_WAIT_SECONDS:.0f} s)")
        time.sleep(TABLES_WAIT_SECONDS)
    seen = db.place_python_bridge()   # who holds the place now: the claim below succeeds only if nobody changed it since
    if db.alive_elsewhere_python_bridge():
        print("another Python is running already: this one stops")
        return
    stale = db.stale_pid_python_bridge()
    if stale and python_running(stale):
        silent = db.silent_python_bridge()
        if silent < libdb.setting_int("hung_ms") / 1000.0:
            print(f"the Python {stale} wrote nothing for {silent:.0f} s but still runs (busy, the history is loading): this one stops")
            return   # a busy Python is not ended: a new one would load the history again and be as busy
        print(f"the Python {stale} wrote nothing for {silent:.0f} s and still runs (hung): it is ended with its workers")
        subprocess.run(["taskkill", "/PID", str(stale), "/T", "/F"], capture_output=True, timeout=10)
    if not db.claim_python_bridge(seen):
        print("another Python took the place of the table first: this one stops")
        return
    #--- 2026-11-30: the files once the place is this Python's (a second Python that stops touches nothing of the one running); before any worker opens its own
    rotate_logs()
    _timing_file = libdb.debug_path("Python_Timing.txt")   # the measures of the workers only (the states are in the rows worker_<name>)
    start_log("parent", db)
    arm_watchdog()
    global _beat_db
    _beat_db = db
    libdb.history_done_clear()
    jobs = JobsListen()   # 2026-11-30: the jobs of the EA come on the socket (jobs|...): the Current worker starts with the jobs of now anyway
    workers = {}   # symbol -> the process of the history of the symbol, "current" -> the one of the first chunks, "live" -> the one of the new bars
    model = None   # what the Current worker was started for (the symbols, how many jobs): when it changes, the Current worker runs again
    all_asleep = False
    history_symbols = set()   # 2026-11-30: the symbols that have a History worker (the keys of workers that are symbols)
    train_told = False   # the end of the training of XGBoost was told
    last_check = -WORKER_CHECK_SECONDS
    try:
        while True:
            mark_progress()
            if jobs.changed():   # the EA told it (a template or a pair came or went): the Current worker runs again now for the new jobs, not at the next check
                current = workers.get("current")
                if current is not None and current.poll() is None:
                    current.terminate()
                    current.wait(timeout=10)
                model = None
                last_check = -WORKER_CHECK_SECONDS
                print("the jobs changed (the EA told it): the Current worker runs again")
            now = time.monotonic()
            if now - last_check >= WORKER_CHECK_SECONDS:
                last_check = now
                #--- 2026-11-27: on again (was paused): the History workers, one per symbol (XGBoost learns from the whole history, AIIntegrate\xgboost_data.py)
                history_on = libdb.history_on()   # New 2026-11-28: history_on of Setting_PythonBridge (the user edits it): 0 stops them, none is started
                library_symbols = db.library_symbols()   # 2026-11-30: the symbols of Setting_SymbolTF only (was every symbol of the account: the scope)
                for symbol in [key for key in history_symbols if key not in library_symbols]:
                    worker = workers.pop(symbol, None)   # its symbol left Setting_SymbolTF: its worker stops
                    history_symbols.discard(symbol)
                    if worker is not None and worker.poll() is None:
                        worker.terminate()
                        print(f"{symbol}: history worker stopped (not in Setting_SymbolTF any more)")
                for symbol in library_symbols:
                    history_symbols.add(symbol)
                    worker = workers.get(symbol)
                    if not history_on:
                        if worker is not None and worker.poll() is None:
                            worker.terminate()
                            print(f"{symbol}: history worker stopped (history_on 0)")
                        continue
                    if worker is not None and worker.poll() is None:
                        continue
                    if worker is not None:
                        print(f"{symbol}: its worker ended (code {worker.returncode}), a new one is started")
                    workers[symbol] = subprocess.Popen(worker_command(terminal, "history", symbol))
                    print(f"{symbol}: history worker started (process {workers[symbol].pid}), {len(workers)} workers")
                tick_worker = workers.get("history_tick")
                if not history_on:
                    if tick_worker is not None and tick_worker.poll() is None:
                        tick_worker.terminate()
                        print("HistoryPythonTickWorker stopped (history_on 0)")
                        db.done_python_bridge("history_tick_done", "stopped (history_on 0)")
                elif tick_worker is None or tick_worker.poll() is not None:
                    workers["history_tick"] = subprocess.Popen(worker_command(terminal, "history_tick"))
                    print(f"HistoryPythonTickWorker started (process {workers['history_tick'].pid})")
                symbols_now = set(library_symbols)   # 2026-11-30: the symbols that have a History worker
                asleep = bool(symbols_now) and symbols_now | {CURRENT_ID} <= libdb.history_done_ids()   # Current has made every first chunk too
                if asleep != all_asleep:
                    all_asleep = asleep
                    if asleep:
                        libdb.milestone_set("history_done")
                    status(f"history complete: the Current worker and all the {len(symbols_now)} workers of the history are asleep, {time.monotonic() - _started:.0f} s after the start" if asleep else
                           "history: a worker of the history is awake again")
                #--- 2026-11-30: XGBoost trained once (--train-xgboost) when the data is in the database: the history is all there, or history_on 0 and Current done
                if train and "train" not in workers and (asleep or (not history_on and CURRENT_ID in libdb.history_done_ids())):
                    command = [sys.executable, "-m", "AIIntegrate.xgboost_train"] + (["--terminal", terminal] if terminal else [])
                    workers["train"] = subprocess.Popen(command, cwd=str(Path(__file__).resolve().parent))   # LIBDB_FILE is inherited
                    status(f"XGBoost: training started (process {workers['train'].pid}), {time.monotonic() - _started:.0f} s after the start")
                trainer = workers.get("train")
                if trainer is not None and not train_told and trainer.poll() is not None:
                    train_told = True
                    status(f"XGBoost: training ended (code {trainer.returncode}), {time.monotonic() - _started:.0f} s after the start")
                try:
                    now_model = (frozenset(db.pairs()), len(build_jobs(db)))   # 2026-11-30: the pairs of Setting_SymbolTF (a pair came or went: Current runs again)
                except Exception:
                    now_model = model
                for role in ("current", "live", "server", "current_tick"):
                    worker = workers.get(role)
                    if worker is None or worker.poll() is not None:
                        if role == "current" and worker is not None and worker.returncode == 0 and now_model == model:
                            continue   # the Current worker made every first chunk and ended: it runs again only when the symbols or the jobs change
                        if worker is not None:
                            print(f"{role}: its worker ended (code {worker.returncode}), a new one is started")
                        if role == "current":
                            model = now_model
                        workers[role] = subprocess.Popen(worker_command(terminal, role))
                        print(f"{role}: worker started (process {workers[role].pid}), {len(workers)} workers")
            time.sleep(BEAT_SECONDS)
    finally:
        for worker in workers.values():
            if worker.poll() is None:
                worker.terminate()
        try:
            db.release_python_bridge()   # the row is cleared when the place is still ours: the EA starts the next one without waiting
        except Exception:
            log_error(f"the place is not given back: {traceback.format_exc()}")


def run_worker(symbol, parent_pid):
    """The History worker of one symbol: one step back in the history of the next pair that has any left (the first chunk is the Current worker's), back to the first bar."""
    db = open_database()
    while not db.tables_ready():
        time.sleep(TABLES_WAIT_SECONDS)
    name = symbol
    global _timing_file
    _timing_file = libdb.debug_path("Python_Timing.txt")
    sys.stdout = LinePrefix(sys.stdout, f"[{name}] ")   # the console is shared with the other workers
    start_log(f"history_{name}", db)   # the row worker_history_<symbol>: started, then how far
    libdb.history_done_set(symbol, False)
    arm_watchdog()
    last_check = time.monotonic()
    turn = 0   # the pair whose history goes back next
    was_busy = True
    finished = set()   # the pairs this worker found with no history left: not looked at again for a while (a new template or symbol can bring work)
    finished_at = time.monotonic()
    jobs_seen = -1
    while True:
        mark_progress()
        if time.monotonic() - last_check >= WORKER_CHECK_SECONDS:
            last_check = time.monotonic()
            if not db.parent_alive_python_bridge(parent_pid):
                print("the Python that started this one is gone: it stops")
                flush_pending()
                return
        busy = False
        rnd = Round(db)
        jobs = build_jobs(db)
        pairs = db.pairs(symbol)
        #--- One step back in the history of a pair that has any left: the pairs of this symbol first, then the pairs of the other symbols (a worker that has
        #--- none left helps). A pair is taken for one step (pair_turn): two workers are never on the same pair
        if len(jobs) != jobs_seen or time.monotonic() - finished_at >= FINISHED_FORGET_SECONDS:
            finished.clear()
            finished_at = time.monotonic()
            jobs_seen = len(jobs)
        others = sorted((pair for pair in db.pairs() if pair[0] != symbol), key=lambda pair: (data.tf_seconds(pair[2]), zlib.crc32((pair[0] + symbol).encode())))   # the deepest TFs first
        candidates = [pairs[(turn + k) % len(pairs)] for k in range(len(pairs))] + others if pairs else others
        for pair in candidates:
            key = (pair[0], pair[1])
            if key in finished:
                continue
            mark_progress()
            try:
                with libdb.pair_turn(pair[0], pair[1]) as held:
                    if not held:
                        continue
                    stepped = calculate_older(rnd, pair, jobs)
                    if stepped:
                        status(f"{pair[0]} {pair[2]}: a step back (how far: Setting_Sync lost_from_time .. lost_to_time)")
                        if pair[0] == symbol:
                            turn = (pairs.index(pair) + 1) % len(pairs)
                        busy = True
                        break
                    if stepped is False:
                        finished.add(key)
            except sqlite3.OperationalError as error:
                count_locked(pair, "history", error)
            except Exception:
                log_error(f"{pair[0]} {pair[2]}: {traceback.format_exc()}")
        try:
            db.flush_due()   # what waits and is old is written
        except sqlite3.OperationalError as error:
            count_locked(("", 0, ""), "write", error)
        report(name)
        if busy:
            if not was_busy:
                libdb.history_done_set(symbol, False)
                status(f"awake, the history of a pair is not all there")
            was_busy = True
        elif was_busy:
            was_busy = False
            flush_pending()   # the history is all there: the rest of what waited is written
            libdb.history_done_set(symbol, True)
            status(f"history done, {time.monotonic() - _started:.0f} s after the start, going to sleep: " + ", ".join(f"{key} {seconds:.1f} s" for key, seconds in _spent.items()))
        time.sleep(BUSY_SECONDS if busy else (POLL_SECONDS if was_busy else SLEEP_SECONDS))


TICK_STEP_SECONDS = 7 * 86400   # ticks of one step of a tick worker


def tick_jobs(db, names):
    """[(strategy, source, symbol, tf_enum)]: strategies on bar 0 on the Setting_SymbolTF pairs of their event_tf, chart symbol first."""
    try:
        chart_symbol = libdb.chart_pair()[0]
    except (KeyError, sqlite3.OperationalError):
        chart_symbol = None
    out = []
    for strategy in libdb.strategies():
        if not (strategy.get("bar0") and strategy["strategy_enabled"] and strategy["strategy_available"]):
            continue
        tf = engine.event_tf(strategy)
        if tf is None:
            continue
        source = libdb.Source(libdb.TABLE_STRATEGY_RESULT, libdb.setting_int("collection_strategy"), ("strategy_id", "role"), (strategy["strategy_id"], "entry"))
        pairs = sorted((pair for pair in db.library_pairs() if names.get(pair[1]) == tf), key=lambda pair: (pair[0] != chart_symbol, pair[0]))
        out += [(strategy, source, symbol, tf_enum) for symbol, tf_enum in pairs]
    return out


def tick_step(db, done, strategy, source, symbol, tf_enum, start, end, defer, last_update=None, lost=None):
    """Entries of the ticks start .. end, written with the marks, then the row `done` of Setting_PythonBridge. False: ticks not loaded by MT5 yet or rule unknown (nothing marked)."""
    first = tick_engine.first_tick(symbol, start)
    if first is None:
        if start < time.time() - TICK_STEP_SECONDS:   # the newest step: the market is closed, nothing to tell
            print(f"{strategy['name']} {symbol}: no tick from {time.strftime('%Y-%m-%d', time.gmtime(start))} yet: again later", flush=True)
        return False
    clock = time.perf_counter()
    try:
        found = [] if first >= end else tick_engine.calculate(strategy, symbol, start, end)
    except Exception:
        log_error(f"{strategy['name']} {symbol}: {traceback.format_exc()}")
        return False
    if found is None:
        return False
    db.write_result(source, symbol, tf_enum, found, last_update=last_update, lost=lost, defer=defer)
    step = f"{strategy['name']} {symbol}: {time.strftime('%Y-%m-%d %H:%M', time.gmtime(start))} .. {time.strftime('%Y-%m-%d %H:%M', time.gmtime(end))}"
    try:
        db.done_python_bridge(done, step)
    except sqlite3.OperationalError as error:
        count_locked((symbol, tf_enum, ""), done, error)
    if found:
        print(f"{step}: {len(found)} entries in {time.perf_counter() - clock:.1f} s", flush=True)
    return True


def start_tick_worker(name, parent_pid):
    """(db, {tf_enum: tf name}) of a tick worker, with its log and watchdog."""
    db = open_database()
    while not db.tables_ready():
        time.sleep(TABLES_WAIT_SECONDS)
    global _timing_file
    _timing_file = libdb.debug_path("Python_Timing.txt")
    sys.stdout = LinePrefix(sys.stdout, f"[{name}] ")
    start_log(name, db)   # the row worker_<name>: started; how far is its row current_tick_done / history_tick_done (tick_step)
    arm_watchdog()
    return db, {value: tf for tf, value in libdb.timeframes().items()}


def parent_gone(db, parent_pid, last_check):
    """(gone, last_check): the parent is checked every WORKER_CHECK_SECONDS."""
    if time.monotonic() - last_check < WORKER_CHECK_SECONDS:
        return False, last_check
    if not db.parent_alive_python_bridge(parent_pid):
        print("the Python that started this one is gone: it stops")
        flush_pending()
        return True, time.monotonic()
    return False, time.monotonic()


def run_current_tick(parent_pid):
    """CurrentPythonTickWorker (always on): no mark -> from the first chunk of the chart (CHUNK_BARS of the chart tf), lost = (0, start); catches up to now a step
    at a time, then works on the event: a new tick of the symbol (NewTick asks the terminal every TICK_POLL_SECONDS) -> from last_update to that tick.
    2026-11-30: Python runs on its own (UpdatePython.md): the test of 2026-11-29 (the EA told each tick: TickListen, tick_done back to the EA) is gone."""
    name = "CurrentPythonTickWorker"
    db, names = start_tick_worker(name, parent_pid)
    last_check = time.monotonic()
    ticks = {}     # symbol -> NewTick
    meter = PollMeter(f"{name} (poll of NewTick)", TICK_POLL_SECONDS)
    behind = {}    # (strategy_id, symbol) -> catching up: the monotonic time of the next step (no wait for a tick); 0: caught up, waits for a new tick
    jobs, span, jobs_at = [], 0, -WORKER_CHECK_SECONDS
    measure = {"since": time.monotonic(), "polls": 0, "steps": 0, "ms": 0.0, "max": 0.0,   # 2026-11-29: what a tick costs (TICK_POLL_SECONDS)
               "delay": 0.0, "delay_max": 0.0}   # 2026-11-30: from the time of the tick (server clock, estimated) to its step done, measured without the EA too
    busy = False
    while True:
        mark_progress()
        gone, last_check = parent_gone(db, parent_pid, last_check)
        if gone:
            return
        if time.monotonic() - jobs_at >= WORKER_CHECK_SECONDS:   # the jobs and the chart are read again with the parent, not at each poll (16 ms)
            jobs_at = time.monotonic()
            jobs = tick_jobs(db, names)
            try:
                chart_tf = names.get(libdb.chart_pair()[1])
            except (KeyError, sqlite3.OperationalError):
                chart_tf = None
            span = CHUNK_BARS * data.tf_seconds(chart_tf or "M1")
        measure["polls"] += 1
        ticked = {}    # symbol -> (the time of its newest tick in seconds, its time_msc)
        for symbol in {job[2] for job in jobs}:   # the terminal is asked (NewTick, TICK_POLL_SECONDS)
            if symbol not in ticks:
                ticks[symbol] = NewTick(symbol)
            if ticks[symbol].is_new_tick():
                ticked[symbol] = (ticks[symbol].prev[1], ticks[symbol].prev[0])
        meter.begin()   # the work of this round
        worked = busy or bool(ticked)
        busy = False
        now = int(time.time() + (NewTick.server_offset or 0))   # server time
        for strategy, source, symbol, tf_enum in jobs:
            key = (strategy["strategy_id"], symbol)
            due = behind.setdefault(key, time.monotonic())
            if symbol not in ticked and (due == 0 or time.monotonic() < due):
                continue
            mark_progress()
            state = db.state(source, symbol, tf_enum)
            if state is None or not state[0]:
                start = now - span
                db.write_result(source, symbol, tf_enum, [], last_update=start, lost=(0, start))
            else:
                start = int(state[0])
            end = ticked[symbol][0] + 1 if symbol in ticked else min(start + TICK_STEP_SECONDS, now)
            if start >= end:
                behind[key] = 0
                continue
            clock = time.perf_counter()
            done = tick_step(db, "current_tick_done", strategy, source, symbol, tf_enum, start, end, defer=False, last_update=end)
            if symbol in ticked:
                spent = (time.perf_counter() - clock) * 1000.0
                measure["steps"] += 1
                measure["ms"] += spent
                measure["max"] = max(measure["max"], spent)
                delay = (time.time() + (NewTick.server_offset or 0)) * 1000.0 - ticked[symbol][1]   # the tick -> its step done (server clock, estimated)
                measure["delay"] += delay
                measure["delay_max"] = max(measure["delay_max"], delay)
            if end >= now - 60 or (not done and start >= now - TICK_STEP_SECONDS):
                behind[key] = 0   # caught up, or the market is closed: the next tick
            elif done:
                behind[key] = time.monotonic()
                busy = True
            else:
                behind[key] = time.monotonic() + SLEEP_SECONDS   # ticks not loaded by MT5 yet: asked again later
        try:
            db.flush_due()
        except sqlite3.OperationalError as error:
            count_locked(("", 0, ""), "write", error)
        if time.monotonic() - measure["since"] >= REPORT_SECONDS:
            seconds = time.monotonic() - measure["since"]
            steps = measure["steps"]
            log_timing(f"{name}: NewTick {TICK_POLL_SECONDS} s, {measure['polls'] / seconds:.0f} rounds/s, {steps} new-tick steps, "
                       f"{(measure['ms'] / steps if steps else 0):.1f} ms avg, {measure['max']:.1f} ms max a step; tick -> done {(measure['delay'] / steps if steps else 0):.1f} ms avg, "
                       f"{measure['delay_max']:.1f} ms max; in {seconds:.0f} s")
            measure.update(since=time.monotonic(), polls=0, steps=0, ms=0.0, max=0.0, delay=0.0, delay_max=0.0)
        meter.end(worked)
        time.sleep(BUSY_SECONDS if busy else TICK_POLL_SECONDS)


def run_history_tick(parent_pid):
    """HistoryPythonTickWorker (with history_on): fills lost_from_time .. lost_to_time backward, a step at a time, down to history_years."""
    name = "HistoryPythonTickWorker"
    db, names = start_tick_worker(name, parent_pid)
    last_check = time.monotonic()
    while True:
        mark_progress()
        gone, last_check = parent_gone(db, parent_pid, last_check)
        if gone:
            return
        busy = False
        oldest = libdb.history_oldest()
        for strategy, source, symbol, tf_enum in tick_jobs(db, names):
            mark_progress()
            state = db.state(source, symbol, tf_enum)
            if state is None or not state[2]:
                continue
            lost_from, lost_to = int(state[1] or 0), int(state[2])
            floor = max(lost_from, oldest)
            if lost_to <= floor:
                continue
            start = max(lost_to - TICK_STEP_SECONDS, floor)
            lost = (0, 0) if lost_from > 0 and start <= lost_from else (lost_from, start)
            busy = tick_step(db, "history_tick_done", strategy, source, symbol, tf_enum, start, lost_to, defer=True, lost=lost) or busy
        try:
            db.flush_due()
        except sqlite3.OperationalError as error:
            count_locked(("", 0, ""), "write", error)
        if not busy:
            flush_pending()
        time.sleep(BUSY_SECONDS if busy else SLEEP_SECONDS)


def run_current(parent_pid):
    """The Current worker: the newest bars of every pair (the first chunk, or what the machine missed while it was off), the pair of the chart first, then the other pairs
    of Setting_SymbolTF, then every other pair. What it finds for a pair is written at once for the first two kinds (the chart and the manager wait for it), the others gather
    the results. It runs once: it ends when a pass has nothing left (the parent starts it again when the symbols or the jobs change)."""
    db = open_database()
    while not db.tables_ready():
        time.sleep(TABLES_WAIT_SECONDS)
    global _timing_file
    _timing_file = libdb.debug_path("Python_Timing.txt")
    sys.stdout = LinePrefix(sys.stdout, "[current] ")
    start_log("current", db)   # the row worker_current: started, then how far
    libdb.milestone_clear("current_symboltf")   # the Setting_SymbolTF milestone of a run before: the library waits for the one of this run
    libdb.milestone_set("current_start")
    libdb.urgent = True
    libdb.history_done_set(CURRENT_ID, False)
    arm_watchdog()
    #--- A template the user deleted (the EA told the jobs changed): its rows and its marks go first, the EA reads the marks after this run
    try:
        gone = db.gone_template_marks()
        for type_enum, params_text, symbol, tf_enum in gone:
            mark_progress()
            db.drop_template_mark(type_enum, params_text, symbol, tf_enum)
        for type_enum, params_text in sorted({(mark[0], mark[1]) for mark in gone}):
            print(f"the template of type {type_enum} ({params_text}) was deleted: its rows and its marks are gone")
    except sqlite3.OperationalError as error:
        count_locked(("", 0, ""), "the delete of a template", error)   # the marks that are left: the next run goes on
    last_check = time.monotonic()
    chart_told = False
    oninit_told = False
    while True:
        mark_progress()
        if time.monotonic() - last_check >= WORKER_CHECK_SECONDS:
            last_check = time.monotonic()
            if not db.parent_alive_python_bridge(parent_pid):
                print("the Python that started this one is gone: it stops")
                flush_pending()
                return
        failed = False   # a write was refused: the pass is made again
        written = libdb.SPENT["marks"]
        rnd = Round(db)
        jobs = build_jobs(db)
        try:
            chart = libdb.chart_pair()
        except (KeyError, sqlite3.OperationalError):
            chart = None   # the EA has not written the pair of the chart yet
        pairs = db.pairs_in_order(chart, rnd.library)
        for place, pair in enumerate(pairs, 1):
            status(f"pair {place} of {len(pairs)}: {pair[0]} {pair[2]}")   # how far (2026-11-30: the row worker_current, was nothing)
            first = chart == (pair[0], pair[1]) or (pair[0], pair[1]) in rnd.library
            try:
                asked = bars_needed(rnd, pair, jobs, CHUNK_BARS)
            except Exception:
                asked = CHUNK_BARS
            #--- 2026-11-30 (UpdatePython.md, Vấn đề 2): one writer for a pair at a time by the turn of the pair (as History), not Live waiting for the whole Current
            with libdb.pair_turn(pair[0], pair[1]) as held:
                if not held:
                    failed = True   # Live or History is on the pair: the pass is made again
                    continue
                for job in jobs:
                    mark_progress()
                    try:
                        count = calculate_new(rnd, pair, job, False, asked)
                        if count > 0:
                            print(f"{pair[0]} {pair[2]} {job.label}: {count} found")
                    except sqlite3.OperationalError as error:
                        failed = True
                        count_locked(pair, job.label, error)
                    except Exception:
                        log_error(f"{pair[0]} {pair[2]} {job.label}: {traceback.format_exc()}")
            if first:
                try:
                    db.flush_results()   # the pair of the chart and the ones of the manager are in the database now, not when enough results have gathered
                except sqlite3.OperationalError as error:
                    failed = True
                    count_locked(pair, "write", error)
            if chart == (pair[0], pair[1]) and not chart_told:
                chart_told = True
                libdb.milestone_set("current_chart")
                status(f"the chart pair {pair[0]} {pair[2]} is in the database, {time.monotonic() - _started:.0f} s after the start")
            if not first and not oninit_told:
                oninit_told = True
                libdb.milestone_set("current_symboltf")
                status(f"OnInit complete: the newest bars of the chart pair and of the pairs of Setting_SymbolTF are in the database, {time.monotonic() - _started:.0f} s after the start. "
                           f"Now the others, then the history (a worker for each symbol) and the new bars (the live worker)")
        try:
            db.flush_results()
        except sqlite3.OperationalError as error:
            failed = True
            count_locked(("", 0, ""), "write", error)
        report("current")
        busy = failed or libdb.SPENT["marks"] != written   # something was marked: the next pass looks for what is left
        if not busy:
            if not chart_told:
                libdb.milestone_set("current_chart")   # the chart pair is not one of ours: nothing to wait for
            if not oninit_told:
                libdb.milestone_set("current_symboltf")   # no pair outside Setting_SymbolTF to wait for
            libdb.history_done_set(CURRENT_ID, True)
            status(f"the newest bars of every pair are there ({len(pairs)} pairs, {len(rnd.library)} of Setting_SymbolTF), {time.monotonic() - _started:.0f} s after the start, it ends")
            libdb.milestone_set("current_done")
            return
        libdb.history_done_set(CURRENT_ID, False)
        time.sleep(SLEEP_SECONDS if failed else BUSY_SECONDS)


def run_live(parent_pid):
    """The new bars of every pair (Setting_SymbolTF too, V5: Round.library), for every symbol: what it finds is sent at once (hub.send) and gathered for the database,
    it stands in the line to write when enough have gathered."""
    db = open_database()
    while not db.tables_ready():
        time.sleep(TABLES_WAIT_SECONDS)
    global _timing_file
    _timing_file = libdb.debug_path("Python_Timing.txt")
    sys.stdout = LinePrefix(sys.stdout, "[live] ")
    start_log("live", db)   # the row worker_live: started, then its state
    libdb.urgent = True
    arm_watchdog()
    last_check = time.monotonic()
    alone = False   # every worker of the history is asleep: nobody else writes, it writes what it finds at once
    seen = {}   # (symbol, tf_enum) -> the newest closed bar fully handled by Live
    pairs = db.pairs()   # asked again with the parent (WORKER_CHECK_SECONDS), not at each pass
    live_jobs = build_jobs(db)   # 2026-11-30: the same (a change of the EA counts within WORKER_CHECK_SECONDS)
    ticks = {}   # symbol -> NewTick (CNewTickObj of the Library): made at the start, as the series of the EA at OnInit
    bars = {}    # (symbol, tf_enum) -> NewBar: the closed-bar source of Python
    for symbol in {pair[0] for pair in pairs}:
        ticks[symbol] = NewTick(symbol)
        ticks[symbol].is_new_tick()   # the first launch: the tick of now is kept
    for pair in pairs:
        key = (pair[0], pair[1])
        bars[key] = NewBar(pair[0], pair[2])
        bars[key].is_new_bar()
    #--- 2026-11-30: from the close of a bar (server clock, estimated) to its jobs calculated and sent (hub.send in calculate_new): the workers are sized on it
    measure = {"since": time.monotonic(), "bars": 0, "delay": 0.0, "delay_max": 0.0}
    by_table = {}   # 2026-11-30: the ms of the jobs by their table: what a LivePythonTickWorker would take (StrategyCollection) and what stays here
    meter = PollMeter("live (LivePythonWorker)", LIVE_POLL_SECONDS)
    while True:
        mark_progress()
        if time.monotonic() - last_check >= WORKER_CHECK_SECONDS:
            last_check = time.monotonic()
            if not db.parent_alive_python_bridge(parent_pid):
                print("the Python that started this one is gone: it stops")
                flush_pending()
                return
            pairs = db.pairs()
            live_jobs = build_jobs(db)   # 2026-11-30: with the parent (WORKER_CHECK_SECONDS), was at each round with a tick (34 ms each)
            symbols_now = set(db.library_symbols())   # 2026-11-30: the symbols that have a History worker
            now_alone = bool(symbols_now) and symbols_now | {CURRENT_ID} <= libdb.history_done_ids()
            if now_alone != alone:
                alone = now_alone
                status("all the workers of the history are asleep, it writes what it finds at once" if alone else
                       f"a worker of the history is awake, it gathers {libdb.setting_int('write_rows')} results before it writes")
        if time.monotonic() - measure["since"] >= REPORT_SECONDS:
            seconds, bar_count = time.monotonic() - measure["since"], measure["bars"]
            log_timing(f"live: {bar_count} new bars, close -> calculated and sent {(measure['delay'] / bar_count if bar_count else 0):.2f} s avg, {measure['delay_max']:.2f} s max; "
                       f"jobs by table " + ", ".join(f"{table} {ms:.0f} ms" for table, ms in sorted(by_table.items())) + f"; in {seconds:.0f} s")
            measure.update(since=time.monotonic(), bars=0, delay=0.0, delay_max=0.0)
            by_table.clear()
        #--- 2026-11-30 (UpdatePython.md, Vấn đề 2): no wait for the whole Current any more: a pair is taken by its turn (pair_turn), a pair Current has not made yet waits (count < 0)
        meter.begin()
        did = False      # a pair with a new closed bar was calculated in this round
        ticked = set()   # the symbols with a new tick: only they can have a new bar (CBarTimeSeriesCollection::RefreshSeriesAllExceptCurrent)
        for symbol in {pair[0] for pair in pairs}:
            if symbol not in ticks:
                ticks[symbol] = NewTick(symbol)
            if ticks[symbol].is_new_tick():
                ticked.add(symbol)
        rnd = Round(db) if ticked else None   # no tick anywhere: nothing is asked to the database
        jobs = live_jobs if ticked else []
        completed_measurements = []
        for pair in (pairs if ticked else []):
            if pair[0] not in ticked:
                continue   # no new tick: no new bar on any TF of the symbol (a closed market rests)
            key = (pair[0], pair[1])
            bar = bars.get(key)
            if bar is None:
                bar = NewBar(pair[0], pair[2])
                bar.is_new_bar()
                bars[key] = bar
            try:
                bar.is_new_bar()
                closed = bar.bar_time
            except Exception:
                log_error(f"{pair[0]} {pair[2]}: {traceback.format_exc()}")
                continue
            if closed is None or seen.get(key) == closed:
                continue
            new_bar_detected_uptime_ms = hub.uptime_ms()
            ready = True   # every job found the first chunk of the pair
            try:
                asked = bars_needed(rnd, pair, jobs, REALTIME_BARS)
            except Exception:
                asked = REALTIME_BARS
            with libdb.pair_turn(pair[0], pair[1]) as held:
                if not held:
                    continue   # Current or History is on the pair: looked at again at the next round (seen is not set)
                did = True
                for job in jobs:
                    mark_progress()
                    try:
                        clock = time.perf_counter()
                        count = calculate_new(rnd, pair, job, True, asked, new_bar_detected_uptime_ms)
                        table = job.source.result_table
                        by_table[table] = by_table.get(table, 0.0) + (time.perf_counter() - clock) * 1000.0
                        if count < 0:
                            ready = False   # Current has not made the first chunk yet: the pair is looked at again
                        elif count:
                            print(f"{pair[0]} {pair[2]} {job.label}: {count} found")
                    except sqlite3.OperationalError as error:
                        count_locked(pair, job.label, error)
                        ready = False
                    except Exception:
                        log_error(f"{pair[0]} {pair[2]} {job.label}: {traceback.format_exc()}")
            if ready:
                first_seen = key not in seen
                seen[key] = closed
                calculation_done_uptime_ms = hub.uptime_ms()
                completed_measurements.append((pair[0], pair[2], int(closed),
                                               new_bar_detected_uptime_ms, calculation_done_uptime_ms))
                if not first_seen:
                    delay = time.time() + (NewTick.server_offset or 0) - (closed + data.tf_seconds(pair[2]))   # the close of the bar -> calculated and sent
                    measure["bars"] += 1
                    measure["delay"] += delay
                    measure["delay_max"] = max(measure["delay_max"], delay)
        try:
            if alone:
                db.flush_results()   # nobody waits in the line: what was found is written now
            else:
                db.flush_due()
        except sqlite3.OperationalError as error:
            count_locked(("", 0, ""), "write", error)
        for symbol, tf_text, bar_time, detected_ms, calculated_ms in completed_measurements:
            hub.send([f"live_measurement|{symbol}|{tf_text}|{bar_time}|{detected_ms}|{calculated_ms}"])
        report("live")
        meter.end(did)
        time.sleep(LIVE_POLL_SECONDS)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (the EA gives it); what the EA decides is in its table Setting_PythonBridge")
    parser.add_argument("--symbol", default=None, help="a History worker: the symbol it goes back in; none, no --live and no --current = the parent that starts the workers")
    parser.add_argument("--current", action="store_true", help="the Current worker: the first chunk of every pair, the pair of the chart first")
    parser.add_argument("--live", action="store_true", help="the worker of the new bars of every pair")
    parser.add_argument("--history-tick", action="store_true", help="the HistoryPythonTickWorker: the past of the strategies on bar 0")
    parser.add_argument("--current-tick", action="store_true", help="the CurrentPythonTickWorker: the newest ticks of the strategies on bar 0")
    parser.add_argument("--parent-pid", type=int, default=0, help="a worker: the process of the parent Python (the worker stops when it is gone)")
    parser.add_argument("--train-xgboost", action="store_true", help="the parent, started by hand: XGBoost is trained once when the data is in the database")
    parser.add_argument("--measure-communication", action="store_true",
                        help="measure real Live result rows through server.py without changing the production row contract")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database   # the workers inherit it
    if args.measure_communication:
        os.environ[hub.MEASURE_ENV] = "1"
    #--- what the EA decides (the rows of a turn, whether the bars are kept...) is in the table Setting_PythonBridge, not here
    libdb.progress = mark_progress   # the wait for the turn to write sets the watchdog again: it is not a hang
    disable_quick_edit()
    try:
        data.connect(args.terminal)
    except RuntimeError as error:
        #--- Python_Error.txt keeps why this process stopped (the terminal is not connected: the EA starts it again when it is)
        _name = "current" if args.current else "live" if args.live else "history_tick" if args.history_tick else "current_tick" if args.current_tick else (args.symbol if args.symbol is not None else "parent")
        try:
            log_error(f"could not start: {error}")
        except Exception:
            print(f"could not start: {error}")
        raise SystemExit(1)
    print("connected to MT5")
    try:
        if args.current:
            run_current(args.parent_pid)
        elif args.live:
            run_live(args.parent_pid)
        elif args.history_tick:
            run_history_tick(args.parent_pid)
        elif args.current_tick:
            run_current_tick(args.parent_pid)
        elif args.symbol is not None:
            run_worker(args.symbol, args.parent_pid)
        else:
            run_parent(args.terminal, args.train_xgboost)
    except KeyboardInterrupt:
        pass
    finally:
        flush_pending()
        data.disconnect()
        print("stopped")
