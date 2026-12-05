"""Pure feature projection helpers for the XGBoost dataset."""
import numpy as np
import pandas as pd


def add_key_feature(features: dict[str, np.ndarray], samples: pd.DataFrame, rows: pd.DataFrame,
                    timeframe_seconds: int, name: str) -> None:
    """Project the newest result row known at each sample decision and its age in minutes."""
    rows = rows.assign(known_time=rows["bar_time"] + timeframe_seconds)
    found = pd.merge_asof(samples[["decision_time"]], rows[["known_time", "signal_direction"]],
                          left_on="decision_time", right_on="known_time", direction="backward")
    features[name + "_side"] = found["signal_direction"].to_numpy(dtype=np.float32)
    features[name + "_age"] = ((samples["decision_time"].to_numpy() - found["known_time"].to_numpy()) / 60.0).astype(np.float32)
