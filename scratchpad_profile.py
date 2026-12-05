import sys, time, cProfile, pstats, io
sys.path.insert(0, "D:/MT5-Dev/Library/Python")
import main
from Application.job_factory import build_jobs
from Application.bar_calculation import Round
strategy_repo, market, settings, source_factory = main.create_repositories()

db = main.open_database(); db.tables_ready()
pairs = [p for p in db.pairs() if p[0] == "BTCUSD" and p[2] == "M1"]
pair = pairs[0]
jobs = build_jobs(db, settings, source_factory, strategy_repo, market, True)
job = next(j for j in jobs if "Profitunity" in j.label and "entry" in j.label)
rnd = Round(db, market, lambda *a, **k: None)
bars = rnd.bars(pair, 5000)
print("bars", len(bars), "context", job.context, "right", job.right)
since = int(bars["time"].iloc[-(job.context + 2)])
t = time.perf_counter(); job.calculate(bars, since, None); print("calc ms", round((time.perf_counter()-t)*1000,1))
pr = cProfile.Profile(); pr.enable()
for _ in range(3): job.calculate(bars, since, None)
pr.disable()
s = io.StringIO(); pstats.Stats(pr, stream=s).sort_stats("cumulative").print_stats(12); print(s.getvalue()[:2500])
