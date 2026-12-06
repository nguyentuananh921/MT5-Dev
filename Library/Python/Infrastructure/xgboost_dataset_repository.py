"""SQLite/MT5 adapter that builds the XGBoost training dataset for one symbol.
Concept: skills\\Implementation\\InterGratedXGBoost.md (Reference: Hlomohang John Borotho, article 22526;
its ONNX and its 12 fixed features are not taken). Change 2026-11-28: the symbol is one TimeSeries (DoEasy): the samples of every TF of the symbol in one
dataset (tf_enum a column), each sample sees the Events of every TF of the symbol (was: one pair, its own TF only). Only the pairs of Setting_SymbolTF
(CSymbolTFManager): the terminal has far too many symbol x TF.
  sample   a row "entry" of StrategyCollection (strategy_id, bar_time, side) on any TF of the symbol; decided when its bar closes (decision_time)
  feature  for every key of BarTimeSeriesCollection (tf, type_infor) and SignalsCollection (tf, type_enum, params) of the symbol: the side of its newest row
           known at the decision (a row is known when its bar closes: no look ahead, Concepts.md TF của Slot) and its age in minutes. The keys are read from
           the database: a new type or TF there is a new feature, nothing to change here
  label    walk-forward from the open of the bar after the entry (the EA sends at the tick after the close), the first that comes ends it:
           the SL of the bases of Setting_Risk.StopLossTemplates (as CTradingControl::StopLossPrice: PSAR its value, ATR the price -/+ ATR x ATRMultiplier,
           the nearest valid one), the TP = the SL distance x TakeProfitRatio, the "exit" row of the strategy for that side (closed at its close).
           1 = in profit, 0 = not; nothing within LOOKAHEAD bars: dropped. In a bar that touches both SL and TP the SL is taken (the worse case)
Read only: nothing is written to the database. The rows also go to a CSV of the Debug folder of the EA for a look.
Only the labelled samples get features (the rows of a symbol are tens of millions: each key is read alone, by the primary key).
From Library\\Python: python -m AIIntegrate.xgboost_data --database "EA V5 SQLLite\\Database\\EA V5 SQLLite_Common.sqlite3" (the symbol of the chart; --symbol)"""
import numpy as np
import pandas as pd

from Application.ports import IXGBoostDatasetRepository
from Domain.xgboost_features import add_key_feature
from Domain.xgboost_labels import LOOKAHEAD, entry_price, label_entry_outcome, stop_price
from Infrastructure import mt5_gateway
from Domain import indicators
from Infrastructure import sqlite_gateway


def _pair_rows(acc, table, key_names, symbol, tf_enum):
    """The rows of a result table on the pair: the key columns, bar_time, signal_direction."""
    columns = ", ".join(key_names)
    return pd.read_sql_query(f"SELECT {columns}, bar_time, signal_direction FROM {table} WHERE name = ? AND tf_enum = ? ORDER BY bar_time",
                             acc, params=(symbol, tf_enum))


def _risk(acc):
    """The keys of Setting_Risk the label needs."""
    values = dict(acc.execute("SELECT name, value FROM Setting_Risk WHERE name IN ('StopLossTemplates', 'TakeProfitRatio', 'ATRMultiplier')").fetchall())
    ids = [int(text) for text in str(values.get("StopLossTemplates", "") or "").split(",") if text.strip().lstrip("-").isdigit()]
    return ids, float(values.get("TakeProfitRatio", 2.0)), float(values.get("ATRMultiplier", 1.5))


def _stop_bases(db, ids, bars):
    """(type_name, buffer 0 on the bars) of each base ON in StopLossTemplates that Python calculates (PSAR, ATR, as CTradingControl::StopLossPrice)."""
    out = []
    for template_id in ids:
        row = db.execute("SELECT i.type_name, i.params_total, t.params FROM Setting_IndicatorTemplate t JOIN indicators i ON i.type_enum = t.type_enum WHERE t.id = ?",
                         (template_id,)).fetchone()
        if row is None or row[0] not in ("SAR", "ATR"):
            continue
        template = indicators.from_template(row[0], row[1], row[2])
        if template is None:
            continue
        buffers, _ = indicators.compute(template[0], bars, template[1])
        out.append((template[0], np.asarray(buffers[0], dtype=float)))
    return out


