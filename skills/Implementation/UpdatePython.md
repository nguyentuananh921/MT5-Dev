> [!NOTE] Draft — rà soát [Python Library](../AGENTS.md#working-area-python-lib) để đạt [Rule Gate](../AGENTS.md#rules-gate-mục-tiêu-xuyên-suốt), chuẩn bị cho việc áp dụng [newCommunication.md](newCommunication.md) (mọi việc tính ở Python, tính khẩn trương). Chốt xong: concept sang [Notes](../Notes/), chi tiết sang [Python AGENTS.md](../../Library/Python/AGENTS.md). Các worker hiện có: [Python AGENTS.md](../../Library/Python/AGENTS.md#implementation).

# Update Python
## Định hướng
 Toàn bộ [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) do [Python Library](../AGENTS.md#working-area-python-lib) ghi vào [Database](../AGENTS.md#working-area-database), vì thế Python Library cần tách rời: không cần Attach [EA](../AGENTS.md#working-area-ea) vào chart, chỉ gõ lệnh ở cmd ([Command](../Notes/Command.md#python-library)) là Python chạy cập nhật Database, train [XGBoost](InterGratedXGBoost.md) ([Python chạy không cần EA](#python-chạy-không-cần-ea-anhnt-2026-11-30)).
 - [EA-Web](../AGENTS.md#working-area-EA-Web) (TradeCanvas, [Vendor Library](../AGENTS.md#working-area-vendor-lib)) nối communication server ([Working Area Connections](../Notes/CommunicationNote.md#working-area-connections)) để Analyze cả khi [EA](../AGENTS.md#working-area-ea) không chạy: Python start tay cũng chạy server bằng `python -m Infrastructure.communication_server`. Code đã có (2026-11-30: `Infrastructure\communication_server.py` phục vụ trang Web, HTTP, WebSocket, tự mở trình duyệt; không phụ thuộc EA ngoài Setting đã có trong DB); thử với Python do EA start: `/symbols`, `/bars`, `/` đều 200. [] Thử thật khi không gắn EA.

## Vấn đề (rà code 2026-11-30, `main.py`)
 1. [v] (2026-11-30: sau khi sửa phạm vi ([4](#vấn-đề-rà-code-2026-11-30-mainpy)) Current 8 s cho 4 cặp: theo số đo chưa cần tay theo symbol, xem [Đề xuất](#đề-xuất-chưa-chốt).) **Chỉ một CurrentPythonWorker** (`run_current`): đi tuần tự mọi cặp (chart → `Setting_SymbolTF` → mọi cặp khác). Đo 2026-11-30 15:41: chart 3 s, `Setting_SymbolTF` 19 s, rồi > 11 phút cho các cặp còn lại (669 s: tính 401 s, ghi DB 10.8 s, khoá DB 0 lần): không kịp.
 2. [v] (Sửa 2026-11-30: một cặp một tay ghi nhờ `sqlite_gateway.pair_turn`, Live không chờ cả Current; chi tiết [Python AGENTS](../../Library/Python/AGENTS.md).) **LivePythonWorker chờ Current xong** (`run_live`: `CURRENT_ID not in history_done_ids` → sleep): suốt lúc Current chạy, không cặp nào được Python tính nến mới.
 3. [v] (2026-11-30: bỏ đường EA báo tick, tay tick tự hỏi `NewTick`; tính dồn rồi theo tick trong một tay, bận 11–18%: chưa tách.) **Chưa có LivePythonTickWorker:** `run_current_tick` một tay làm cả tính dồn (mọi symbol) lẫn nghe tick của EA (`TickListen`, `tick_done`).
 4. [v] (Sửa 2026-11-30: `sqlite_gateway.pairs()` đọc `Setting_SymbolTF`, History worker theo `library_symbols()`; 378 → 4 cặp, 18 → 1 History worker; Bug do không Sync Everywhere, ghi ở [Python AGENTS Avoid Bug](../../Library/Python/AGENTS.md#avoid-bug).) **Code tính ngoài phạm vi:** [Avoid Bug](../../Library/Python/AGENTS.md#avoid-bug) (Anhnt 2026-11-28) đã chốt phạm vi là cặp của `Setting_SymbolTF` (XGBoost cũng chỉ dùng các TF đó: [InterGratedXGBoost.md](InterGratedXGBoost.md)), nhưng code còn tính mọi symbol × mọi TF (`pairs_in_order` "every other pair", `db.pairs()` của Live / History, docstring đầu `main.py`) và [Python AGENTS.md](../../Library/Python/AGENTS.md) dòng "Engine tính Strategy trên mọi cặp" còn ghi cũ. Đây là phần lớn > 11 phút của Current ([1](#vấn-đề-rà-code-2026-11-30-mainpy)).
 5. [v] (2026-11-30: History worker chỉ cho symbol của `Setting_SymbolTF`, hiện 1; theo dõi ở [Python AGENTS](../../Library/Python/AGENTS.md).) **RAM:** [Python AGENTS.md](../../Library/Python/AGENTS.md) ghi MemoryError 25 lần khi 18 History worker cùng giữ chunk lớn; thêm tay theo symbol lúc OnInit sẽ tăng thêm.
 6. [] **Tính quá nhiều, đang lãng phí** (Anhnt 2026-11-30): có Strategy thì chỉ tính Strategy. Signal của template đã chốt là Base Indicator Strategy nhưng Python còn tính `SignalsCollection`: chưa Sync Everywhere, ghi ở [Python AGENTS](../../Library/Python/AGENTS.md#việc-chưa-làm).
  + Rà code + DB 2026-11-30: `build_jobs` tính mọi type của `Setting_BarInformation` (47 type: momentum, patterns, swing, BOS / CHoCH, pivot patterns) → `BarTimeSeriesCollection`, mọi template (12) → `SignalsCollection`, và Strategy enabled + available.
  + Strategy hiện có: 1 Profitunity, 2 MA Crossover (theo nến), 3 Signal Pulse (`bar0`, tay tick), 4 Kumo Breakout (theo nến, rule `kumo_breakout` chỉ Python tính: EA không có judge); slot của cả bốn là indicator (`collection_signals`), `engine.calculate` tự tính indicator từ nến, **không đọc** `SignalsCollection` / `BarTimeSeriesCollection`. 9 Harmonic (401–409, slot Bar information `pivot_pattern`) đang `strategy_enabled` 0, `_pivot_pattern` cũng tự tính từ nến; còn 3 luật sai / chờ test ([Harmonic.md](Harmonic.md), Sửa 3 luật: Cypher 0 ở mọi cặp…).
  + → Không Strategy nào dùng 47 type nến và 12 Signal đang tính (~85% + ~5% thời gian Live). Chỗ đang đọc chúng: View (Marker, `SERIES_EVENTS_*`) và XGBoost Feature (`xgboost_data._features`: mọi key của hai bảng).
  + [v] Trước mắt (Anhnt 2026-11-30): dừng mọi việc tính không liên quan Strategy rồi đo lại. Code: `main.ONLY_STRATEGIES = True` (`py_compile` ok): `build_jobs` còn 4 job (Profitunity, MA Crossover: entry / exit); Signal Pulse vẫn ở tay tick. Là Bug do không Sync Everywhere: ghi ở [Python AGENTS Avoid Bug](../../Library/Python/AGENTS.md#avoid-bug).
  + Hệ quả trong lúc tắt: Marker của EA không có type nến / Signal mới; XGBoost Feature chỉ còn các row cũ.
  + [v] Đo lại (start 19:54:34, tay, không EA, `--train-xgboost`): Current **20 s** cho 378 cặp (trước 900 s). Live: một nhịp có việc 0.85–8.9 s, busy 3–50%; nến đóng → gửi 7.7 s TB, 15 s max (48 nến / 30 s), chỉ `StrategyCollection` (~280 ms một cặp-nến). Đã tính theo phần tăng (`bars_needed`: nến mới + `engine.context`, ~500 nến vì `FRACTAL_BACK` 500 của Profitunity; `REALTIME_BARS` 5000 chỉ là trần khi có khoảng trống); lúc đo còn tranh CPU với Kronos và XGBoost. (Đính chính 2026-11-30: chậm không phải vì ~500 nến, xem [newCommunication › Độ trễ](newCommunication.md#độ-trễ-3-nguyên-nhân-anhnt-2026-11-30); đã sửa, 122 → 17.5 ms một cặp.) Tính chỉ nến mới (giữ state indicator trên RAM): [newCommunication.md](newCommunication.md#kết-luận) (mục "giữ nến các Slot + tick trên RAM"). Tay tick chậm hơn lần trước (step 111–170 ms, busy 37–54%) vì cùng lúc: XGBoost train (0.5 core) và Kronos của `server.py` (**1.7 core**).
   * Số đo lỗi: lần đầu thấy một cặp sau start bị tính là trễ (vd MN1 đóng từ tuần trước: 132092 s TB). Đã sửa: bỏ lần đầu của mỗi cặp.
  + [v] Kronos cũng không liên quan Strategy: tắt tạm `server.KRONOS_ON = False` (2026-11-30).
  + [v] Đo lại không `--train-xgboost`, Kronos tắt (21:38, 4 cặp): [Số đo](#số-đo-để-bố-trí-tay-worker-anhnt-2026-11-30-thêm--bớt-tay-căn-cứ-số-đo).
  + [] Chốt lâu dài: chỉ tính type Slot của Strategy (enabled) dùng / thêm type hiển thị / giữ; XGBoost Feature theo đó (feature flexible theo DB, [InterGratedXGBoost](InterGratedXGBoost.md)).

## Đề xuất (chưa chốt)
 - 2026-11-30, theo nguyên tắc thêm / bớt tay căn cứ số đo: sau khi sửa phạm vi (Current 8 s, Live 0.5 s, tay tick bận 11–18%, 1 symbol) **chưa thêm tay theo symbol**; bảng dưới giữ cho lúc số đo cần (nhiều symbol hơn).
 - Anhnt 2026-11-30: cần tốc độ, tách bạch tay của symbol chart; tính dồn lúc OnInit chia theo symbol; các tay Current xong thì một tay Live làm tiếp. Strategy chuyển hẳn sang tính theo tick, nên mỗi tay theo nến có một tay tick tương ứng:

 | Theo nến (BarTimeSeriesCollection, SignalsCollection) | Theo tick (StrategyCollection) | Số lượng | Việc |
 |---|---|---|---|
 | CurrentChartSymbolPythonWorker (đổi tên từ CurrentPythonWorker) | CurrentChartSymbolPythonTickWorker | 1, lúc OnInit | symbol của chart, cặp chart trước; xong thì kết thúc |
 | CurrentPythonWorker `--symbol S` | CurrentPythonTickWorker `--symbol S` | mỗi symbol khác một tay, lúc OnInit | first chunk / tính dồn tới nay các cặp của S; xong thì kết thúc |
 | LivePythonWorker | LivePythonTickWorker (mới; phần theo tick mới của `run_current_tick` hiện tại: `NewTick` tự hỏi terminal) | 1 | sau khi các tay Current xong: nến mới / tick mới |
 | HistoryPythonWorker `--symbol S` | HistoryPythonTickWorker | như hiện tại | đi lùi, theo `history_on` |

 - [v] **Strategy theo tick** (Anhnt 2026-11-30): mọi Strategy do tay tick tính. Strategy theo nến đóng vẫn tính như cũ (role trên nến đã đóng của Period), tính lúc tick đầu tiên của nến mới; Strategy `bar0` (vd Signal Pulse) xét nến 0 mỗi tick như hiện tại. [TF của Slot](../Notes/Concepts.md#tf-của-slot) không đổi (ai tính là Implementation); tay theo nến chỉ còn `BarTimeSeriesCollection`, `SignalsCollection`.
 - [v] (2026-11-30 21:38: step 104–176 ms, tick → xong 143–212 ms, Signal Pulse trên XAUUSD.) Đo: phần tính một tick hiện 14–47 ms cho 1 Strategy `bar0` ([newCommunication.md](newCommunication.md#ngày-thường-đủ-symbol-2026-11-30-đang-bàn)); mọi Strategy theo tick thì đo lại.
 - Parent (`run_parent`): start tay theo symbol như History; jobs đổi → dừng các Current, chạy lại; gộp các mốc: Current bắt đầu, mọi tay xong cặp `Setting_SymbolTF` của mình, mọi tay xong; mốc cặp chart do CurrentChartSymbolPythonWorker đặt. Mốc ghi vào DB và báo EA qua socket ([Bỏ kênh File](#bỏ-kênh-file-giữa-ea-và-python-bàn-2026-11-30)).
 - Đánh dấu xong theo symbol (`current_<S>` / `current_tick_<S>`) thay `CURRENT_ID` chung, cùng chỗ với mốc ở DB (hiện là cờ `history_done_<id>.flag`: File giữa các process Python). Log mỗi tay một file.
 - Hai tay không tính cùng một cặp: dùng `sqlite_gateway.pair_turn` (History đang dùng).
 - EA (`CPythonBridge`): Event giữ nguyên (`PYTHON_BRIDGE_EVENT_*`); nguồn đổi từ cờ File sang dòng socket ([Bỏ kênh File](#bỏ-kênh-file-giữa-ea-và-python-bàn-2026-11-30)).
 - Cần chốt:
  + [v] (không cần lúc này: 1 History worker, khoá theo cặp `pair_turn`.) RAM: History worker của S chờ Current của S xong mới chạy (History đi lùi từ chỗ Current bắt đầu).
 - Phạm vi theo [Avoid Bug](../../Library/Python/AGENTS.md#avoid-bug): chỉ cặp `Setting_SymbolTF` (không phải chốt lại); sửa code cùng lúc với việc tách tay.

## Số đo để bố trí tay worker (Anhnt 2026-11-30: thêm / bớt tay căn cứ số đo)
 - Chạy tay không EA (18:08, `python main.py --train-xgboost`): chart pair 2 s, `Setting_SymbolTF` 8 s (có EA 15:41: 3 s / 19 s).
 - [v] Lỗi tìm ra: không có EA, CurrentPythonTickWorker vẫn "ticks of the EA, 0 new-tick steps" từ 18:09: nối được `server.py` là tưởng có EA, chờ tick EA mãi, không quay lại `NewTick` → Strategy `bar0` không tính. Sửa: `TickListen.ea_heard()` (có tick của EA trong `HEARD_SECONDS` 5 s), không có thì hỏi terminal.
 - Số đo thêm (code 2026-11-30, `py_compile` ok, chạy lại Python mới có), ở `Python_Timing.txt` mỗi `REPORT_SECONDS`:
  + CurrentPythonTickWorker: `tick -> done … ms avg, … ms max`: từ lúc có tick (giờ server ước theo `time_msc`) tới lúc tính xong, đo được cả khi không có EA.
  + LivePythonWorker: `live: n new bars, close -> calculated and sent … s avg, … s max; waited for Current … s`.
  + CurrentPythonWorker kết thúc: số cặp (tổng / của `Setting_SymbolTF`).
 - `NewTick.server_offset` tính theo `time_msc` (trước: theo giây, lệch tới 1 s).
 - [v] Đo: chạy tay không EA, code mới (start 18:32:18, đọc 19:22; thứ Hai, có tick):
  + **CurrentPythonWorker:** 378 cặp (15 của `Setting_SymbolTF`) trong 900 s (tính 531 s, ghi DB 9.5 s, khoá DB 0).
  + **LivePythonWorker quá tải:** một nhịp có việc 5–31 s (poll 200 ms), busy 44–99%; nến đóng → tính xong và gửi **14–40 s TB, max 49–69 s**. Thời gian theo table: `BarTimeSeriesCollection` ~85% (vd 40.3 s / 55 s), `StrategyCollection` ~10%, `SignalsCollection` ~5%. Nguyên nhân: Live tính cả 378 cặp ([Vấn đề](#vấn-đề-rà-code-2026-11-30-mainpy) 4); chỉ 15 cặp `Setting_SymbolTF` thì ước ~25 lần ít hơn.
  + **CurrentPythonTickWorker (không EA, `NewTick` 16 ms):** 20–27 nhịp / s, ~110 nhịp có việc / 30 s, mỗi nhịp 37–101 ms TB (max 1.2 s), busy 15–36%; tick → tính xong 104–264 ms TB, max 0.2–1.5 s.
  + History worker: đã đủ 3 năm, ngủ ngay (2 s). XGBoost: train xong, code 0, 1433 s sau start.
  + `Python_Error.txt` rỗng; row `worker_*` có đủ mọi tay.
  + → Trước khi thêm tay: sửa phạm vi (Vấn đề 4), đo lại Live.
 - [v] **Đồng bộ với EA** (Anhnt 2026-11-30): EA tính theo nhịp 16 ms (`OnTick` của symbol chart; symbol khác theo khối 250 ms `EA_SERIES_REFRESH_MS`), Live hỏi 200 ms (`POLL_SECONDS`): mất đồng bộ. Đo hiện tại phần lớn là tính 378 cặp (14–40 s), không phải nhịp hỏi. Thứ tự:
  1. [v] Sửa phạm vi về `Setting_SymbolTF` (Vấn đề 4, 2026-11-30).
  2. [v] Live hỏi 16 ms (`LIVE_POLL_SECONDS`, code 2026-11-30, `POLL_SECONDS` chung giữ nguyên): `fetch_last_tick` ≈ 0.1 ms một symbol.
  3. [v] Đo lại (2026-11-30 21:08, EA gắn, DB sạch, chỉ Strategy, 4 cặp XAUUSD): **Current 8 s** (trước 900 s); **Live: nến đóng → gửi 0.78 s TB, 0.94 s max** (trước 7.7–40 s), một nhịp có việc 750 ms; tay tick: step 100 ms TB, tick → xong 150 ms TB (lúc vừa start: 518 ms, max 9.8 s); History XAUUSD M5 / M15 / M30 lùi đủ 3 năm trong ~2 phút, M1 còn đang lùi. [] Live vẫn hỏi 200 ms (bước 2).
   * Chạy tay không EA (21:38:52, sau VACUUM, kết quả lần trước còn trong DB): Current 1 s, History ngủ ngay (đã đủ 3 năm). **Live: nến đóng → gửi 0.51–0.55 s TB, max 0.59 s**, một nhịp có việc 81–356 ms (Strategy 65–320 ms), busy ≤ 1%. **Tay tick (`NewTick` 16 ms): ~30 step / 30 s, step 104–176 ms TB, tick → xong 143–212 ms TB (max 0.9 s)**, busy 11–18%. (Có EA 21:20: 104 tick / 30 s là tick của mọi symbol EA thấy, phần lớn không có job nên "tính 14.8 ms" là trung bình bị kéo thấp; ~1 step / s không EA là tick của riêng XAUUSD: `NewTick` không bỏ sót.)
   * [v] Anhnt 2026-11-30: Python chạy độc lập, không cần EA báo tick: gỡ code thử 2026-11-29 (EA `TICK_EVENT_NEW` → `tick|…`, `server.py` chuyển `tick` / `tick_listen` / `tick_done`, `main.TickListen`, `CPythonBridge::TickDone` đo khứ hồi, đo khoảng cách `OnEvent`). Tay tick chỉ còn `NewTick` 16 ms.
  4. [v] Căn cứ số đo: chưa tách / thêm tay ([Đề xuất](#đề-xuất-chưa-chốt)). [] Đo lại với code mới (Live 16 ms, `pair_turn`).

## Trạng thái tay worker vào DB, bỏ log text (Anhnt 2026-11-30)
 Các tay Python nối thẳng Database: trạng thái ghi vào DB, không vào file text.
 - Mỗi tay ghi: đã start chưa / start lúc nào; đang tính tới đâu (từ đâu tới đâu). Cách đã có cho tay tick: row `current_tick_done` / `history_tick_done` của `Setting_PythonBridge` ([Python AGENTS.md](../../Library/Python/AGENTS.md#implementation)); mark để tính tiếp vẫn là `Setting_Sync`.
 - [v] Mọi tay hiện có ghi row `worker_<tay>` của `Setting_PythonBridge` (code 2026-11-30, chi tiết ở [Python AGENTS](../../Library/Python/AGENTS.md)): parent, `current`, `live`, `history_<symbol>`, `CurrentPythonTickWorker`, `HistoryPythonTickWorker`. Tay mới của [bảng tay](#đề-xuất-chưa-chốt) dùng cùng `start_log` / `status`.
 - [v] Gộp với mốc ([Bỏ kênh File](#bỏ-kênh-file-giữa-ea-và-python-bàn-2026-11-30)): cùng `Setting_PythonBridge` (`worker_*`, `milestone_*`, `done_*`).
 - [v] Chốt (Anhnt 2026-11-30): giữ **một** file text cho lỗi (traceback, watchdog của mọi tay, vd `Python_Error.txt`); bỏ các file thường trực còn lại.
 - [v] Bỏ `Python_Parent.txt`, `Python_<tay>.txt`, các dòng mốc / tiến độ của `Python_Timing.txt`; lỗi của mọi tay vào `Python_Error.txt` (code 2026-11-30, chưa chạy thử).
 - [v] Sync: [Command](../Notes/Command.md#python-library), [Python AGENTS](../../Library/Python/AGENTS.md), `main.py`. `server.py` chỉ print ra console (không có file riêng): không đổi.
 - [] Watchdog (faulthandler, viết từ C) không có dòng tên tay trước traceback trong `Python_Error.txt`: tay nào treo xem row `worker_<tay>` cập nhật cũ nhất.
 - Giữ tạm: các dòng đo để chọn số tay ([Số đo](#số-đo-để-bố-trí-tay-worker-anhnt-2026-11-30-thêm--bớt-tay-căn-cứ-số-đo)), bỏ khi chốt.

## Bỏ kênh File giữa EA và Python (bàn 2026-11-30)
 EA ↔ Python đã có [TCP-Socket](../Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket); kênh [File](../Notes/CommunicationNote.md#working-area-communication-channel-File) có trước khi mỗi bên có chỗ nghe socket. Hiện:
 - Python → EA: 5 cờ mốc (`Python_CurrentStart`, `CurrentChart`, `CurrentSymbolTF`, `CurrentDone`, `HistoryDone`); EA `FileIsExist` mỗi 5 s (`CPythonBridge::OnTimerEvent`): poll.
 - EA → Python: `Python_Jobs.flag`, Python cha (`run_parent`) đọc; Python cha không phải client của `server.py`.
 Lý do giữ File, đã xét:
 - [v] `server.py` lên chậm (~69 s), mốc xảy ra trước khi EA nối: mốc là state, Python ghi vào DB; EA nối thì đọc ([Working on RAM Rule](../Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule): đọc lúc khởi đầu), như `server.py` gửi lại forecast giữ trên RAM.
 - [v] EA nạp lại khi Python còn chạy (lý do giữ `CurrentSymbolTF.flag`): như trên, mốc ở DB.
 - [v] Python chưa chạy lúc EA đổi jobs: không cần cờ, Python start thì đọc jobs của lúc đó (`jobs_changed()` lúc start: "the Current worker starts with the jobs of now anyway").
 - [v] Python cha không nghe socket: cho Python cha nối `server.py` (như `hub` của worker).

 Hướng (Anhnt 2026-11-30): Python tính và ghi DB thì **tự ghi luôn các mốc vào DB**; báo EA bằng dòng qua socket.
 - [v] (Code 2026-11-30, chi tiết ở [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel), [Python AGENTS](../../Library/Python/AGENTS.md#communication-channel); chưa chạy thử.)
 - [v] Mốc: Python ghi vào DB (vd `Setting_PythonBridge` hoặc `Setting_Sync`), rồi gửi dòng `milestone|<name>` qua `hub.send`; `CPythonBridge` nhận → `EventSend` (như dòng kết quả); EA nối / nạp lại thì đọc mốc từ DB một lần. Bỏ `FileIsExist` 5 cờ.
 - [v] Jobs: EA gửi `jobs|<id> <sparam>` tới `server.py`, chuyển cho Python cha.
 - [v] Cờ `history_done_<id>.flag` (giữa các process Python: Live / parent biết Current, History đã ngủ): cũng vào DB cùng mốc.
 - [v] Sync: bỏ File khỏi [Working Area Connections](../Notes/CommunicationNote.md#working-area-connections), [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel), [Python AGENTS](../../Library/Python/AGENTS.md#communication-channel); `sqlite_gateway` (`milestone_set`, `JOBS_FLAG`, `history_done_*`), `PythonBridge.mqh` (`PYTHON_*_FILE`, `TellMilestone`, cột `file_*` của `Setting_PythonBridge`). Giữ `EA_Writes.flag` (kênh Database: ghi lần lượt, [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel)).

## Python chạy không cần EA (Anhnt 2026-11-30)
 Theo [Định hướng](#định-hướng); mốc ở DB ([Bỏ kênh File](#bỏ-kênh-file-giữa-ea-và-python-bàn-2026-11-30)) là một phần. Code hiện còn buộc vào EA:
 - [v] **Điều kiện (Anhnt 2026-11-30):** EA phải chạy trước đó ít nhất một lần để khởi tạo [Configuration Setting](../Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting) (Setting Manager / Object sở hữu table ghi, [Save to DB Rule](../Notes/WorkingOnRamSaveToDB.md#save-to-db-rule)); sau đó Python đọc Setting từ DB, không cần EA. Vì vậy không vướng:
  + Python cha chờ EA tạo table (`run_parent`: "the tables are not there yet: run the EA first"): chỉ lần đầu.
  + `Setting_PythonBridge` (hằng số, tên file, `account_key`, `chart_symbol`…) do EA ghi ở `CPythonBridge::CreateTable` lúc `OnInit`: dùng giá trị của lần EA chạy gần nhất.
 - Cách chạy (Anhnt 2026-11-30): EA chạy thì Python tự chạy theo (`CPythonBridge::Launch`); EA không chạy thì gõ lệnh ở cmd start Python; sau đó gắn EA thì EA thấy Python đang chạy thì nối vào, không start lại.
  + [v] EA nối vào Python đang chạy: đã có. Python chạy tay cũng giữ chỗ trong `Setting_PythonBridge` (`pid` / `alive_at`); `OnInitEvent` → `IsRunning()` thấy dấu sống mới thì không `Launch`, `TryConnect` nối `server.py` ở nhịp `OnTimer`; Python thứ hai tự dừng ("another Python is running already").
  + [v] Python dừng khi EA đóng (Anhnt 2026-11-30: chốt): EA `OnDeinitEvent` xoá `pid` / `alive_at` bất kể ai start, Python cha thấy mất chỗ thì dừng cả worker (`main.py`: "the place of this Python … is gone"). Muốn chạy lại không cần EA thì start tay bằng lệnh cmd. Code đã đúng, không sửa.
 - [v] Lệnh cmd ([Command](../Notes/Command.md#python-library)): `python main.py --database … --train-xgboost` (code 2026-11-30, `py_compile` ok, chưa chạy thử): Python cha chạy như EA start, thêm train XGBoost một lần (`AIIntegrate.xgboost_train`) khi dữ liệu đã có trong DB (History xong, hoặc `history_on` 0 và Current xong). EA start Python không có cờ: không train.
 - Lưu ý: EA vẫn ghi DB [Unrecoverable Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Unrecoverable-Data) (`TradingOrderDetail`, `accounts`) và [Configuration Setting](../Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting) (các `Setting_*`), đúng [Save to DB Rule](../Notes/WorkingOnRamSaveToDB.md#save-to-db-rule); không ghi [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data).
