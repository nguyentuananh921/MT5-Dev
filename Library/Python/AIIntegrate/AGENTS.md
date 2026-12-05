# AIIntegrate
Child của [Python Library](../AGENTS.md). Thư mục này giữ CLI chạy tay và công cụ thử nghiệm; production use cases ở `Application\`, model/data adapters ở `Infrastructure\`, pure labeling/feature projection ở `Domain\`. Vendor AI libraries chỉ được dùng như dependency theo [Vendor Library](../../../skills/AGENTS.md#vendor-library). Chạy CLI từ `Library\Python`: `python -m AIIntegrate.<module>`.

## Implementation
- [v] `Kronos_forecast.py` giữ CLI thử một cặp; `Application\kronos_forecast.py` chạy live loop, `Infrastructure\kronos_model.py` tải và gọi Kronos; server compose qua `Infrastructure\communication_server.py`.
- `Kronos_finetune.py` là công cụ nghiên cứu độc lập để finetune tokenizer rồi predictor trên bars của MT5.
- [v] `xgboost_data.py` giữ lệnh export CSV; `Infrastructure\xgboost_dataset_repository.py` dựng dataset từ DB/MT5, `Domain\xgboost_labels.py` và `Domain\xgboost_features.py` giữ phép tính thuần.
  + Đo 2026-11-27 (Exness, EURUSD M1, 25872 nến): 1412 entry, 118 feature, 30 sample có label (Strategy 1): `StopLossTemplates` rỗng, Strategy 2 không có row `exit`.
- [v] `xgboost_train.py` là CLI composition root cho `Application\xgboost_training.py` và Infrastructure trainer/model repository; `xgboost_score.py` vẫn là CLI thử nghiệm. Chi tiết ở [InterGratedXGBoost](../../../skills/Implementation/InterGratedXGBoost.md#implementation).

## Avoid Bug
- **Kronos_finetune.py chưa tuning được:** đã thử chạy nhưng laptop không có card NVIDIA (không có CUDA), nên không train được. `Kronos_forecast.py` vẫn dùng model gốc `NeoQuasar/Kronos-small`.
