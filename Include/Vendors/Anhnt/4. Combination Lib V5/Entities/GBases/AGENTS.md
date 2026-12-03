# GBases
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); luật chung ở [CodingRule Avoid Bug](../../../skills/rules/2.%20CodingRule.md#avoid-bug).
 ## Parent Child
  - `CGBaseObj` có thêm cây `AddChild` ([Parent Child](../../../skills/Notes/Event.md#system-concept-parentchild)): Child tạo sau `AddChild` lấy toạ độ tương đối với Parent, đi theo Parent khi `Move` / `Show` / `Hide`. Vd `CGUIPannel` `AddChild` các `CWindow`; `m_label_PositionBuy` là member của `CGUIPannel` nhưng `AddChild` vào caption bar.
 ## Avoid Bug
  - **Control đang ẩn không vẽ, vẽ khi hiện:** mẫu `CGElement::IsLocked` → `DrawIfPending` (comment tại `CGElement::IsLocked`). Mở / đóng Trade Manage: 4.0–4.8 s → 77 ms (2026-11-26).
  - **Một lượt hỏi symbol / TF của chart một lần rồi truyền xuống;** `Create` của object native không đọc lại property vừa tạo: mẫu `CGStdBaseObj::CreateObject` (header class `CGStdBaseObj`).
 ## Việc chưa làm
  - [v] **`CGElement::SendEvent` chuyển sang Bus Channel** (2026-12-02, chờ test terminal): trước dùng `::EventChartCustom` nên mỗi cú click của GUI tốn thêm lượt callback của terminal: `MOUSE_MOVE` (press/release) → `CLICK_EVENT_BUTTON` → `TRADE_SETUP_EVENT_SEND`, mỗi chặng một callback, đo 125 ms một lệnh. Nay `CBaseObj::EventSend` vào Bus Channel, EA drain ngay trong callback đã thấy chuột. `CMouse` bỏ 2 `EventChartCustom` (`CHANGE_EVENT_MOUSE_LEFT_BUTTON`, `CLICK_EVENT_DOUBLE`: không ai nghe). Chart Channel hiện không còn ai dùng.
