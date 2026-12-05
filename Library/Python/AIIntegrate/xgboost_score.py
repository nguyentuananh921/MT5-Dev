"""xgboost_score.py: the score of the newest entries of a symbol by its model (xgboost_train.py), timed: how fast one Entry can be scored.
Concept: skills\\Implementation\\InterGratedXGBoost.md: the score is a statistic of the Events in the
database, not stored. The features as xgboost_data.py makes them (the same function), only for the entries scored.
From Library\\Python: python -m AIIntegrate.xgboost_score --database "EA V5 SQLLite\\Database\\EA V5 SQLLite_Common.sqlite3" --symbol BTCUSD"""
import argparse
import os
import time

import numpy as np
import pandas as pd
import xgboost as xgb

from Infrastructure import mt5_gateway
from Infrastructure import sqlite_gateway
from Infrastructure import xgboost_dataset_repository as xgboost_data


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (as main.py)")
    parser.add_argument("--symbol", default=None, help="a symbol of Setting_SymbolTF; none: the symbol of the chart (sqlite_gateway.chart_pair)")
    parser.add_argument("--entries", type=int, default=10, help="how many of the newest entries are scored")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database
    mt5_gateway.connect(args.terminal)
    db = sqlite_gateway.LibDatabase()
    try:
        if not db.tables_ready():   # opens the database of the account too (db.acc)
            raise RuntimeError("the tables are not there: the EA makes them when it starts")
        symbol = args.symbol or sqlite_gateway.chart_pair()[0]
        tf_enums = xgboost_data.managed_pairs(db).get(symbol, [])
        tf_names = {tf_enum: name for name, tf_enum in sqlite_gateway.timeframes().items()}
        started = time.perf_counter()
        model = xgb.XGBClassifier()
        model.load_model(sqlite_gateway.database_path().parent.parent / "XGBoost" / f"{sqlite_gateway.safe(symbol)}.json")
        loaded = time.perf_counter()
        #--- The newest entries of the symbol on its TFs of Setting_SymbolTF, decided when their bar closes
        marks = ",".join("?" * len(tf_enums))
        samples = pd.read_sql_query(f"SELECT strategy_id, tf_enum, bar_time, signal_direction FROM {sqlite_gateway.TABLE_STRATEGY_RESULT} WHERE name = ? AND role = 'entry' "
                                    f"AND tf_enum IN ({marks}) ORDER BY bar_time DESC LIMIT ?", db.acc, params=(symbol, *tf_enums, args.entries))
        samples["direction"] = np.where(samples["signal_direction"] == sqlite_gateway.signal_direction("BUY"), 1, -1)
        samples["decision_time"] = samples["bar_time"] + samples["tf_enum"].map(lambda tf: mt5_gateway.tf_seconds(tf_names[tf]))
        samples = samples.sort_values("decision_time").reset_index(drop=True)
        features = {}
        features.update(xgboost_data.bar_features(db.acc, samples, symbol, tf_names, tf_enums))
        features.update(xgboost_data.features_for_rows(db.acc, samples, symbol, sqlite_gateway.TABLE_IND_RESULT, ("type_enum", "params"), "ind_", tf_names, tf_enums))
        rows = pd.concat([samples, pd.DataFrame(features, index=samples.index)], axis=1)
        built = time.perf_counter()
        names = model.get_booster().feature_names
        scores = model.predict_proba(rows.reindex(columns=names))[:, 1]   # a key the model never saw is left out, one it saw and is gone now is NaN
        scored = time.perf_counter()
        for row, score in zip(rows.itertuples(), scores):
            print(f"  {time.strftime('%Y.%m.%d %H:%M', time.gmtime(row.bar_time))} {tf_names[row.tf_enum]} strategy {row.strategy_id} "
                  f"{'BUY' if row.direction == 1 else 'SELL'}: score {score:.2f}", flush=True)
        print(f"xgboost_score.py: {symbol}, {len(rows)} entries, {len(names)} features: model loaded {loaded - started:.2f} s, "
              f"features from the database {built - loaded:.2f} s, scored {scored - built:.3f} s", flush=True)
    finally:
        db.close()
        mt5_gateway.disconnect()


if __name__ == "__main__":
    main()