def _key_feature(out, samples, rows, tf_text, name):
    """The side of the newest row (bar_time, signal_direction) known at the decision of each sample and its age in minutes (NaN: none yet)."""
    add_key_feature(out, samples, rows, mt5_gateway.tf_seconds(tf_text), name)


def features_for_rows(acc, samples, symbol, table, key_names, prefix, tf_names, tf_enums):
    """For each key of the table on the symbol (the TFs tf_enums): the side of its newest row known at the decision of each sample and its age in minutes
    (NaN: none yet). samples sorted by decision_time."""
    out = {}
    columns = ", ".join(key_names)
    keys = acc.execute(f"SELECT DISTINCT tf_enum, {columns} FROM {table} WHERE name = ?", (symbol,)).fetchall()
    where = " AND ".join(f"{name} = ?" for name in key_names)
    for key in (key for key in keys if key[0] in tf_enums):
        tf_enum, rest = key[0], key[1:]
        rows = pd.read_sql_query(f"SELECT bar_time, signal_direction FROM {table} WHERE name = ? AND tf_enum = ? AND {where} ORDER BY bar_time",
                                 acc, params=(symbol, tf_enum) + tuple(rest))
        _key_feature(out, samples, rows, tf_names[tf_enum], prefix + tf_names[tf_enum] + "_" + "_".join(str(part) for part in rest))
    return out


def bar_features(acc, samples, symbol, tf_names, tf_enums):
    """2026-11-28: the features of BarTimeSeriesCollection (one row a bar, the bitmasks of CBar: sqlite_gateway.bar_bits): each type on each TF, as _features
    (name bar_<tf>_<type_infor>, as before)."""
    out = {}
    buy, sell, shift = sqlite_gateway.signal_direction("BUY"), sqlite_gateway.signal_direction("SELL"), sqlite_gateway.setting_int("bar_side_shift")
    for tf_enum in tf_enums:
        bars = pd.read_sql_query(f"SELECT bar_time, candle, smart_money FROM {sqlite_gateway.TABLE_RESULT} WHERE name = ? AND tf_enum = ? ORDER BY bar_time",
                                 acc, params=(symbol, tf_enum))
        for type_infor, (column, bit) in sorted(sqlite_gateway.bar_bits().items()):
            value = bars[column].to_numpy(dtype=np.int64)
            on = (value >> bit) & 1 == 1
            if not on.any():
                continue
            rows = pd.DataFrame({"bar_time": bars["bar_time"].to_numpy()[on],
                                 "signal_direction": np.where((value[on] >> (bit + shift)) & 1 == 1, sell, buy)})
            _key_feature(out, samples, rows, tf_names[tf_enum], f"bar_{tf_names[tf_enum]}_{type_infor}")
    return out


def managed_pairs(db):
    """{symbol: [tf_enum]}: the pairs of Setting_SymbolTF (CSymbolTFManager), the only ones XGBoost learns from (the terminal has far too many)."""
    out = {}
    for symbol, tf_enum in sorted(db.library_pairs()):
        out.setdefault(symbol, []).append(tf_enum)
    return out


def fetch(db, symbol, tf_enums):
    """The dataset of the symbol: one row a labelled sample (strategy_id, tf_enum, bar_time, direction, the features, label) of its TFs tf_enums (the ones of
    Setting_SymbolTF), the features from those TFs too."""
    if not db.tables_ready():
        raise RuntimeError("the tables are not there: the EA makes them when it starts")
    tf_names = {tf_enum: name for name, tf_enum in sqlite_gateway.timeframes().items()}
    parts = []
    for tf_enum in tf_enums:
        part = _fetch_pair(db, symbol, tf_names[tf_enum])
        if part is not None:
            parts.append(part)
    if not parts:
        raise RuntimeError(f"no labelled sample of StrategyCollection on {symbol}")
    samples = pd.concat(parts, ignore_index=True).sort_values("decision_time").reset_index(drop=True)
    features = {}
    features.update(bar_features(db.acc, samples, symbol, tf_names, tf_enums))
    features.update(features_for_rows(db.acc, samples, symbol, sqlite_gateway.TABLE_IND_RESULT, ("type_enum", "params"), "ind_", tf_names, tf_enums))
    return pd.concat([samples, pd.DataFrame(features, index=samples.index)], axis=1)


