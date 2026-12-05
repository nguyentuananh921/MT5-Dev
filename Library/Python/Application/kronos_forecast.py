"""Application use case that forecasts changed pairs in Current priority order."""
import time
from typing import Callable

import pandas as pd

from Application.ports import ICalculationCatalog, IKronosForecastModel, IWorkerSettingsRepository
from Domain.ports import IMarketDataRepository

FORECAST_BARS = 24
IDLE_SECONDS = 1.0


def run(catalog: ICalculationCatalog, settings: IWorkerSettingsRepository,
        market_data: IMarketDataRepository, model: IKronosForecastModel,
        kept_from: Callable[[str, str], int | None],
        store: Callable[[str, str, int, pd.DataFrame], None],
        bars: int = FORECAST_BARS) -> None:
    """Continuously forecast the first pair whose newest closed bar is not yet stored."""
    failed: dict[tuple[str, str], int] = {}
    model.load()
    while True:
        chart = settings.chart_pair()
        pairs = catalog.pairs_in_order(chart, catalog.library_pairs())
        found = None
        for place, (symbol, _, tf_text) in enumerate(pairs, 1):
            last = market_data.fetch_last_closed_time(symbol, tf_text)
            if last is not None and kept_from(symbol, tf_text) != last and failed.get((symbol, tf_text)) != last:
                found = (symbol, tf_text, last, place)
                break
        if found is None:
            time.sleep(IDLE_SECONDS)
            continue
        symbol, tf_text, last, place = found
        try:
            started = time.perf_counter()
            bars_df = market_data.fetch_closed_bars(symbol, tf_text, model.max_context)
            store(symbol, tf_text, int(bars_df["time"].iloc[-1]), model.forecast(bars_df, tf_text, bars))
            print(f"Kronos_forecast.py: {symbol} {tf_text} foretold ({bars} bars) in {time.perf_counter() - started:.1f} s, "
                  f"pair {place} of {len(pairs)} in the order of Current", flush=True)
        except Exception as error:
            print(f"Kronos_forecast.py: forecast of {symbol} {tf_text} failed: {error!r}", flush=True)
            failed[(symbol, tf_text)] = last
