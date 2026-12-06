"""Build calculation jobs from persisted settings and enabled strategies."""
from typing import Any, Iterable

from Domain import indicators
import momentum
import patterns
import pivot_patterns
import signals
import structure
import swing
from Application.jobs import Job
from Application.ports import (
    ICalculationCatalog,
    IResultSourceFactory,
    IStrategyRepository,
    IWorkerSettingsRepository,
)
from Domain.ports import IMarketDataRepository
from Domain.Strategy import engine, increment

_not_calculated = set()


def build_jobs(
    catalog: ICalculationCatalog,
    settings: IWorkerSettingsRepository,
    source_factory: IResultSourceFactory,
    strategy_repository: IStrategyRepository,
    market_data_repository: IMarketDataRepository,
    only_strategies: bool = True,
) -> list[Job]:
    """Create the calculation jobs required by the current database settings."""
    jobs = []
    types, all_params = catalog.types(), catalog.all_params()
    structure_lookback = settings.setting_int("structure_lookback")
    price_basis_wick = settings.setting_int("swing_price_basis_wick")
    timeframes = settings.timeframes()
    if not only_strategies:
        jobs.extend(_information_jobs(
            types, all_params, catalog.templates(), source_factory, structure_lookback, price_basis_wick
        ))
    jobs.extend(_strategy_jobs(
        types,
        all_params,
        structure_lookback,
        price_basis_wick,
        timeframes,
        settings,
        source_factory,
        strategy_repository,
        market_data_repository,
    ))
    return jobs


def _information_jobs(
    types: dict[str, int],
    all_params: dict[int, dict[str, Any]],
    templates: Iterable[tuple[Any, ...]],
    source_factory: IResultSourceFactory,
    structure_lookback: int,
    price_basis_wick: int,
) -> list[Job]:
    jobs = []
    if momentum.NAME in types:
        params = all_params.get(types[momentum.NAME], {})
        jobs.append(Job(momentum.NAME, source_factory.information(types[momentum.NAME]), momentum.context(params),
                        lambda bars, since, until, params=params: momentum.calculate(bars, params, since, until)))
    for name in patterns.PATTERNS:
        if name in types:
            params = all_params.get(types[name], {})
            jobs.append(Job(name, source_factory.information(types[name]), patterns.CONTEXT,
                            lambda bars, since, until, name=name, params=params: patterns.calculate(name, bars, params, since, until)))
    for name, high in ((swing.NAME_HIGH, True), (swing.NAME_LOW, False)):
        if name in types:
            params = all_params.get(types[name], {})
            jobs.append(Job(name, source_factory.information(types[name]), swing.context(params),
                            lambda bars, since, until, high=high, params=params:
                                swing.calculate(high, bars, params, price_basis_wick, since, until), right=swing.context(params)))
    if swing.NAME_HIGH in types and swing.NAME_LOW in types:
        high_params, low_params = all_params.get(types[swing.NAME_HIGH], {}), all_params.get(types[swing.NAME_LOW], {})
        for name, bos in ((structure.NAME_BOS, True), (structure.NAME_CHOCH, False)):
            if name in types:
                jobs.append(Job(name, source_factory.information(types[name]), structure.context(high_params, low_params, structure_lookback),
                                lambda bars, since, until, bos=bos, hp=high_params, lp=low_params:
                                    structure.calculate(bos, bars, hp, lp, structure_lookback, price_basis_wick, since, until)))
        for name in pivot_patterns.RULES:
            if name in types:
                params = all_params.get(types[name], {})
                jobs.append(Job(name, source_factory.information(types[name]), pivot_patterns.context(high_params, low_params, structure_lookback),
                                lambda bars, since, until, name=name, params=params, hp=high_params, lp=low_params:
                                    pivot_patterns.calculate(name, bars, params, hp, lp, structure_lookback, price_basis_wick, since, until),
                                right=pivot_patterns.right(high_params, low_params)))
    for type_enum, display, params_text, type_name, params_total, level_high, level_low in templates:
        template = indicators.from_template(type_name, params_total, params_text)
        if template is None:
            if display not in _not_calculated:
                _not_calculated.add(display)
                print(f"{display}: not calculated, its params do not fit the table indicators (or Python has no function for it)")
            continue
        name, params = template
        jobs.append(Job(display, source_factory.indicator(type_enum, params_text), indicators.context(params),
                        lambda bars, since, until, name=name, params=params, levels=(level_high, level_low):
                            signals.found(name, bars, params, since, until, levels)))
    return jobs


