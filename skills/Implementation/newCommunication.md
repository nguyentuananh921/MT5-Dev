> [!NOTE] Draft — đang bàn, chưa chốt. Chốt xong sẽ sửa [WorkingOnRamSaveToDB.md](../Notes/WorkingOnRamSaveToDB.md#save-to-db-rule) và [CommunicationNote.md](../Notes/CommunicationNote.md).
-External Flow
 + 
 + https://www.mql5.com/en/articles/16967
- https://www.mql5.com/en/articles/16984
-**GOAL** xem xét việc Chuyển mọi việc tính [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) sang [Python Library](../AGENTS.md#working-area-python-lib). Python chủ động làm 2 việc:
  1. Tính toán và lưu vào [Database](../AGENTS.md#working-area-database).
  2. Gửi kết quả cho [EA Module](../AGENTS.md#working-area-ea).
 - [EA Module](../AGENTS.md#working-area-ea) không phải tính nữa: nhận kết quả, giữ trên RAM, fire [Event](../Notes/Event.md) cho Trading và View.

# New Communication: mọi việc tính ở Python

## Lợi
 - [DRY](../AGENTS.md#dry): rule chỉ viết một lần. Hiện viết hai lần: MQL (`Library\UseCases\Strategies\Conditions\*.mqh`, `CStrategyEngine`) và Python (`Strategy\engine.py`, `Strategy\tick_engine.py`), phải có parity test (Profitunity 6/6; Bar0 chưa có).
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
  + EA Module ↔ Python Library: TCP-Socket `127.0.0.1:8765` (`CPythonBridge` client, `server.py` hub; worker → `hub.send`) + File (cờ).
  + EA-Web ↔ Python Library: HTTP Request (`main.ts` `getJson`: `/bars`, `/symbols`, `/timeframes`, `/strategies`; `server.py:207-216`) + WebSocket `/socket`; cùng port 8765, `server.py` tách theo 4 byte đầu (`HTTP_STARTS`).
  + Python Library ↔ MT5 terminal: MetaTrader5 package. EA / Python ↔ Database: SQLite.
 - [v] Document còn thiếu (dễ): docstring đầu `server.py` chưa có `/symbols` (thêm 2026-11-30, cùng dòng `StrategyCollection|…`).

## Vướng mắc
 1. [v] **Python Live tính cả cặp của `Setting_SymbolTF`:** `run_live` đi qua mọi cặp (`Round.library`: "V5: Live saves their new bars too"), ghi DB và `hub.send` (`main.py:416`). Docstring cũ "the Library does the others" sai, đã sửa. Chỉ còn việc gửi cho EA ([2](#vướng-mắc), [3](#vướng-mắc)).
 2. [v] **Bar0:** Python đã tính và ghi DB (`run_current_tick` / `tick_step`); chỉ còn gửi cho EA: thêm `hub.send` như `calculate_new` live (`main.py:416`) khi chốt GOAL.
 3. [v] **Dòng bị bỏ khi mất kết nối:** EA ↔ `server.py` là `127.0.0.1` cùng máy, chỉ mất khi một đầu khởi động lại: EA đóng / nạp lại (không có Trading; OnInit đọc lại DB), Python cha chết / treo (worker dừng theo, không có dòng; Python mới → `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE` → EA đọc lại DB), riêng `server.py` chết (cha start lại ≤ 5 s, `WORKER_CHECK_SECONDS`): dòng vài giây đó bỏ, row vẫn ở DB, Entry trễ như lúc EA tắt. DB là nguồn lấy lại: không vướng.
  + Ghi lại cái ngớ ngẩn của agent: đã nêu "mất dòng = mất lệnh, cần EA đọc DB từ `last_update` khi nối lại hoặc Python gửi lại" mà không hỏi trước **khi nào** mất kết nối. Kênh là loopback cùng máy, chỉ mất khi một đầu khởi động lại, và mọi lần khởi động lại đã có đường đọc lại DB ([Working on RAM Rule](../Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule)). Cùng kiểu: vướng mắc 1 (đọc docstring cũ, không đọc code `run_live`), 2 (chỉ thiếu `hub.send`), volume / Risk (không đọc lại GOAL: không phải Calculation Data).
 4. [v] **`is_new`:** như 2, chỉ là tham số khi thêm `hub.send`: `run_current_tick` đã tách hai đường, tick mới (`symbol in ticked`) → `is_new` 1, tính dồn (`behind`) → 0.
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
   * [v] Kết quả: [Số liệu đo](#số-liệu-đo).
  + 0.2 s chỉ là hằng số: MT5 chạy thì `server.py` / worker cũng chạy, MetaTrader5 package đọc thẳng terminal, nên Python hỏi tick được **16 ms như EA** (`fetch_last_tick` ~0.1 ms một lần): trễ còn ~16 ms + 16 ms + thời gian tính. Tách hằng số riêng cho tick worker (vd `TICK_POLL_SECONDS = 0.016`), không đổi `POLL_SECONDS` chung của Live / History.
  + Cách khác: EA gửi tick sang Python qua socket (EA có tick ngay ở `OnTick`, đúng [Working on Event](../Notes/Event.md#system-concept-working-on-event), Python bỏ hỏi định kỳ).
 - [] **Phụ thuộc:** Python treo / chết thì EA không có Event nào của kết quả tính; EA start lại Python sau `hung_ms` (120 s, `Setting_PythonBridge`).

## Số liệu đo
 ### CurrentPythonTickWorker, `TICK_POLL_SECONDS = 0.016` (2026-11-29, Signal Pulse)
  - Điều kiện: Chủ nhật, chỉ BTCUSD, BTCUSDT có tick (XAUUSD, XAGUSD nghỉ); chart BTCUSD M1. Nguồn: `Python_Timing.txt` (mỗi `REPORT_SECONDS` 30 s).

  | Lúc | polls/s | Bước tick mới / 30 s | ms trung bình một bước | ms lớn nhất |
  |---|---|---|---|---|
  | 21:12:28 | 44 | 59 | 56.6 | 156.6 |
  | 21:12:58 | 47 | 55 | 60.0 | 136.1 |
  | 21:13:28 | 53 | 56 | 47.8 | 79.7 |

  - CPU của worker: ~11% một core (đo `TotalProcessorTime` 5 s).
  - polls/s không đủ 62.5: vòng lặp + độ phân giải `sleep` của Windows ~15.6 ms.
  - Một bước = `tick_engine.calculate` (lấy lại nến 6 Slot + tick 600 s) + ghi DB.
 ### EA báo tick cho Python (2026-11-29, đã thử, **bỏ 2026-11-30**)
  - [v] Kết luận (Anhnt 2026-11-30): Python chạy độc lập ([UpdatePython.md](UpdatePython.md#định-hướng)), tay tick tự hỏi terminal (`NewTick` 16 ms); code thử dưới đây đã gỡ ở EA, `server.py`, `main.py`. Số đo giữ lại để tham khảo.
  - Python không tự biết tick mới, chỉ EA biết (`TICK_EVENT_NEW`: tick của chart ở `OnTick`, các symbol khác ở nhịp `OnTimer` 16 ms). Thử: EA chủ động báo, Python tính rồi đẩy lại.
  - EA (`CPythonBridge::OnChartEvent`): `TICK_EVENT_NEW` → gửi `tick|<symbol>|<time_msc>|<stamp_us>` (`GetMicrosecondCount`).
  - `server.py` (`receive`): `tick_listen` → client là tick worker; `tick|…` → các tick worker; `tick_done|…` → các EA.
  - Worker (`main.TickListen`, `run_current_tick`): thread đọc `tick|…` vào queue, worker chờ trên queue (không hỏi terminal); tính xong → `hub.send` `tick_done|<symbol>|<stamp_us>|<calc_ms>`. Không nghe được EA thì quay lại `NewTick` (`TICK_POLL_SECONDS`).
  - EA (`CPythonBridge::TickDone`) đo khứ hồi trên đồng hồ của EA, mỗi 30 s `Print`: `MY DEBUG CPythonBridge tick -> Python -> tick_done: n ticks, round trip … ms avg, … ms max, of it the calculation … ms avg`. Worker vẫn ghi `Python_Timing.txt`.
  - Compile `EA V5 SQLLite.mq5` 0/0, `py_compile` ok.
  - Kết quả 21:35–21:39 (Chủ nhật, BTCUSD + BTCUSDT; lúc này các History worker cũng đang chạy):

  | EA in lúc | ticks / 30 s | khứ hồi trung bình | khứ hồi lớn nhất | phần tính (Python) |
  |---|---|---|---|---|
  | 21:35:28 | 108 | 236.0 ms | 568.8 ms | 29.7 ms |
  | 21:35:58 | 74 | 204.1 ms | 445.6 ms | 32.5 ms |
  | 21:36:29 | 76 | 217.1 ms | 368.3 ms | 34.0 ms |
  | 21:36:59 | 47 | 214.9 ms | 496.1 ms | 41.1 ms |
  | 21:37:29 | 77 | 211.1 ms | 447.4 ms | 33.7 ms |
  | 21:37:59 | 81 | 257.4 ms | 3301.6 ms | 25.8 ms |
  | 21:38:29 | 137 | 210.7 ms | 466.4 ms | 18.6 ms |
  | 21:38:59 | 109 | 202.6 ms | 417.8 ms | 27.7 ms |

   * Worker (`Python_Timing.txt`): 49–60 bước tick mới / 30 s, 43.7–45.9 ms trung bình, tối đa 65.7 ms một bước (gồm ghi DB).
   * Khứ hồi ~**200–260 ms**, phần tính chỉ ~20–40 ms: ~**170 ms nằm ngoài phần tính** (EA gửi trong lúc dispatch, `server.py` chuyển, worker → hub → `server.py`, EA đọc ở `OnTimer`). Chưa biết đoạn nào.
   * [] Tách đoạn: `server.py` và worker cùng đồng hồ (`time.monotonic` của Windows dùng chung QPC) → đo `server nhận tick` → `worker nhận` → `worker xong` → `server nhận tick_done`; phần còn lại là phía EA (gửi trong dispatch, `Poll` ở `OnTimer` khi luồng EA bận).
   * [] Đo lại khi History worker nghỉ (`history_on = 0`) để bỏ tranh CPU / hàng ghi DB.
 ### Tách bạch các giai đoạn (code 2026-11-29, compile 0/0, `py_compile` ok, chờ đo)
  - **OnInit của EA (không tính vào khứ hồi):** thứ tự hiện tại đã là: các Manager / Collection → `m_PythonBridge.OnInitEvent` (start Python, `EA V5 SQLLite.mq5:184`) → Marker → GUI (`m_GUIPannel.OnInit`, vẽ vời) → `EventSetMillisecondTimer`. Python tính trong lúc EA vẽ GUI; EA chỉ mở TCP tới `server.py` ở `OnTimer` sau OnInit (`CPythonBridge::TryConnect`), đọc DB khi Python báo xong first chunk (`PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE`, kênh File).
  - **Mỗi tick, tách khứ hồi:** `server.py` và worker ghi giờ của PC (`time.time()` ms) vào dòng; EA tách: EA (gửi trong dispatch + `Poll` ở `OnTimer` + 2 chặng EA ↔ `server.py`) | `server.py` → worker | worker (chờ lượt + tính; trong đó phần tính) | worker → hub → `server.py`.
  - **Trước / sau Current Python:** EA in riêng `during` / `after` (đổi khi có `PYTHON_CURRENT_DONE_FILE`, về `during` khi `PYTHON_BRIDGE_EVENT_CURRENT_START`).
  - Dòng EA in mỗi 30 s: `MY DEBUG CPythonBridge tick -> Python -> tick_done (during|after Current Python): n ticks, round trip … ms avg, … ms max = EA … + server.py->worker … + worker … (calculation …) + worker->server.py … ms avg`.
  - Kết quả (EA nạp ~21:52, nối `server.py` 21:52:41, Current Python xong 21:52:56; Chủ nhật, BTCUSD + BTCUSDT; History worker đang chạy). Current chạy chưa tới 30 s nên chưa có dòng `during`:

  | EA in lúc | Giai đoạn | ticks / 30 s | khứ hồi TB | khứ hồi max | EA | server.py → worker | worker (chờ + tính) | trong đó tính | worker → server.py |
  |---|---|---|---|---|---|---|---|---|---|
  | 21:53:26 | after Current | 64 | 218.7 ms | 480.7 ms | **161.0 ms** | 0.4 ms | 57.1 ms | 46.0 ms | 0.3 ms |
  | 21:53:56 | after Current | 64 | 228.2 ms | 580.3 ms | **163.6 ms** | 0.5 ms | 63.7 ms | 47.8 ms | 0.3 ms |

  - Đo tiếp 22:01–22:05 (cùng EA `.ex5` 21:49:48 gắn ~21:52, cùng Python 21:52:02; không có phần tính trong trích log):

  | EA in lúc | khứ hồi TB | khứ hồi max | EA | server.py → worker | worker (chờ + tính) |
  |---|---|---|---|---|---|
  | 22:01:32 | 200.8 ms | 390.4 ms | 162.1 ms | 0.4 ms | 38.0 ms |
  | 22:02:02 | 222.1 ms | 586.9 ms | 169.4 ms | 0.4 ms | 52.0 ms |
  | 22:02:32 | 210.6 ms | 320.5 ms | 168.3 ms | 0.4 ms | 41.5 ms |
  | 22:03:03 | 208.0 ms | 632.1 ms | 160.2 ms | 0.4 ms | 47.0 ms |
  | 22:03:33 | 216.7 ms | 342.6 ms | 171.0 ms | 0.4 ms | 45.0 ms |
  | 22:04:03 | 226.4 ms | 682.3 ms | 174.6 ms | 0.4 ms | 51.1 ms |
  | 22:04:33 | 225.8 ms | 324.7 ms | 178.3 ms | 0.4 ms | 46.8 ms |
  | 22:05:04 | 203.5 ms | 862.7 ms | 152.0 ms | 0.4 ms | 50.8 ms |

   * Ổn định qua 10 lần đo (21:53–22:05): khứ hồi 200–228 ms, **EA 152–178 ms**, Python ↔ `server.py` 0.4 ms, worker 38–64 ms.
   * Chặng Python ↔ `server.py` < 1 ms. Python (chờ + tính) ~60 ms, phần tính ~47 ms.
   * **~160 ms (≈ 75%) nằm ở phía EA:** tick được gửi khi EA drain Bus cuối callback (`DispatchBusEvents`), `tick_done` được đọc ở `Poll` trong `OnTimer`; luồng của EA bận (một luồng cho `OnTick` / `OnTimer` / `OnChartEvent`).
   * [] Tách tiếp phía EA: từ `TICK_EVENT_NEW` (time_msc) tới lúc `Send`, và khoảng cách giữa hai lần `Poll` (nhịp `OnTimer` thực tế, không phải 16 ms).
 ### Nhầm của agent: EA đọc socket mỗi 250 ms, không phải 16 ms
  - `OnTimer` gọi `m_PythonBridge.OnTimerEvent()` (→ `Poll`) **trong** khối `EA_SERIES_REFRESH_MS` (250 ms, `EA V5 SQLLite.mq5:299-316`): dòng của Python về tới socket chờ trung bình ~125 ms, tối đa 250 ms mới được đọc. Đây là phần lớn của ~160 ms "phía EA", không phải "luồng EA bận" như agent đoán. Tick của symbol khác chart (vd BTCUSDT) cũng chỉ thấy mỗi 250 ms (`RefreshSeriesAllExceptCurrent`); tick của symbol chart đi `OnTick` ngay.
  - Sửa (2026-11-29, compile 0/0, chờ đo): **đọc socket theo Event, không trong OnTimer**: `CPythonBridge::OnChartEvent` gọi `Poll` ở mỗi Event EA xử lý (MQL không có Event socket; `SocketIsReadable` rẻ); `OnTimerEvent` chỉ còn nối lại / start Python.
  - Kết quả (EA `.ex5` 22:24:06, nối `server.py` 22:27:05, Current xong 22:27:31): **tệ hơn**.

  | EA in lúc | Giai đoạn | khứ hồi TB | khứ hồi max | EA | worker (tính) |
  |---|---|---|---|---|---|
  | 22:27:21 | during Current | 528.9 ms | 2528.7 ms | 459.9 ms | 67.8 (49.5) ms |
  | 22:28:01 | after Current | 307.1 ms | 1095.6 ms | 267.2 ms | 39.3 (35.2) ms |
  | 22:28:31 | after Current | 578.7 ms | 1635.5 ms | 502.5 ms | 75.5 (51.0) ms |

   * Phía EA 267–502 ms (trước 152–178 ms): Event của EA thưa hơn nhịp 250 ms (BTCUSD 2–3 tick / s; tick BTCUSDT chỉ thấy theo nhịp 250 ms), dòng của Python chờ tới Event kế tiếp mới được đọc.
   * Socket không có Event: đọc chỉ theo Event của EA là không đủ. Đề xuất: đọc ở mỗi Event **và** ở mỗi nhịp `OnTimer` (16 ms, ngoài khối 250 ms); nhịp `OnTimer` là Event timer của terminal ([Ngoại lệ](../Notes/Event.md#system-concept-working-on-event) như tick).
   * (So sánh trước khi gắn EA mới, 22:22–22:25, EA cũ, History worker nặng: EA 121–197 ms, worker 83–317 ms.)
  - [] Tick của symbol khác chart vẫn theo nhịp 250 ms (`EA_SERIES_REFRESH_MS`).
 ### Đọc lại số đo theo nguyên tắc (2026-11-29)
  - Nguyên tắc ([Save to DB Rule](../Notes/WorkingOnRamSaveToDB.md#save-to-db-rule)): việc nặng Python làm, việc nhẹ EA làm.
  - Hiện tại: Python tính tất cả và ghi [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data); EA chỉ ghi DB 2 loại: [Unrecoverable Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Unrecoverable-Data) và [Configuration Setting](../Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting). Còn lại **hai bên cùng tính** (EA live trên RAM: `CStrategyCollection::CalculateTick`, Marker, Collection…).
  - Vì vậy ~160 ms "phía EA" là luồng EA bận việc của chính nó, không phải đường truyền. Bỏ phần EA tự tính (GOAL) là cách tối ưu chính.
  - Không phải tick nào cũng có chuyện: `tick_done` mỗi tick chỉ để đo. Chỉ tick ra Entry mới cần nhanh; đo độ trễ từ tick tới lúc EA nhận Entry.
  - [] Đo EA bận gì trong ~160 ms (`MY DEBUG DispatchEvent` / Breadcrumb theo từng Object); phần thuộc GOAL thì bỏ khỏi EA, phần còn lại (View, Trading Action) tối ưu theo [Avoid Bug](../rules/2.%20CodingRule.md#avoid-bug).
 ### Áp dụng [Working on Event](../Notes/Event.md#system-concept-working-on-event) giữa Python và EA
  - Python tính thấy cái gì **mới** (thay đổi có ý nghĩa, [Event](../Notes/Event.md#system-concept-event): Entry / Exit, type của nến…) thì Send sang EA như một Event, kèm đủ data; không gửi gì khi không có gì mới.
  - Đã có sẵn: `hub.py` ("as events with all their data (Working with Event)"), EA nhận ở `CPythonBridge::StoreRow` → Object sở hữu data fire Event lên Bus ([Event.md](../Notes/Event.md#system-concept-communication-channel): Object nhận tin từ Communication Channel tự fire Event).
  - EA → Python: tick là nguồn ([Ngoại lệ](../Notes/Event.md#system-concept-working-on-event): `TICK_EVENT_NEW`); Python không có Event tick từ MetaTrader5 package nên Python hỏi 16 ms (`NewTick`); [v] chốt 2026-11-30, bỏ cách EA báo tick ([EA báo tick cho Python](#ea-báo-tick-cho-python-2026-11-29-đã-thử-bỏ-2026-11-30)).
  - [] **Nếu cần: CurrentPythonTicker** riêng phục vụ EA: EA gửi Request, chỉ tay đó gửi Response (không chung với phần tính dồn của CurrentPythonTickWorker).
  - [] **Ý của cậu về OnInit:** EA start Python trước (Python tự tính) → vẽ GUI → đọc DB → gửi Request "tính tiếp cho tôi cái này" cho các tay CurrentPython. Hiện bước start Python đã trước GUI; khác là EA chủ động gửi Request thay vì chờ cờ File của Current.
 ### Ngày thường, đủ symbol (2026-11-30, đang bàn)
  - Điều kiện: thứ Hai, 15 cặp của `Setting_SymbolTF` có tick; chart XAUUSD M1; code như [Nhầm của agent](#nhầm-của-agent-ea-đọc-socket-mỗi-250-ms-không-phải-16-ms) (EA chỉ `Poll` ở mỗi Event, chưa thêm nhịp `OnTimer` 16 ms). Hai lần gắn EA: 06:21 và 08:21. History worker nghỉ (calculation 0.0 s). Chặng `server.py` ↔ worker 0.3–2.6 ms, không ghi vào bảng.

  | EA in lúc | ticks / 30 s | khứ hồi TB | khứ hồi max | EA | worker (tính) |
  |---|---|---|---|---|---|
  | 06:22:57 | 47 | 130.9 ms | 482.5 ms | 80.6 ms | 49.3 (34.9) ms |
  | 06:23:27 | 115 | 177.9 ms | 911.8 ms | 102.5 ms | 74.0 (36.9) ms |
  | 06:23:58 | 123 | 383.4 ms | 1211.4 ms | 319.1 ms | 63.0 (42.5) ms |
  | 06:24:28 | 134 | 332.2 ms | 1432.2 ms | 197.0 ms | 134.0 (67.7) ms |
  | 06:24:58 | 135 | 398.1 ms | 2889.5 ms | 270.5 ms | 126.7 (47.5) ms |
  | 06:25:28 | 188 | 74.1 ms | 580.6 ms | 20.9 ms | 52.2 (29.0) ms |
  | 06:25:59 | 141 | 62.2 ms | 591.7 ms | 14.4 ms | 46.9 (29.7) ms |
  | 06:26:29 | 118 | 74.7 ms | 519.5 ms | 18.8 ms | 55.1 (35.2) ms |
  | 06:27:00 | 118 | 110.1 ms | 717.9 ms | 46.3 ms | 62.8 (33.5) ms |
  | 08:22:43 | 59 | 112.8 ms | 501.3 ms | 88.2 ms | 23.4 (17.0) ms |
  | 08:23:13 | 337 | 122.2 ms | 3320.4 ms | 83.7 ms | 37.5 (25.0) ms |
  | 08:23:43 | 326 | 134.4 ms | 719.5 ms | 107.4 ms | 25.9 (15.8) ms |
  | 08:24:14 | 329 | 143.3 ms | 4395.0 ms | 106.9 ms | 35.4 (26.8) ms |
  | 08:25:14 | 337 | 133.6 ms | 739.7 ms | 108.5 ms | 24.3 (15.5) ms |
  | 08:25:45 | 337 | 144.1 ms | 844.1 ms | 116.7 ms | 26.6 (16.6) ms |
  | 08:26:15 | 370 | 136.1 ms | 2814.6 ms | 105.0 ms | 30.0 (21.1) ms |
  | 08:26:45 | 339 | 124.0 ms | 795.9 ms | 101.9 ms | 21.2 (13.7) ms |
  | 08:27:15 | 339 | 145.9 ms | 2501.1 ms | 96.4 ms | 46.6 (23.7) ms |

   * Worker (`Python_Timing.txt`, 08:22–08:27): 292–376 bước tick mới / 30 s (gần bằng số tick EA gửi), 11–33 ms trung bình một bước; max một bước 2.3–4.4 s ở 08:22:41, 08:23:11, 08:24:14, 08:24:44, 08:26:15, 08:27:15, các lần khác 44–155 ms.
   * **Phía EA 14–117 ms** (Chủ nhật cùng code: 267–502 ms): tick XAUUSD của chart dày → Event dày → `Poll` thường hơn. Độ trễ phía EA theo độ dày Event, tức theo thị trường.
   * 06:23–06:25 (vừa nạp, Current đang tính dồn) EA 197–319 ms, worker 63–134 ms; từ 06:25 ổn định: khứ hồi 62–110 ms, EA 14–46 ms. Lần 08:21 ổn định ở khứ hồi 122–146 ms, EA 84–117 ms; chưa rõ vì sao cao hơn 06:25–06:27.
   * **Khứ hồi max 2.5–4.4 s là phía Python:** trùng các bước max 2.3–4.4 s của worker. Chưa rõ bước nào chậm (lấy nến hay ghi DB).
   * Phần tính 14–37 ms dù 15 cặp có tick: không tăng như ước "gấp ~2".
   * [] Đề xuất đọc cả ở nhịp `OnTimer` 16 ms ([Nhầm của agent](#nhầm-của-agent-ea-đọc-socket-mỗi-250-ms-không-phải-16-ms)): số đo này cho thấy ích lúc thị trường vắng, lúc sôi ít cần.
   * [] Tìm bước 2–4 s của worker.
 ### `CPythonBridge::OnEvent` ở mọi callback (code 2026-11-30, compile 0/0, đã đo)
  - Đo để quyết định: `OnEvent()` (→ `Poll`) gọi ở đầu `DispatchBusEvents()` (cuối mọi callback của EA, kể cả nhịp `OnTimer` 16 ms); bỏ `Poll` trong `CPythonBridge::OnChartEvent`. Dòng đọc được → `StoreRow` → Event lấy ngay trong lần drain đó.
  - Đo thêm khoảng cách giữa hai lần `OnEvent` = lâu nhất một dòng chờ trong socket (độ dài callback của EA). Dòng 30 s thêm: `OnEvent every … ms avg, … ms max (n calls)`.
  - Kết quả (thứ Hai, EA `.ex5` 14:20:26 gắn ~15:04, Python mới 15:05:40 nên cả lần đo là `during Current`; chart XAUUSD M1; 15:09:02 đóng 4 Sell XAUUSD bằng nút):

  | EA in lúc | ticks | khứ hồi TB | khứ hồi max | EA | worker (tính) | OnEvent TB | OnEvent max (calls) |
  |---|---|---|---|---|---|---|---|
  | 15:06:19 | 1 / 38 s | 1800.5 ms | 1800.5 ms | 1793.9 ms | 1.2 (0.0) ms | 30.6 ms | 3053.3 ms (1272) |
  | 15:06:49 | 85 | 332.2 ms | 1800.4 ms | 49.1 ms | 281.1 (147.2) ms | 15.4 ms | 76.6 ms (1951) |
  | 15:07:19 | 63 | 380.6 ms | 10486.4 ms | 190.4 ms | 189.1 (103.5) ms | 31.5 ms | 10459.0 ms (956) |
  | 15:07:50 | 118 | 232.4 ms | 633.3 ms | 14.4 ms | 216.2 (96.7) ms | 18.7 ms | 430.2 ms (1638) |
  | 15:08:20 | 138 | 199.3 ms | 1861.3 ms | 24.4 ms | 173.7 (75.4) ms | 27.4 ms | 3280.6 ms (1099) |
  | 15:08:50 | 112 | 180.8 ms | 539.2 ms | 9.3 ms | 170.4 (86.4) ms | 17.4 ms | 2068.3 ms (1744) |
  | 15:09:31 | 66 / 40 s | 456.4 ms | 15937.4 ms | 274.8 ms | 179.8 (91.0) ms | 114.3 ms | 15949.9 ms (353) |
  | 15:10:01 | 47 | 2135.0 ms | 15936.1 ms | 1559.0 ms | 573.1 (203.7) ms | 31.4 ms | 14147.8 ms (959) |

   * **`OnEvent` chạy được như mong đợi:** lúc EA không bị treo, OnEvent trung bình 15–31 ms (gần nhịp 16 ms), phía EA còn **9–49 ms** (sáng nay chỉ `Poll` theo Event: 84–117 ms). Phần chờ đọc socket hết.
   * **EA treo nhiều giây trong một callback:** OnEvent max 2–16 s. Max khứ hồi bằng đúng các lần treo này (15:07:19 10.5 s, 15:09:31 15.9 s).
    + 15:08:32 `Breadcrumb: from "OnTimer: m_PythonBridge.OnTimerEvent" to "OnTimer: done" took 2047 ms`: `CPythonBridge::OnTimerEvent` mất 2 s (mỗi `PYTHON_CHECK_MS`: `IsAlive` / `IsBusy` đọc DB, `FileIsExist` các cờ). Chưa rõ đoạn nào.
    + Sau khi đóng 4 Sell (15:09:02): `from "OnTimer: m_GraphElementsCollection.OnTimerEvent" to "OnTimer: m_SymbolsCollection.OnTimerEvent" took 12141 ms`, rồi 15:09:15–15:09:31 và 15:09:31–15:09:45 mỗi đoạn chỉ có 2 drain. Cùng Breadcrumb với [EA treo khi History chạy](InterGratedXGBoost.md) (mục `[]` đang mở, 12.7 / 6.1 / 29.3 s), lần này Python vừa start lại (15:05:40); hướng tìm theo [View chỉ làm phần thay đổi và phần đang hiện](../rules/2.%20CodingRule.md#avoid-bug) (sau khi đóng 4 Sell: GUI / Marker vẽ dồn).
   * **Phía Python chậm hơn sáng nay:** worker 170–280 ms, tính 75–200 ms (sáng nay 21–47 / 14–27 ms) vì Python vừa start lại, Current còn đang tính dồn (`during`), worker 2–4 bước / s.
   * [] Tìm callback treo: đoạn 12–16 s đi chung mục [EA treo khi History chạy](InterGratedXGBoost.md); riêng `CPythonBridge::OnTimerEvent` 2 s thêm Breadcrumb bên trong.
   * [] Đo lại lúc `after Current` để có phần Python như sáng nay.
 ### Lag khi Open (2026-11-30 15:18, đang tìm)
  - Ấn Open "mãi không được": click xếp hàng trong lúc EA treo, rồi chạy một lượt: `TRADE_SETUP_EVENT_SEND x2` → 2 Sell XAUUSD 0.05 (15:18:34, 15:18:38). Cùng kiểu [EA treo khi History chạy](InterGratedXGBoost.md) (3 Sell).
  - EA treo 2–4 s lặp lại sau Current (15:18:38 3937 ms, 15:18:42 3078 ms, 15:18:44 2313 ms; 10 s chỉ 59 drain, bình thường ~600), cùng Breadcrumb `m_GraphElementsCollection.OnTimerEvent` → `OnTimer` kế tiếp. Đoạn đó gồm: chính `m_GraphElementsCollection.OnTimerEvent`, `DispatchBusEvents` (drain dài nhất 185 ms), `OnTick` (không có Breadcrumb), hoặc terminal không gọi EA.
  - CPU máy 75–80% (12 logical CPU), 27 process python. Đo 5 s: `server.py` 0.65–1.95 core (thread Kronos: `Kronos_forecast.run` dự báo mọi cặp ở mỗi nến đóng mới, torch trên CPU), `terminal64` 0.4–0.7, `--current-tick` 0.3, `--current` 0.3–0.5, mỗi History worker ~0.07; ngoài System: VS Code, Antigravity IDE ~2 core.
  - Đính chính: 2 s của `CPythonBridge::OnTimerEvent` **chưa chắc** là chờ khoá DB: DB ở WAL (`libdb.py:406`, `:445`), đọc không bị ghi chặn; `busy_timeout` 1000 ms chỉ chặn ghi.
  - Rà [Working on RAM Rule](../Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule) (EA không đọc DB lặp lại trong runtime; Calculation Data chỉ Python ghi):
   + [v] `CPythonBridge::Row` (`IsAlive` / `IsBusy`): đọc `Setting_PythonBridge` mỗi `PYTHON_CHECK_MS` 5 s, kể cả khi đang nối `server.py`, 2 lần mỗi lượt: đọc DB lặp lại. `IsAlive` có trước [TCP-Socket](../Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket).
    * Sửa 2026-11-30: gộp thành `IsRunning()` (đọc `Row` một lần); `OnTimerEvent` / `OnInitEvent` chỉ đọc khi `m_state!=PYTHON_STATE_READY` (socket nối = Python chạy).
    * [v] Sync: [DELib/AGENTS.md](../../Library/Services/DELib/AGENTS.md#communication-channel) "Sống / chết của Python".
    * Đo sau sửa (gắn ~15:41, `during Current`, 15:41–15:43): `CPythonBridge::OnTimerEvent` vẫn 562–672 ms dù không đọc DB (còn `FileIsExist` 5 cờ) → không phải khoá DB. Các đoạn khác của `OnTimer` cũng 0.5–1.3 s (`m_SignalsCollection.RetryPending` 1313 ms, `RefreshSeriesAllExceptCurrent` 641 ms, `m_TradingControl.OnTimer` 516 ms); 72–309 drain / 10 s (bình thường ~600). Mọi đoạn cùng chậm: máy tải nặng (CPU / đĩa lúc Current ghi DB), không riêng một hàm. Chưa thấy lại treo 2–16 s; OnEvent max 0.9–1.4 s.
    * `TICK_EVENT_NEW` → `m_StrategyCollection` 145–280 ms một tick: EA vẫn tự tính Strategy theo tick (thuộc [GOAL](#việc-tính-chuyển-khỏi-ea)).
    * `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE` 2611 ms một lần (`m_SyncManager` 1725 ms).
   + `CTradingControl::Read_RAM` / `ActionSource`: đọc `TradingOrderDetail` khi mở cửa sổ Order detail của position cũ (on demand, theo click): không lặp.
   + Ghi DB của EA còn lại đúng [Save to DB Rule](../Notes/WorkingOnRamSaveToDB.md#save-to-db-rule): `CTradingControl::UpdateDataToDB` (`TradingOrderDetail`, Unrecoverable), `UpdateRiskSettingToDB` và các Setting Manager (Configuration Setting), `CAccountsCollection::UpdateDataToDB` (OnDeinit).
   + [] Chưa kiểm khi nào chạy: `BarInformationManager.mqh:596`, `IndicatorTemplateManager.mqh:891`, `StrategyManager.mqh:405`, `CSyncManager::ReadDataFromDB` (đọc Calculation Data Python ghi).
  - [] Tìm đoạn treo 2–4 s: Breadcrumb ở `OnTick`, trong `m_GraphElementsCollection.OnTimerEvent`, `CPythonBridge::OnTimerEvent`; thử tắt Kronos của `server.py` để xem CPU có phải nguyên nhân.
 ### Độ trễ: 3 nguyên nhân (Anhnt 2026-11-30)
  Không trade được nếu Python tính không kịp, gửi trễ. Tiêu chí: từ nến đóng / tick tới lúc **EA nhận** kết quả. Số đo 2026-11-30 (Python chạy độc lập, 4 cặp XAUUSD, chỉ Strategy):

  | Nguyên nhân | Số đo | Đã làm / còn |
  |---|---|---|
  | 1. Python chỉ hỏi MT5 sau một nhịp | Live và tay tick hỏi 16 ms (TB chờ ~8 ms); `fetch_last_tick` ~0.1 ms | [v] Live 200 → 16 ms (`LIVE_POLL_SECONDS`). Nến mới chỉ có khi tick đầu của nến tới: EA cũng chờ như vậy |
  | 2. Python tính lề mề | Live một cặp có nến đóng 122 ms (4 TF đóng cùng lúc ~500–742 ms); tay tick một step 87–127 ms | [v] Sửa 2026-11-30: **122 → 17.5 ms một cặp** (kết quả giống hệt engine cũ, so 20000 nến M1 / M5 Profitunity, MA Crossover); chi tiết [Python AGENTS](../../Library/Python/AGENTS.md) |
  | 3. Python gửi sang EA | Python → `server.py` → EA: 0.3–1 ms; EA đọc ở `OnEvent`: chờ ≤ 16 ms + thời gian callback EA đang chạy (9–49 ms khi EA rảnh, **vài giây khi EA treo**: GUI template event 4 s, OnInit) | [] Gỡ chỗ treo của EA ([GUIPannel AGENTS](../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/GUIPannel/AGENTS.md)) |

  - **"Tính lại 500 nến" không phải lý do chậm** (đo 2026-11-30): context ~1000 nến (`FRACTAL_BACK` 500 của Profitunity + làm nóng indicator); lấy nến 5–26 ms, tính indicator ~7 ms. Chậm thật ở: Live `build_jobs` đọc lại Setting từ DB **mỗi nhịp có tick** (34 ms); job entry và job exit cùng Strategy **tính engine hai lần**; `engine.holds` dựng lại điều kiện **ở từng nến** (11612 lần, 43 / 122 ms). Đi từ nến cũ nhất của context là cần (exit chỉ khi trước đó có entry mở).
  - **Bắt tay (3) không phải 0.3–1 ms:** đó chỉ là chặng Python ↔ `server.py`; tổng còn chặng EA đọc socket (≤ 16 ms khi EA rảnh, lâu hơn khi EA bận).
  - [] **Đo trọn (1)+(2)+(3) ở EA** (code 2026-11-30, MY DEBUG, chờ đo): `CPythonBridge::MeasureReceived`: row `StrategyCollection` mới (`is_new`) tới EA: giờ tick mới nhất của server − giờ đóng nến; mỗi 30 s `MY DEBUG CPythonBridge StrategyCollection of Python: … close of the bar -> received here … ms avg, … ms max`.
  - [] **Strategy `bar0` chưa gửi EA:** tay tick (`tick_step`) chỉ ghi DB, chưa `hub.send` ([Vướng mắc](#vướng-mắc) 2). Chưa thêm vì EA còn tự tính (`CStrategyCollection::CalculateTick`): gửi thêm có thể bắn `STRATEGY_EVENT_ENTRY` hai lần; làm cùng lúc gỡ phần EA tự tính ([GOAL](#việc-tính-chuyển-khỏi-ea)).
 ### Kết luận
  - Python tự hỏi tick (16 ms): ước trễ Entry ≈ 16 ms + ~50 ms (tính) + 16 ms (`EA_TIMER_MS`) ≈ **0.1 s** (cộng các phần, chưa đo khứ hồi).
  - EA báo tick cho Python: **đo khứ hồi 200–260 ms trung bình**, max 370–570 ms (một lần 3.3 s), phần tính chỉ 20–40 ms; ~170 ms ngoài phần tính chưa rõ ở đoạn nào (lúc đo History worker đang chạy).
  - Chưa so ngang hai cách: cách hỏi 16 ms chưa đo khứ hồi.
  - Ngày thường đủ symbol: [đã đo](#ngày-thường-đủ-symbol-2026-11-30-đang-bàn), phần tính 14–37 ms, không tăng.
  - [] Nếu cần nhanh hơn: giữ nến các Slot + tick trên RAM, mỗi tick chỉ thêm tick mới thay vì lấy lại; bớt phần lớn ~50 ms.
  - [v] Đo lại ngày thường: [Ngày thường, đủ symbol](#ngày-thường-đủ-symbol-2026-11-30-đang-bàn).

## So sánh kênh gửi
 | | System | Tác giả (bài 16967, Part 9 "External Flow") |
 |---|---|---|
 | Kênh | [TCP-Socket](../Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket) thuần | [HTTP Request](../Notes/CommunicationNote.md#working-area-communication-channel-HTTP-Request) |
 | Server / client | `server.py` server `127.0.0.1:8765`; EA client (`CPythonBridge`: `SocketCreate` / `SocketConnect`) | Flask `/analyze` server; EA client `WebRequest` POST |
 | Ai chủ động | Python đẩy (push) dòng text khi có kết quả: `StrategyCollection\|…`, `SignalsCollection\|…`, `BarTimeSeriesCollection\|…`, `forecast\|…` (`hub.py`); EA gửi `watch\|…` | EA hỏi (pull): gửi CSV 10 nến D1, nhận JSON signal |
 | EA nhận | Mỗi nhịp `OnTimer`: `CPythonBridge::Poll` (`SocketIsReadable` → `SocketRead`, không chặn) → tách dòng → `StoreRow` → RAM → `STRATEGY_EVENT_ENTRY` | Chờ response trong `OnTick` (đồng bộ, chặn luồng) |
 | Kết nối | Giữ mở; mất thì nối lại ở nhịp `OnTimer` sau | Mỗi lần một request; Python không tự báo cho EA được |
 | Dữ liệu cho Python | Python tự đọc terminal qua [MetaTrader5 package](../Notes/CommunicationNote.md#working-area-communication-channel-MetaTrader5) | EA gửi nến trong request (thừa) |
 | Kết quả | Ghi DB, rồi đẩy sang EA | Chỉ trong response, không vào DB |
 - Đề xuất này hợp với kênh hiện có (Python tính xong tự đẩy sang EA, [Working on Event](../Notes/Event.md#system-concept-working-on-event)); concept của tác giả là EA hỏi rồi chờ, không lấy.

## JSON và Shared Memory (2026-12-02)

 - [v] **Đã cân nhắc JSON / HTTP và Shared Memory Arrow, chốt giữ kênh hiện tại:** TCP pipe + DB. Không đổi kênh, không bỏ DB.
 - [v] **"Share RAM" không thay DB:** shared memory chỉ là cache / transport; DB vẫn phải ghi. EA hiện nhận row qua socket vào RAM, chỉ đọc DB lúc init / cuộn chart / nối lại, không đọc DB mỗi row Live. Shared memory thêm layout, lock, lifetime; chỉ đáng khi đo thấy copy / serialize là nghẽn.
 - [v] **DB vẫn là nơi lưu kết quả tính:** Python ghi, EA đọc lại; DB là nguồn khi socket đứt, EA nạp lại.
 - [v] **Mục tiêu chỉ là bỏ duplicate việc tính giữa EA và Python:** Python tự detect `NewTick` / `NewBar`, tự tính, ghi DB, rồi báo EA khi Live là có Object mới, theo [Working on Event](../Notes/Event.md#system-concept-working-on-event).
 - [ ] **Phía Python:** có source object `NewTick` / `NewBar` cùng contract với EA; tự tính Calculation Data; không chờ EA gửi tick / nến.
 - [ ] **Phía EA:** giữ `CNewTickObj` / `CNewBarObj` cho Trading và View; nhận row mới qua `CPythonBridge::StoreRow` → RAM → Object sở hữu data fire Event; không tự tính lại.
 - [ ] **Thông báo "có Object mới":** gửi row kèm data qua TCP-Socket, không gửi mã Event của MQL; row đã ghi DB trước khi gửi, socket đứt thì EA đọc lại DB theo `CSyncManager` mark.

 - **JSON / HTTP (Christian Benjamin, bài 16967, 16984, 17121, 17742):** EA `WebRequest` POST CSV / JSON, Flask trả JSON; EA hỏi rồi chờ, đồng bộ trong `OnTick` / `OnTimer`.
  + Hợp cho một signal mỗi 60 s: payload nhỏ, một chiều request / response.
  + Không hợp nhịp 16 ms, nhiều cặp: `WebRequest` chặn luồng EA; Python không tự đẩy được; payload 500 nến lớn; MQL trong các ví dụ parse JSON bằng `StringFind` / `StringSubstr`, không có parser chuẩn nên dễ gãy khi field đổi.
  + Kết quả chỉ nằm trong response, không có DB để đọc lại khi socket / HTTP đứt.
 - **Shared Memory Arrow (Adedayo David Gbadebo, bài 24183, 24538):** EA ghi `MqlTick` vào named mapping, Python đọc zero-copy qua Arrow C Data Interface; layout cố định, header 64 byte, seqlock `generation`, reader poll.
  + "Zero-copy" chỉ ở phía đọc Python: EA vẫn copy từng cột vào mmap; không có Event, reader phải poll; schema cố định, đổi cột là đổi cả hai bên; không có DB, không replay được; mapping mất khi EA tắt.
  + Bài chỉ làm EA → Python. Chiều ngược lại (Python ghi kết quả, EA đọc) phải tự decode Arrow trong MQL, không có lợi so với đọc row từ socket / DB.
  + Benchmark của bài so zero-copy import với `struct.unpack`, không đo end-to-end gồm writer, đồng bộ, decode MQL.
 - **Giữ kênh hiện tại:** TCP pipe + DB. Calculation Data theo nến, row nhỏ, tần suất thấp; socket chỉ chở row, DB là nguồn lấy lại. JSON chỉ dùng cho EA-Web / HTTP hoặc debug payload; Arrow chỉ đáng xét nếu sau này đo thấy tick stream EA → Python là điểm nghẽn, không phải chiều kết quả hiện tại.

## Việc chưa làm
 - [v] Chốt: backtest ở EA-Web (TradeCanvas) + Python, không dùng Tester của MT5.
 - [] Chuẩn bị phía Python (tính khẩn trương, tay theo symbol): [UpdatePython.md](UpdatePython.md).
 - [] Chốt rồi: sửa [WorkingOnRamSaveToDB.md](../Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule), [CommunicationNote.md](../Notes/CommunicationNote.md), [Event.md](../Notes/Event.md#system-concept-working-on-event) (Ngoại lệ); plan gỡ phần tính trong EA theo mục [Việc tính chuyển khỏi EA](#việc-tính-chuyển-khỏi-ea).
