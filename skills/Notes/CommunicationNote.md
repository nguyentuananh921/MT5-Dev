# Communication Note

Liệt kê contract của [Communication Channel](Event.md#system-concept-communication-channel) giữa các [Working Area](../AGENTS.md#project-and-working-area) trong [System](../AGENTS.md#system).

## Communication Channel <a id="working-area-communication-channel"></a>
 - **Shared SQLite** <a id="working-area-communication-channel-SQLite"></a><a id="working-area-communication-channel-Database"></a>: các Working Area truy cập chung các file SQLite; mỗi phía dùng adapter riêng. EA Module dùng `CDatabaseService`, Python Library dùng `sqlite3` qua `Infrastructure\sqlite_gateway.py`. Đây là kênh lưu dữ liệu bền vững và Setting ([WorkingOnRamSaveToDB](WorkingOnRamSaveToDB.md)).
 - **TCP-Socket** <a id="working-area-communication-channel-TCP-Socket"></a>: Realtime. Cổng không cố định: `socket_port` của `Setting_PythonBridge` (DB là [SoT](WorkingOnRamSaveToDB.md#database-role)), do [EA Module](../AGENTS.md#working-area-ea) ghi lúc `OnInit` (`CPythonBridge`) với giá trị mặc định. [Python Library](../AGENTS.md#working-area-python-lib) và EA đọc cùng row đó; EA đọc một lần trong `OnInit`, không đọc lại khi kết nối.
 - **HTTP Request** <a id="working-area-communication-channel-HTTP-Request"></a>: request / response (tên theo [bài 16967](https://www.mql5.com/en/articles/16967): "HTTP Request to Python Server").
 - **WebSocket** <a id="working-area-communication-channel-WebSocket"></a>: realtime cho browser.WebRequest không chạy được trong Strategy Tester
 - **File** <a id="working-area-communication-channel-File"></a>: cờ một chiều EA → Python, chỉ còn `EA_Writes.flag` trong `MQL5\Files\<program>\File` (thư mục `EA_FILE_FOLDER` của EA, đưa vào `CDatabaseService`): EA xin lượt ghi DB thì worker Python nhường; không thể thay bằng DB (muốn biết được phép ghi DB thì không thể đọc DB).
 - **MetaTrader5 package** <a id="working-area-communication-channel-MetaTrader5"></a>: IPC tới terminal (rates, trạng thái market).

## Working Area Connections <a id="working-area-connections"></a>
 | Working Area | Working Area | Channel | Chi tiết |
 |---|---|---|---|
 | [EA Module](../AGENTS.md#working-area-ea) | [Python Library](../AGENTS.md#working-area-python-lib) | [TCP-Socket](#working-area-communication-channel-TCP-Socket), [File](#working-area-communication-channel-File) (một chiều EA → Python) | [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel), [Python Library](../../Library/Python/AGENTS.md#communication-channel) |
 | [EA Module](../AGENTS.md#working-area-ea) | [Database](../AGENTS.md#working-area-database) | [Shared SQLite](#working-area-communication-channel-SQLite) | [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel) |
 | [Python Library](../AGENTS.md#working-area-python-lib) | [Database](../AGENTS.md#working-area-database) | [Shared SQLite](#working-area-communication-channel-SQLite) | [Python Library](../../Library/Python/AGENTS.md#communication-channel), [DELib](../../Library/Services/DELib/AGENTS.md#communication-channel) |
 | [Python Library](../AGENTS.md#working-area-python-lib) | MT5 terminal | [MetaTrader5 package](#working-area-communication-channel-MetaTrader5) | [Python Library](../../Library/Python/AGENTS.md#communication-channel) |
 | [EA Web](../AGENTS.md#working-area-EA-Web) | [Python Library](../AGENTS.md#working-area-python-lib) | [HTTP Request](#working-area-communication-channel-HTTP-Request), [WebSocket](#working-area-communication-channel-WebSocket) | [Web](../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/Web/AGENTS.md#communication-channel), [Python Library](../../Library/Python/AGENTS.md#communication-channel) |

 - [EA Module](../AGENTS.md#working-area-ea) ↔ [MT5 Library](../AGENTS.md#working-area-MT5-lib): cùng process, dùng [Event Channel](Event.md#system-concept-event-channel).
 - [EA Module](../AGENTS.md#working-area-ea) ↔ [EA Web](../AGENTS.md#working-area-EA-Web): không có kênh trực tiếp.