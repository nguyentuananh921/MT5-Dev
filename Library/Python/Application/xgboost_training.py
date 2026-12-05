"""Application use case for training and persisting one XGBoost model per managed symbol."""
from Application.ports import IXGBoostDatasetRepository, IXGBoostModelRepository, IXGBoostTrainer

THRESHOLDS = (0.60, 0.65, 0.80)


def train_models(datasets: IXGBoostDatasetRepository, trainer: IXGBoostTrainer,
                 models: IXGBoostModelRepository, symbol_filter: str | None = None) -> None:
    for symbol, tf_enums in datasets.managed_pairs().items():
        if symbol_filter and symbol != symbol_filter:
            continue
        try:
            dataset = datasets.fetch(symbol, tf_enums)
        except RuntimeError as error:
            print(f"xgboost_train.py: {symbol}: {error}", flush=True)
            continue
        if dataset["label"].nunique() < 2:
            print(f"xgboost_train.py: {symbol}: {len(dataset)} labelled samples, one class only: nothing to learn", flush=True)
            continue
        model, features, test_rows = trainer.train(dataset)
        print(f"== {symbol} (TF {sorted(tf_enums)})", flush=True)
        print(f"xgboost_train.py: {len(dataset)} samples, {len(features)} features, trained on "
              f"{len(dataset) - len(test_rows)}, judged on {len(test_rows)}", flush=True)
        print(f"  win rate of every trade judged: {test_rows['label'].mean():.1%}", flush=True)
        for threshold in THRESHOLDS:
            kept = test_rows[test_rows["score"] >= threshold]
            print(f"  score >= {threshold:.2f}: {len(kept)} kept, win rate {kept['label'].mean():.1%}"
                  if len(kept) else f"  score >= {threshold:.2f}: none kept", flush=True)
        importance = trainer.feature_importances(model, features)[:10]
        print("  features that weigh most: " + ", ".join(f"{name} {value:.3f}" for name, value in importance), flush=True)
        path = models.save_model(symbol, model)
        print(f"xgboost_train.py: model written {path}", flush=True)