# Increment state of the worker (Judge per strategy and pair): kept between the rounds, when build_jobs runs again.
_JUDGES = {}


def _strategy_jobs(
    types: dict[str, int],
    all_params: dict[int, dict[str, Any]],
    structure_lookback: int,
    price_basis_wick: int,
    timeframes: dict[str, int],
    settings: IWorkerSettingsRepository,
    source_factory: IResultSourceFactory,
    strategy_repository: IStrategyRepository,
    market_data_repository: IMarketDataRepository,
) -> list[Job]:
    jobs = []
    series = settings.setting_int("collection_series")
    names = {type_infor: name for name, type_infor in types.items()}
    for strategy in strategy_repository.list_strategies():
        if not (strategy["strategy_enabled"] and strategy["strategy_available"]):
            continue
        if strategy.get("bar0"):
            continue
        for slot in strategy["slots"]:
            name = names.get(slot["source_id"]) if slot["collection"] == series else None
            if name in pivot_patterns.RULES and swing.NAME_HIGH in types and swing.NAME_LOW in types:
                ppr = all_params.get(types[patterns.PPR_NAME], {}) if patterns.PPR_NAME in types else None
                slot["pattern"] = (
                    name,
                    all_params.get(types[name], {}),
                    all_params.get(types[swing.NAME_HIGH], {}),
                    all_params.get(types[swing.NAME_LOW], {}),
                    ppr,
                )
        tf = engine.event_tf(strategy, timeframes, market_data_repository.tf_seconds)
        last = {}
        fast = increment.supported(strategy, timeframes, market_data_repository)

        def judged(bars, since, until, strategy=strategy, last=last):
            if fast:
                key = (bars.attrs.get("symbol"), bars.attrs.get("tf"))
                held = _JUDGES.get((strategy["strategy_id"],) + key)
                if held is None or held[0] != strategy:   # the strategy changed (or is new): its state is the saved results up to since
                    held = _JUDGES[(strategy["strategy_id"],) + key] = (strategy, increment.make(strategy, timeframes, market_data_repository))
                    if held[1] is not None and since:
                        buys, sells = strategy_repository.open_positions(strategy["strategy_id"], key[0], timeframes[key[1]], since)
                        held[1].restore(buys, sells, since)
                judge = held[1]
                judge.feed(bars)
                return [move for move in judge.moves if move[0] > since and (until is None or move[0] < until)]
            if last.get("bars") is not bars or last.get("span") != (since, until):
                last["bars"], last["span"], last["found"] = bars, (since, until), engine.calculate(
                    strategy, bars, since, until, market_data=market_data_repository, timeframes=timeframes,
                    structure_lookback=structure_lookback, price_basis_wick=price_basis_wick)
            return last["found"]

        for role in ("entry", "exit"):
            jobs.append(Job(
                f"{strategy['name']} {role}",
                source_factory.strategy(strategy["strategy_id"], role),
                engine.context(strategy, structure_lookback),
                lambda bars, since, until, role=role, tf=tf, judged=judged:
                    [] if tf is not None and bars.attrs.get("tf") not in (None, tf) else
                    [(bar_time, side) for bar_time, found_role, side in judged(bars, since, until) if found_role == role],
            ))
    return jobs


def tick_jobs(
    catalog: ICalculationCatalog,
    settings: IWorkerSettingsRepository,
    source_factory: IResultSourceFactory,
    names: dict[int, str],
    strategy_repository: IStrategyRepository,
    market_data_repository: IMarketDataRepository,
) -> list[tuple[dict[str, Any], Any, str, int]]:
    """Build bar-zero strategy targets on configured symbol/timeframe pairs."""
    chart = settings.chart_pair()
    chart_symbol = chart[0] if chart is not None else None
    out = []
    timeframes = settings.timeframes()
    for strategy in strategy_repository.list_strategies():
        if not (strategy.get("bar0") and strategy["strategy_enabled"] and strategy["strategy_available"]):
            continue
        tf = engine.event_tf(strategy, timeframes, market_data_repository.tf_seconds)
        if tf is None:
            continue
        source = source_factory.strategy(strategy["strategy_id"], "entry")
        pairs = sorted(
            (pair for pair in catalog.library_pairs() if names.get(pair[1]) == tf),
            key=lambda pair: (pair[0] != chart_symbol, pair[0]),
        )
        out.extend((strategy, source, symbol, tf_enum) for symbol, tf_enum in pairs)
    return out
