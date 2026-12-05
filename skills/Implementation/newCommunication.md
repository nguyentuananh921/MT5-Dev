> [!NOTE] Draft — đang bàn, chưa chốt. Chốt xong sẽ sửa [WorkingOnRamSaveToDB.md](../Notes/WorkingOnRamSaveToDB.md#save-to-db-rule) và [CommunicationNote.md](../Notes/CommunicationNote.md).
-External Flow
 + 
 + https://www.mql5.com/en/articles/16967
- https://www.mql5.com/en/articles/16984
-**GOAL** (đề xuất, đang xem xét): Python tính toàn bộ [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) trên [Python Library](../AGENTS.md#working-area-python-lib), rồi:
  1. Lưu kết quả vào [Database](../AGENTS.md#working-area-database).
  2. Gửi kết quả cho [EA Module](../AGENTS.md#working-area-ea).
 - [EA Module](../AGENTS.md#working-area-ea) không tính nữa: chỉ nhận kết quả, giữ trên RAM, fire [Event](../Notes/Event.md) cho Trading và View.

# New Communication: mọi việc tính ở Python

## Lợi
 - [DRY](../AGENTS.md#dry): rule chỉ viết một lần. Hiện viết hai lần: MQL (`Library\UseCases\Strategies\Conditions\*.mqh`, `CStrategyEngine`) và Python (`Domain\Strategy\engine.py`, `Domain\Strategy\tick_engine.py`), phải có parity test (Profitunity 6/6; Bar0 chưa có).
 - EA nhẹ hơn: `OnTick` không chạy `CStrategyCollection::CalculateTick` / `Calculate`.
 - Kênh gửi đã có: `CPythonBridge::StoreRow` nhận row qua [TCP-Socket](../Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket) → RAM → `STRATEGY_EVENT_ENTRY` (`CTradingControl`, `CBarMarkerCollection` nghe như cũ).

## Việc tính chuyển khỏi EA
 - [v] **Signal của Indicator:** không chuyển riêng. Theo [Collections Plan](../../Library/Collections/AGENTS.md#plan), `CSignalsCollection` bỏ dần, signal của template là [Base Indicator Strategy](../Notes/IndicatorConcept.md#base-indicator-strategy) trong `CStrategyCollection`: đi chung với mục Strategy dưới đây.
 - [v] **Type của nến** (pattern, swing, BOS…): `CBarControl` → Python (`swing`, `patterns`…); Python đã đẩy dòng `BarTimeSeriesCollection|…` qua [TCP-Socket](../Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket), EA nhận ở `CPythonBridge::StoreRow` → `CBarControl::StoreRow`: không có vấn đề.
 - [] **Strategy:** `CStrategyCollection::Calculate` / `CalculateTick`, `CStrategyEngine`, `Conditions\*.mqh` → Python `engine.py` / `tick_engine.py`; EA nhận dòng `StrategyCollection|…` → `STRATEGY_EVENT_ENTRY` / `_EXIT`. Còn [Vướng mắc](#vướng-mắc) 1–5.
 - **Tham số `MqlTradeRequest`**: mỗi tham số là kết quả của một [Strategy](../Notes/Concepts.md#system-concept-Strategy) ([Ghép role](../Notes/Concepts.md#trading)).
  + [v] `sl` của Base PSAR / ATR: tính trên nến, Python đã có `indicators.sar` / `indicators.atr`; chỉ còn gửi qua, đi chung với mục Strategy.
  + [v] `volume`, chặn Basket / Portfolio (RiskManagement), kiểm tra của broker (`SYMBOL_TRADE_STOPS_LEVEL`): không phải [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) (cần equity / position ngay lúc gửi lệnh, không tính lại được từ history): ngoài GOAL, ở lại EA cùng Trading Action.
 - Type của nến và Strategy: dòng gửi và `CPythonBridge::StoreRow` đã có (hiện chỉ dùng cho phần Python tính lịch sử).

### Source object: duplicate có kiểm soát (2026-12-02)

 - [v] **EA:** `CNewTickObj` (owner `CBarTimeSeriesDE`) và `CNewBarObj` (owner `CBarSeriesDE`) tự đọc terminal, fire `TICK_EVENT_*` / `SERIES_EVENTS_NEW_BAR` cho Trading và View.
 - [v] **Python:** `Domain.NewTick` và `Domain.NewBar` tự hỏi terminal; `main.py` dùng chúng trong worker Live.
 - [v] **Chấp nhận duplicate source object:** EA cần tick / nến cho Trading và View; Python cần cho tính toán. Gửi tick EA → Python đã đo 200–260 ms và đã bỏ, nên mỗi bên tự đọc terminal. Duplicate này nhỏ, không phải duplicate calculation.
 - [v] **Test truyền source event:** `TestNewCommunicationChanel.mq5` tự quan sát local NewTick/NewBar; `TestNewCommunicationChanel.py` để Python tự phát hiện rồi gửi timestamp qua `server.py`, EA log timestamp nhận được và `delay_ms` theo `GetTickCount64`. Lần chạy 2026-12-02 19:58–20:00: 323/323 tick và 2/2 bar tới EA; tick khớp local, latency trung bình 17.2 ms, max 47 ms. Chi tiết ở [UpdateNewCommunication.md](UpdateNewCommunication.md).
 - [v] **Test result thật qua pipeline production:** `main.LivePythonWorker` vẫn tính và ghi DB như thường; sau mỗi NewBar hoàn tất, Python gửi thêm `live_measurement` cho `watch_test`, kể cả khi không có Entry/Exit. Server chỉ route marker tới EA Test; client production vẫn nhận nguyên row. EA đo `python_calculation_ms`, `send_to_receive_ms` và `detect_to_receive_ms`. Runtime sample còn chờ.
 - [ ] **Contract semantics, không phải code:** `NewTick`: lần đầu false, `time_msc` đổi là tick mới, im lặng `TICK_PAUSE_SECONDS` là pause / resume. `NewBar`: `bar_time` là open time của nến đã đóng, lần đầu false, so `bar_time`; cùng symbol / TF. Test source hai bên bằng cùng bộ mốc: lần đầu, cùng nến, nến kế, cuối tuần, thiếu nến.
 - [ ] **Python tính một lần, ghi bảng:** `StrategyCollection` cho kết quả Strategy; `BarTimeSeriesCollection` cho type của nến (Marker, alert); các Calculation Data khác theo bảng riêng. Không gom tất cả vào một bảng, nhưng mỗi bảng chỉ một writer là Python.
 - [ ] **EA chỉ đọc:** `CPythonBridge::StoreRow` → RAM → fire Event; không tự tính lại. `CSyncManager` là cổng ready; schema DB và `EventDefines.mqh` là contract chung.
 - [ ] **Bỏ dần tính ở EA:** Strategy nến đóng → Strategy bar 0 → type nến trong `CBarControl::JudgeNewBars` → `CSignalsCollection::JudgePair` → indicator / pattern / XGBoost / Kronos. Parity trước, xoá bản MQL ngay sau; không để hai nguồn sự thật.
 - [ ] **Giữ ở EA:** `CNewTickObj` / `CNewBarObj` cho Trading và View; RAM của row Python gửi; Trading Action, Risk, volume, kiểm tra broker, Entry / Exit, trailing / SL-TP theo tick; View vẽ từ RAM.
 - [] **Chưa chốt:** A/B cho `sl` / trailing (A: Python gửi `sl` mỗi khi đổi; B: EA giữ base PSAR / ATR); dòng 23 và 60 của note này đang ghi A, sửa cùng lúc khi chốt, rồi mới sửa contract dòng `StrategyCollection` và `CTradingControl::StopLossPrice`.

## Kết nối giữa các Working Area (kiểm tra trong code 2026-11-29)
 - [v] Bảng [Working Area Connections](../Notes/CommunicationNote.md#working-area-connections) đúng với code; GOAL đi trên các kết nối đã có, không vướng:
  + EA Module ↔ Python Library: TCP-Socket `127.0.0.1` + `socket_port` của `Setting_PythonBridge` (`CPythonBridge` client, `communication_server.py` server; worker → `python_server_client.send`) + File (cờ).
  + EA-Web ↔ Python Library: HTTP Request (`main.ts` `getJson`: `/bars`, `/symbols`, `/timeframes`, `/strategies`; `communication_server.py`) + WebSocket `/socket`; cùng `socket_port`, `communication_server.py` tách theo 4 byte đầu (`HTTP_STARTS`).
  + Python Library ↔ MT5 terminal: MetaTrader5 package. EA / Python ↔ Database: SQLite.
 - [v] Document còn thiếu (dễ): docstring đầu `communication_server.py` chưa có `/symbols` (thêm 2026-11-30, cùng dòng `StrategyCollection|…`).

## Vướng mắc
 1. [v] **Python Live tính cả cặp của `Setting_SymbolTF`:** `run_live` đi qua mọi cặp (`Round.library`: "V5: Live saves their new bars too"), ghi DB và `python_server_client.send` (`main.py:416`). Docstring cũ "the Library does the others" sai, đã sửa. Chỉ còn việc gửi cho EA ([2](#vướng-mắc), [3](#vướng-mắc)).
 2. [v] **Bar0:** Python đã tính và ghi DB (`run_current_tick` / `tick_step`); chỉ còn gửi cho EA: thêm `python_server_client.send` như `calculate_new` live (`main.py:416`) khi chốt GOAL.
 3. [v] **Dòng bị bỏ khi mất kết nối:** EA ↔ `server.py` là `127.0.0.1` cùng máy, chỉ mất khi một đầu khởi động lại: EA đóng / nạp lại (không có Trading; OnInit đọc lại DB), Python cha chết / treo (worker dừng theo, không có dòng; Python mới → `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE` → EA đọc lại DB), riêng `server.py` chết (cha start lại ≤ 5 s, `WORKER_CHECK_SECONDS`): dòng vài giây đó bỏ, row vẫn ở DB, Entry trễ như lúc EA tắt. DB là nguồn lấy lại: không vướng.
  + Ghi lại cái ngớ ngẩn của agent: đã nêu "mất dòng = mất lệnh, cần EA đọc DB từ `last_update` khi nối lại hoặc Python gửi lại" mà không hỏi trước **khi nào** mất kết nối. Kênh là loopback cùng máy, chỉ mất khi một đầu khởi động lại, và mọi lần khởi động lại đã có đường đọc lại DB ([Working on RAM Rule](../Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule)). Cùng kiểu: vướng mắc 1 (đọc docstring cũ, không đọc code `run_live`), 2 (chỉ thiếu `python_server_client.send`), volume / Risk (không đọc lại GOAL: không phải Calculation Data).
 4. [v] **`is_new`:** như 2, chỉ là tham số khi thêm `python_server_client.send`: `run_current_tick` đã tách hai đường, tick mới (`symbol in ticked`) → `is_new` 1, tính dồn (`behind`) → 0.
 5. [v] **Dòng tới trước khi RAM có nến:** Python biết nến / tick mới sau EA (hỏi terminal mỗi 0.2 s, rồi socket, rồi nhịp `OnTimer`), EA có nến ngay ở `OnTick`: dòng tới sau nến. Dòng `BarTimeSeriesCollection|…` của Python Live đang chạy đường này rồi. `CStrategyBase::StoreRow` không cần nến (`AddRow` theo time).

## EA vẫn giữ
 - [Unrecoverable Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Unrecoverable-Data): account, deal, `TradingOrderDetail` (chỉ EA thấy lúc sự kiện xảy ra).
 - [v] **Trading Action** (gửi lệnh, dời SL, đóng Basket): theo tick ([Concepts](../Notes/Concepts.md#tf-của-slot)), thực hiện ở EA. Trailing = `sl` tính lại khi lệnh đang chạy ([Ghép role](../Notes/Concepts.md#trading)): phần tính là Calculation Data, Python tính theo tick và gửi như Bar0 ([Vướng mắc](#vướng-mắc) 2); EA chỉ dời SL khi nhận. Không phải chốt riêng.
 - Setting Manager: Setting đổi → báo Python xoá kết quả cũ, tính lại (đã có: `jobs|…` qua socket, 2026-11-30 thay `Python_Jobs.flag`; xoá mark).
 - View: vẽ từ RAM, không đổi.

## Ảnh hưởng tới [Working on Event](../Notes/Event.md#system-concept-working-on-event)
 - Object nhận tin từ Communication Channel fire Event lên Bus ([Event.md](../Notes/Event.md#system-concept-communication-channel)) thành đường chính: mọi Event của kết quả tính đến từ `CPythonBridge`; Object sở hữu data (`CStrategyBase`, `CBarControl`) vẫn fire, listener và contract không đổi.
 - `TICK_EVENT_NEW` của EA chỉ còn cho Trading Action và View.
 - [] **Ngoại lệ Indicator** ([Event.md](../Notes/Event.md#system-concept-working-on-event), dòng Ngoại lệ: Object tự Refresh rồi đọc value) hết ở EA nếu Python gửi đủ tham số `MqlTradeRequest`.
 - [] **Poll ở ranh giới:** Python hỏi tick mới 0.2 s (`NewTick`, MetaTrader5 package không đẩy Event), EA hỏi socket mỗi nhịp `OnTimer` (`CPythonBridge::Poll`, MQL không có Event socket). Ghi thành Ngoại lệ như tick ở Event.md.

## Ảnh hưởng tới Marker (`CBarMarkerCollection`)
 - [v] Listener không đổi: Marker nghe `SERIES_EVENTS_*` (do `CBarControl::StoreRow`, `CSignal::StoreRow` fire) và `STRATEGY_EVENT_ENTRY` / `_EXIT` (do `CStrategyBase::StoreRow` fire) rồi `AddPending(nến)`, đọc lại RAM. EA tự tính hay `CPythonBridge::StoreRow` nhận dòng của Python đều đi qua cùng các `StoreRow` đó: cùng Event, cùng contract.
 - Marker thiếu nến mới nếu [Vướng mắc](#vướng-mắc) 5 chưa xong.

## Cần cân nhắc
 - [v] **Strategy Tester:** không cần. Xem kết quả bằng EA vẽ (Marker, cửa sổ Trading), backtest theo plan của [EA-Web](../AGENTS.md#working-area-EA-Web) (TradeCanvas, [Vendor Library](../AGENTS.md#working-area-vendor-lib)) cùng Python. Tester của MT5 chỉ còn cho phần ở lại EA (Risk: [RiskManagement.md](RiskManagement.md)).
 - [v] **Độ trễ:** chấp nhận.
  + EA đọc socket mỗi nhịp `OnTimer`: **16 ms** (`EA_TIMER_MS`, `Configuration\EA Configuration.mqh`): không đáng kể.
  + Python hỏi tick mới: **0.2 s** (`POLL_SECONDS`, `main.NewTick`): phần trễ chính.
  + Strategy theo nến đóng (Profitunity, MA Crossover): ~0.2 s so với nến ≥ 1 phút, không đáng kể. Strategy Bar0 (Signal Pulse): vào lệnh theo giá thị trường, trễ ~0.2–0.3 s = lệch vài point như trượt giá; không phải HFT.
  + [] Đo thời gian `tick_engine.calculate` cho một tick (lấy nến các Slot + tick 600 s).
   * Code 2026-11-29 (`py_compile` ok, chờ chạy): `run_current_tick` hỏi tick mỗi `TICK_POLL_SECONDS = 0.016` (`POLL_SECONDS` 0.2 chung của Live / History giữ nguyên); jobs và chart đọc lại mỗi `WORKER_CHECK_SECONDS` (5 s), không mỗi 16 ms. Mỗi `REPORT_SECONDS` (30 s) ghi `Python_Timing.txt`: polls/s, số bước tick mới, ms trung bình / lớn nhất một bước.
   * [v] Kết quả: [Số liệu đo](../../Library/Entities/Settings/Strategy/AGENTS.md#số-liệu-đo).
  + 0.2 s chỉ là hằng số: MT5 chạy thì `server.py` / worker cũng chạy, MetaTrader5 package đọc thẳng terminal, nên Python hỏi tick được **16 ms như EA** (`fetch_last_tick` ~0.1 ms một lần): trễ còn ~16 ms + 16 ms + thời gian tính. Tách hằng số riêng cho tick worker (vd `TICK_POLL_SECONDS = 0.016`), không đổi `POLL_SECONDS` chung của Live / History.
  + Cách khác: EA gửi tick sang Python qua socket (EA có tick ngay ở `OnTick`, đúng [Working on Event](../Notes/Event.md#system-concept-working-on-event), Python bỏ hỏi định kỳ).
 - [] **Phụ thuộc:** Python treo / chết thì EA không có Event nào của kết quả tính; EA start lại Python sau `hung_ms` (120 s, `Setting_PythonBridge`).

## Số liệu đo
Đã chuyển sang [Strategies — Số liệu đo](../../Library/Entities/Settings/Strategy/AGENTS.md#số-liệu-đo) (2026-12-05).



## Việc chưa làm
 - [v] Chốt: backtest ở EA-Web (TradeCanvas) + Python, không dùng Tester của MT5.
 - [] Chuẩn bị phía Python (tính khẩn trương, tay theo symbol): [UpdatePython.md](UpdatePython.md).
 - [] Chốt rồi: sửa [WorkingOnRamSaveToDB.md](../Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule), [CommunicationNote.md](../Notes/CommunicationNote.md), [Event.md](../Notes/Event.md#system-concept-working-on-event) (Ngoại lệ); plan gỡ phần tính trong EA theo mục [Việc tính chuyển khỏi EA](#việc-tính-chuyển-khỏi-ea).
