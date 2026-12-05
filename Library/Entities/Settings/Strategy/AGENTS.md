# Strategy (Settings)
 Child của [skills\AGENTS.md](../../../../skills/AGENTS.md); Setting theo `Strategy\Setting_*.mqh` ở [Settings](../AGENTS.md).
 - [Strategy](../../../../skills/Notes/Concepts.md#system-concept-Strategy): toàn bộ việc tính [Calculation Data](../../../../skills/Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) chuyển về [Python Library](../../../../skills/AGENTS.md#working-area-python-lib); Python gửi kết quả cho các Working Area khác qua [Communication Channel](../../../../skills/Notes/CommunicationNote.md#working-area-communication-channel).
 - Setting ở đây chỉ khai báo, không tính toán.
 - Tiến độ:
  + Setting_KumoBreakout: chỉ Python tính.
  + Setting_Profitunity: vẫn có đường EA tự tính, và chỉ bị tắt khi Python đang kết nối.
 
 ## So sánh cân nhắc các kênh gửi.  
  - [v] **Đã cân nhắc JSON / HTTP và Shared Memory Arrow, chốt giữ kênh hiện tại:** TCP pipe + DB. Không đổi kênh, không bỏ DB.
  - [v] **"Share RAM" không thay DB:** shared memory chỉ là cache / transport; DB vẫn phải ghi. EA hiện nhận row qua socket vào RAM, chỉ đọc DB lúc init / cuộn chart / nối lại, không đọc DB mỗi row Live. Shared memory thêm layout, lock, lifetime; chỉ đáng khi đo thấy copy / serialize là nghẽn.
  - [v] **DB vẫn là nơi lưu kết quả tính:** Python ghi, EA đọc lại; DB là nguồn khi socket đứt, EA nạp lại.
  - [v] **Mục tiêu chỉ là bỏ duplicate việc tính giữa EA và Python:** Python tự detect `NewTick` / `NewBar`, tự tính, ghi DB, rồi báo EA khi Live là có Object mới, theo [Working on Event](../Notes/Event.md#system-concept-working-on-event).
  - [ ] **Phía Python:** có source object `NewTick` / `NewBar` cùng contract với EA; tự tính Calculation Data; không chờ EA gửi tick / nến.
   [ ] **Phía EA:** giữ `CNewTickObj` / `CNewBarObj` cho Trading và View; nhận row mới qua `CPythonBridge::StoreRow` → RAM → Object sở hữu data fire Event; không tự tính lại.
  - [ ] **Thông báo "có Object mới":** gửi row kèm data qua TCP-Socket, không gửi mã Event của MQL; row đã ghi DB trước khi gửi, socket đứt thì EA đọc lại DB theo `CSyncManager` mark.
  ### JSON / HTTP
   - Autho: Christian Benjamin
   - Price Action Analysis Toolkit Development Series
    + 08. Metrics Board                   https://www.mql5.com/en/articles/16584
    + 09: External Flow                   https://www.mql5.com/en/articles/16967
    + 10: External Flow (II) VWAP         https://www.mql5.com/en/articles/16984
    + 20. External Flow (IV) — Correlation Pathfinder
                                    https://www.mql5.com/en/articles/17742
   - EA `WebRequest` POST CSV / JSON, Flask trả JSON; EA hỏi rồi chờ, đồng bộ trong `OnTick` / `OnTimer`.
    + Hợp cho một signal mỗi 60 s: payload nhỏ, một chiều request / response.
    + Không hợp nhịp 16 ms, nhiều cặp: `WebRequest` chặn luồng EA; Python không tự đẩy được; payload 500 nến lớn; MQL trong các ví dụ parse JSON bằng `StringFind` / `StringSubstr`, không có parser chuẩn nên dễ gãy khi field đổi.
    + Kết quả chỉ nằm trong response, không có DB để đọc lại khi socket / HTTP đứt.
   ### Shared Memory Arrow
    - Author: Adedayo David Gbadebo
    - Bridging MetaTrader 5 to Shared Memory with the Arrow C Data Interface
     + 1. Bridging MetaTrader 5 to Shared Memory with the Arrow C Data Interface
                                   https://www.mql5.com/en/articles/24183
     + 2. Reading MetaTrader 5 Ticks into Python and Benchmarking the Result
                                   https://www.mql5.com/en/articles/24538 
    - Bài chỉ làm EA → Python. Chiều ngược lại (Python ghi kết quả, EA đọc) phải tự decode Arrow trong MQL, không có lợi so với đọc row từ socket / DB.
    + Benchmark của bài so zero-copy import với `struct.unpack`, không đo end-to-end gồm writer, đồng bộ, decode MQL.
   - **Giữ kênh hiện tại:** TCP pipe + DB. Calculation Data theo nến, row nhỏ, tần suất thấp; socket chỉ chở row, DB là nguồn lấy lại. JSON chỉ dùng cho EA-Web / HTTP hoặc debug payload; Arrow chỉ đáng xét nếu sau này đo thấy tick stream EA → Python là điểm nghẽn, không phải chiều kết quả hiện tại.
  ## So sánh kênh gửi
   | | System | Tác giả (bài 16967, Part 9 "External Flow") |
   |---|---|---|
   | Kênh | [TCP-Socket](../../../../skills/Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket) thuần | [HTTP Request](../../../../skills/Notes/CommunicationNote.md#working-area-communication-channel-HTTP-Request) |
   | Server / client | `server.py` server `127.0.0.1` + `socket_port`; EA client (`CPythonBridge`: `SocketCreate` / `SocketConnect`) | Flask `/analyze` server; EA client `WebRequest` POST |
   | Ai chủ động | Python đẩy (push) dòng text khi có kết quả: `StrategyCollection\|…`, `SignalsCollection\|…`, `BarTimeSeriesCollection\|…`, `forecast\|…` (`python_server_client.py`); EA gửi `watch\|…` | EA hỏi (pull): gửi CSV 10 nến D1, nhận JSON signal |
   | EA nhận | Mỗi nhịp `OnTimer`: `CPythonBridge::Poll` (`SocketIsReadable` → `SocketRead`, không chặn) → tách dòng → `StoreRow` → RAM → `STRATEGY_EVENT_ENTRY` | Chờ response trong `OnTick` (đồng bộ, chặn luồng) |
   | Kết nối | Giữ mở; mất thì nối lại ở nhịp `OnTimer` sau | Mỗi lần một request; Python không tự báo cho EA được |
   | Dữ liệu cho Python | Python tự đọc terminal qua [MetaTrader5 package](../../../../skills/Notes/CommunicationNote.md#working-area-communication-channel-MetaTrader5) | EA gửi nến trong request (thừa) |
   | Kết quả | Ghi DB, rồi đẩy sang EA | Chỉ trong response, không vào DB |
   - Đề xuất này hợp với kênh hiện có (Python tính xong tự đẩy sang EA, [Working on Event](../../../../skills/Notes/Event.md#system-concept-working-on-event)); concept của tác giả là EA hỏi rồi chờ, không lấy.
 ## Số liệu đo
  ## Số liệu đo khi 2 bên cùng tính.
   Step 1: Dựng 1 EA test StrategyDualPath.mq5 
    + Cũng đọc DB y như EA V6 SQLLite.mq5
    + Cũng tự start Python y như EA V6 SQLLite.mq5
    + Cũng include các thứ cần đê tính y hệt.
    + Chỉ là không có GUI thôi.
    + Cùng tính cụ thể các Strategy có trong strategy collection + symbol tf
   Step 2: Các strategy mà cả 2 bên cùng tính xem thời gian như nào
    + Tùy strategy mà cả 2 bên sẽ cùng tính theo NewTick hay NewBar.
    + Cả 2 bên sẽ cùng start calculation tại một thời điểm.
    + Mỗi bên sẽ finish calculation tại các thời điểm khác nhau cần ghi lại
    + Kết quả tính sẽ là thời gian.
    + Riêng Python thì cần send lại cho EA và vì thế sẽ có thêm thời gian gửi qua PythonBridge cho đến khi EA nhận được
   **Kết quả implemenation**
    **Lần 1 Agents** vẫn chưa hiểu mục tiêu.
    **Sửa nhiều lần và lần gần nhất**:Cả EA và Python đều tính theo newbar hoặc newtick, nên số "0.76 s trong 30 s" của mình là sai hướng. Nó là trung bình cửa sổ log, không phải thời gian một lần tính. Điều mình chưa rõ là lượt 16:29 của Python không có job nào được tính. Trong run_live, một job được bỏ qua khi:
    **Đọc lại document**
     **Bắt bẻ nhố nhăng 1** việc thư mục con chưa có Agents.md trong khi Parrent đã có đủ.
     **Bắt bẻ nhố nhăng 2** Chưa có document về NewBar, và newTick 
     **Con số 52 là gì** là số series = strategy × symbol, không phải × TF. CreateSeries(symbol) tạo một series cho mỗi strategy trong Setting_Strategy (13 cái) trên mỗi symbol (4 cái: BTCUSD, BTCUSDT, XAUUSD, XAGUSD). 13 × 4 = 52.
     **Diễn đạt không clear** chỉ đo có 2 cặp: dòng MY DEBUG pair chỉ in khi cặp có nến mới được xử lý xong và không bị bỏ qua. Các cặp còn lại (XAUUSD, XAGUSD, các TF M5/M15/M30) không có dòng, nghĩa là ở các nến này chúng không có nến đóng mới
    **Kết quả 1**
     - Nến 2026-12-05 09:53 M1 (cùng nến, cùng `bar` 1796464320):
      | Bên | Bắt đầu (uptime) | Kết thúc (uptime) | Thời gian tính |
      |---|---|---|---|
      | EA `StrategyDualPath`, judge 52 series (mọi cặp, theo TF chart) | 350766015 ms | 350766031 ms | 10.5 ms, moves 0 |
      | Python BTCUSD M1 | 350766015 ms | 350766062 ms | 47 ms |
      | Python BTCUSDT M1 | 350766062 ms | 350766109 ms | 47 ms |

     - Nến 09:57 M1: EA 0.864 ms, moves 0; Python chưa có dòng.
     - Chưa so được 1-1: EA judge chung 52 series, Python tính theo từng cặp. Chưa có transit Python → EA (không có row gửi trong nến này).
    **Kết quả 2**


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
   - [v] Kết luận (Anhnt 2026-11-30): Python chạy độc lập ([UpdatePython.md](../../../../skills/Implementation/UpdatePython.md#định-hướng)), tay tick tự hỏi terminal (`NewTick` 16 ms); code thử dưới đây đã gỡ ở EA, `server.py`, `main.py`. Số đo giữ lại để tham khảo.
   - Python không tự biết tick mới, chỉ EA biết (`TICK_EVENT_NEW`: tick của chart ở `OnTick`, các symbol khác ở nhịp `OnTimer` 16 ms). Thử: EA chủ động báo, Python tính rồi đẩy lại.
  -  EA (`CPythonBridge::OnChartEvent`): `TICK_EVENT_NEW` → gửi `tick|<symbol>|<time_msc>|<stamp_us>` (`GetMicrosecondCount`).
   - `server.py` (`receive`): `tick_listen` → client là tick worker; `tick|…` → các tick worker; `tick_done|…` → các EA.
   - Worker (`main.TickListen`, `run_current_tick`): thread đọc `tick|…` vào queue, worker chờ trên queue (không hỏi terminal); tính xong → `python_server_client.send` `tick_done|<symbol>|<stamp_us>|<calc_ms>`. Không nghe được EA thì quay lại `NewTick` (`TICK_POLL_SECONDS`).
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
   * Khứ hồi ~**200–260 ms**, phần tính chỉ ~20–40 ms: ~**170 ms nằm ngoài phần tính** (EA gửi trong lúc dispatch, `communication_server.py` chuyển, worker → `python_server_client.py` → `communication_server.py`, EA đọc ở `OnTimer`). Chưa biết đoạn nào.
   * [] Tách đoạn: `server.py` và worker cùng đồng hồ (`time.monotonic` của Windows dùng chung QPC) → đo `server nhận tick` → `worker nhận` → `worker xong` → `server nhận tick_done`; phần còn lại là phía EA (gửi trong dispatch, `Poll` ở `OnTimer` khi luồng EA bận).
   * [] Đo lại khi History worker nghỉ (`history_on = 0`) để bỏ tranh CPU / hàng ghi DB.
  ### Tách bạch các giai đoạn (code 2026-11-29, compile 0/0, `py_compile` ok, chờ đo)
   - **OnInit của EA (không tính vào khứ hồi):** thứ tự hiện tại đã là: các Manager / Collection → `m_PythonBridge.OnInitEvent` (start Python, `EA V5 SQLLite.mq5:184`) → Marker → GUI (`m_GUIPannel.OnInit`, vẽ vời) → `EventSetMillisecondTimer`. Python tính trong lúc EA vẽ GUI; EA chỉ mở TCP tới `server.py` ở `OnTimer` sau OnInit (`CPythonBridge::TryConnect`), đọc DB khi Python báo xong first chunk (`PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE`, kênh File).
   - **Mỗi tick, tách khứ hồi:** `communication_server.py` và worker ghi giờ của PC (`time.time()` ms) vào dòng; EA tách: EA (gửi trong dispatch + `Poll` ở `OnTimer` + 2 chặng EA ↔ server) | server → worker | worker (chờ lượt + tính; trong đó phần tính) | worker → `python_server_client.py` → server.
  - **Trước / sau Current Python:** EA in riêng `during` / `after` (đổi khi có  `PYTHON_CURRENT_DONE_FILE`, về `during` khi `PYTHON_BRIDGE_EVENT_CURRENT_START`).
  - Dòng EA in mỗi 30 s: `MY DEBUG CPythonBridge tick -> Python -> tick_done (during|after Current  Python): n ticks, round trip … ms avg, … ms max = EA … + server.py->worker … + worker … (calculation  …) + worker->server.py … ms avg`.
   - Kết quả (EA nạp ~21:52, nối `server.py` 21:52:41, Current Python xong 21:52:56; Chủ nhật, BTCUSD  + BTCUSDT; History worker đang chạy). Current chạy chưa tới 30 s nên chưa có dòng `during`:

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
    * Socket không có Event: đọc chỉ theo Event của EA là không đủ. Đề xuất: đọc ở mỗi Event **và** ở mỗi nhịp `OnTimer` (16 ms, ngoài khối 250 ms); nhịp `OnTimer` là Event timer của terminal ([Ngoại lệ](../../../../skills/Notes/Event.md#system-concept-working-on-event) như tick).
    * (So sánh trước khi gắn EA mới, 22:22–22:25, EA cũ, History worker nặng: EA 121–197 ms, worker 83–317 ms.)
  - [] Tick của symbol khác chart vẫn theo nhịp 250 ms (`EA_SERIES_REFRESH_MS`).
  ### Đọc lại số đo theo nguyên tắc (2026-11-29)
   - Nguyên tắc ([Save to DB Rule](../../../../skills/Notes/WorkingOnRamSaveToDB.md#save-to-db-rule)): việc nặng Python làm, việc nhẹ EA làm.
  - Hiện tại: Python tính tất cả và ghi [Calculation Data](../../../../skills/Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data); EA chỉ ghi DB 2 loại: [Unrecoverable Data](../../../../skills/Notes/WorkingOnRamSaveToDB.md#system-concept-Unrecoverable-Data) và [Configuration Setting](../../../../skills/Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting). Còn lại **hai bên cùng tính** (EA live trên RAM: `CStrategyCollection::CalculateTick`, Marker, Collection…).
  - Vì vậy ~160 ms "phía EA" là luồng EA bận việc của chính nó, không phải đường truyền. Bỏ phần EA tự tính (GOAL) là cách tối ưu chính.
  - Không phải tick nào cũng có chuyện: `tick_done` mỗi tick chỉ để đo. Chỉ tick ra Entry mới cần nhanh; đo độ trễ từ tick tới lúc EA nhận Entry.
  - [] Đo EA bận gì trong ~160 ms (`MY DEBUG DispatchEvent` / Breadcrumb theo từng Object); phần thuộc GOAL thì bỏ khỏi EA, phần còn lại (View, Trading Action) tối ưu theo [Avoid Bug](../../../../skills/rules/2.%20CodingRule.md#avoid-bug).
 ### Áp dụng [Working on Event](../../../../skills/Notes/Event.md#system-concept-working-on-event) giữa Python và EA
  - Python tính thấy cái gì **mới** (thay đổi có ý nghĩa, [Event](../../../../skills/Notes/Event.md#system-concept-event): Entry / Exit, type của nến…) thì Send sang EA như một Event, kèm đủ data; không gửi gì khi không có gì mới.
  - Đã có sẵn: `python_server_client.py` ("as events with all their data (Working with Event)"), EA nhận ở `CPythonBridge::StoreRow` → Object sở hữu data fire Event lên Bus ([Event.md](../../../../skills/Notes/Event.md#system-concept-communication-channel): Object nhận tin từ Communication Channel tự fire Event).
  - EA → Python: tick là nguồn ([Ngoại lệ](../../../../skills/Notes/Event.md#system-concept-working-on-event): `TICK_EVENT_NEW`); Python không có Event tick từ MetaTrader5 package nên Python hỏi 16 ms (`NewTick`); [v] chốt 2026-11-30, bỏ cách EA báo tick ([EA báo tick cho Python](#ea-báo-tick-cho-python-2026-11-29-đã-thử-bỏ-2026-11-30)).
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
    + Sau khi đóng 4 Sell (15:09:02): `from "OnTimer: m_GraphElementsCollection.OnTimerEvent" to "OnTimer: m_SymbolsCollection.OnTimerEvent" took 12141 ms`, rồi 15:09:15–15:09:31 và 15:09:31–15:09:45 mỗi đoạn chỉ có 2 drain. Cùng Breadcrumb với [EA treo khi History chạy](../../../../skills/Implementation/InterGratedXGBoost.md) (mục `[]` đang mở, 12.7 / 6.1 / 29.3 s), lần này Python vừa start lại (15:05:40); hướng tìm theo [View chỉ làm phần thay đổi và phần đang hiện](../../../../skills/rules/2.%20CodingRule.md#avoid-bug) (sau khi đóng 4 Sell: GUI / Marker vẽ dồn).
   * **Phía Python chậm hơn sáng nay:** worker 170–280 ms, tính 75–200 ms (sáng nay 21–47 / 14–27 ms) vì Python vừa start lại, Current còn đang tính dồn (`during`), worker 2–4 bước / s.
   * [] Tìm callback treo: đoạn 12–16 s đi chung mục [EA treo khi History chạy](../../../../skills/Implementation/InterGratedXGBoost.md); riêng `CPythonBridge::OnTimerEvent` 2 s thêm Breadcrumb bên trong.
   * [] Đo lại lúc `after Current` để có phần Python như sáng nay.
 ### Lag khi Open (2026-11-30 15:18, đang tìm)
  - Ấn Open "mãi không được": click xếp hàng trong lúc EA treo, rồi chạy một lượt: `TRADE_SETUP_EVENT_SEND x2` → 2 Sell XAUUSD 0.05 (15:18:34, 15:18:38). Cùng kiểu [EA treo khi History chạy](../../../../skills/Implementation/InterGratedXGBoost.md) (3 Sell).
  - EA treo 2–4 s lặp lại sau Current (15:18:38 3937 ms, 15:18:42 3078 ms, 15:18:44 2313 ms; 10 s chỉ 59 drain, bình thường ~600), cùng Breadcrumb `m_GraphElementsCollection.OnTimerEvent` → `OnTimer` kế tiếp. Đoạn đó gồm: chính `m_GraphElementsCollection.OnTimerEvent`, `DispatchBusEvents` (drain dài nhất 185 ms), `OnTick` (không có Breadcrumb), hoặc terminal không gọi EA.
  - CPU máy 75–80% (12 logical CPU), 27 process python. Đo 5 s: `server.py` 0.65–1.95 core (thread Kronos: `Kronos_forecast.run` dự báo mọi cặp ở mỗi nến đóng mới, torch trên CPU), `terminal64` 0.4–0.7, `--current-tick` 0.3, `--current` 0.3–0.5, mỗi History worker ~0.07; ngoài System: VS Code, Antigravity IDE ~2 core.
  - Đính chính: 2 s của `CPythonBridge::OnTimerEvent` **chưa chắc** là chờ khoá DB: DB ở WAL (`Infrastructure/sqlite_gateway.py:406`, `:445`), đọc không bị ghi chặn; `busy_timeout` 1000 ms chỉ chặn ghi.
  - Rà [Working on RAM Rule](../../../../skills/Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule) (EA không đọc DB lặp lại trong runtime; Calculation Data chỉ Python ghi):
   + [v] `CPythonBridge::Row` (`IsAlive` / `IsBusy`): đọc `Setting_PythonBridge` mỗi `PYTHON_CHECK_MS` 5 s, kể cả khi đang nối `server.py`, 2 lần mỗi lượt: đọc DB lặp lại. `IsAlive` có trước [TCP-Socket](../../../../skills/Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket).
    * Sửa 2026-11-30: gộp thành `IsRunning()` (đọc `Row` một lần); `OnTimerEvent` / `OnInitEvent` chỉ đọc khi `m_state!=PYTHON_STATE_READY` (socket nối = Python chạy).
    * [v] Sync: [DELib/AGENTS.md](../../../../skills/../Library/Services/DELib/AGENTS.md#communication-channel) "Sống / chết của Python".
    * Đo sau sửa (gắn ~15:41, `during Current`, 15:41–15:43): `CPythonBridge::OnTimerEvent` vẫn 562–672 ms dù không đọc DB (còn `FileIsExist` 5 cờ) → không phải khoá DB. Các đoạn khác của `OnTimer` cũng 0.5–1.3 s (`m_SignalsCollection.RetryPending` 1313 ms, `RefreshSeriesAllExceptCurrent` 641 ms, `m_TradingControl.OnTimer` 516 ms); 72–309 drain / 10 s (bình thường ~600). Mọi đoạn cùng chậm: máy tải nặng (CPU / đĩa lúc Current ghi DB), không riêng một hàm. Chưa thấy lại treo 2–16 s; OnEvent max 0.9–1.4 s.
    * `TICK_EVENT_NEW` → `m_StrategyCollection` 145–280 ms một tick: EA vẫn tự tính Strategy theo tick (thuộc [GOAL](../../../../skills/Implementation/newCommunication.md#việc-tính-chuyển-khỏi-ea)).
    * `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE` 2611 ms một lần (`m_SyncManager` 1725 ms).
   + `CTradingControl::Read_RAM` / `ActionSource`: đọc `TradingOrderDetail` khi mở cửa sổ Order detail của position cũ (on demand, theo click): không lặp.
   + Ghi DB của EA còn lại đúng [Save to DB Rule](../../../../skills/Notes/WorkingOnRamSaveToDB.md#save-to-db-rule): `CTradingControl::UpdateDataToDB` (`TradingOrderDetail`, Unrecoverable), `UpdateRiskSettingToDB` và các Setting Manager (Configuration Setting), `CAccountsCollection::UpdateDataToDB` (OnDeinit).
   + [] Chưa kiểm khi nào chạy: `BarInformationManager.mqh:596`, `IndicatorTemplateManager.mqh:891`, `StrategyManager.mqh:405`, `CSyncManager::ReadDataFromDB` (đọc Calculation Data Python ghi).
  - [] Tìm đoạn treo 2–4 s: Breadcrumb ở `OnTick`, trong `m_GraphElementsCollection.OnTimerEvent`, `CPythonBridge::OnTimerEvent`; thử tắt Kronos của `server.py` để xem CPU có phải nguyên nhân.
 ### Độ trễ: 3 nguyên nhân (Anhnt 2026-11-30)
  Không trade được nếu Python tính không kịp, gửi trễ. Tiêu chí: từ nến đóng / tick tới lúc **EA nhận** kết quả. Số đo 2026-11-30 (Python chạy độc lập, 4 cặp XAUUSD, chỉ Strategy):

  | Nguyên nhân | Số đo | Đã làm / còn |
  |---|---|---|
  | 1. Python chỉ hỏi MT5 sau một nhịp | Live và tay tick hỏi 16 ms (TB chờ ~8 ms); `fetch_last_tick` ~0.1 ms | [v] Live 200 → 16 ms (`LIVE_POLL_SECONDS`). Nến mới chỉ có khi tick đầu của nến tới: EA cũng chờ như vậy |
  | 2. Python tính lề mề | Live một cặp có nến đóng 122 ms (4 TF đóng cùng lúc ~500–742 ms); tay tick một step 87–127 ms | [v] Sửa 2026-11-30: **122 → 17.5 ms một cặp** (kết quả giống hệt engine cũ, so 20000 nến M1 / M5 Profitunity, MA Crossover); chi tiết [Python AGENTS](../../../../skills/../Library/Python/AGENTS.md) |
  | 3. Python gửi sang EA | Python → `server.py` → EA: 0.3–1 ms; EA đọc ở `OnEvent`: chờ ≤ 16 ms + thời gian callback EA đang chạy (9–49 ms khi EA rảnh, **vài giây khi EA treo**: GUI template event 4 s, OnInit) | [] Gỡ chỗ treo của EA ([GUIPannel AGENTS](../../../../skills/../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/GUIPannel/AGENTS.md)) |

  - **"Tính lại 500 nến" không phải lý do chậm** (đo 2026-11-30): context ~1000 nến (`FRACTAL_BACK` 500 của Profitunity + làm nóng indicator); lấy nến 5–26 ms, tính indicator ~7 ms. Chậm thật ở: Live `build_jobs` đọc lại Setting từ DB **mỗi nhịp có tick** (34 ms); job entry và job exit cùng Strategy **tính engine hai lần**; `engine.holds` dựng lại điều kiện **ở từng nến** (11612 lần, 43 / 122 ms). Đi từ nến cũ nhất của context là cần (exit chỉ khi trước đó có entry mở).
  - **Bắt tay (3) không phải 0.3–1 ms:** đó chỉ là chặng Python ↔ `server.py`; tổng còn chặng EA đọc socket (≤ 16 ms khi EA rảnh, lâu hơn khi EA bận).
  - [] **Đo trọn (1)+(2)+(3) ở EA** (code 2026-11-30, MY DEBUG, chờ đo): `CPythonBridge::MeasureReceived`: row `StrategyCollection` mới (`is_new`) tới EA: giờ tick mới nhất của server − giờ đóng nến; mỗi 30 s `MY DEBUG CPythonBridge StrategyCollection of Python: … close of the bar -> received here … ms avg, … ms max`.
  - [] **Strategy `bar0` chưa gửi EA:** tay tick (`tick_step`) chỉ ghi DB, chưa `python_server_client.send` ([Vướng mắc](../../../../skills/Implementation/newCommunication.md#vướng-mắc) 2). Chưa thêm vì EA còn tự tính (`CStrategyCollection::CalculateTick`): gửi thêm có thể bắn `STRATEGY_EVENT_ENTRY` hai lần; làm cùng lúc gỡ phần EA tự tính ([GOAL](../../../../skills/Implementation/newCommunication.md#việc-tính-chuyển-khỏi-ea)).
 ### Kết luận
  - Python tự hỏi tick (16 ms): ước trễ Entry ≈ 16 ms + ~50 ms (tính) + 16 ms (`EA_TIMER_MS`) ≈ **0.1 s** (cộng các phần, chưa đo khứ hồi).
  - EA báo tick cho Python: **đo khứ hồi 200–260 ms trung bình**, max 370–570 ms (một lần 3.3 s), phần tính chỉ 20–40 ms; ~170 ms ngoài phần tính chưa rõ ở đoạn nào (lúc đo History worker đang chạy).
  - Chưa so ngang hai cách: cách hỏi 16 ms chưa đo khứ hồi.
  - Ngày thường đủ symbol: [đã đo](#ngày-thường-đủ-symbol-2026-11-30-đang-bàn), phần tính 14–37 ms, không tăng.
  - [] Nếu cần nhanh hơn: giữ nến các Slot + tick trên RAM, mỗi tick chỉ thêm tick mới thay vì lấy lại; bớt phần lớn ~50 ms.
  - [v] Đo lại ngày thường: [Ngày thường, đủ symbol](#ngày-thường-đủ-symbol-2026-11-30-đang-bàn).

 ### Live và CurrentPythonTickWorker, 2026-12-04 (sau khi tách `Infrastructure/timing_measure.py`)
  - Điều kiện: XAUUSD M1, 3 Strategy Python (`StrategyCollection`), Python kết nối EA. Nguồn: `Python_Timing.txt`, cửa sổ 30 s.
  - Định nghĩa (để không lẫn):
    - **Bước tick mới**: một lần `for strategy, source, symbol, tf_enum in jobs` có symbol vừa có tick (một job Strategy trên một symbol), không phải một tick.
    - **close -> calculated and sent**: từ lúc nến đóng (giờ server, ước lượng) đến lúc row đã gửi xong. Gồm: chờ phát hiện nến mới, tính, gửi. Chưa tách riêng phần chờ.
    - **tick -> done**: từ lúc tick (giờ server) đến lúc bước tính xong.

  | Lúc | Nến mới / 30 s | close -> sent avg / max (s) | StrategyCollection (ms, tổng) | Bước tick / 30 s | ms một bước avg / max | tick -> done avg / max (ms) |
  |---|---|---|---|---|---|---|
  | 09:54:01 | 3 | 0.53 / 0.70 | 115 | 91 | 62.7 / 138.2 | 136.4 / 285.0 |
  | 06:46:30 | 3 | 0.49 / 0.66 | 197 | 80 (06:46:29) | 61.2 / 77.1 | 148.6 / 1025.8 |

  - **Nến mới:** tính Strategy chỉ khoảng 40–65 ms mỗi nến (115–197 ms / 3 nến). Phần còn lại của 0.5 s (khoảng 0.4 s) là **chờ và vòng lặp**, chưa đo riêng: cần đo `detected_ms` → lúc bắt đầu tính trong `main.run_live` (đã có sẵn trường `detected_ms` trong `live_measurement`).
  - **Tick:** một bước tính khoảng 60 ms trung bình. Đây là chi phí tính một job Strategy trên một tick.
  - Ghi chú: số 0.5 s và 60 ms là hai đại lượng khác nhau, không được cộng hay thay thế cho nhau.

 ### Entry, 2026-12-04 (có dòng Entry)
  - Điều kiện: XAUUSD M1 và BTCUSD, Python live. Nguồn: `Python_Timing.txt` (`live timing`) và `terminal log` (`MY DEBUG CPythonBridge`, `MY DEBUG DispatchEvent`).

  | Lúc | Python: calc cả đợt | Python: Entry gửi | Python: detected -> sent | EA: close -> received (avg / max, 30 s) | EA: DispatchEvent STRATEGY_EVENT_ENTRY |
  |---|---|---|---|---|---|
  | 10:33:29 | 209 ms (70 ms/nến) | 1 | 36 ms | — | 10:33:08: 202 ms (Breadcrumb 62, m_BarMarkerCollection 140) |
  | 10:35:30 | 487 ms (81 ms/nến) | 2 | 35 / 39 ms | 709 / 737 ms (10:35:01, 2 row/119 s) | — |
  | 10:27:03 | — | — | — | 500 / 738 ms (10:27:01, 2 row/420 s) | 542 ms (Breadcrumb 532, m_GUIPannel 10) |

  - Phía Python gửi Entry trong khoảng 35–39 ms, không phải chỗ chậm.
  - Phía EA nhận sau khoảng 500–740 ms. Phần lớn nằm ở xử lý event trong EA, không ở Python.
  - `measured_result` chưa được EA đọc theo từng Entry, nên số EA là trung bình mọi row trong cửa sổ 30 s.

 


