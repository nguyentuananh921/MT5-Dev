# MT5-Dev Agent Rules

Tài liệu này là quy tắc gốc dành cho coding agent và người phát triển thay đổi repository.
Agent phải đọc file này trước tiên, sau đó đọc `AGENTS.md` của Working Area đang sửa.

## Mục lục

- [1. Rule Gate](#rulegate)
- [2. Kiến trúc System](#system-architecture)
- [3. Working Area](#working-area)
- [4. Working workflow](#working-area-workflow)
- [5. Tài liệu và Implementation](#working-area-document)

## 1. Rule Gate <a id="rulegate"></a>

1. **Clear Understand** <a id="rulegate-clear-understand"></a>
   - Hiểu rõ [Concept](Notes/Concepts.md), Code, [System](#system-architecture), [Working Area](#working-area) và [Document](#working-area-document) trước khi làm.
   - Khi gặp thuật ngữ hoặc concept chưa rõ, đối chiếu document hiện có trước; nếu chưa được giải thích, trao đổi ngay thay vì suy đoán.

2. **Clean Architecture** <a id="rulegate-CleanArchitecture"></a>
   - Tuân thủ dependency rule.
   - Tầng trong như Base Class và MT5 Library không được phụ thuộc EA, Manager hoặc implementation bên ngoài.

3. **DRY - Don't Repeat Yourself** <a id="rulegate-dry"></a>
   - Không lặp concept, code hoặc document đã được ghi ở nơi sở hữu.
   - Không hỏi lại câu hỏi đã có câu trả lời trong tài liệu hiện có.

4. **Sync Across Affected Working Areas** <a id="rulegate-sync-everywhere"></a>
   - Khi thay đổi ảnh hưởng nhiều Working Area, cập nhật tất cả phần liên quan để schema, Event và data contract vẫn nhất quán.
   - Không thay đổi Working Area không bị task ảnh hưởng.

5. **Keep it simple** <a id="rulegate-keep-it-simple"></a>
   - Giữ giải pháp đơn giản, tránh chi tiết rườm rà và đi thẳng vào yêu cầu.

## 2. Kiến trúc System <a id="system-architecture"></a>

- **Kiến trúc:** System theo Modular Architecture để Automation theo hướng [Event-Driven](Notes/Event.md) để thực hiện [Trading](Notes/Concepts.md#system-concept-Trading) theo các strategy
- System là Parent; các [Working Area](#working-area) là các sub-System anh em.
- Quan hệ Parent-Child tuân theo [Event Parent/Child](Notes/Event.md#system-concept-parentchild).
- **MVC:** <a id="system-MVC-Model"></a> Phân vai Model, Controller và View được mô tả theo từng [Working Area](#working-area) bên dưới.

## 3. Working Area <a id="working-area"></a>

Khi làm việc trong một thư mục, đọc `AGENTS.md` của thư mục đó trước khi chỉnh sửa.

| Working Area | Phạm vi | Trách nhiệm |
| --- | --- | --- |
| [EA Web](../EA/Web/AGENTS.md) <a id="working-area-EA-Web"></a> | `EA/Web` |Plan Backtest trực quan trên giao diện web (nhiều phần chưa làm) |
| [EA Module](#working-area-ea) | [`EA/`](../EA/AGENTS.md), trừ EA Web |Đóng vai trò như V (GUI) và Controller (C) trong mô hình [MVC](#system-MVC-Model), lifecycle và dispatch Event|
| [Python Library](#working-area-python-lib) <a id="working-area-python-lib"></a> | [`Library/Python`](../Library/Python/AGENTS.md) | [Calculation Data](Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data), Save To [Database](#working-area-database), có thể chạy độc lập không cần [EA Module](#working-area-ea) để train Kronos, XGBoost phục vụ [Trading](Notes/Concepts.md#system-concept-Trading) |
| [MT5 Library](#working-area-MT5-lib) | [`Library/`](../Library/) trừ Python và Vendor Library | Base Class, Entity, Collection, Setting, Trading |
| [Vendor Library](#working-area-vendor-lib) | [Kronos](../Library/Kronos/), [tradecanvas](../Library/tradecanvas/), [XGBoost](../Library/xgboost/), [Add-on Skill](Addon/.claude/skills/) | Chỉ đọc và dùng như dependency; không sửa thủ công |
| [Database](#working-area-database) | Sử dụng SQLite| [**Single Source of Truth**](Notes/WorkingOnRamSaveToDB.md#database-role) cho các [Working Area](#working-area) lưu **[Configuration Setting](Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting)** và **[Unrecoverable Data](Notes/WorkingOnRamSaveToDB.md#system-concept-Unrecoverable-Data)**  |
| [Agent Memory](#working-area-agent-mem) | [`skills/memory`](memory/) | Ghi nhớ trung gian, Agents được tùy ý sửa đổi |
| [Skills và Document](#working-area-document) | [`skills/`](.) | Concept, luật chung, Note và dẫn đường |
| [Reference-only](#working-area-Reference-only) | Các thư mục còn lại trong [repository root](../) | Chỉ tham khảo, không chỉnh sửa |

### EA Module <a id="working-area-ea"></a>

- Là Parent của các Object trong process EA.
- Giữ lifecycle, drain [Bus Channel](Notes/Event.md#system-concept-event-channel-bus) và dispatch [Event](Notes/Event.md).
- Không để EA gọi `Refresh` hoặc `OnTimer` thay cho Object.
- Xem [EA Module AGENTS](../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/AGENTS.md).

### Vendor Library <a id="working-area-vendor-lib"></a>

- Chỉ đọc và dùng như dependency.
- Không sửa hoặc cập nhật thủ công source vendor.
- Khi cần update, dùng [`git pull`](Notes/Command.md#pull-all).
- Khi thêm Vendor mới, cập nhật đúng thư mục trong `.gitignore`.
- Thư mục `skills\Addon\.claude\skills\` không phải git repository; update bằng [skills CLI](Notes/Command.md#addon-skills).

### MT5 Library <a id="working-area-MT5-lib"></a>

- Phạm vi: [`Library/`](../Library/) trừ Python và Vendor Library.
- <a id="mt5-library-base-objects"></a>[Base Class](../Library/Entities/Bases/AGENTS.md).
- <a id="mt5-library-base-graphic-objects"></a>[Base Class for Graphic](../Library/Entities/GBases/AGENTS.md).
- <a id="mt5-library-gui-control-object"></a>[Control for GUI](../Library/Entities/Controls/AGENTS.md).
- <a id="mt5-library-enum-define"></a>[Enum and Defines](../Library/Entities/Defines/AGENTS.md).
- [Setting](../Library/Entities/Settings/AGENTS.md).
- [Collection and Setting Manager](../Library/Collections/AGENTS.md).
- <a id="mt5-library-working-with-chart"></a>[Working with Chart](../Library/Entities/Chart/AGENTS.md).
- <a id="mt5-library-objects"></a>Object được khai báo trong `ENUM_OBJECT_DE_TYPE` tại [CommonDefines.mqh](../Library/Entities/Defines/CommonDefines.mqh).
- <a id="mt5-library-eventDefine"></a>Event được khai báo trong [EventDefines.mqh](../Library/Entities/Defines/EventDefines.mqh).

### Database <a id="working-area-database"></a>

- Database là **Source of Truth (SoT)** cho dữ liệu dùng chung giữa các [Working Area](#working-area); khi [Configuration Setting](Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting) thay đổi, các Working Area liên quan được thông báo để đọc lại từ Database. Các loại dữ liệu gồm [Unrecoverable Data](Notes/WorkingOnRamSaveToDB.md#system-concept-Unrecoverable-Data), [Configuration Setting](Notes/WorkingOnRamSaveToDB.md#system-concept-Configuration-Setting) và [Calculation Data](Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data).
- SQLite runtime share của EA V6 nằm tại:
  - `<MT5_EA_DATABASE>\`
  - `<MT5_TERMINAL_DATA>\MQL5\Files\EA V6 SQLLite\Database`
- `<MT5_TERMINAL_DATA>` thường nằm tại `%APPDATA%\MetaQuotes\Terminal\<terminal-id>`.
- Terminal đang dùng:
  - `C:\Users\nguye\AppData\Roaming\MetaQuotes\Terminal\D0E8209F77C8CF37AD8BF550E51FF075`
- Schema, luồng đọc/ghi và Setting liên quan phải đồng bộ với EA và Python.

### Agent Memory <a id="working-area-agent-mem"></a>

- Thư mục: [`skills/memory`](memory/).
- Có thể ghi hoặc đọc dữ liệu memory tại đây.

### Skills và Document <a id="working-area-document"></a>

- [`skills/`](.) chứa Concept, luật chung, dẫn đường và document implementation.
- `AGENTS.md` trong thư mục code là child rule:
  - Nêu Implementation, Avoid Bug và việc chưa làm của chính Working Area.
  - Đọc rule của thư mục trước khi sửa.
- `skills\Implementation\` chỉ dùng cho note tạm khi implementation chưa ổn định.
- Khi implementation ổn định:
  1. Move concept sang `skills\Notes\`.
  2. Move chi tiết sang `AGENTS.md` của Working Area sở hữu.
  3. Xóa Implementation note đã cũ.
- `README.md` được sinh tự động bởi `scripts\gen-ai-docs.mjs`; không ghi tay.
- Mọi thay đổi vẫn phải trao đổi lại theo [Rule Gate](#rulegate).

### Reference-only <a id="working-area-Reference-only"></a>

- Tất cả thư mục khác trong [repository root](../) không thuộc Working Area đã liệt kê là Reference-only.
- Chỉ mở để tham khảo.
- Không chỉnh sửa.
- Concept đã port sang System cần đối chiếu khi thấy mâu thuẫn với source gốc.
- Source và lý do không port được ghi ở Header class/file, theo [Coding Rule](rules/2.%20CodingRule.md#comment-in-code).

## 4. Working workflow <a id="working-area-workflow"></a>

1. **Communication - trước khi làm** <a id="working-area-workflow-Communication"></a>
   - Đọc [Communication Rule](rules/1.%20CommunicationRule.md) trước câu trả lời đầu tiên.
   - Xác định rõ yêu cầu, Concept chưa rõ và Working Area bị ảnh hưởng.

2. **Plan - trước khi code** <a id="working-area-workflow-Plan"></a>
   - Xác định [Working Area](#working-area) và [System](#system-architecture).
   - Liệt kê thay đổi dự kiến trong từng Working Area liên quan.
   - Đưa thiết kế trọn vẹn, không triển khai từng phần nhỏ giọt.

3. **Coding** <a id="working-area-workflow-Coding"></a>
   - Đọc [Coding Rule](rules/2.%20CodingRule.md).
   - Triển khai phần đã chốt trên mọi Working Area bị ảnh hưởng.
   - Tôn trọng inheritance, enum, Event, database và write-turn contract hiện có.

4. **Update documentation** <a id="working-area-workflow-Update-document"></a>
   - Sau code hoặc xác nhận kết quả, xác định document cần cập nhật.
   - Cập nhật toàn bộ Working Area và document liên quan.
   - Nếu chưa thể đồng bộ đầy đủ, ghi phần còn thiếu thành việc chưa làm trong `AGENTS.md` của Working Area liên quan.

## 5. Tài liệu và Implementation

- [Event concepts](Notes/Event.md)
- [Communication channels](Notes/CommunicationNote.md)
- [Coding Rule](rules/2.%20CodingRule.md)
- [Communication Rule](rules/1.%20CommunicationRule.md)
- [Working with RAM and database](Notes/WorkingOnRamSaveToDB.md)
- [Implementation notes](Implementation/)

Khi tài liệu và implementation chênh nhau:

1. Giữ [Rule Gate](#rulegate) làm chuẩn trao đổi.
2. Đối chiếu Header, `AGENTS.md` và Note hiện có.
3. Chốt concept ở `skills\Notes\`.
4. Chốt implementation ở `AGENTS.md` của Working Area sở hữu.
