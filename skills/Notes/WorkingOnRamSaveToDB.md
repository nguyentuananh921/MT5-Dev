# Working on RAM, save to DB Note

 ## Database role

  - [Database](../AGENTS.md#working-area-database) là một [Working Area](../AGENTS.md#project-and-working-area) của [System](../AGENTS.md#system), được dùng làm **Single Source of Truth (SoT)** cho dữ liệu dùng chung giữa các [Working Area](../AGENTS.md#project-and-working-area) và plan để dùng [XGBoost (Vendor Library)](../AGENTS.md#working-area-vendor-lib) ([InterGratedXGBoost](../Implementation/InterGratedXGBoost.md)). Đồng bộ theo [Sync Everywhere](../AGENTS.md#sync-everywhere).
  - [EA Module](../AGENTS.md#working-area-ea) trong `OnInit` Create Database; các [Object](../AGENTS.md#mt5-library-objects) Create Table tương ứng nếu chưa có.
  - Các [Working Area](../AGENTS.md#project-and-working-area) cùng Read; Update theo [Save to DB Rule](#save-to-db-rule) ([Python Library](../AGENTS.md#working-area-python-lib) làm việc lớn, các Working Area khác làm việc nhỏ).

 ## Save to DB Rule  
  Lưu vào DB 3 loại dữ liệu:
  - **Unrecoverable Data** <a id="system-concept-Unrecoverable-Data"></a>: dữ liệu MT5 chỉ lấy được khi sự kiện xảy ra, không có trong history hoặc không thể khôi phục sau khi Position/terminal đóng (vd `TradingOrderDetail`, `accounts`). EA ghi khi MT5 có sự kiện.
  - **Configuration Setting** <a id="system-concept-Configuration-Setting"></a>: Setting do user sửa, [Setting Manager](#system-concept-Setting-Manager) / Object sở hữu table ghi.
  - **Calculation Data** <a id="system-concept-Calculation-Data"></a>: kết quả tính từ Unrecoverable Data + Configuration Setting + history của MT5, dùng chung giữa các Working Area để tránh tính lại (vd `StrategyCollection`); mất thì tính lại được.  
   + <a id="db-format-as-ram"></a>**Format DB như RAM:** table lưu theo cách Object giữ trên RAM, không tách thêm row. Vd CBar giữ mọi type của nến bằng bitmask (`BAR_PROP_INFORMATION_CANDLE` / `_SMART_MONEY`) thì DB cũng một row mỗi nến, không phải mỗi type một row. History lưu tới nến đầu tiên nên mỗi row thừa nhân lên cả triệu lần (2026-11-28: DB account 32 GB).
   + **Độ sâu History:** Python chỉ tính lùi `history_years` năm (`Setting_PythonBridge`, mặc định 3, user sửa tay trong DB, 0 = tới nến đầu tiên). Đo 2026-11-28 khi chưa giới hạn: M1 từ 1971 của 15 cặp, `SignalsCollection` 524 triệu row, `BarTimeSeriesCollection` 519 triệu, `StrategyCollection` 19 triệu (khoảng 1 row mỗi nến M1 cho mỗi bảng).
   + **Query theo primary key:** mọi `WHERE` lọc đủ các cột của primary key đứng trước cột range (`bar_time`); thiếu một cột là SQLite quét cả history của cặp (2026-11-28: `BarTimeSeriesCollection` thiếu `type_infor`, 6.5 s mỗi lần đọc, EA treo 16–34 s mỗi `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE`).
  - **[MT5 Library](../AGENTS.md#working-area-MT5-lib):** ghi các số liệu nhỏ.
   + Các **Setting Manager** <a id="system-concept-Setting-Manager"></a> trong `D:\MT5-Dev\Library\Collections\Settings` Update các table tương ứng khi có thay đổi trong Runtime và thông báo cho listener liên quan qua [Event](Event.md)
   + CAccountsCollection là collection riêng, tự tạo/quản lý table accounts, update nó khi MT5 login bằng account mới.
   + CTradingControl Update khi có thay đổi ([Trading](../../Library/Trading/AGENTS.md)).
    * Setting_Risk: có key ghi DB ngay, có key làm việc trên RAM rồi ghi khi EA OnDeinit ([GUIPannel](../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/GUIPannel/AGENTS.md)).
    * TradingOrderDetail: Lưu lại Life-Cycle của một Position từ lúc deal đến lúc trở thành history kèm các Action tương ứng, ghi rõ các action đó được thực hiện bởi strategy nào.
   + Mọi công việc ghi đọc đều thông qua [Object sở hữu data](Event.md#system-concept-working-on-event) ở trên rồi CDatabaseService trong `D:\MT5-Dev\Library\Services\DELib`

## Working on RAM Rule

 - Khi `OnInit`, mỗi Object đọc từ DB những dữ liệu cần dùng ([Configuration Setting](#system-concept-Configuration-Setting), [Calculation Data](#system-concept-Calculation-Data) đã lưu) rồi join với dữ liệu MT5 hiện có. Sau đó các Object liên quan làm việc trên RAM, không đọc DB lặp lại trong luồng runtime.
 - Chỉ ghi DB khi có thay đổi có ý nghĩa: Object sở hữu dữ liệu cập nhật state trên RAM rồi fire [Event](Event.md); listener trong EA xử lý theo contract.
 - Khi Live, [Python Library](../AGENTS.md#working-area-python-lib) tính [Calculation Data](#system-concept-Calculation-Data) (strategy) và ghi DB; EA nhận row qua socket. Khi Python không kết nối được (không live), EA tự tính trên RAM theo cùng rule, không ghi DB. EA biết Python live qua `CPythonBridge::IsLive` → `CSyncManager::IsPythonLive` (2026-12-04).
 - [Configuration Setting](#system-concept-Configuration-Setting) đổi thì báo cho [Python Library](../AGENTS.md#working-area-python-lib) qua [Communication Channel](Event.md#system-concept-communication-channel) để xoá [Calculation Data](#system-concept-Calculation-Data) cũ và tính lại theo Setting mới.
  + Setting làm việc trên RAM, chỉ ghi DB khi `OnDeinit` (vd `Setting_Risk`): ghi lại là Setting đã đổi, để lần khởi tạo mới Python tính lại (Anhnt 2026-11-30).
