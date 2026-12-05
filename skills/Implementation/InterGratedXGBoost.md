> [!NOTE] Draft — đã code 2026-11-27, compile 0/0, **chưa test trên terminal**. Test xong sẽ chuyển concept sang [Concepts.md](../Notes/Concepts.md).
# Reference-only
- `D:\MT5-Dev\Experts\Hlomohang John Borotho\Integrating AI into 3 Smart Money Concepts (SMC)\22526 SMC AI.mq5`
- `PY_env\SMC_AI_NoteBK.ipynb`: fetch bars, train XGBoost, export `Files\SMConnx\smc_filter.onnx`.
- Bài gốc: https://www.mql5.com/en/articles/22526

## Concept của tác giả
 - Mỗi signal SMC (OB, FVG, BOS) được XGBoost chấm **score** = xác suất chạm TP trước SL.
  + score < `AI_MinScore` (0.60): bỏ signal.
  + score ≥ `AI_MediumScore` (0.65) / `AI_StrongScore` (0.80): Trend Strength Medium / Strong, còn lại Weak.
 - **Label:** walk-forward từ nến signal, 1 = TP chạm trước, 0 = SL chạm trước; không chạm trong 2000 nến thì bỏ.
 - **Feature:** 12 cột cố định (one-hot loại signal, direction, zone width / ATR, khoảng cách tới zone, độ sâu fib, giờ sin/cos, RSI, ADX, range / ATR).
 - **Model vào EA:** ONNX nhúng `#resource`, EA tự tính lại RSI / ADX / ATR / swing bằng tay để khớp feature với Python, `OnnxRun` trong `OnTick`.
 - Lấy concept score / ngưỡng / Weak–Medium–Strong và cách label TP/SL; không lấy ONNX, không lấy 12 feature cố định ([Reference-only](../Notes/Concepts.md#reference-only)).

## Concept trong System
 - **Feature** <a id="system-concept-XGBoost-Feature"></a>: input của XGBoost, tính từ những gì đã lưu trong [Database](../AGENTS.md#working-area-database) (ai [Working on Event](../Notes/Event.md#system-concept-working-on-event) lưu cũng được); flexible: lưu thêm gì thì feature tự cập nhật, không sửa code hay model.  
 - **XGBoost-Model** <a id="system-concept-XGBoost-Model"></a>: cái XGBoost train ra từ [Feature](#system-concept-XGBoost-Feature) và label; là [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) nhưng save ra file, không vào DB.
  + Train tiếp (từ model cũ) khi có sample mới có label: nến mới đóng chạm SL / TP, hoặc Python ghi row `exit` vào `StrategyCollection`; theo Event, không polling DB.
  + [Configuration Setting](../Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting) liên quan đổi (vd `Setting_Risk`, Strategy): train lại từ đầu như Calculation Data cũ ([Working on RAM Rule](../Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule)).
 - **Score** <a id="system-concept-XGBoost-Predict"></a>: output của XGBoost dựa trên [XGBoost-Model](#system-concept-XGBoost-Model), từ [Feature](#system-concept-XGBoost-Feature), xác suất chạm TP trước SL như tác giả; input cho quyết định Entry, không lưu DB. Gửi live tới [EA Module](../AGENTS.md#working-area-ea) qua [Communication Channel](../Notes/CommunicationNote.md#working-area-communication-channel).
  
 - **XGBoost chạy như Kronos** trong [Python Library](../AGENTS.md#working-area-python-lib), dùng [Vendor Library](../AGENTS.md#vendor-library) `Library\xgboost`:

   | | Kronos (đã có) | XGBoost |
   |---|---|---|
   | Train | `Kronos_finetune.py` | train từ Database |
   | Predict | `Application.kronos_forecast.run`, từng pair theo thứ tự Current | predict score cho Event |
   | Trả kết quả | RAM của `communication_hub.py` → TCP (forecast đổi theo bar) | tính ra từ Event trong DB |

 - **Database là SoT** ([WorkingOnRamSaveToDB.md](../Notes/WorkingOnRamSaveToDB.md#database-role)):
  + Feature: [Feature](#system-concept-XGBoost-Feature).
  + Label: TP / SL lấy từ [Strategy](../Notes/Concepts.md#system-concept-Strategy) (Base Indicator Strategy cũng là Strategy), thay `sl_pts` / `tp_pts` cố định của tác giả.

## Implementation
 - [v] Fetch dataset: [Infrastructure dataset adapter](../../Library/Python/Infrastructure/xgboost_dataset_repository.py), with pure label/feature calculations in [Domain](../../Library/Python/Domain/xgboost_labels.py) and [Domain feature projection](../../Library/Python/Domain/xgboost_features.py); the manual CSV command remains in [AIIntegrate](../../Library/Python/AIIntegrate/AGENTS.md).
 - [v] **History worker** ([Python](../../Library/Python/AGENTS.md)): gắn EA 2026-11-27 20:45, parent Python crash ở `main.py` `for symbol, name in db.symbols()` (`ValueError: too many values to unpack`): khối cũ được bỏ comment còn đọc (symbol, name), `sqlite_gateway.symbols()` nay chỉ trả tên. Đã sửa.
  + Gắn lại 20:48: 18 worker History chạy, không lỗi, database locked 0 lần. Mỗi worker chờ lượt ghi ~25% thời gian (vd USDCHF 46 / 182 s).
  + OnInit complete chậm hơn: 22 s (trước khi bật History: 9 s), chart pair vào DB 13 s (trước: 1 s).
  + [] **EA treo khi History chạy** (gắn lại 20:55): 25 process python, CPU 100% (12 logical CPU). Breadcrumb của EA: `OnTimer` từ `m_GraphElementsCollection.OnTimerEvent` tới `m_SymbolsCollection.OnTimerEvent` mất 12.7 s, 6.1 s, 29.3 s. Trong lúc treo, click Open xếp hàng: 3 `TRADE_SETUP_EVENT_SEND` chạy liền nhau (20:56:18, 31.9, 32.3) → 3 Sell XAUUSD 0.07.
  + `CGUIPannel` cập nhật trễ ~20 s: Close All 21:03:26 (RAM 0 position ngay), nhưng `TRADE_EVENT_POSITION_CLOSED x4` tới `m_GUIPannel` lúc 21:03:45; giữa đó `OnTimer` treo 5.4 s ở `m_SymbolsCollection.OnTimerEvent`. Chart cũng trễ (status bar 12:56 khi server 14:03).
 - [v] **Dataset theo symbol** (2026-11-28, symbol là một TimeSeries): các TF của symbol trong `Setting_SymbolTF` gộp một dataset (`tf_enum` là feature); sample thấy Event của mọi TF đó, Event chỉ biết khi nến của nó đóng (`known_time`), `_age` tính bằng phút. XAUUSD M1 riêng: 7.1M nến, 424880 entry, 14247 có label, label 1 = 30%.
 - [v] **Train lần đầu** (2026-11-28, [AIIntegrate](../../Library/Python/AIIntegrate/AGENTS.md)): `AIIntegrate.xgboost_train` là CLI; `Application.xgboost_training` điều phối, Infrastructure `xgboost_model.py` train walk-forward (80% cũ train, 20% mới chấm) và lưu mỗi symbol vào `MQL5\Files\<program>\XGBoost\<symbol>.json` (như Kronos `...\Kronos\<symbol>_<tf>`), không vào DB.
  + BTCUSD (M1, M5, M15, M30): 471 s, 12042 sample, 465 feature; win rate chấm thử 31.8%, score ≥ 0.60: 43 lệnh 34.9%, ≥ 0.65: 18 lệnh 44.4%, ≥ 0.80: không có.
 - **Label = giả vờ vào lệnh rồi đo** (`Domain.xgboost_labels.label_entry_outcome`): mở ở open nến sau tín hiệu, SL / TP theo `Setting_Risk`, đóng khi chạm SL (0), TP (1), row `exit` (lãi 1), quá 2000 nến thì bỏ; nến chạm cả hai tính SL.
  + [v] 2026-11-28: trừ spread (bars là Bid, `spread` × `point` của từng nến): BUY mở ở Ask đóng ở Bid, SELL mở ở Bid đóng ở Ask. Chưa train lại.
  + Mới có 2 Strategy, `StopLossTemplates` rỗng: chỉ Strategy 1 (có `exit`) có label; ít là bình thường.
 - [] **Chấm score** (`xgboost_score.py`): predict 0.08 s nhưng lấy feature 198 s, vì đọc cả lịch sử mỗi key; cần `LIMIT 1` mỗi key trước `decision_time` và model nằm trên RAM. Cùng entry chạy 1 hay 10 entry ra score khác nhau (0.30 / 0.25): chưa rõ vì sao.

## Bàn tiếp (2026-11-28)
 - **Vòng đời [XGBoost-Model](#system-concept-XGBoost-Model):** train lần đầu rồi lưu, sau đó train tiếp để EA có score mà Open Position (EA mẫu chấm xong là tự vào lệnh).
  + Label chỉ có khi trade kết thúc (SL / TP / row `exit`): mỗi lần update chỉ thêm sample mới có kết quả, tiếp từ model cũ (`xgb_model=`), theo Event, không polling DB ([WorkingOnRamSaveToDB](../Notes/WorkingOnRamSaveToDB.md)).
  + Thời gian train không đáng ngại (Anhnt 2026-11-28): lần đầu ~8 phút một symbol, train tiếp chỉ thêm sample mới.
 - **Score tới EA:** dùng [Communication Channel](../Notes/Event.md#system-concept-communication-channel) TCP đã có giữa Python Library và EA Module ([contract TCP](../../Library/Python/AGENTS.md#communication-channel)); không lưu DB.
  + [] Thêm dòng score vào contract của `communication_server.py` / `CPythonBridge` (cùng kiểu `forecast|...`), `CPythonBridge` fire Event lên Bus Channel.
 - [] **Score dẫn tới Open Position:** luồng Entry là `STRATEGY_EVENT_ENTRY` → `TradeEntry` → Trade → Basket → Portfolio → `OpenPosition`. 
  + [v] XGBoost là một [TradingGate](../Notes/Concepts.md#system-concept-TradingGate) (Anhnt 2026-11-28).
  + [] Bàn tiếp khi làm GUI.
  + Ngưỡng 0.60 / 0.65 / 0.80 là Setting trong DB, không hardcode ([Python Avoid Bug](../../Library/Python/AGENTS.md#avoid-bug)).
 - **Lệch thời điểm:** EA tính Entry trên RAM ngay khi nến đóng, Python tính lại rồi mới chấm score: nếu EA chờ score thì trễ bằng thời gian lấy feature + predict, nên phần feature phải nhanh.

## Avoid Bug
 - **SL của label lặp `CTradingControl::StopLossPrice`:** `Domain.xgboost_labels.stop_price` cùng rule PSAR / ATR (như `engine.py` ↔ `CStrategyEngine`); sửa một bên thì sửa cả hai.
 - **Position không có SL không phải bug:** `Setting_Risk.StopLossTemplates` rỗng thì vào lệnh không SL; Trailing (`TrailingTemplates`) chỉ đặt SL khi base có giá trị đúng phía (vd PSAR trên giá cho Sell). Không điều tra lại.
 - **Agent overthinking** (2026-11-27): làm phức tạp vấn đề, hỏi câu Notes đã trả lời (trái [DRY](../AGENTS.md#dry), [Keep it simple](../AGENTS.md#keep-it-simple)). Trước khi hỏi, đối chiếu Notes:
  + Không dùng ONNX: [Python Library](../AGENTS.md#working-area-python-lib) làm được (như Kronos).
  + Không hỏi chỗ lưu score: DB đã lưu Event, score là statistic tính ra từ đó.
  + Label SL/TP lấy từ Strategy (Base Indicator Strategy cũng là Strategy).
  + Không chờ OB, FVG: feature flexible theo DB và Setting.
