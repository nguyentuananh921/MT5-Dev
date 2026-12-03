# AIIntegrate
 Child của [Python Library](../AGENTS.md). Các model AI dùng [Vendor Library](../../../skills/AGENTS.md#vendor-library) (`Library\Kronos`, `Library\xgboost`). Chạy từ `Library\Python`: `python -m AIIntegrate.<module>`.
 ## Implementation
  - [v] `Kronos_forecast.py`: forecast từng pair theo thứ tự Current; `server.py` chạy `run()`, giữ kết quả trên RAM.
  - `Kronos_finetune.py`: finetune tokenizer rồi predictor trên bars của MT5.
  - [v] `xgboost_data.py`: dataset cho XGBoost từ DB, chi tiết ở header file ([concept](../../../skills/Implementation/InterGratedXGBoost.md)).
   + Đo 2026-11-27 (Exness, EURUSD M1, 25872 nến): 1412 entry, 118 feature, 30 sample có label (Strategy 1): `StopLossTemplates` rỗng, Strategy 2 không có row `exit`.
  - `xgboost_train.py`, `xgboost_score.py`: đang làm, ghi ở [InterGratedXGBoost](../../../skills/Implementation/InterGratedXGBoost.md#implementation).
 ## Avoid Bug
  - **`fetch_closed_bars(..., 0)` rớt IPC tới MT5:** `maxbars` của terminal là 100000000; lấy số nến theo DB.
  - **Kronos_finetune.py chưa tuning được:** đã thử chạy nhưng laptop không có card NVIDIA (không có CUDA), nên không train được. `Kronos_forecast.py` vẫn dùng model gốc `NeoQuasar/Kronos-small`.
