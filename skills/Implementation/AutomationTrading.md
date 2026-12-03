> [!NOTE] Draft — Test xong sẽ chuyển concept sang [Concepts.md](../Notes/Concepts.md).

- Nguồn (Author, Series, URL): header của [Setting_SignalPulse.mqh](../../Library/Entities/Settings/Strategy/Setting_SignalPulse.mqh).

- Mục tiêu của Strategy là Trading.
- Mục tiêu của [EA-Module](../AGENTS.md#working-area-ea) là hiển thị các Entry thậm chí các thay đổi của Position tiện theo dõi hiển thị.
- [EA-Module](../AGENTS.md#working-area-ea) chỉ là view và có thể setup để display bất kỳ cái gì. Riêng với các Entry thì ở tất cả các TF.

## Signal Pulse được tính ở đâu
 - **Khai báo:** `CSetting_SignalPulse` (`Bar0(true)`, 6 slot BB / Stoch × M5 / M15 / M30, 12 điều kiện `entry` rule `band_touch` / `level`) → `CStrategyManager::WriteCatalog` ghi `Setting_Strategy` (`bar0`), `Setting_StrategyIndicator`, `Setting_StrategyCondition`.
 - **EA live (RAM):** `TICK_EVENT_NEW` → `CStrategyCollection::JudgeTick` → `CalculateTick` (tester: `RefreshSeries`) → `CStrategyEngine::Calculate` shift 0, mỗi row đọc bar 0 TF slot của nó → `CConditionBandTouch` (close ≤ lower / ≥ upper), `CConditionLevel` (%K < `level_low` / > `level_high`, level theo loại qua `CStrategyPairSlots::Levels`) → `Holds` (mọi row của một phía) → `CStrategyBase::HoldsStart` (lúc bắt đầu đúng) → `StoreRow` → `STRATEGY_EVENT_ENTRY` (`CTradingControl`, `CBarMarkerCollection`).
 - **Python (DB):** `main.py` job theo nến bỏ Strategy Bar0; `run_current_tick` (first chunk của chart rồi tới nay) / `run_history_tick` (lùi, theo `history_on`) → `tick_engine.calculate` (`_band_touch`, `_level` trên bar 0 bằng Bid từng tick) → `StrategyCollection` với `tf_enum` = `engine.event_tf` (M5).

## Entry theo Event của Base (code 2026-11-29, compile 0/0, chờ test terminal)
 - Mỗi điều kiện là Signal của [Base](../Notes/IndicatorConcept.md#base-indicator-strategy) của Slot (rule của Slot, theo [Collections Plan](../../Library/Collections/AGENTS.md#plan)): `close1 <= lower1` (BB M5), `k1 < 25` (Stoch M5)…
 - Event của Base = Signal của nó lật sang một phía; Event lấy ở các Slot TF nhỏ nhất (BB M5, Stoch M5). Có 1 trong 2 Event thì check phần logic còn lại (mọi row entry của phía đó đang đúng; Slot TF lớn hơn là trạng thái).
 - EA: `CStrategyEngine::Events` (tách từ `Calculate`, `Holds` public), `CStrategyBase::RowEvent` (side của từng row ở tick trước, thay `HoldsStart`), `CStrategyCollection::CalculateTick`.
 - Python: `tick_engine.calculate` cùng logic (`engine.event_tf`).
 - Khác trước: Slot TF lớn hơn (M15 / M30) đúng sau cùng không còn tạo Entry.

## Thay đổi 2026-11-29 (compile 0/0, chờ test terminal)
 - **View Join Entry với nến của chart** (`CBarMarkerCollection`), Strategy không có TF ([TF của Slot](../Notes/Concepts.md#tf-của-slot)):
  + `CollectStrategies`: Entry Bar0 ở đúng giây tick của nó (`CStrategySetting::Bar0`), Entry khác ở giây cuối nến của TF đã tính; nến chart chứa thời điểm đó. Trước: đoán Bar0 bằng `time % tf`, vòng lặp dừng sớm nên popup một nến mất Entry Bar0.
  + `ReadStrategies_RAM` (public, tách từ `Read_RAM`); `SBarMarkerRow.at` = thời điểm của row (giây tick).
  + Listener `STRATEGY_EVENT_ENTRY`: so `JudgedTimeframe` thay vì `dparam == chart tf` (Entry live của Signal Pulse M5 không vẽ trên M1).
 - **Cửa sổ Trading** `GUIPannel_Window_TradingInfo.mqh` (`m_window_trading_infomation`, `m_table_trading_information_atBar`): giữ Tab + hover nến (`CKeys::KeyTabState`) → Time (tới giây) | Strategy | Role + side. Marker chỉ có Entry mở cửa sổ này.
  + Popup Shift (`CandleInfo`) bỏ row Strategy: chỉ Signal và Bar information.
  + Cột Price: giá của tick tiếp theo sau row (`CopyTicks` từ giây sau `at`): Ask khi mở BUY / đóng SELL, còn lại Bid.
 - **Click marker → zoom tới nến** (`CBarMarker::OnChartEvent` down + up tại chỗ → `BAR_MARKER_EVENT_CLICK` → `CChartObj::ShowRange(nến ± 10 bar)`), như click đường trade (Profitunity) / pattern.
  + Dùng chung với CandleInfo: `ShownBarColumn`, `MoveWindowBesideCandle`, `KeepBesideCandle`.
 - **Bỏ `m_timeframe` của `CStrategyBase`** (chỉ EA; DB và Python giữ `tf_enum` = TF Python đã tính trên đó):
  + `CStrategyCollection`: một series mỗi (strategy_id, symbol). TF của row trên RAM = `RowsTimeframe` = `JudgedTimeframe(id, ::Period())`: Slot Default → Period của chart (ví dụ "chart M1 … Default (M1)" của [TF của Slot](../Notes/Concepts.md#tf-của-slot)), còn lại → TF nhỏ nhất của Slot.
  + Đổi Period của chart: series của Strategy có Slot Default `Clear()` rồi `OnInitEvent` đọc lại; `ReadRowsFromDB` (không chờ Python) / `ReadDataFromDB(series, from, to)` (sau Python, cho View).
  + `CStrategyBase::StoreRow(…, timeframe)`: `dparam` của Event là TF của row.
  + `CPythonBridge::StoreRow`: chỉ nhận row có `tf_enum` = `JudgedTimeframe`; Trading chỉ nhận Entry của TF đó (trước: Entry của mọi cặp `Setting_SymbolTF` đều được trade).
  + Compile `EA V5 SQLLite.mq5`, `Strategy Parity Engine.mq5`: 0/0.
## Việc chưa làm
 - [] Test terminal các thay đổi trên (đổi Period chart với Profitunity, Signal Pulse trên M1 / M15).
 - [] Thay đổi của Position trong cửa sổ Trading.
 - [] **Tab không hiện Entry** (2026-11-29, BTCUSD M1 nến 12:46): DB có MA Crossover BUY 12:46 M1, EA đã gửi `STRATEGY_EVENT_ENTRY` (log 19:47:05 giờ máy), nhưng chart không có marker BUY và Tab không hiện gì. Marker và Tab cùng đi qua `CBarMarkerCollection::CollectStrategies`. Đã thêm `MY DEBUG TradingInfo` (`ReadStrategies_RAM … -> N rows`, `Tab on the candle …`) ở `GUIPannel_Window_TradingInfo.mqh`, chờ log: không có dòng = phím Tab không nhận; 0 rows = RAM không có row; N rows = cửa sổ bị popup Shift che. Xong thì bỏ debug.
 - [] Gộp marker và Detail hiển thị các dòng trong table (đang dừng để rà logic Signal Pulse).
 - [] Test **CurrentPythonTickWorker** (2026-11-29): Python tính Signal Pulse cho nến trên chart không phụ thuộc `history_on` ([Python AGENTS.md](../../Library/Python/AGENTS.md)). Bảng `StrategyCollection` đã xoá, 4 mark strategy_id 3 của account Exness đã xoá; cần nạp lại EA để Python cha mới start worker này.
 - [] Chưa có test parity Bar0 giữa MQL (`CConditionBandTouch` / `CConditionLevel`) và Python (`tick_engine`): `Strategy Parity Engine.mq5` so theo nến đã đóng.
 - [] Lúc EA khởi động `m_row_side` rỗng: tick đầu mọi row "lật", EA có thể ghi Entry ở tick đầu, Python (warm 600 s) thì không.