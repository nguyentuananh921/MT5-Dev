# Controls
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); luật chung ở [CodingRule Avoid Bug](../../../skills/rules/2.%20CodingRule.md#avoid-bug). Control theo [Easy and Fast GUI](../../../skills/Notes/Concepts.md#easy-and-fast-gui): code vendor, càng ít thêm càng tốt.
 ## Avoid Bug
  - **Phần hiển thị thêm cho một control là Child object (`AddChild`), không phải property** ([Parent Child](../../../skills/Notes/Event.md#system-concept-parentchild)): giá trị đổi liên tục chỉ vẽ lại Child nhỏ, không vẽ lại cả control.
   + `CButton : CLabel : CGElement : CGBaseObj` đã có `AddChild`; `CLabel` đã vẽ text / màu / căn phải. `CLabel` với `IsAvailable(false)` không nhận mouse: bấm vào Child vẫn là bấm control.
   + Vẽ cả control mỗi lần giá trị đổi: Erase + viền, blend icon từng pixel (`DrawImage`), text, `Update` cả canvas, ~5 ms một button; chỉ vẽ Child label: 0.2–0.65 ms (đo 2026-11-27).
   + Sai đã sửa 2026-11-27: `CButton::m_value_text` / `ValueText()` (V5, chưa commit) vẽ giá trị ngay trong canvas của button; đã gỡ, `CButton` về như gốc Kazharski.
   + Mẫu: `m_status_value`, `m_status_equity_icon` (child của item status bar), `m_label_action_value` (child của button Action), cả hai ở [GUIPannel](../../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/GUIPannel/AGENTS.md). Child đặt ở chỗ dùng, không làm member của control; nhiều nơi cần mới đưa vào Library.
  - **Disable control theo switch: dùng cờ đã kế thừa, không hỏi, không khai thêm** (Anhnt 2026-11-27, KISS / DRY). Switch đổi thì gọi `IsLocked(!on)` (hoặc `IsAvailable`) của `CGElement` cho control đi kèm switch đó ngay tại chỗ xử lý switch.
   + `IsLocked` khoá cả Child (`CTextEdit`: `m_edit`, spin), chặn mouse, vẽ màu blocked; control ẩn thì vẽ khi Show.
   + Không thêm bảng / cột "Enable key → key" và không hỏi lại Anhnt chỗ khai quan hệ đó.
   + Mẫu: `CGUIPannel::SyncValues_TradingRisk` + `EnableOfKey_TradingRisk` (2026-11-27), switch ON thì control available, OFF thì locked; quan hệ theo Reference (Part 7 `basketCfg.enabled` gate mọi key Basket, `EnableMAETracking` chỉ gate thống kê MAE).
   + Locked hiện xám (2026-11-27): switch dùng `IMAGE_RESOURCE_BMP16_SWITCH_OFF_GRAY_PNG` / `SWITCH_ON_GRAY_PNG` (`CSections::FlagSwitch`, `NewToggle_Sections`, GUIPannel), mũi tên `CComboBox` dùng `DOWN_THIN_GRAY_BMP` / `UP_THIN_GRAY_BMP`. Trước đó icon Locked = icon thường, locked chặn mouse nhưng nhìn như chưa khoá.
   + 4 icon xám thêm cuối `ImageDataDefine.mqh` (216–219), bản xám của icon gốc; file này generated nhưng không còn generator, thêm icon thì sửa tay theo mẫu đó.
