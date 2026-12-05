"""XGBoost vendor adapter for training and persisting model artifacts."""
from pathlib import Path
from typing import Any

import pandas as pd
import xgboost as xgb

from Application.ports import IXGBoostModelRepository, IXGBoostTrainer
from Infrastructure import sqlite_gateway

TEST_SHARE = 0.2


class XGBoostModelTrainer(IXGBoostTrainer):
    def train(self, dataset: pd.DataFrame) -> tuple[Any, list[str], pd.DataFrame]:
        features = [column for column in dataset.columns if column.endswith("_side") or column.endswith("_age")]
        features += ["strategy_id", "direction", "tf_enum"]
        ordered = dataset.sort_values("decision_time").reset_index(drop=True)
        cut = int(len(ordered) * (1 - TEST_SHARE))
        train_rows, test_rows = ordered.iloc[:cut], ordered.iloc[cut:].copy()
        model = xgb.XGBClassifier(n_estimators=300, max_depth=4, learning_rate=0.05, subsample=0.8,
                                  colsample_bytree=0.8, eval_metric="logloss")
        model.fit(train_rows[features], train_rows["label"])
        test_rows["score"] = model.predict_proba(test_rows[features])[:, 1]
        return model, features, test_rows

    def feature_importances(self, model: Any, features: list[str]) -> list[tuple[str, float]]:
        return sorted(zip(features, model.feature_importances_), key=lambda pair: -pair[1])


class XGBoostModelRepository(IXGBoostModelRepository):
    def save_model(self, symbol: str, model: Any) -> Path:
        folder = sqlite_gateway.database_path().parent.parent / "XGBoost"
        folder.mkdir(parents=True, exist_ok=True)
        path = folder / f"{sqlite_gateway.safe(symbol)}.json"
        model.save_model(path)
        return path
