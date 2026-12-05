# Bases
 - Child của [skills\AGENTS.md](../../../skills/AGENTS.md); luật chung ở [CodingRule Avoid Bug](../../../skills/rules/2.%20CodingRule.md#avoid-bug). 
 - `CBaseObj` là gốc của mọi Object và đã sẵn sàng [Working on Event](../../../skills/Notes/Event.md#system-concept-working-on-event): có type (`ENUM_OBJECT_DE_TYPE`), đóng gói params (`EventPack` / `EventUnpack`), gửi qua Bus bằng `EventSend` (`static`, để EA fire [Clock Event](../../../skills/Notes/Event.md#system-concept-clock-event) trên cùng hàng đợi). Chi tiết trong code `BaseObj.mqh`.
 ## Avoid Bug
  - **Lần đầu đọc lịch sử / trạng thái không phát Event cho dữ liệu cũ:** `CBaseObj::m_first_start` có sẵn và khởi tạo `true`; lần đọc đầu chỉ ghi nhận dữ liệu làm baseline, không `EventSend` / `SendEvent`, sau đó đặt cờ thành `false`.
  - **`CBaseObjExt::Refresh` là xử lý chung property-change, không override:** khi xử lý Event, descendants dùng method theo domain như `RefreshAccount` / `RefreshSeries`, cập nhật property rồi gọi `CBaseObjExt::Refresh()` để dò thay đổi trước khi gửi Event. 
   + Ngoại lệ hiện có: `CNewTickObj::Refresh()` kiểm tra tick mới qua `IsNewTick()`, không phải refresh property.
 ## Việc chưa làm
  - [] **Sender chưa xử lý `EventSend` trả `false`** (fire xong phải biết đã vào queue, [Working on Event](../../../skills/Notes/Event.md#system-concept-working-on-event)): hầu hết Sender (vd `CStrategyBase::StoreRow`) bỏ qua kết quả, chỉ `CBaseObjExt::CheckEvents` có kiểm tra.
 ## Implementation
  - [v] **CBaseObjExt** (`BaseObjExt.mqh`): StrategyID trong magic.
   + Magic `ulong`: bit 0–15 MagicID (EA, `inpMagicNumber`), 32–63 StrategyID.
   + GroupID1/2 còn trống.

 