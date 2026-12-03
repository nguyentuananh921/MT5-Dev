# Strategies (Entities)
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); concept ở [Strategy](../../../skills/Notes/Concepts.md#system-concept-Strategy).
 ## Implementation
  - [v] **Event của Strategy:** `CStrategyBase` (sở hữu kết quả) tự `EventSend` khi có row mới: `STRATEGY_EVENT_ENTRY` / `STRATEGY_EVENT_EXIT`, contract `lparam` / `dparam` / `sparam` khai trong `EventDefines.mqh`; role mới thì thêm Event ID theo [Working on Event](../../../skills/Notes/Event.md#system-concept-working-on-event).