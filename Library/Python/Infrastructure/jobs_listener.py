"""jobs_listener.py: the parent of Python is a client of the communication server (jobs_listen). The EA sends jobs|<event id> <sparam> when a template, a pair, a strategy
or a slot changed (communication_server.py passes it to the listener)."""
import threading
import time

from Application.ports import IJobChangeListener
from Infrastructure import python_server_client


class JobsListen(IJobChangeListener):
    """2026-11-30 (UpdatePython.md, Bỏ kênh File; was the file Python_Jobs.flag): the parent is a client of the communication server (jobs_listen), the EA sends jobs|<event id> <sparam>
    when a template, a pair, a strategy or a slot changed. A thread keeps the news; changed() tells it once. No server connection yet: connected again RETRY seconds later
    (the EA sends only while it is connected: what it changed before is in the database, the Current worker starts with it)."""
    RETRY = 2.0

    def __init__(self):
        self._news_lock = threading.Lock()
        self._news_pending = False
        threading.Thread(target=self._run, daemon=True).start()

    def changed(self):
        with self._news_lock:
            pending = self._news_pending
            self._news_pending = False
            return pending

    def _run(self):
        while True:
            try:
                with python_server_client.connect() as link:
                    link.settimeout(None)
                    link.sendall(b"jobs_listen\n")
                    for raw in link.makefile("r", encoding="utf-8", errors="replace"):
                        if raw.startswith("jobs|"):
                            with self._news_lock:
                                self._news_pending = True
            except (OSError, KeyError, ValueError):
                pass
            time.sleep(self.RETRY)
