"""Infrastructure adapter for loading and querying the Kronos model vendor."""
import sys
import threading
from pathlib import Path

import pandas as pd

from Infrastructure import mt5_gateway

import torch   # 2026-12-02: the default took 1.7-2.2 core of the machine (task manager), the EA's timer lost its beats; one thread is slower a pair but the EA keeps its cores
torch.set_num_threads(1)
try:
    torch.set_num_interop_threads(1)
except RuntimeError:   # already set by another module: the intra-op cap above is the one that matters
    pass

KRONOS_FOLDER = Path(__file__).resolve().parents[2] / "Kronos"


def load_kronos():
    """Its package is named `model` (kronos.py imports `model.module`), like our model.py: taken in under that name, then ours is put back."""
    ours = sys.modules.pop("model", None)
    sys.path.insert(0, str(KRONOS_FOLDER))
    try:
        import model as kronos_model
        return kronos_model.Kronos, kronos_model.KronosPredictor, kronos_model.KronosTokenizer
    finally:
        sys.path.remove(str(KRONOS_FOLDER))
        for name in [n for n in sys.modules if n == "model" or n.startswith("model.")]:
            del sys.modules[name]
        if ours is not None:
            sys.modules["model"] = ours


Kronos, KronosPredictor, KronosTokenizer = load_kronos()

MODEL = "NeoQuasar/Kronos-small"
TOKENIZER = "NeoQuasar/Kronos-Tokenizer-base"
MAX_CONTEXT = 512   # the most bars Kronos-small reads
_predictor = None   # loaded once: a load takes seconds
_predictor_lock = threading.Lock()   # communication_server.py loads it at start while a forecast may already ask for it


def predictor():
    global _predictor
    with _predictor_lock:
        if _predictor is None:
            _predictor = KronosPredictor(Kronos.from_pretrained(MODEL), KronosTokenizer.from_pretrained(TOKENIZER), max_context=MAX_CONTEXT)
    return _predictor


def forecast(symbol, tf_text, bars, lookback=MAX_CONTEXT):
    """The `bars` bars after the newest closed one: DataFrame time (s), open, high, low, close, volume, oldest first."""
    return forecast_of(mt5_gateway.fetch_closed_bars(symbol, tf_text, lookback), tf_text, bars)


def forecast_of(df, tf_text, bars, model=None):
    """Forecast from closed bars already read; model inference does not hold the terminal lock.
    The times go on one TF step at a time (a weekend is not skipped). `model`: another KronosPredictor (Kronos_finetune.py --evaluate), else the one of MODEL."""
    x_df = pd.DataFrame({"open": df["open"], "high": df["high"], "low": df["low"], "close": df["close"], "volume": df["tick_volume"].astype(float)})
    x_time = pd.to_datetime(df["time"], unit="s")
    step = mt5_gateway.tf_seconds(tf_text)
    last = int(df["time"].iloc[-1])
    y_time = pd.Series(pd.to_datetime([last + step * (i + 1) for i in range(bars)], unit="s"))
    pred = (model or predictor()).predict(df=x_df, x_timestamp=x_time, y_timestamp=y_time, pred_len=bars, T=1.0, top_p=0.9, sample_count=1, verbose=False)
    pred = pred.reset_index(drop=True)
    pred.insert(0, "time", [last + step * (i + 1) for i in range(bars)])
    return pred[["time", "open", "high", "low", "close", "volume"]]


class KronosForecastModel:
    @property
    def max_context(self) -> int:
        return MAX_CONTEXT

    def load(self) -> None:
        predictor()

    def forecast(self, bars_df: pd.DataFrame, tf_text: str, forecast_bars: int) -> pd.DataFrame:
        return forecast_of(bars_df, tf_text, forecast_bars)
