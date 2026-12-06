# Working on RAM, save to DB Note

 ## Database role

  - Plan dùng Database cho [XGBoost](../Implementation/InterGratedXGBoost.md); đồng bộ các thay đổi của [Setting](#system-concept-Configuration-Setting) theo [Sync Everywhere](../AGENTS.md#rulegate-sync-everywhere).
  - [EA Module](../AGENTS.md#working-area-ea) trong `OnInit` Create Database; các [Object](../AGENTS.md#mt5-library-objects) Create Table tương ứng nếu chưa có.
  - Các [Working Area](../AGENTS.md#project-and-working-area) đọc dữ liệu từ Database. Khi có thay đổi [Configuration Setting](#system-concept-Configuration-Setting), các Working Area liên quan được thông báo để đọc lại từ Database. Quy tắc ghi do [Save to DB Rule](#save-to-db-rule) sở hữu; chi tiết [Setting Managers](../../Library/Collections/AGENTS.md#setting-managers).

 ## Working with DB Rule  <a id="system-concept-workingwith-DB"></a>

  ### Type of Data
  Các loại dữ liệu lưu vào Database
  - **Unrecoverable Data** <a id="system-concept-Unrecoverable-Data"></a>: dữ liệu MT5 chỉ lấy được khi sự kiện xảy ra, không có trong history hoặc không thể khôi phục sau khi Position/terminal đóng (vd `TradingOrderDetail`, `accounts`). EA ghi khi MT5 có sự kiện.
  - **Configuration Setting** <a id="system-concept-Configuration-Setting"></a>: Setting ở runtime do user sửa, [Setting Managers](../../Library/Collections/AGENTS.md#setting-managers) / theo nguyên tắc tập trung Object sở hữu table ghi.
  - **Calculation Data** <a id="system-concept-Calculation-Data"></a>: kết quả tính từ Unrecoverable Data + Configuration Setting + history của MT5, dùng chung giữa các Working Area để tránh tính lại (vd `StrategyCollection`)
 ### Saving to Database
  - Theo quy mô dữ liệu: [MT5 Library](../AGENTS.md#working-area-MT5-lib) ghi các số liệu nhỏ; [Python Library](../AGENTS.md#working-area-python-lib) ghi các số liệu lớn.
   + CAccountsCollection là collection riêng, tự tạo/quản lý table accounts, update nó khi MT5 login bằng account mới.
   + CTradingControl Update khi có thay đổi ([Trading](../../Library/Trading/AGENTS.md)).
    * Setting_Risk: có key ghi DB ngay, có key làm việc trên RAM rồi ghi khi EA OnDeinit ([GUIPannel](../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/GUIPannel/AGENTS.md)).
    * TradingOrderDetail: Lưu lại Life-Cycle của một Position từ lúc deal đến lúc trở thành history kèm các Action tương ứng, ghi rõ các action đó được thực hiện bởi strategy nào.
   + Theo contract [Shared SQLite](CommunicationNote.md#working-area-communication-channel-SQLite), EA Module dùng `CDatabaseService`, còn Python Library dùng `sqlite3`. Phía EA, Object sở hữu data thực hiện việc đọc/ghi theo [Working on Event](Event.md#system-concept-working-on-event).

## Working on RAM Rule

 - Khi `OnInit`, mỗi Object đọc từ DB những dữ liệu cần dùng ([Configuration Setting](#system-concept-Configuration-Setting), [Calculation Data](#system-concept-Calculation-Data) đã lưu) rồi join với dữ liệu MT5 hiện có. Sau đó các Object liên quan làm việc trên RAM, không đọc DB lặp lại trong luồng runtime.
 - Chỉ ghi DB khi có thay đổi có ý nghĩa: Object sở hữu dữ liệu cập nhật state trên RAM rồi fire [Event](Event.md); listener trong EA xử lý theo contract.
 - Khi Live, [Python Library](../AGENTS.md#working-area-python-lib) tính [Calculation Data](#system-concept-Calculation-Data) (strategy) và ghi DB; EA nhận row qua socket. Khi Python không kết nối được (không live), EA tự tính trên RAM theo cùng rule, không ghi DB. EA biết Python live qua `CPythonBridge::IsLive` → `CSyncManager::IsPythonLive` (2026-12-04).
 - [Configuration Setting](#system-concept-Configuration-Setting) đổi thì báo cho [Python Library](../AGENTS.md#working-area-python-lib) qua [Communication Channel](Event.md#system-concept-communication-channel) để xoá [Calculation Data](#system-concept-Calculation-Data) cũ và tính lại theo Setting mới.
  + Setting làm việc trên RAM, chỉ ghi DB khi `OnDeinit` (vd `Setting_Risk`): ghi lại là Setting đã đổi, để lần khởi tạo mới Python tính lại (Anhnt 2026-11-30).

## Avoid Bug

- <a id="db-format-as-ram"></a>**Format DB như RAM:** table lưu theo cách Object giữ trên RAM, không tách thêm row. Vd CBar giữ mọi type của nến bằng bitmask (`BAR_PROP_INFORMATION_CANDLE` / `_SMART_MONEY`) thì DB cũng một row mỗi nến, không phải mỗi type một row. History lưu tới nến đầu tiên nên mỗi row thừa nhân lên cả triệu lần (2026-11-28: DB account 32 GB).
- **Query theo primary key:** mọi `WHERE` lọc đủ các cột của primary key đứng trước cột range (`bar_time`); thiếu một cột là SQLite quét cả history của cặp (2026-11-28: `BarTimeSeriesCollection` thiếu `type_infor`, 6.5 s mỗi lần đọc, EA treo 16–34 s mỗi `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE`).
+ **Độ sâu History:** Python chỉ tính lùi `history_years` năm (`Setting_PythonBridge`, mặc định 3, user sửa tay trong DB, 0 = tới nến đầu tiên). Đo 2026-11-28 khi chưa giới hạn: M1 từ 1971 của 15 cặp, `SignalsCollection` 524 triệu row, `BarTimeSeriesCollection` 519 triệu, `StrategyCollection` 19 triệu (khoảng 1 row mỗi nến M1 cho mỗi bảng).