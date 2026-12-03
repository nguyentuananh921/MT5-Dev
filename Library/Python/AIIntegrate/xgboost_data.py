"""xgboost_data.py: the dataset XGBoost learns from, fetched from the database (the SoT, WorkingOnRamSaveToDB.md) for one symbol.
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
import argparse
import os

import numpy as np
import pandas as pd

import data
import indicators
import libdb

LOOKAHEAD = 2000   # the bars a trade is followed at most (the author's 2000-bar lookahead)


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


def _stop(bases, index, entry, direction, atr_multiplier):
    """The nearest valid SL of the bases at the bar of the entry signal (shift 1 of the EA: the bar judged), 0 for none."""
    best = 0.0
    for name, values in bases:
        value = values[index]
        if np.isnan(value) or value <= 0:
            continue
        stop = entry - direction * value * atr_multiplier if name == "ATR" else value
        if stop <= 0 or (direction == 1 and stop >= entry) or (direction == -1 and stop <= entry):
            continue
        if best == 0.0 or (direction == 1 and stop > best) or (direction == -1 and stop < best):
            best = stop
    return best


def _entry_price(prices, start, direction):
    """The price the trade opens at: the open of the bar after the signal; the bars are Bid, a BUY pays the Ask (+ the spread of that bar). 0: no next bar."""
    high, low, open_, close, spread = prices
    if start + 1 >= len(open_):
        return 0.0
    return open_[start + 1] + (spread[start + 1] if direction == 1 else 0.0)


def _label(prices, start, direction, stop, ratio, exits):
    """1 / 0 / None of one entry: the bar of the signal is `start`, the trade opens at the open of the next bar. `exits`: the sorted bars of the exit rows.
    Change 2026-11-28: the spread counts (the bars are Bid): a BUY opens at the Ask and closes at the Bid, a SELL opens at the Bid and closes at the Ask
    (its SL / TP / exit are touched by the Bid + the spread of the bar). Was: every price the Bid, the labels too good."""
    high, low, open_, close, spread = prices
    entry = _entry_price(prices, start, direction)
    if entry <= 0:
        return None
    target = entry + direction * abs(entry - stop) * ratio if stop > 0 else 0.0
    place = np.searchsorted(exits, start + 1)
    exit_bar = int(exits[place]) if place < len(exits) else len(open_)
    for j in range(start + 1, min(start + 1 + LOOKAHEAD, len(open_))):
        ask_high, ask_low = high[j] + spread[j], low[j] + spread[j]   # what closes a SELL
        if stop > 0 and ((direction == 1 and low[j] <= stop) or (direction == -1 and ask_high >= stop)):
            return 0   # the SL is on the losing side (_stop): a loss
        if target > 0 and ((direction == 1 and high[j] >= target) or (direction == -1 and ask_low <= target)):
            return 1
        if j == exit_bar:
            close_price = close[j] + (spread[j] if direction == -1 else 0.0)
            return int(direction * (close_price - entry) > 0)
    return None


def _key_feature(out, samples, rows, tf_text, name):
    """The side of the newest row (bar_time, signal_direction) known at the decision of each sample and its age in minutes (NaN: none yet)."""
    rows = rows.assign(known_time=rows["bar_time"] + data.tf_seconds(tf_text))   # known when its bar closes
    found = pd.merge_asof(samples[["decision_time"]], rows[["known_time", "signal_direction"]], left_on="decision_time", right_on="known_time", direction="backward")
    out[name + "_side"] = found["signal_direction"].to_numpy(dtype=np.float32)
    out[name + "_age"] = ((samples["decision_time"].to_numpy() - found["known_time"].to_numpy()) / 60.0).astype(np.float32)


def _features(acc, samples, symbol, table, key_names, prefix, tf_names, tf_enums):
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
    """2026-11-28: the features of BarTimeSeriesCollection (one row a bar, the bitmasks of CBar: libdb.bar_bits): each type on each TF, as _features
    (name bar_<tf>_<type_infor>, as before)."""
    out = {}
    buy, sell, shift = libdb.signal_direction("BUY"), libdb.signal_direction("SELL"), libdb.setting_int("bar_side_shift")
    for tf_enum in tf_enums:
        bars = pd.read_sql_query(f"SELECT bar_time, candle, smart_money FROM {libdb.TABLE_RESULT} WHERE name = ? AND tf_enum = ? ORDER BY bar_time",
                                 acc, params=(symbol, tf_enum))
        for type_infor, (column, bit) in sorted(libdb.bar_bits().items()):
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
    tf_names = {tf_enum: name for name, tf_enum in libdb.timeframes().items()}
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
    features.update(_features(db.acc, samples, symbol, libdb.TABLE_IND_RESULT, ("type_enum", "params"), "ind_", tf_names, tf_enums))
    return pd.concat([samples, pd.DataFrame(features, index=samples.index)], axis=1)


def _fetch_pair(db, symbol, tf_text):
    """The labelled samples of one pair (strategy_id, tf_enum, bar_time, decision_time, direction, label), None: none. The bars: from the oldest row of the
    strategies on the pair (the database says how far back), WARMUP bars before it for the stop bases."""
    tf_enum = libdb.timeframes()[tf_text]
    buy, sell = libdb.signal_direction("BUY"), libdb.signal_direction("SELL")
    strategy = _pair_rows(db.acc, libdb.TABLE_STRATEGY_RESULT, ("strategy_id", "role"), symbol, tf_enum)
    if strategy.empty:
        return None
    #--- Not fetch_closed_bars(..., 0): maxbars of the terminal is 100000000 ("unlimited"), measured: the IPC link to MT5 drops
    bars = data.fetch_closed_bars_since(symbol, tf_text, int(strategy["bar_time"].min()) - indicators.WARMUP_BARS * data.tf_seconds(tf_text))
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
        entry = _entry_price(prices, sample.index, sample.direction)
        stop = _stop(bases, sample.index, entry, sample.direction, atr_multiplier)
        labels.append(_label(prices, sample.index, sample.direction, stop, ratio, exits.get((sample.strategy_id, side), none)))
    #--- decided when its bar closes; 2026-11-29: an entry at the time of a tick (not the open of a bar: a strategy on bar 0) is decided at that time
    times = samples["bar_time"].astype(np.int64)
    decided = np.where(times % data.tf_seconds(tf_text) == 0, times + data.tf_seconds(tf_text), times)
    out = samples[["strategy_id", "bar_time", "direction"]].assign(tf_enum=tf_enum, decision_time=decided, label=labels)
    out = out.dropna(subset=["label"]).astype({"label": int})
    print(f"xgboost_data.py: {symbol} {tf_text}: {len(bars)} bars, {len(samples)} entries ({len(strategy) - len(samples)} other rows), {len(out)} labelled, "
          f"stop bases {[name for name, _ in bases] or 'none'}, TakeProfitRatio {ratio}", flush=True)
    return out if len(out) else None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (as main.py)")
    parser.add_argument("--symbol", default=None, help="a symbol of Setting_SymbolTF; none: the symbol of the chart (libdb.chart_pair)")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database
    data.connect(args.terminal)   # first: the relative --database is under the Files folder of the terminal
    db = libdb.LibDatabase()
    try:
        symbol = args.symbol or libdb.chart_pair()[0]
        dataset = fetch(db, symbol, managed_pairs(db).get(symbol, []))
        features = [c for c in dataset.columns if c.endswith("_side") or c.endswith("_age")]
        path = libdb.debug_path(f"xgboost_{libdb.safe(symbol)}.csv")
        dataset.to_csv(path, index=False)
        print(f"xgboost_data.py: {len(dataset)} labelled samples, {len(features)} features, label 1 = {dataset['label'].mean():.1%}", flush=True)
        print(dataset.groupby(["tf_enum", "strategy_id"])["label"].agg(["count", "mean"]).to_string(), flush=True)
        print(f"xgboost_data.py: written {path}", flush=True)
    finally:
        db.close()
        data.disconnect()


if __name__ == "__main__":
    main()
