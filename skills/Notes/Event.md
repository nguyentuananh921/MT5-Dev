# Event Note

## Nguyên tắc chung

1. **Object** <a id="system-concept-object"></a>: một đơn vị trong System có state và trách nhiệm xử lý riêng. Cấu trúc và quyền sở hữu Object được làm rõ qua quan hệ [Parent–Child](#system-concept-parentchild).

2. **Event** <a id="system-concept-event"></a>: thông báo về một thay đổi có ý nghĩa trong state của [Object](#system-concept-object). Mục đích là **Automation** <a id="system-concept-automation"></a>: Object sở hữu dữ liệu phát Event; Object có xử lý liên quan lắng nghe và tự làm việc của mình, không cần Object khác gọi hộ.

3. **Parent–Child** <a id="system-concept-parentchild"></a>: quan hệ composition, Parent chứa và quản lý vòng đời của Child; không phải `inherit` class.
   - **System:** [System](../AGENTS.md#system-architecture) là Parent của các [Working Area](../AGENTS.md#working-area); các Working Area là anh em.
   - **Working Area:** ví dụ [EA Module](../AGENTS.md#working-area-ea) là Parent quản lý vòng đời các Child là các Object nó sở hữu (`m_GUIPannel`, `m_TradingControl`, Collection, Manager…).
   - **Object:** Parent quản lý Child; member Object là Child.
   - Các giá trị `int` và `string` là property không phải là Child.

4. **Channel** <a id="system-concept-channel"></a>: đường trao đổi giữa các thành phần; loại channel phụ thuộc phạm vi giao tiếp.
   - **Communication Channel** <a id="system-concept-communication-channel"></a> giữa các [Working Area](../AGENTS.md#working-area): chi tiết ở [CommunicationNote.md](CommunicationNote.md#working-area-communication-channel).
   - **Event Channel** <a id="system-concept-event-channel"></a> giữa các Object trong process EA: Event được chuyển bằng một trong hai channel dưới đây. `OnChartEvent()` không phải channel; đây là callback của EA cho event từ terminal, và cũng là handler EA gọi trên từng Object khi dispatch Bus Event. Chi tiết vận hành ở [EA Module](../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/AGENTS.md#event).
     - **Chart Channel** <a id="system-concept-event-channel-chart"></a>: Object gọi `EventChartCustom()` để đưa custom event vào hàng đợi chart của terminal; sau đó terminal gọi EA `OnChartEvent()`, EA dispatch event tới các Object. Một số chart/control Object vẫn dùng đường này.
     - **Bus Channel** <a id="system-concept-event-channel-bus"></a>: Object gọi `CBaseObj::EventSend` ([Base Class](../../Library/Entities/Bases/AGENTS.md)) để đưa Event vào hàng đợi nội bộ EA. EA drain queue rồi dispatch tới các Object, gọi handler `OnChartEvent()` trên chúng; không cần terminal chuyển tiếp Bus Event.
   - Object nhận dữ liệu qua Communication Channel có thể phát Event lên Bus Channel; ví dụ `CPythonBridge` phát `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE`. Communication Channel và Event Channel là hai tầng khác nhau.

5. **Working on Event** <a id="system-concept-working-on-event"></a>: Object sở hữu data phát Event với ID và contract `lparam` / `dparam` / `sparam` khai ở [EventDefines.mqh](../../Library/Entities/Defines/EventDefines.mqh). Object có xử lý liên quan lắng nghe ở `OnChartEvent`, lọc đúng ID rồi tự xử lý. Parent dispatch Event, không phát Event nghiệp vụ thay Object sở hữu data; consumer không poll Object khác để phát hiện thay đổi.
   - **Clock Event** <a id="system-concept-clock-event"></a>: callback MT5 (`OnTick`, `OnTimer`, `OnTrade`) là nguồn clock, không phải Event nghiệp vụ của Object. EA phát `SYSTEM_EVENT_TICK` / `SYSTEM_EVENT_TIMER` / `SYSTEM_EVENT_TRADE` lên Bus Channel; Object sở hữu data nghe, tự đọc terminal và phát Event thay đổi của mình (`ACCOUNT_EVENT_PROPERTY_CHANGED`, `TICK_EVENT_NEW`, `SERIES_EVENTS_NEW_BAR`…). Đây là Event hệ thống do Parent phát, không phải Parent làm hộ nghiệp vụ của Child. Chi tiết ở `ENUM_SYSTEM_EVENT` trong `EventDefines.mqh`.
   - **Ngoại lệ Indicator:** tick là dữ liệu nguồn nên `CNewTickObj` phát `TICK_EVENT_NEW`. Value Indicator thay đổi theo tick không tự phát Event; Object cần value để tính (ví dụ parameter của `MqlTradeRequest`) tự Refresh rồi đọc khi Event của nó tới (`TICK_EVENT_NEW`, `SERIES_EVENTS_NEW_BAR`). Khi Signal thay đổi, `CSignalsCollection` phát Signal Event. `INDICATOR_EVENT_REFRESHED` đã thử và bỏ (2026-11-24) vì chỉ báo lại `TICK_EVENT_NEW` sau Refresh, không thêm thông tin.

## Event Reference

- **Event-Driven Design:** Event Swing, internal/external BOS và CHoCH lấy concept từ `D:\MT5-Dev\Experts\Stanley Kimathi Kibaara\Market Structure Framework`.
