# MT5-Dev Agent Rules

Tài liệu này là quy tắc gốc dành cho coding agent và người phát triển thay đổi repository.
Agent phải đọc file này trước tiên, sau đó đọc `AGENTS.md` của Working Area đang sửa.

## Mục lục

- [1. Rule Gate](#1-rule-gate)
- [2. Kiến trúc System](#2-kien-truc-system)
- [3. Working Area](#3-working-area)
- [4. Working workflow](#4-working-workflow)
- [5. Tài liệu và Implementation](#5-tai-lieu-va-implementation)

## 1. Rule Gate

1. **Clear Understand**
   - Hiểu rõ [Concept](Notes/Concepts.md), Code, [System](#2-kien-truc-system), [Working Area](#3-working-area) và [Document](#5-tai-lieu-va-implementation) trước khi làm.
   - Khi gặp thuật ngữ hoặc concept chưa rõ, đối chiếu document hiện có trước; nếu chưa được giải thích, trao đổi ngay thay vì suy đoán.

2. **Clean Architecture**
   - Tuân thủ dependency rule.
   - Tầng trong như Base Class và MT5 Library không được phụ thuộc EA, Manager hoặc implementation bên ngoài.

3. **DRY - Don't Repeat Yourself**
   - Không lặp concept, code hoặc document đã được ghi ở nơi sở hữu.
   - Không hỏi lại câu hỏi đã có câu trả lời trong tài liệu hiện có.

4. **Sync Across Affected Working Areas**
   - Khi thay đổi ảnh hưởng nhiều Working Area, cập nhật tất cả phần liên quan để schema, Event và data contract vẫn nhất quán.
   - Không thay đổi Working Area không bị task ảnh hưởng.

5. **Keep it simple**
   - Giữ giải pháp đơn giản, tránh chi tiết rườm rà và đi thẳng vào yêu cầu.

## 2. Kiến trúc System

- **Kiến trúc:** System theo Modular Architecture và [Event-Driven](Notes/Event.md).
- System là Parent; các [Working Area](#3-working-area) là các sub-System anh em.
- Quan hệ Parent-Child tuân theo [Event Parent/Child](Notes/Event.md#system-concept-parentchild).
- **MVC:**
  - Model: Database và Entities.
  - Controller: EA và Manager.
  - View: EA và GUI.

## 3. Working Area

Khi làm việc trong một thư mục, đọc `AGENTS.md` của thư mục đó trước khi chỉnh sửa.

| Working Area | Phạm vi | Trách nhiệm |
| --- | --- | --- |
| [EA Web](#ea-web) | `D:\MT5-Dev\EA\Web` | Backtest và giao diện web |
| [EA Module](#ea-module) | `D:\MT5-Dev\EA\`, trừ EA Web | Controller EA, lifecycle và dispatch Event |
| [Python Library](#python-library) | `D:\MT5-Dev\Library\Python\` | Calculation, worker, Kronos và communication |
| [MT5 Library](#mt5-library) | `D:\MT5-Dev\Library\`, trừ Python và Vendor Library | Base Class, Entity, Collection, Setting, GUI và Trading |
| [Database](#database) | Runtime SQLite của terminal | Source of truth cho Setting và dữ liệu account |
| [Agent Memory](#agent-memory) | `D:\MT5-Dev\skills\memory` | Ghi nhớ trung gian, phạm vi tùy ý |
| [Skills và Document](#skills-and-document) | `D:\MT5-Dev\skills\` | Concept, luật chung, Note và dẫn đường |
| [Reference-only](#reference-only) | Các thư mục còn lại trong repository | Chỉ tham khảo, không chỉnh sửa |

### EA Web

- Phạm vi: `D:\MT5-Dev\EA\Web`.
- Kết hợp EA Module, Python Library và Backtest khi hoàn thiện.
- Plan backtest hiện còn nhiều phần chưa hoàn thành; xem [EA Web AGENTS](../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/Web/AGENTS.md).

### EA Module

- Phạm vi: `D:\MT5-Dev\EA\`, trừ EA Web.
- Là Parent của các Object trong process EA.
- Giữ lifecycle, drain [Bus Channel](Notes/Event.md#system-concept-event-channel-bus) và dispatch [Event](Notes/Event.md).
- Object sở hữu data tự đọc terminal hoặc database và tự fire Event.
- Không để EA gọi `Refresh` hoặc `OnTimer` thay cho Object.
- Xem [EA Module AGENTS](../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/AGENTS.md).

### Python Library

- Phạm vi: `D:\MT5-Dev\Library\Python\`.
- Tính toàn bộ [Calculation Data](Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) cho các cặp trong `Setting_SymbolTF`.
- Lưu kết quả vào [Database](#database).
- Chạy độc lập với EA Module.
- EA có thể start Python hoặc Python được start thủ công theo [Command](Notes/Command.md#python-library).
- Communication với EA chủ yếu qua [TCP Socket](Notes/CommunicationNote.md#working-area-communication-channel-TCP-Socket) và Database.
- Xem [Python Library AGENTS](../Library/Python/AGENTS.md).

### Vendor Library

- Chỉ đọc và dùng như dependency.
- Không sửa hoặc cập nhật thủ công source vendor.
- Khi cần update, dùng [`git pull`](Notes/Command.md#pull-all).
- Vendor hiện có:
  - `D:\MT5-Dev\Library\Kronos\`
  - `D:\MT5-Dev\Library\tradecanvas\`
  - `D:\MT5-Dev\Library\xgboost\`
  - `D:\MT5-Dev\skills\Addon\.claude\skills\`
- Khi thêm Vendor mới, cập nhật đúng thư mục trong `.gitignore`.
- Thư mục `skills\Addon\.claude\skills\` không phải git repository; update bằng [skills CLI](Notes/Command.md#addon-skills).

### MT5 Library

- Phạm vi: `D:\MT5-Dev\Library\`, trừ Python và Vendor Library.
- [Base Class](../Library/Entities/Bases/AGENTS.md).
- [Base Class for Graphic](../Library/Entities/GBases/AGENTS.md).
- [Control for GUI](../Library/Entities/Controls/AGENTS.md).
- [Enum and Defines](../Library/Entities/Defines/AGENTS.md).
- [Setting](../Library/Entities/Settings/AGENTS.md).
- [Collection and Setting Manager](../Library/Collections/AGENTS.md).
- [Working with Chart](../Library/Entities/Chart/AGENTS.md).
- Object được khai báo trong `ENUM_OBJECT_DE_TYPE` tại `D:\MT5-Dev\Library\Entities\Defines\CommonDefines.mqh`.
- Event được khai báo trong `D:\MT5-Dev\Library\Entities\Defines\EventDefines.mqh`.

### Database

- SQLite runtime share của EA V5 nằm tại:
  - `<MT5_EA_DATABASE>\`
  - `<MT5_TERMINAL_DATA>\MQL5\Files\EA V5 SQLLite\Database`
- `<MT5_TERMINAL_DATA>` thường nằm tại `%APPDATA%\MetaQuotes\Terminal\<terminal-id>`.
- Terminal đang dùng:
  - `C:\Users\nguye\AppData\Roaming\MetaQuotes\Terminal\D0E8209F77C8CF37AD8BF550E51FF075`
- Schema, luồng đọc/ghi và Setting liên quan phải đồng bộ với EA và Python.

### Agent Memory

- Thư mục: `D:\MT5-Dev\skills\memory`.
- Có thể ghi hoặc đọc dữ liệu memory tại đây.

### Skills và Document

- `D:\MT5-Dev\skills\` chứa Concept, luật chung, dẫn đường và document implementation.
- `AGENTS.md` trong thư mục code là child rule:
  - Nêu Implementation, Avoid Bug và việc chưa làm của chính Working Area.
  - Đọc rule của thư mục trước khi sửa.
- `skills\Implementation\` chỉ dùng cho note tạm khi implementation chưa ổn định.
- Khi implementation ổn định:
  1. Move concept sang `skills\Notes\`.
  2. Move chi tiết sang `AGENTS.md` của Working Area sở hữu.
  3. Xóa Implementation note đã cũ.
- `README.md` được sinh tự động bởi `scripts\gen-ai-docs.mjs`; không ghi tay.
- Mọi thay đổi vẫn phải trao đổi lại theo [Rule Gate](#1-rule-gate).

### Reference-only

- Tất cả thư mục khác trong `D:\MT5-Dev\` không thuộc Working Area đã liệt kê là Reference-only.
- Chỉ mở để tham khảo.
- Không chỉnh sửa.
- Concept đã port sang System cần đối chiếu khi thấy mâu thuẫn với source gốc.
- Source và lý do không port được ghi ở Header class/file, theo [Coding Rule](rules/2.%20CodingRule.md#comment-in-code).

## 4. Working workflow

1. **Communication - trước khi làm**
   - Đọc [Communication Rule](rules/1.%20CommunicationRule.md) trước câu trả lời đầu tiên.
   - Xác định rõ yêu cầu, Concept chưa rõ và Working Area bị ảnh hưởng.

2. **Plan - trước khi code**
   - Xác định [Working Area](#3-working-area) và [System](#2-kien-truc-system).
   - Liệt kê thay đổi dự kiến trong từng Working Area liên quan.
   - Đưa thiết kế trọn vẹn, không triển khai từng phần nhỏ giọt.

3. **Coding**
   - Đọc [Coding Rule](rules/2.%20CodingRule.md).
   - Triển khai phần đã chốt trên mọi Working Area bị ảnh hưởng.
   - Tôn trọng inheritance, enum, Event, database và write-turn contract hiện có.

4. **Update documentation**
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

1. Giữ [Rule Gate](#1-rule-gate) làm chuẩn trao đổi.
2. Đối chiếu Header, `AGENTS.md` và Note hiện có.
3. Chốt concept ở `skills\Notes\`.
4. Chốt implementation ở `AGENTS.md` của Working Area sở hữu.
