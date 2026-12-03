# Settings
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); luật chung ở [CodingRule](../../../skills/rules/2.%20CodingRule.md#file-structure).
 ## Catalog
  - Default và bảng DB của Setting dựng từ **catalog tĩnh**: thêm property = thêm 1 enum + 1 row catalog.
   + Mẫu: `risk_property_list[]` (`Risk\RiskSetting.mqh`), `standard_indicator_list[]` (`Collections\Settings\IndicatorTemplateManager.mqh`).
 ## Implementation
  - [v] **Bỏ `tf_enum` của Strategy:** `CStrategySetting` không còn `m_tf` / `Timeframe()`; bỏ `STRATEGY_MANAGER_EVENT_TF_CHANGED`.
  - **Strategy:** `Strategy\Setting_*.mqh`, `CSetting_* : CStrategySetting`. Nguồn (Author, Series, URL) chỉ ghi ở header của file; `reference` = `NN. ID Name (Author, Series)` (Pivot pattern: `PIVOT_PATTERN_SOURCE`, "NN. ID Name" ở `CStrategyManager::Catalog`).
  - [v] **CRiskSetting** (`Risk\RiskSetting.mqh`), `Setting_Risk` trên RAM: mỗi input của Part 7 đúng như tác giả khai (group, type, name, default, comment), theo thứ tự; tìm theo `name`.
   + Group V5 (tab Trading): `EntryStrategies`, `StopLossTemplates`, `TrailingTemplates` (danh sách id, `IsIdOn` / `SetIdOn`).
   + Chữ của giá trị enum: `RiskModeText` / `RiskBaseText` / `PortfolioScopeText`, `RiskEnumItems(type)` (`RiskManagementDefines.mqh`).
   + [v] `EnableBasketRisk` cho `CTradingControl::BasketManage`.