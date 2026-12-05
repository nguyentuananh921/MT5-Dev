# EA Module
 Child của [skills\AGENTS.md](../../../../skills/AGENTS.md) ([working-area-ea](../../../../skills/AGENTS.md#working-area-ea)); luật chung ở [CodingRule Avoid Bug](../../../../skills/rules/2.%20CodingRule.md#avoid-bug). `README.md` ở đây do `scripts\gen-ai-docs.mjs` sinh: không ghi tay.
 ## Event
  - EA là [Parent](../../../../skills/Notes/Event.md#system-concept-parentchild) dispatch Event cho các Object: sau callback `OnInit`, `OnTick`, `OnTimer`, `OnTrade` hoặc `OnChartEvent`, EA drain [Bus Channel](../../../../skills/Notes/Event.md#system-concept-event-channel-bus) bằng `DispatchBusEvents` rồi `DispatchEvent` tới từng Object (`EA V5 SQLLite.mq5`).
  + [v] 2026-12-01: trong `DispatchBusEvents`, `m_PythonBridge.OnEvent()` chạy **sau** vòng drain — lệnh tay của Panel (`TRADE_SETUP_EVENT_SEND`) không còn xếp sau Python; row Python vào lượt drain kế (timer 16 ms).
  - **Terminal không có Event sẵn:** EA fire [Clock Event](../../../../skills/Notes/Event.md#system-concept-clock-event) `SYSTEM_EVENT_TICK` / `_TIMER` / `_TRADE` ở đầu `OnTick` / `OnTimer` / `OnTrade` rồi drain bus; Object sở hữu data nghe `OnChartEvent`, tự đọc terminal và tự fire event đổi. EA không gọi `Refresh` / `OnTimer` hộ Object nào (2026-12-02).
   + Tick / bar: `CNewTickObj` (`TICK_EVENT_*`), `CBarSeriesDE` (`SERIES_EVENTS_NEW_BAR`).
   + Account: `CAccount`; Symbol: `CSymbol`; Market Watch: `CSymbolsCollection`; Market: `CMarketCollection`.
   + Ngoại lệ của tester: `OnTick` giữ nhánh `MQL_TESTER` gọi trực tiếp vì tester không có `OnChartEvent`.
 ## Avoid Bug
  - **Data chưa sẵn sàng:** `CPendingPairs` thử lại trong `OnTimer`.
  - **Strategy Tester không có `OnChartEvent`:** nhánh `MQL_TESTER` trong `OnTick`.
 ## Implementation
  - [v] Test Indicator on Indicator tại `Test\Indicator Parity OnIndicator.mq5`.
  - [v] `Test\TestNewCommunicationChanel.mq5`: kết nối `server.py` như `CPythonBridge`; nhận result production và `live_measurement` sau mỗi NewBar (không phụ thuộc Entry/Exit) để đo calculation/transport; không gửi lệnh trade.
  - [v] Thư mục do EA chốt (`Configuration\EA Configuration.mqh`), cùng dựng từ `MQLInfoString(MQL_PROGRAM_NAME)` nên đổi tên EA là đổi theo: `EA_FILE_FOLDER` (`MQL5\Files\<program>\File`) là thư mục [kênh File](../../../../skills/Notes/CommunicationNote.md#working-area-communication-channel-File), EA đưa vào constructor `CDatabaseService` (`EA V5 SQLLite.mq5`) để `EA_Writes.flag` nằm ở đó; `EA_DEBUG_FOLDER` (`Debug`), `EA_LAYOUT_FOLDER` (`Layout`).
 ## Việc chưa làm
  - [v] **Caption profit đứng im (sửa 2026-12-02, chờ test terminal):** trước đây `OnTick` chỉ gọi `account.RefreshMoney()` khi `m_MarketCollection.PositionsCount()>0`, nên position mở ngoài EA (hoặc chart đổi sang symbol không tick) làm số profit và icon không cập nhật. Nay `CAccountsCollection` nghe `SYSTEM_EVENT_TIMER` và tự `RefreshMoney` mỗi timer event, `CMarketCollection` tự `RefreshMarket` khi `SYSTEM_EVENT_TRADE`, EA không gọi hộ. Xem [Collections](../../../../Library/Collections/AGENTS.md).
  - [] **MY DEBUG đo bus** (`DebugBusReport`, `DebugEventName`, `Breadcrumb` trong `EA V5 SQLLite.mq5`): chờ chốt gỡ. 2026-12-02: đã sửa `EA_DEBUG_FOLDER` sang `MQLInfoString(MQL_PROGRAM_NAME)` (trước hardcode `EA V4 SQLLite\Debug`, nên `Breadcrumb.txt` rơi sang thư mục V4 còn Python ghi ở V5).
