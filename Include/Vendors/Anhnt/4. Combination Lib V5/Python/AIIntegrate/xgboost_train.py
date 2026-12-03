"""xgboost_train.py: a first try of XGBoost on the dataset of xgboost_data.py of each symbol of Setting_SymbolTF (its TFs there, the TF a feature), walk-forward: trained on the older samples, judged on the newer.
Concept: skills\\Implementation\\InterGratedXGBoost.md: the score = the probability the trade ends in
profit; the thresholds of the author (AI_MinScore 0.60, AI_MediumScore 0.65, AI_StrongScore 0.80) tell what a filter by the score would have kept.
Nothing is written to the database (the score is a statistic of the Events, not stored). The model goes to MQL5\\Files\\<program>\\XGBoost\\<symbol>.json
(as the models of Kronos_finetune.py: MQL5\\Files\\<program>\\Kronos).
From Library\\Python: python -m AIIntegrate.xgboost_train --database "EA V5 SQLLite\\Database\\EA V5 SQLLite_Common.sqlite3" (every symbol of Setting_SymbolTF; --symbol for one)"""
import argparse
import os

import xgboost as xgb

import data
import libdb
from AIIntegrate import xgboost_data

TEST_SHARE = 0.2                   # the newest samples judged, never seen in training
THRESHOLDS = (0.60, 0.65, 0.80)    # AI_MinScore, AI_MediumScore, AI_StrongScore of the author


def train(dataset):
    """The model on the older samples and what it says on the newer: (model, the test rows with their score)."""
    features = [c for c in dataset.columns if c.endswith("_side") or c.endswith("_age")] + ["strategy_id", "direction", "tf_enum"]
    dataset = dataset.sort_values("decision_time").reset_index(drop=True)
    cut = int(len(dataset) * (1 - TEST_SHARE))
    train_rows, test_rows = dataset.iloc[:cut], dataset.iloc[cut:].copy()
    model = xgb.XGBClassifier(n_estimators=300, max_depth=4, learning_rate=0.05, subsample=0.8, colsample_bytree=0.8, eval_metric="logloss")
    model.fit(train_rows[features], train_rows["label"])   # NaN (no Event yet) is handled by XGBoost itself
    test_rows["score"] = model.predict_proba(test_rows[features])[:, 1]
    return model, features, test_rows


def report(dataset, test_rows, model, features):
    print(f"xgboost_train.py: {len(dataset)} samples, {len(features)} features, trained on {len(dataset) - len(test_rows)}, judged on {len(test_rows)}", flush=True)
    print(f"  win rate of every trade judged: {test_rows['label'].mean():.1%}", flush=True)
    for threshold in THRESHOLDS:
        kept = test_rows[test_rows["score"] >= threshold]
        print(f"  score >= {threshold:.2f}: {len(kept)} kept, win rate {kept['label'].mean():.1%}" if len(kept) else f"  score >= {threshold:.2f}: none kept", flush=True)
    importance = sorted(zip(features, model.feature_importances_), key=lambda pair: -pair[1])[:10]
    print("  features that weigh most: " + ", ".join(f"{name} {value:.3f}" for name, value in importance), flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (as main.py)")
    parser.add_argument("--symbol", default=None, help="one symbol of Setting_SymbolTF alone; none: every symbol of Setting_SymbolTF")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database
    data.connect(args.terminal)   # first: the relative --database is under the Files folder of the terminal
    db = libdb.LibDatabase()
    try:
        #--- What to learn is read from the database (the SoT, WorkingOnRamSaveToDB.md): the pairs of Setting_SymbolTF (CSymbolTFManager), one model a symbol
        #--- (the symbol is one TimeSeries, its TFs of Setting_SymbolTF in one dataset)
        pairs = xgboost_data.managed_pairs(db)
        for symbol, tf_enums in pairs.items():
            if args.symbol and symbol != args.symbol:
                continue
            try:
                dataset = xgboost_data.fetch(db, symbol, tf_enums)
            except RuntimeError as error:
                print(f"xgboost_train.py: {symbol}: {error}", flush=True)
                continue
            if dataset["label"].nunique() < 2:
                print(f"xgboost_train.py: {symbol}: {len(dataset)} labelled samples, one class only: nothing to learn", flush=True)
                continue
            model, features, test_rows = train(dataset)
            print(f"== {symbol} (TF {sorted(tf_enums)})", flush=True)
            report(dataset, test_rows, model, features)
            folder = libdb.database_path().parent.parent / "XGBoost"   # as Kronos_finetune.py: MQL5\Files\<program>\XGBoost, next to the Debug folder
            folder.mkdir(parents=True, exist_ok=True)
            path = folder / f"{libdb.safe(symbol)}.json"
            model.save_model(path)
            print(f"xgboost_train.py: model written {path}", flush=True)
    finally:
        db.close()
        data.disconnect()


if __name__ == "__main__":
    main()
