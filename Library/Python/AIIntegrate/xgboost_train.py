"""xgboost_train.py: a first try of XGBoost on the dataset of xgboost_data.py of each symbol of Setting_SymbolTF (its TFs there, the TF a feature), walk-forward: trained on the older samples, judged on the newer.
Concept: skills\\Implementation\\InterGratedXGBoost.md: the score = the probability the trade ends in
profit; the thresholds of the author (AI_MinScore 0.60, AI_MediumScore 0.65, AI_StrongScore 0.80) tell what a filter by the score would have kept.
Nothing is written to the database (the score is a statistic of the Events, not stored). The model goes to MQL5\\Files\\<program>\\XGBoost\\<symbol>.json
(as the models of Kronos_finetune.py: MQL5\\Files\\<program>\\Kronos).
From Library\\Python: python -m AIIntegrate.xgboost_train --database "EA V5 SQLLite\\Database\\EA V5 SQLLite_Common.sqlite3" (every symbol of Setting_SymbolTF; --symbol for one)"""
import argparse
import os

from Application.xgboost_training import train_models
from Infrastructure import mt5_gateway
from Infrastructure import sqlite_gateway
from Infrastructure.xgboost_dataset_repository import XGBoostDatasetRepository
from Infrastructure.xgboost_model import XGBoostModelRepository, XGBoostModelTrainer


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--terminal", default=None, help="path to terminal64.exe when several terminals are installed")
    parser.add_argument("--database", default=None, help="the file the accounts share, under MQL5\\Files (as main.py)")
    parser.add_argument("--symbol", default=None, help="one symbol of Setting_SymbolTF alone; none: every symbol of Setting_SymbolTF")
    args = parser.parse_args()
    if args.database:
        os.environ["LIBDB_FILE"] = args.database
    mt5_gateway.connect(args.terminal)   # first: the relative --database is under the Files folder of the terminal
    db = sqlite_gateway.LibDatabase()
    try:
        train_models(XGBoostDatasetRepository(db), XGBoostModelTrainer(), XGBoostModelRepository(), args.symbol)
    finally:
        db.close()
        mt5_gateway.disconnect()


if __name__ == "__main__":
    main()