def _fetch_pair(db, symbol, tf_text):
    """The labelled samples of one pair (strategy_id, tf_enum, bar_time, decision_time, direction, label), None: none. The bars: from the oldest row of the
    strategies on the pair (the database says how far back), WARMUP bars before it for the stop bases."""
    tf_enum = sqlite_gateway.timeframes()[tf_text]
    buy, sell = sqlite_gateway.signal_direction("BUY"), sqlite_gateway.signal_direction("SELL")
    strategy = _pair_rows(db.acc, sqlite_gateway.TABLE_STRATEGY_RESULT, ("strategy_id", "role"), symbol, tf_enum)
    if strategy.empty:
        return None
    #--- Not fetch_closed_bars(..., 0): maxbars of the terminal is 100000000 ("unlimited"), measured: the IPC link to MT5 drops
    bars = mt5_gateway.fetch_closed_bars_since(symbol, tf_text, int(strategy["bar_time"].min()) - indicators.WARMUP_BARS * mt5_gateway.tf_seconds(tf_text))
    bar_index = pd.Series(np.arange(len(bars)), index=bars["time"].astype(np.int64))
    samples = strategy[(strategy["role"] == "entry") & strategy["signal_direction"].isin((buy, sell))].copy()
    #--- 2026-11-29: the bar that holds the time of the row (an entry of a strategy on bar 0 is at the time of its tick, inside a bar); was the bar of that exact time
    bar_times = bars["time"].to_numpy(dtype=np.int64)
    held = np.searchsorted(bar_times, samples["bar_time"].to_numpy(dtype=np.int64), side="right") - 1
    samples["index"] = np.where(held >= 0, held, np.nan)
    samples = samples.dropna(subset=["index"]).astype({"index": int}).sort_values("bar_time").reset_index(drop=True)
    samples["direction"] = np.where(samples["signal_direction"] == buy, 1, -1)
    ids, ratio, atr_multiplier = _risk(db.acc)
    bases = _stop_bases(db.db, ids, bars)
    exit_rows = strategy[strategy["role"] == "exit"].assign(index=lambda f: f["bar_time"].map(bar_index)).dropna(subset=["index"])
    #--- An exit row tells the side it closes (STRATEGY_EVENT_EXIT): the sorted bars of each (strategy_id, side)
    exits = {key: np.sort(group["index"].to_numpy(dtype=np.int64)) for key, group in exit_rows.groupby(["strategy_id", "signal_direction"])}
    #--- The spread of each bar in price (MT5 gives it in points); a bar without it counts none
    spread = bars["spread"].to_numpy(dtype=float) * bars.attrs.get("point", 0.0) if "spread" in bars else np.zeros(len(bars))
    prices = tuple(bars[c].to_numpy(dtype=float) for c in ("high", "low", "open", "close")) + (spread,)
    none = np.empty(0, dtype=np.int64)
    labels = []
    for sample in samples.itertuples():
        side = buy if sample.direction == 1 else sell
        entry = entry_price(prices, sample.index, sample.direction)
        stop = stop_price(bases, sample.index, entry, sample.direction, atr_multiplier)
        labels.append(label_entry_outcome(prices, sample.index, sample.direction, stop, ratio,
                                          exits.get((sample.strategy_id, side), none), LOOKAHEAD))
    #--- decided when its bar closes; 2026-11-29: an entry at the time of a tick (not the open of a bar: a strategy on bar 0) is decided at that time
    times = samples["bar_time"].astype(np.int64)
    decided = np.where(times % mt5_gateway.tf_seconds(tf_text) == 0, times + mt5_gateway.tf_seconds(tf_text), times)
    out = samples[["strategy_id", "bar_time", "direction"]].assign(tf_enum=tf_enum, decision_time=decided, label=labels)
    out = out.dropna(subset=["label"]).astype({"label": int})
    print(f"xgboost_data.py: {symbol} {tf_text}: {len(bars)} bars, {len(samples)} entries ({len(strategy) - len(samples)} other rows), {len(out)} labelled, "
          f"stop bases {[name for name, _ in bases] or 'none'}, TakeProfitRatio {ratio}", flush=True)
    return out if len(out) else None


class XGBoostDatasetRepository(IXGBoostDatasetRepository):
    def __init__(self, db):
        self._db = db

    def managed_pairs(self) -> dict[str, list[int]]:
        return managed_pairs(self._db)

    def fetch(self, symbol: str, tf_enums: list[int]) -> pd.DataFrame:
        return fetch(self._db, symbol, tf_enums)
