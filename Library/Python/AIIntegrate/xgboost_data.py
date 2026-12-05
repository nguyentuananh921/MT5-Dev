"""Standalone XGBoost dataset export command; data access lives in Infrastructure."""
import argparse
import os

from Infrastructure import mt5_gateway, sqlite_gateway
from Infrastructure.xgboost_dataset_repository import (
    LOOKAHEAD,
    XGBoostDatasetRepository,
    bar_features,
    features_for_rows,
    fetch,
    managed_pairs,
)

__all__ = ["LOOKAHEAD", "XGBoostDatasetRepository", "bar_features", "features_for_rows", "fetch", "managed_pairs"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (as main.py)")
    parser.add_argument("--symbol", default=None, help="a symbol of Setting_SymbolTF; none: the symbol of the chart (sqlite_gateway.chart_pair)")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database
    mt5_gateway.connect(args.terminal)
    db = sqlite_gateway.LibDatabase()
    try:
        symbol = args.symbol or sqlite_gateway.chart_pair()[0]
        dataset = XGBoostDatasetRepository(db).fetch(symbol, managed_pairs(db).get(symbol, []))
        features = [column for column in dataset.columns if column.endswith("_side") or column.endswith("_age")]
        path = sqlite_gateway.debug_path(f"xgboost_{sqlite_gateway.safe(symbol)}.csv")
        dataset.to_csv(path, index=False)
        print(f"xgboost_data.py: {len(dataset)} labelled samples, {len(features)} features, label 1 = {dataset['label'].mean():.1%}", flush=True)
        print(dataset.groupby(["tf_enum", "strategy_id"])["label"].agg(["count", "mean"]).to_string(), flush=True)
        print(f"xgboost_data.py: written {path}", flush=True)
    finally:
        db.close()
        mt5_gateway.disconnect()


if __name__ == "__main__":
    main()
