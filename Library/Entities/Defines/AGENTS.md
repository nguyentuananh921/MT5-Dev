# Defines
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md) ([Enum and Define](../../../skills/AGENTS.md#mt5-library-enum-define)).
 ## Implementation
  - [v] **RiskManagementDefines.mqh:** enum và tier của Part 7, `STradePlan`, `FloorToVolumeStep`.
  - [v] **EventDefines.mqh:** `ENUM_RISK_SETTING_EVENT`, `ENUM_RISK_EVENT` (`RISK_EVENT_ENTRY_BLOCKED`).
 - [v] **EventDefines.mqh:** `ENUM_SYSTEM_EVENT` (`SYSTEM_EVENT_TICK` / `_TIMER` / `_TRADE`) — [Clock Event](../../../skills/Notes/Event.md#system-concept-clock-event): EA fire theo callback MT5, Object sở hữu data tự đọc và fire event riêng. 2026-12-02.