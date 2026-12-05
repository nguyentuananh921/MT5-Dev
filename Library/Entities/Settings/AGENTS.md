# Settings
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); luật chung ở [CodingRule](../../../skills/rules/2.%20CodingRule.md).
 ## Catalog
  - Default và bảng DB của Setting dựng từ **catalog tĩnh**: thêm property = thêm 1 enum + 1 row catalog.
   + Mẫu: `risk_property_list[]` (`Risk\RiskSetting.mqh`), `standard_indicator_list[]` (`Collections\Settings\IndicatorTemplateManager.mqh`).
 ## Strategy Setting
 - [v] **Bỏ `tf_enum` của Strategy:** `CStrategySetting` không còn `m_tf` / `Timeframe()`; bỏ `STRATEGY_MANAGER_EVENT_TF_CHANGED`.
  - **Strategy:** `Strategy\Setting_*.mqh`, `CSetting_* : CStrategySetting`. Nguồn (Author, Series, URL) chỉ ghi ở header của file; `reference` = `NN. ID Name (Author, Series)` (Pivot pattern: `PIVOT_PATTERN_SOURCE`, "NN. ID Name" ở `CStrategyManager::Catalog`).
 ## Risk Setting
 - **CRiskSetting:** xem [RiskSetting.mqh](Risk/RiskSetting.mqh).
 ## Implementation
  
  