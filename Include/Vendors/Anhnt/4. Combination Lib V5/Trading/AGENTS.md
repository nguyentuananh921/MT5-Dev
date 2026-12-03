# Trading
 Child của [skills\AGENTS.md](../../skills/AGENTS.md); concept ở [Trading](../../skills/Notes/Concepts.md#trading) và [RiskManagement](../../skills/Notes/Concepts.md#system-concept-RiskManagement); vướng mắc ở [RiskManagement.md](../../skills/Implementation/RiskManagement.md#vướng-mắc).
 ## Luật Risk
  - `volume`: theo `RiskMode`; cap theo margin.
   + Risk %, Fixed cash: từ khoảng `sl`; không có `sl` thì Min lot (Manual: lot đã chọn).
   + Fixed lot size: lot của symbol trên RAM, khởi đầu Min lot, sau đó là lot chọn cuối ở Manual (`TRADE_SETUP_EVENT_LOT`, `CTradingControl::FixedLot`); không ghi DB.
  - `tp`: giá vào ± khoảng `sl` × `TakeProfitRatio`.
  - Chặn Entry (không gửi request) chỉ khi margin không đủ cho `volume` hoặc vượt giới hạn Basket / Portfolio; không có `sl` / `tp` không chặn.
  - Exit Basket: 1 position lỗ chạm `percentage_risk_per_operation`, hoặc từ 2 position lỗ chạm `MaxBasketLossPercent`.
  - Exit Portfolio: lỗ chạm `MaxPortfolioLossPercent`.
  - TP của Basket / Portfolio: lãi chạm `TakeProfitRatio` × mức lỗ tối đa của nó (vd Basket: `TakeProfitRatio` × `MaxBasketLossPercent`).
 ## Implementation
  - [v] **Risk (3 tầng của Part 7):** `TradingControl_Risk.mqh`, module của `CTradingControl`; chỉ lấy concept, không giữ class của tác giả (Reference ghi cạnh từng method: `Solomon Anietie Sunday\Risk Management\7. 24477 ...\Include\TradeRisk.mqh`, `BasketRisk.mqh`, `PortfolioRisk.mqh`). Tầng chặn Entry fire `RISK_EVENT_ENTRY_BLOCKED` (dparam 0 trade, 1 basket, 2 portfolio).
   + Data ở object sở hữu: `CSymbol::ValuePerLot`, `CSymbol::StopLevelMin` (một luật khoảng cách stop, `CTrading::CorrectStopLoss` dùng chung), `CAccount::DrawdownPercent` (đỉnh equity), `CAccount::BaseAmount` (Balance / Equity / Free Margin theo `ENUM_RISK_BASE`, Free Margin theo NRTR 47. 21096), `CMarketCollection::BasketState`.
   + Trade (`BuildPlan`, `ValidatePlan`, `CheckTradeRisk`): áp cho mọi lệnh lúc vào: SL, lot, margin cap; position đã mở thuộc Basket. SL lấy từ base (`CTradingControl::StopLossPrice`), TP theo [RiskManagement](../../skills/Notes/Concepts.md#system-concept-RiskManagement). Không port `canOpenTrade` (chặn OnTick mở lại; System mỗi Entry là một Event). Entry mode/pending offset không port: Strategy quyết định `ENUM_ORDER_TYPE`.
   + Basket (`BasketAcceptsNewTrade`, `CheckBasketRisk`, `BasketManage`): [Basket](../../skills/Notes/Concepts.md#trading) của Part 7. Chặn Entry khi vượt margin, hoặc ngược chiều basket khi tắt `AllowHedging` (2026-11-27: xét trước `EnableBasketRisk`, Basket OFF vẫn chặn; trước đó bị bỏ qua); không đếm số position (bỏ `MaxBasketPositions`). `BasketManage` trên nến mới của TF chart: cắt lỗ, giữ quá N bar → `ClosePositions(symbol, 0, 0, "Basket")`.
   + Portfolio (`PortfolioCanOpenPosition`, `CheckPortfolioRisk`, `PortfolioPrintSnapshot`): chỉ chặn Entry như tác giả; snapshot theo `LogPortfolioSnapshot`.
  - [v] **CTradingControl** (`TradingControl.mqh`), đọc/ghi `Setting_Risk` (đọc đủ các key của `CRiskSetting`).
   + `TradeEntry`: `STRATEGY_EVENT_ENTRY` của strategy có trong `EntryStrategies`, hoặc Manual (`TRADE_SETUP_EVENT_SEND` từ `CButton`, StrategyID 0, comment "Manual") → Trade (`CheckTradeRisk`; không `sl`: `LotsMin`, Manual: lot đã chọn) → Basket → Portfolio → `OpenPosition` ngay.
   + [v] 2026-12-01: `TradeEntry` gọi `CAccount::RefreshMoney()` trước khi kiểm (Entry là Event: hỏi terminal ngay, không đọc số của tick trước; không position thì `OnTick` không refresh). `CheckMoneyFree` và GUI đọc số mới; listener cập nhật qua `ACCOUNT_EVENT_PROPERTY_CHANGED`.
   + Exit của Manual: Close All của panel, source `Manual`.
   + `OnRiskNewBar`: `SERIES_EVENTS_NEW_BAR` của TF chart → `BasketManage`.
   + `StopLossPrice(key, shift)`: một chỗ đọc giá trị base cho role SL; Entry `StopLossTemplates` shift 1 (nến đã đóng), Trailing `TrailingTemplates` shift 0 (nến hiện tại).
   + [v] **Trailing:** `TICK_EVENT_NEW` của symbol, có base ON trong `TrailingTemplates` → `TrailPositions` (refresh rồi đọc base, theo ngoại lệ của [Working on Event](../../skills/Notes/Event.md#system-concept-working-on-event)): SL của mọi position của EA trên symbol (MagicID, cả Manual) dời tới giá trị base khi có lợi (BUY cao hơn, SELL thấp hơn), TP giữ; `ModifyPosition` (CTrading) kiểm StopLevel/FreezeLevel. Bỏ `ModifyPositions` (không lọc magic). Chưa test terminal.
   + TP: đặt một lần lúc Entry, khoảng SL × `TakeProfitRatio`; không đổi khi Trailing.
   + [v] **Exit:** `STRATEGY_EVENT_EXIT` (side = phía bị đóng, chỉ event mới) của strategy có trong `EntryStrategies` → `OnStrategyExit` → `ClosePositions(symbol, strategy_id, direction)`: đóng position của EA (MagicID) trên symbol theo StrategyID và phía; Close All dùng chung `ClosePositions(symbol, 0, 0)`. Bỏ `ClosePositions` cũ (không lọc magic) và `SendNewOrder` (không ai gọi). Chưa test terminal.
   + `TRADE_SETUP_EVENT_CLOSE_ALL` (nút Close All của panel): lparam > 0 chỉ đóng position của strategy đó; sparam = symbol chỉ đóng position của EA trên symbol đó.
   + [v] **Setting_Risk** (table trong DB của account): `ord` (khoá chính, thứ tự input), `grp`, `type`, `name` (UNIQUE), `value`, `comment`. `CTradingControl` ghi default, giữ giá trị đã sửa, cập nhật ord/grp/type/comment theo `CRiskSetting`, xoá key không còn trong `CRiskSetting`.
   + [v] **BasketID** = `position_id` của position đầu tiên của Basket, giữ qua restart: `TradingOrderDetail.basket_id` (0 = không biết), `CTradingControl` ghi ở mọi row của position.
  - [v] **CTrading** (`Trading.mqh`): magic giữ đủ 64 bit khi ghép PendReqID.
   + [v] 2026-12-01: retcode `10019` (No money) trả `ERROR_CODE_PROCESSING_METHOD_EXIT` thay vì CORRECT — `CorrectVolume` trả lại đúng lot cũ nên 5 lần `TOTAL_TRADE_TRY` gửi rác, mỗi click treo 3–11 s (journal 21:11, đo `TRADE_SETUP_EVENT_SEND`).
 ## Việc chưa làm
  - [] **`Setting_Risk` đổi → Python tính lại ở lần khởi tạo mới** ([Working on RAM Rule](../../skills/Notes/WorkingOnRamSaveToDB.md#working-on-ram-rule)): key sửa trên RAM chỉ ghi DB khi `OnDeinitEvent` (`m_risk_changed`), không báo Python; XGBoost label (SL / TP) đọc `Setting_Risk` nên dùng giá trị cũ. Cần ghi lại là đã đổi (lúc `OnDeinit`) để lần start sau Python xoá Calculation Data liên quan và tính lại.
  - [] **Role của base theo judge** ([Rule và role](../../skills/Notes/IndicatorConcept.md#rule-và-role)): `CTradingControl::StopLossPrice` đọc role của base từ `CSignalsCollection`; hiện còn viết cứng `IND_SAR` / `IND_ATR` (GUI: [GUIPannel](../../Experts/Anhnt/Example%20EA/4.%20Combination%20EA%20V5/GUIPannel/AGENTS.md)).