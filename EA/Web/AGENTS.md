# EA Web
 Child của [skills\AGENTS.md](../../../../../skills/AGENTS.md) ([EA-Web](../../../../../skills/AGENTS.md#working-area-EA-Web)). `README.md` ở đây do `scripts\gen-ai-docs.mjs` sinh: không ghi tay.
 ## Communication Channel
  - HTTP Request, WebSocket `/socket` tới `server.py`: contract ở [Python Library](../../../../../Library/Python/AGENTS.md#communication-channel); `src\main.ts` giữ đồng bộ với `server.py` và `CPythonBridge`.
 ## Implementation
  - [v] **Engine/judge chung:** `src\strategies\conditions.ts` theo cùng rule với EA và Python.
  - [v] `StrategyRow` (`src\strategies\types.ts`) không còn `tf_enum`.
  - [v] **Indicator on Indicator:** TradeCanvas đo được RSI và EMA/SMA/DEMA/TEMA nhận RSI làm Source Indicator; `indicatorSource` khớp MT5 1e-10.
 ## Việc chưa làm
  - [] TradeCanvas chưa có indicator Volumes; `source: 'volume'` hiện lùi về close.
  - [] Chưa hoàn tất hướng hiển thị cho mọi Indicator on Indicator.
  - [] **Backtest strategy trên TradeCanvas:** tạm thời chưa test.
  - [] **[BackTest](../../../../../skills/Notes/Concepts.md#backtest) cả hai mức tạm hoãn:** Trading On hiện chưa đòi backtest (lý do đi tắt ở [RiskManagement.md](../../../../../skills/Implementation/RiskManagement.md#đi-tắt)).