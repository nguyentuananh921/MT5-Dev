# Communication Note

Trong [System](../AGENTS.md#system-architecture), các [Working Area](../AGENTS.md#working-area) kết nối với nhau qua [Communication Channel](Event.md#system-concept-communication-channel). [Database](../AGENTS.md#working-area-database) là một Working Area, được truy cập qua hai channel:
- [EA Module](../AGENTS.md#working-area-ea) truy cập [Database](../AGENTS.md#working-area-database) qua [CDatabaseService](#working-area-communication-channel-CDatabaseService) của [MT5 Library](../AGENTS.md#working-area-MT5-lib).
- [Python Library](../AGENTS.md#working-area-python-lib) truy cập Database qua [SQLite3 Package](#working-area-communication-channel-SQLite).

## Communication Channel <a id="working-area-communication-channel"></a>
- **CDatabaseService** <a id="working-area-communication-channel-CDatabaseService"></a>: Chi tiết: [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel).
- **SQLite3 Package** <a id="working-area-communication-channel-SQLite"></a><a id="working-area-communication-channel-Database"></a>: Chi tiết: [Python Library](../../Library/Python/AGENTS.md#communication-channel).
- **TCP-Socket** <a id="working-area-communication-channel-TCP-Socket"></a>: [EA Module](../AGENTS.md#working-area-ea) dùng `CPythonBridge` của [MT5 Library](../AGENTS.md#working-area-MT5-lib) và [Python Library](../AGENTS.md#working-area-python-lib) dùng `python_server_client` để nối tới `communication_server.py` qua `127.0.0.1`. Cổng lấy từ `socket_port` của `Setting_PythonBridge`; `PYTHON_PORT` chỉ là giá trị mặc định do EA ghi khi tạo table. TCP là hai chiều, dùng contract dòng kết thúc bằng newline và phân tách field bằng `|`.
- **HTTP Request** <a id="working-area-communication-channel-HTTP-Request"></a>: browser gọi `fetch()` tới cùng `socket_port` theo kiểu request / response. `communication_server.py` cung cấp `/bars`, `/symbols`, `/timeframes`, `/strategies` và phục vụ web build tại `/`.
- **WebSocket** <a id="working-area-communication-channel-WebSocket"></a>: browser mở realtime bằng `new WebSocket()` tới `/socket` trên cùng `socket_port`. Mỗi text frame là một dòng dùng chung contract TCP-Socket.
- **File** <a id="working-area-communication-channel-File"></a>: `EA_Writes.flag` là cờ một chiều [EA Module](../AGENTS.md#working-area-ea) → [Python Library](../AGENTS.md#working-area-python-lib). EA tạo cờ khi ghi Database; Python worker đọc cờ, nhường lượt ghi tối đa 10 giây, sau đó vẫn được ghi để cờ không thành lock-out. Python dùng Windows mutex và busy timeout để xếp hàng commit. File không thay Database; nó chỉ điều phối thứ tự ghi.
- **MetaTrader5 package** <a id="working-area-communication-channel-MetaTrader5"></a>: [Python Library](../AGENTS.md#working-area-python-lib) dùng IPC của package `MetaTrader5` với terminal để lấy rates, tick, symbol và trạng thái market. Truy cập terminal được tuần tự hóa vì package không thread-safe.

## Working Area Connections <a id="working-area-connections"></a>
- [EA Module](../AGENTS.md#working-area-ea) ↔ [Python Library](../AGENTS.md#working-area-python-lib):
  - [TCP-Socket](#working-area-communication-channel-TCP-Socket)
  - [File](#working-area-communication-channel-File), một chiều EA → Python.
  - Chi tiết: [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel), [Python Library](../../Library/Python/AGENTS.md#communication-channel).
- [EA Module](../AGENTS.md#working-area-ea) ↔ [Database](../AGENTS.md#working-area-database): [CDatabaseService](#working-area-communication-channel-CDatabaseService). Chi tiết: [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel).
- [Python Library](../AGENTS.md#working-area-python-lib) ↔ [Database](../AGENTS.md#working-area-database): [SQLite3 Package](#working-area-communication-channel-SQLite). Chi tiết: [Python Library](../../Library/Python/AGENTS.md#communication-channel).
- [Python Library](../AGENTS.md#working-area-python-lib) ↔ MT5 terminal: [MetaTrader5 package](#working-area-communication-channel-MetaTrader5). Chi tiết: [Python Library](../../Library/Python/AGENTS.md#communication-channel).
- [EA Web](../AGENTS.md#working-area-EA-Web) ↔ [Python Library](../AGENTS.md#working-area-python-lib):
  - [HTTP Request](#working-area-communication-channel-HTTP-Request)
  - [WebSocket](#working-area-communication-channel-WebSocket)
  - Cả hai dùng cùng port `socket_port` và cùng `communication_server.py` với TCP-Socket của EA: TCP/worker được nhận dạng theo frame không phải HTTP, còn request HTTP được phục vụ qua endpoints `/bars`, `/symbols`, `/timeframes`, `/strategies`.
  - Chi tiết: [Web](../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/Web/AGENTS.md#communication-channel), [Python Library](../../Library/Python/AGENTS.md#communication-channel).
- [EA Module](../AGENTS.md#working-area-ea) ↔ [MT5 Library](../AGENTS.md#working-area-MT5-lib): dùng [Event Channel](Event.md#system-concept-event-channel).
- [EA Module](../AGENTS.md#working-area-ea) ↔ [EA Web](../AGENTS.md#working-area-EA-Web): không có kênh trực tiếp.