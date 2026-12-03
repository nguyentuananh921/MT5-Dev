# Judges
 Child của [skills\AGENTS.md](../../../skills/AGENTS.md); concept ở [Rule và role](../../../skills/Notes/IndicatorConcept.md#rule-và-role).
 ## Avoid Bug
  - **Judge chung nhiều type chỉ hỏi param mà type đó có:** param của mỗi type là các dòng của nó trong `CBarInformationManager::SetupCatalog` (`Setting_BarSetup`); `CBarPattern::Param` in "the parameter … is not in Setting_BarSetup" khi hỏi param type không có. Đọc param trong nhánh của type, không đọc chung đầu hàm. Mẫu `CBarPattern::RuleXABCD`: Shark không có `tolerance` (2026-11-28: đọc chung đầu hàm, log 700–785 dòng một ngày). Python (`pivot_patterns.py`) cùng luật: `params.get(...)` không báo, nên sai chỉ thấy ở EA.
 ## Implementation
  - [v] `CSignalSourceMA` / `CSignalJudge::Price` xử lý signal trên đường trung bình của Source Indicator.
