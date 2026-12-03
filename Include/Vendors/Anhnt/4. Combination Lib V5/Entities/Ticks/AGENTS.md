# Ticks
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); luật chung ở [CodingRule Avoid Bug](../../../skills/rules/2.%20CodingRule.md#avoid-bug).
 ## Avoid Bug
  - **`CNewTickObj` fire `TICK_EVENT_NEW` lên [Bus Channel](../../../skills/Notes/Event.md#system-concept-event-channel-bus)** (tick là nguồn, [Ngoại lệ](../../../skills/Notes/Event.md#system-concept-working-on-event)): không đổi sang đọc trong `OnTimer`. Listener lọc ID trước khi hỏi chart; đo 2026-11-26: ~0.1 ms một event.
