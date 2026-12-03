# Indicator Concept

 Các mục trong Note thống nhất khái niệm Indicator, Indicator on Indicator và Base Indicator Strategy theo [Clear Understand](../AGENTS.md#clear-understand). Implementation và việc chưa làm ở `AGENTS.md` của từng thư mục code ([Parent Child](Event.md#system-concept-parentchild)).

## Indicator defines

 - **Standard Indicator:** tính output từ dữ liệu thị trường được chọn làm input, ví dụ `Close`.
  + Value của Standard Indicator không fire Event ([Ngoại lệ](Event.md#system-concept-working-on-event)).

 - **Source Indicator:** Standard Indicator cung cấp buffer/value làm input cho Standard Indicator khác.

 - **Indicator on Indicator:** dùng cùng phương pháp tính của Standard Indicator, nhưng input `applied` là buffer/value của Source Indicator.
  + Chỉ thay nguồn input; không tạo thuật toán hay loại indicator mới. Output thuộc về Standard Indicator đang tính.
  + Ví dụ: MA trên RSI vẫn là MA; RSI thay `Close` làm đầu vào cho MA.
 - Mọi indicator được identify trong toàn system bởi cặp `type` + `params`; Source Indicator nằm trong `params` (vd `9,0,EMA,RSI(14,CLOSE)`), không có table riêng cho Indicator on Indicator.

## Base Indicator Strategy

- Base Indicator Strategy là một [Strategy](Concepts.md#strategy) dựa trên Standard Indicator hoặc Indicator on Indicator ([Indicator](#indicator-defines)).
- Mỗi Indicator template có một Base, định danh bằng `id` của template.
- Base tự bật với mọi role của nó khi Indicator có trong template; không có flag bật/tắt, không dùng `CStrategySetting` riêng.
- Signal của template chính là Base, nên chỉ có một nơi tính và lưu: Strategy (không có collection Signal riêng); params và level của rule (vd 80/20, 80/25) là param của Base, không cố định theo loại indicator. Plan ở [Collections](../../Library/Collections/AGENTS.md#plan).

### Rule và role

- Rule theo role là judge chuẩn của `CSignalsCollection`, theo loại trong [Indicator defines](#indicator-defines):
  + Standard Indicator: judge theo type (`CSignalSAR`, `CSignalMA`…).
  + Indicator on Indicator: judge theo Source Indicator (`CSignalSourceMA` / `CSignalJudge::Price`).
- Mỗi rule xác định role của base; role là ô trong [Quyết định × Phạm vi](Concepts.md#quyết-định--phạm-vi).
- Vd PSAR cung cấp Entry, SL, Trailing và Exit; ATR cung cấp SL.
- Role phải lấy từ rule của base; không viết cứng loại indicator trong GUI hoặc controller.
- Nhiều base cùng role: theo [Ghép role](Concepts.md#trading).
