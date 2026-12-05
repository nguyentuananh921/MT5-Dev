# Strategies (UseCases)
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); concept ở [Strategy](../../../skills/Notes/Concepts.md#system-concept-Strategy); luật chung ở [CodingRule Avoid Bug](../../../skills/rules/2.%20CodingRule.md#avoid-bug).
 ## Avoid Bug
  - **Profitunity:** fractal để trống 2 nến (theo cách của EA gốc) nên dùng shift 3.
  - **Rule nhiều slot** (`ma_cross`): đọc giá trị theo thời gian của TF slot của row; các slot của rule nên cùng TF.
 ## Implementation
  - [v] **Engine chung:** `StrategyEngine.mqh`; `CStrategyCollection::Calculate` dùng judge chung thay switch theo tên.
  - [v] **Conditions:** thư mục `Conditions\`.
  - [v] **Python live (2026-12-04):** khi `CSyncManager::IsPythonLive()` (socket của `server.py` đang kết nối) `CStrategyCollection::Calculate` / `CalculateTick` không judge; row đến từ Python. Không live: EA judge như cũ (dự phòng). `CSignalsCollection` chưa gate (view còn dùng).
  - [v] **Rule Python-only (2026-12-02):** `CStrategyEngine::PythonRule` (rule `kumo_breakout` của Kumo Breakout, `ma_cross` của MA Crossover) không có judge ở EA và không cảnh báo; row do Python gửi. Rule mới mà chỉ Python tính thì thêm tên vào đó.
  - [v] **Parity Profitunity:** `Test\Strategy Parity Engine.mq5` đã kiểm tra 1000 nến khớp 6/6 BTCUSD M1.
