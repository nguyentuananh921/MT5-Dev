
> [!NOTE] Draft xong sẽ chuyển concept sang Note sau
# Implementation Harmonic Note


## Concept
 - Harmonic Pattern là một loại object. Có 9 Harmonic Pattern × 2 (Bearish + Bullish), group `BAR_INFORMATION_HARMONIC`, mỗi bài của tác giả là một type:
  + 403 Butterfly: `08. 17223 Butterfly_Pattern_EA.mq5`
  + 405 Cypher: `15. 17865 Cypher_Harmonic_Pattern_EA.mq5`
    * CD = 0.786 XC đặt D vào giữa C và X, nhưng tác giả lại đòi bearish phải có D > X (dòng 205, 225). Hai điều kiện mâu thuẫn, nên EA của tác giả cũng không bao giờ ra Cypher. Cypher chuẩn thì D nằm trong X. 

  + 404 Crab: `27. 19099 Crab_Pattern_EA.mq5`
  + 402 Bat: `28. 19105 Bat_Pattern_EA.mq5` 
  + 401 Gartley: `29. 19111 Gartley_Pattern_EA.mq5`
  + 407 AB=CD (reversal zones): `30. 19442 ABdCD_Pattern_EA.mq5` 
  + 408 3 Drives: `31. 19449 Drives_Pattern_EA.mq5`
  + 409 5 Drives: `32. 19463 Drives_Pattern_EA.mq5`  
  + 406 Shark: `33. 19479 Shark_Pattern_EA.mq5` 
 - Chart Pattern, group `BAR_INFORMATION_CHART_PATTERN`:
  + 501 Head & Shoulders (cả Inverse): 
    * **Error** `13. 17618 Head_f_Shoulders_Pattern.mq5`
    * Tolerance tính bằng point tuyệt đối (15 / 30)

  + 502 Double Top / Bottom: 
   * `53. 23576 Double_Top_and_Double_Bottom.mq5`
   * 
  + 503 Quasimodo (QML): `49. 23141 Quasimodo_fQMl_Pattern_EA.mq5`
 - Reference: `D:\MT5-Dev\Experts\Allan Munene Mutiiria\Automating Trading Strategies\`.
 - Cả 9 bài Harmonic dùng chung swing 5/5 và Tolerance 0.10 (trừ Shark: khoảng tỷ lệ). Chỗ khác nhau chỉ là các tỷ lệ Fibonacci. Vì vậy Harmonic và Chart Pattern dùng luôn judge `CBarPattern` (`RuleXABCD`, `RuleABCD`, `RuleThreeDrives`… theo [Vướng mắc](#library)), không thêm class.
  + Tolerance của từng type nằm trong `Setting_BarSetup` (Shark: khoảng `ab/bc/cd_min/max`), default lấy theo tác giả; tỷ lệ Fibonacci của các type khác viết cứng trong `CBarPattern::RuleXABCD`…
 - Tất cả các bài này đã được modify khi implement vào System ở điểm cuối D (X, A, B, C vẫn là swing đã xác nhận), D tìm theo 2 cách:
  + **FOUND:** phát hiện sớm bằng Pivot Point Reversal (1 nến bên phải), `CBarPattern::FindEarly`; chỉ live (RAM + Event), không vào DB.
  + **CONFIRM:** xác nhận bằng swing (đủ `swing_strength` nến), `CBarPattern::FindPivot`; row trong DB do Python ghi. 
  + **FOUND trong lịch sử (cho XGBoost):**
   * FOUND rồi CONFIRM: lấy được từ DB, row CONFIRM ở D và row PPR ở nến D+1.
   * FOUND rồi INVALID: không có row nào trong DB, nhưng tính lại được từ nến. Lúc live EA vẫn vào lệnh ở FOUND này, nên `pivot_patterns.founds` tính cả hai loại để XGBoost học cả FOUND sai (chạy thử BTCUSD M5: khoảng một nửa FOUND bị INVALID).
   * Sau này làm UI sẽ On/Off được việc vào lệnh ở FOUND.
 - Swing không có param riêng cho harmonic: đọc rows của Swing High / Swing Low, như BOS đang làm.
## Implementation 1 (2026-11-23): phát hiện 9 Harmonic + 3 Chart Pattern
EA compile 0/0; Python chạy test tổng hợp (Gartley, Bat, QM, Double Top) đúng
- [v] **Library:**
  - `BarDefines.mqh`: 
   + group `BAR_INFORMATION_HARMONIC`, 
   + `BAR_INFORMATION_CHART_PATTERN` (trước `SIGNAL`, `GROUP_TOTAL` 5); type 401–409, 501–503, `BAR_INFOR_TYPE_LAST`; param + default theo input của từng EA.
  - `Bar.mqh`: `InformationGroup` đưa type mới vào bit trống của `BAR_PROP_INFORMATION_SMART_MONEY` (bit 5–16).
  - `Judge.mqh`: `Shift()` → `Shift(type, index)`; `BarSwing.mqh`: `Strength()`, `IsWick()`.
  - `BarPattern.mqh`: `Pivots` (zigzag từ bit swing), `RuleXABCD` / `RuleABCD` / `RuleThreeDrives` / `RuleFiveDrives` / `RuleHeadShoulders` / `RuleDoubleTopBottom` / `RuleQuasimodo`, `FindPivot` (CONFIRM), `FindEarly` (FOUND), `Points`, `IsBeyond`.
  - `BarControl.mqh`: `Prepare` cho pivot pattern (param của type + Swing High / Low), `StoreRow` báo CONFIRM dù bit đã có từ FOUND, `CalculatePivotPatterns` (FOUND / INVALID một lần mỗi nến, sau mọi row của nến).
  - `EventDefines.mqh`: `SERIES_EVENTS_PATTERN_FOUND`, `SERIES_EVENTS_PATTERN_INVALID`; CONFIRM dùng `SERIES_EVENTS_PATTERN`.
  - `BarInformationManager.mqh`: tên group, catalog type / param, đổi param swing thì báo cả pivot pattern.
  - `BarMarkerCollection.mqh`: vòng type tới `BAR_INFOR_TYPE_LAST`, nghe FOUND / INVALID.
- [v] **Library\Python:** `pivot_patterns.py` (cùng luật, chỉ CONFIRM), job trong `main.py`.
- [v] **EA Module:** icon group mới ở `GUIPannel_Window_CandleInfo.mqh`; tab Candle tự thêm switch.
- [v] **Database:** rows type / param mới do `CBarInformationManager` ghi default khi EA chạy.
- [v] **View vẽ pattern như tác giả** (badge vẫn ở nến của pivot cuối): `CPivotPatternShape` (Composite, object native gắn time / price, nằm sau nến), `CBarMarkerCollection::SyncPivotPatterns` (pattern của cặp chart có pivot cuối trong view, theo Show Buy / Sell của type), điểm lấy từ `CBarControl::PivotPoints`.
  - Harmonic: 2 tam giác tô màu (X A B, B C D; AB=CD: A B C, B C D; Drives: B C D, D E F), các leg, X B, B D, chữ X..D, tên ở giữa.
  - H&S: neckline qua 2 đáy, tam giác vai trái / đầu / vai phải trên neckline, LS / HEAD / RS / NECKLINE. Double: 2 leg + neckline. QM: các leg, leg bị phá (chấm), QM line (gạch).
- [] Chạy trên terminal: kiểm rows CONFIRM của Python, FOUND / INVALID live, marker và hình vẽ.

## Vướng mắc

 Xếp theo thành phần của. Mục chưa chốt ghi kèm khuyến nghị.
 - [] BackTest không test được với Event SERIES_EVENTS_PATTERN_FOUND, sẽ tìm cách làm sau.
 - [] tradeResult = obj_Trade.Buy(LotSize, _Symbol, entryPriceTrade, stopLoss, takeProfit, "Butterfly Signal"); Lưu ý là có CMessage
### Library
 - [v] **Event của Harmonic:** X, A, B, C là swing đã xác nhận; D phát hiện sớm → `SERIES_EVENTS_PATTERN_FOUND`, swing xác nhận D → `SERIES_EVENTS_PATTERN` (CONFIRM).
  - **Library\Python:** số liệu cũ chỉ tính CONFIRM (có hay không) rồi ghi DB; không tính FOUND, không có Event.
  - Live: **Library** (`CBarControl`) chủ động tính FOUND / CONFIRM trên RAM rồi SendEvent; DB do Python ghi.

- [v] **Nguồn D sớm:** PPR (1 nến phải, `SERIES_EVENTS_PATTERN` fire mỗi row, cùng chủ `CBarControl`); không dùng Fractal (`SERIES_EVENTS_SIGNAL` chỉ fire khi lật phía, cần template).
  - [] Đo sau, khi đã có Strategy: tỷ lệ FOUND → CONFIRM, tỷ lệ CONFIRM không có FOUND (PPR lọt D vì `protrude_min`) trong Strategy Tester.
- [v] **Giá D giữa FOUND và CONFIRM:** PPR chỉ cho biết nến D; giá mọi điểm X..D (cả D lúc FOUND) lấy theo `price_basis` của swing (default wick, như tác giả) → FOUND và CONFIRM cùng giá, không tính lại tỷ lệ.
- [v] **FOUND không thành CONFIRM:** `SERIES_EVENTS_PATTERN_INVALID`, như FOUND chỉ live (RAM + Event, không vào DB). FOUND đang mở = bit FOUND trên `CBar` của D trong `swing_strength` nến gần nhất (không giữ list riêng); mỗi `SERIES_EVENTS_NEW_BAR`, nến vượt D → `CBarControl` xoá bit (`AddPatternType(type, SIGNAL_DIRECTION_NO_PATTERN)`) và fire INVALID.
- [v] **Lưu FOUND / CONFIRM:** CONFIRM là type của harmonic (401–409), row trong DB do Python ghi; FOUND chỉ có trên RAM + Event (live), không vào DB. FOUND và CONFIRM là **cùng một bit** của type trên `CBar` của D: bit có trong `swing_strength` nến sau D = FOUND; tới nến xác nhận mà bit còn = CONFIRM; không thành swing thì xoá bit = INVALID. Bit nằm trong `BAR_PROP_INFORMATION_SMART_MONEY` có sẵn; DB giữ schema.
  - Hệ quả: Strategy vào lệnh ở FOUND không backtest được từ DB; cần thì Python tính thêm FOUND sau (gate 0).
- [] **Harmonic và Chart Pattern dùng luôn `CBarPattern`, không thêm class judge mới** (No Duplicate).
  - Lý do: cả hai là N pivot xen kẽ đỉnh / đáy, pivot cuối phát hiện sớm (PPR) rồi swing xác nhận; chỉ khác luật hình học — đúng khuôn của `CBarPattern`: `Find(type, index)` switch sang `FindXxx`, param từng type ở `Setting_BarSetup` (`Param(name)`), bars của series là `m_list`.
    - Harmonic: XABCD 5 pivot, AB=CD 4, Drives nhiều hơn; luật = tỷ lệ Fibo + `Tolerance`.
    - Chart Pattern: H&S 5 pivot (vai trái, đáy 1, đầu, đáy 2, vai phải), Double Top / Bottom 3, QML 4–5; luật = độ cao tương đối + neckline.
  - MVC: Model đã có là `CBar` (bit type + side, `AddPatternType` / `InformationSide`); rows swing và PPR cũng là bit trên chính các `CBar` của `m_list` → `CBarPattern` đọc được, không tính lại. Không thêm property hay member: `CBar` đã có `m_long_prop[BAR_PROP_INTEGER_TOTAL]`, `BAR_PROP_INFORMATION_SMART_MONEY` mới dùng 5/32 bit (Momentum, Swing High, Swing Low, BOS, CHoCH). Chỉ thêm type vào `ENUM_BAR_INFOR_TYPE` + nhánh `CBar::InformationGroup` đưa type mới vào bit trống của `BAR_PROP_INFORMATION_SMART_MONEY` (như Price Action nối sau Japanese Candle trong `BAR_PROP_INFORMATION_CANDLE`). FOUND / CONFIRM cùng một bit (xem mục Lưu); row DB chỉ khi CONFIRM (Python ghi). Control = `CBarControl` (lifecycle, Event) + `CBarPattern` (luật). View đọc bit, điểm X..D dựng lại từ rows swing.
  - Thêm vào `CBarPattern`:
    - Helper chung (private) `Pivots(index, count, early, times[], prices[], highs[])`: N pivot xen kẽ từ bit Swing High / Low trên `m_list`; pivot cuối là PPR (FOUND) hoặc swing (CONFIRM); giá theo `price_basis` của swing.
    - `FindCypher`, `FindGartley`… (9 harmonic), `FindHeadShoulders`, `FindDoubleTop`, `FindQML`…; `Points(...)` và `Neckline(type, index)` cho Trading (SL/TP), View và BREAK / RETEST.
  - Phải đổi để dùng chung:
    - `CJudge::Shift()` → `Shift(type)` (virtual): nến thì 0, pivot pattern thì `swing_strength` (row CONFIRM ở nến D). `CJudge::Calculate` và `CBarSwing` gọi theo chữ ký mới.
    - `CBarControl::Prepare`: type pivot pattern lấy param của type + param Swing High / Low (như BOS / CHoCH).
  - Event: CONFIRM là row do `CJudge::Calculate` tìm → dùng luôn `SERIES_EVENTS_PATTERN` (key = type), listener sẵn có (`CBarMarkerCollection`, alert) tự nhận. Chỉ thêm ID cho phần ngoài row: `SERIES_EVENTS_PATTERN_FOUND`, `_INVALID`, `_BREAK`, `_RETEST`.
  - Lifecycle do `CBarControl` chạy: FOUND (live, nghe PPR) → CONFIRM (row) / INVALID (live, xoá bit FOUND); type có `Neckline` thêm BREAK → RETEST (luật kiểm "mức đang mở" chung với BOS/CHoCH/Sweep).
  - Bit: hai group (Harmonic, Chart Pattern) dùng bit trống của `BAR_PROP_INFORMATION_SMART_MONEY` (5 + 9 harmonic + 3 chart = 17/32, còn chỗ cho Sweep); không thêm property `BAR_PROP_INFORMATION_HARMONIC`.
  - Library\Python: luật đặt cạnh `patterns.py` (cùng chỗ với nến), chuỗi pivot từ `swing.find_swings`.
- [] **Strategy đợt đầu vào lệnh ở CONFIRM:** engine Strategy judge theo rows tại `SERIES_EVENTS_NEW_BAR`, FOUND không phải row. CONFIRM cũng đúng concept tác giả (swing 5/5 + lock một nến), Python backtest được. Vào lệnh ở FOUND để sau (`CStrategyCollection` nghe `..._FOUND`).
- [v] **Swing:** dùng swing của System (`CBarSwing`), làm đúng concept của Reference; không chép chi tiết so `>` / `>=` của từng bài.
- [] **Chuỗi pivot dùng chung:** BOS/CHoCH đang tự tìm lại swing (`CBarSwing::FindBroken` quét lùi `STRUCTURE_LOOKBACK` 300 nến); Harmonic, Chart Pattern, Sweep cũng cần chuỗi pivot → một method chung đọc rows swing, BOS/CHoCH chuyển sang dùng (kết quả không đổi).
- [] **CHoCH chưa theo trend:** hiện là phá swing LH / HL; CHoCH chuẩn là phá ngược trend đang có. Khuyến nghị giữ, đo bằng backtest sau.
- [] **Sweep:** luật thứ hai trên "mức đang mở" (close vượt = Break, wick vượt mà close quay lại = Sweep). Tách nguồn mức (swing: bài 46; N-bar high/low: bài 50) khỏi luật Sweep: một luật, mỗi nguồn một type, param `window`, `confirm_closes`, `depth_points`, `depth_pct` (N-bar thêm `lookback`, `min_age`).
- [] **BOS của bài 46 khác System:** tác giả báo BOS lúc swing HH / LL được xác nhận, System báo lúc close phá. Concept của tác giả: trend = nhãn swing HH / LL → Strategy Liquidity Sweep đọc trend theo nhãn swing.
- [] **Chart Pattern (`CChartPattern`):** lifecycle như Harmonic, thêm `BREAK` (phá neckline = luật break của BOS/CHoCH) và `RETEST`. H&S (13. 17618): lấy concept (hình vai–đầu–vai, tolerance vai / đáy, neckline) trên swing của System; không chép cách tìm điểm bằng `ThresholdPoints`.
- [] **Param theo point:** `SL_Buffer_Pips × _Point` (46), `InpSLBufferPoints`, `InpMinSweepDepthPoints` (50) phụ thuộc symbol, cùng vấn đề pip/point ở [RiskManagement.md](RiskManagement.md#library).
- [] **SL/TP theo điểm của pattern:** mục treo "Params của event Entry" ([Concepts.md](../Notes/Concepts.md#việc-chưa-làm)).
  - Cypher: code SL = X ∓ (C − Entry), comment ghi SL = X; TP = C, TP1/TP2 chỉ vẽ.
  - Turtle Soup: TP = cạnh đối diện của range.
- [] **Strategy đọc Bar information:** `CStrategySlots` mới có `Indicator` / `Signal`; slot `COLLECTION_SERIES_ID` chưa đọc được (mục treo "Slot Bar information"; `CStrategyManager::SlotAvailable` đã nhận slot này).
  - Đề xuất: rule chung `bar_info` (`CConditionBarInfo`) đọc `InformationSide(type)` trên bar, lùi thêm `Shift()` của type (row CONFIRM ở nến D, nến vừa đóng là nến xác nhận); dùng cho mọi type Bar information (Pin Bar, BOS, Sweep…). `engine.py` có rule tương ứng.
- [] **SL/TP làm hai bước:** (a) Entry trước với SL/TP hiện có của Trading (base SL, `TakeProfitRatio`) để đo phát hiện + Entry; (b) sau đó `CTradingControl` nhận `STRATEGY_EVENT_ENTRY`, lấy điểm từ `CBarControl` (`CPivotPattern::Points`), luật SL/TP từng type theo tác giả.
- [v] **Tolerance trong `Setting_BarSetup`:** `CBarPattern::Param(BAR_PARAM_TOLERANCE)` đọc đúng row của type (401–405, 407–409: 0.1; 502: 10 %; 501: `shoulder/trough_tolerance` % chiều cao), `pivot_patterns.py` đọc cùng key.
- [] **Sửa 3 luật (2026-11-28, chờ test terminal; EA `BarPattern.mqh` và Python `pivot_patterns.py` cùng sửa):** đếm trên DB 3 năm thì Cypher 0 ở mọi cặp, H&S chỉ có trên Forex, Quasimodo quá nhiều.
  + **405 Cypher:** `inside_x`. Bài gốc 15. 17865 (dòng 205, 225) đòi D vượt X, nhưng CD = 0.786 XC đặt D giữa C và X: không bao giờ ra pattern, EA của tác giả cũng vậy.
  + **501 H&S:** `shoulder_tolerance` / `trough_tolerance` là % chiều cao (Head tới giữa hai đáy), mặc định 10 / 20, như 502. Bài gốc 13. 17618 dùng point: 15 point của XAUUSD / BTCUSD là 0.15 USD.
  + **503 Quasimodo:** thêm `trend_pivots` (mặc định 2, 0 = tắt) như `InpRequirePriorTrend` / `InpTrendPivots` của 49. 23141: các pivot trước vai trái bậc thang vào vai. Không port `InpSkipSharedShoulder` (trạng thái giữa các lần arm; System mỗi D một row).
  + **502 Double Top / Bottom:** luật khớp tác giả; tác giả chỉ arm rồi chờ phá neckline trong 50 nến mới vào lệnh: phần đó là Strategy của Chart Pattern (chưa có).
  + Chạy thử Python 20000 nến (XAUUSD M1 / BTCUSD M5 / EURUSD M1): Cypher 3 / 5 / 1, H&S 33 / 38 / 18, Quasimodo 140 / 145 / 126 (tắt trend: 341 / 367 / 271).
  + Đã xoá mark của 405, 501, 503 và Strategy 405 trong `Setting_Sync`: Python xoá bit cũ và tính lại. `history_on` = 0 cho tới khi test xong.
- [] **View vẽ pattern (`CBarMarkerCollection`)**, theo [Avoid Bug](../rules/2.%20CodingRule.md#avoid-bug):
  - [v] `SyncPivotPatterns` giữ / xoá / tạo như `SyncMarkers` (tên `type_time_side`); trước đó xoá rồi tạo lại mọi shape mỗi lần (29 shape: EA treo 2–14 s). Đo 2026-11-26: sang nến giữ shape, 0–1 ms (trước 2–14 s); zoom out chỉ tạo shape mới vào view (16 shape 778 ms ≈ 49 ms một shape → cần mục bỏ chờ chart bên dưới).
  - [v] `SyncTrades` giữ / xoá / tạo như `SyncMarkers` (tên `strategy_entry_exit`); `SyncTrades`, `SyncPivotPatterns` nhận symbol / TF từ `SyncMarkers`; `CChartObj::VisibleRange` hỏi symbol / TF một lần. Compile 0/0, chờ đo.
  - [v] `CGStdBaseObj::CreateObject` / `CGStd*Obj::Create` không hỏi chart: subwindow = tham số của `ObjectCreate`, Digits của `::Symbol()`, property mặc định không đọc lại (`Trend`, `Triangle`, `Rectangle`). Trace: 8 Composite dùng, không chỗ nào đọc lại các property đó. Compile 0/0, chờ đo.
    + `CGStdRectangleLabelObj` vẫn đọc lại: mặc định chưa chắc, ít object (box của `CBarMarker`, `CTradingLevelBubble`).
  - [] Zoom out ~1.1 s một lần (`Read_RAM` 580 ms đọc DB vùng trước RAM, `SyncTrades` 246 ms, `Arrange` 200 ms, tạo shape) và init `PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE` 5–7 s: đo lại sau hai mục trên.
  - [] **Note tạm 2026-11-28, chờ test terminal** (compile 0/0):
    + **Một hình cho mỗi X:** 2 Butterfly chung X A B C, khác D (D1 rồi D2 cao hơn, không có swing low giữa) thành 2 shape chồng nhau (tên theo D); tam giác X A B trùng nhau mất màu (fill object sau nến trộn màu), 2 tên đè nhau. Nay `SyncPivotPatterns` đặt tên `type_X_side_D`, cùng `type_X_side` chỉ vẽ D mới nhất (như 08. 17223 đặt tên theo `X.time`). X của row lấy qua `PivotPoints` một lần (cache `PivotX` theo cặp; `BAR_INFORMATION_MANAGER_EVENT_SETUP_CHANGED` xoá cache).
    + Tên giữa hình của Harmonic thêm hướng: "Bearish Butterfly" (như tác giả).
    + **Click vào hình thì zoom** (như click đường Position của Strategy): `CBarMarkerCollection::OnMouse` (nhấn và nhả trái cùng chỗ trên một cạnh, ≤ `PIVOT_SHAPE_HIT_PIXELS` 4 px; kéo chart không tính) → `PatternAt` (`CPivotPatternShape::HitTest`, một điểm tham chiếu của chart như `CStrategyTrade::Arrange`, chỉ hỏi chart lúc nhấn / nhả) → `BAR_MARKER_EVENT_PATTERN_CLICK` (lparam `EventPack(X, type, side)`, dparam D, sparam symbol) → `CChartObj::ShowRange(X, D)`.
    + Cần xem khi test: click lên panel ngay trên một cạnh của hình cũng zoom (chưa lọc vùng panel che).
- [] **Strategy của Pivot Pattern (đang bàn 2026-11-28):** Entry ở FOUND và CONFIRM (Anhnt: vào cả hai, On / Off bằng `EntryStrategies`); SL là việc của Risk (`StopLossTemplates`), không lấy SL × 3 của tác giả.
  - Tác giả (08. 17223): TP3 = C, TP1 / TP2 = 1/3, 2/3 từ Entry tới C; một lệnh TP = TP2, SL = Entry ± 3 × (Entry − TP2); TP1 / TP3 chỉ vẽ; chờ 1 nến, một lệnh mỗi X, không vào khi symbol đã có Position.
  - Không port lock theo X (`g_lockedPatternX`) và "symbol đã có Position": System mỗi Entry là một Event, như không port `canOpenTrade` ([Trading](../../Library/Trading/AGENTS.md#implementation)).
  - **Điểm 1, dùng chung:** cách xác định D giống nhau ở cả 12 type (`FindEarly`: PPR → FOUND, `FindPivot`: swing → CONFIRM; chỉ `RulePivot` khác: tỷ lệ / hình học); type là nguồn của slot `COLLECTION_SERIES_ID`. TP mỗi type khác nhau (Butterfly / Cypher: theo C; H&S, Double: theo neckline) nên TP phải biết type của Entry.
    + [] **Đã code 2026-11-28, chờ test terminal** (compile 0/0), 9 Harmonic, mỗi type một Strategy (`strategy_id` = type, TP biết type của Entry):
      * `CSetting_PivotPattern(type, name, reference)` (`Setting_PivotPattern.mqh`): slot `Pattern` (`COLLECTION_SERIES_ID`, type), entry BUY / SELL rule `pivot_pattern`, không có exit; 9 dòng trong `CStrategyManager::Catalog`.
      * Một rule `pivot_pattern` cho cả FOUND và CONFIRM (`ConditionPivotPattern.mqh`): engine AND các row cùng role / side, nên hai row FOUND / CONFIRM riêng sẽ không bao giờ cùng đúng. Thay cho đề xuất `pattern_found` + `bar_info` ở trên.
      * `CBarControl::PatternEntry(type, closed, side)`: CONFIRM = nến `closed` lùi `SwingStrength` là swing và còn bit của type; FOUND = nến `closed` có PPR, nến trước có bit; chờ (`false`) khi `CalculatePivotPatterns` chưa xét nến đó.
      * `CStrategySlots::Bars(slot, type)` (forward declare `CBarControl`), `CStrategyPairSlots` lấy series của cặp từ `CBarTimeSeriesCollection`.
      * [] Python ([Sync Everywhere](../AGENTS.md#sync-everywhere), 2026-11-28, chờ test terminal): `engine.py` rule `_pivot_pattern` (`SERIES_RULES`), FOUND và CONFIRM như `PatternEntry` (CONFIRM thắng trên cùng nến). FOUND là [Calculation Data](../Notes/WorkingOnRamSaveToDB.md#system-concept-Calculation-Data) (tính lại được từ nến), Python tính cả lịch sử, không cần EA ghi.
        - `pivot_patterns.confirms` (`calculate` dùng chung) và `pivot_patterns.founds` (port `FindEarly`: nến có PPR, D = nến trước; pivot trước D chỉ lấy swing đã confirm tới nến đó, không nhìn trước). FOUND chỉ là row `entry` của Strategy, không ghi row của type (row đó ở D, trùng CONFIRM).
        - `main.build_jobs` gắn `slot["pattern"]` (type, params, params Swing High / Low, params PPR hoặc None) cho slot `collection_series`; không có type PPR thì không có FOUND, như EA.
        - Chạy thử BTCUSD M5 5000 nến: CONFIRM = số row CONFIRM của type, entry = D + 5 nến; FOUND khoảng một nửa thành CONFIRM trên cùng D (vd Gartley FOUND 12 / CONFIRM 9 / chung 5, AB=CD 23 / 34 / 14). Chưa đối chiếu FOUND với EA trên terminal.
        - XGBoost tự phân biệt FOUND / CONFIRM qua feature (ở CONFIRM đã thấy row của type tại D), label đo cả FOUND bị INVALID.
      * Chưa có: TP của pattern (đang dùng `TakeProfitRatio`); 3 Chart Pattern.
      * [v] `Test\Strategy Parity Engine.mq5` (Profitunity) chạy lại 2026-11-28 sau khi engine có rule mới: BTCUSD M5 1000 nến, 8 / 8 khớp, 0 lệch.
  - **Điểm 2, TP là một Strategy:** role TP On / Off như SL ([Trading Setting](../Notes/Concepts.md#trading): On / Off từng role lấy từ Strategy nào), vd thêm danh sách TP như `StopLossTemplates`; Pivot Pattern là một nguồn TP, không có thì `TakeProfitRatio`.
    + Nhiều nguồn TP cùng On (Anhnt 2026-11-28): plan dùng [XGBoost](InterGratedXGBoost.md) predict cả TP; chưa có thì TP nào giá chạm trước được áp dụng. Plan [CTradeSetupBox](TradeSetupBox.md) manage cả Basket: các TP hiện trong box, kéo lên / xuống ở Live.
    + Một request một `tp`: TP giá chạm trước = TP gần giá vào nhất; ghép như role khác ([Ghép role](../Notes/Concepts.md#trading), cạnh "`sl` gần giá vào nhất"). Ổn định thì ghi vào Concepts.md.
    + Plan: Trailing TP (dời TP khi lệnh đang chạy, như Trailing của SL).

### Library\Python
- [] Luật Harmonic / Chart Pattern cạnh `patterns.py`, Sweep trong `structure.py`: dùng `swing.find_swings`; cùng luật với EA (Sync Everywhere).

### Database
- [] Type mới (Harmonic FOUND/CONFIRM, Sweep, Chart Pattern) vào `Setting_BarInformation`, param vào `Setting_BarSetup`; Sync Everywhere với `BarDefines`.

### EA Module
- [] Tab Candle: switch cho group mới (`BAR_INFORMATION_GROUP_TOTAL`).
- [] View: vẽ XABCD, neckline, vùng sweep từ rows (method lấy điểm của judge), không lưu thêm.

### EA Web
- Để sau.

### Reference-only
- [v] Danh sách Harmonic (9 bài, thêm 32. 19463 **5 Drives**) và Chart Pattern: ở mục [Concept](#concept).
- [] Sweep: 46 Liquidity Sweep, 50 Turtle Soup.
- [] Mức theo range phiên (chưa đọc code): 09 Asian Breakout, 24 London Breakout, 41 CRT, 42 ORB.
