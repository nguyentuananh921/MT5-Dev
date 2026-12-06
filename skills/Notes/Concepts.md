## Concept Note
 Các mục trong note là [Concept](../AGENTS.md#rulegate-clear-understand) dùng để thống nhất cách hiểu giữa các [Working Area](../AGENTS.md#project-and-working-area); chưa phải spec implementation chi tiết.
 ### DoEasy Data Object
  **Concept** theo [bài 1 của DoEasy](https://www.mql5.com/en/articles/5654#concept):
  - Một Data Object biểu diễn một thực thể dữ liệu; các object cùng loại có cùng tập property.
  - Class định nghĩa tập property của object và các thao tác tối thiểu để lưu trữ, sắp xếp, hiển thị và truy xuất dữ liệu.
  **Ví dụ trong bài:** `COrder` biểu diễn dữ liệu order, deal hoặc position; `ENUM_ORDER_STATUS` cho biết object đang đại diện cho loại nào.

  **Implementation:** xem [Update.md — Library](Update.md#library) và AGENTS.md của thư mục code, không ghi ở đây.
 ### Easy and Fast GUI
  **Concept** theo chuỗi bài về EasyAndFastGUI: [bài mở đầu 2125 (2016)](https://www.mql5.com/en/articles/2125) và [bài cuối 19073 (2018)](https://www.mql5.com/en/articles/19073):
  - EasyAndFastGUI là thư viện hướng đối tượng để xây dựng giao diện đồ họa cho ứng dụng MQL4/MQL5 bằng các control có thể tái sử dụng.
  - Một control có thể gồm nhiều phần tử đồ họa; các control chia sẻ thuộc tính chung, còn control phức tạp có thể kết hợp các control khác.
  - Reference code là [EasyAndFastGUI 19703 trên CodeBase](https://www.mql5.com/en/code/19703); bản lưu trong project được liệt kê tại [Update.md — Library](Update.md#library).
 ### Strategy <a id="system-concept-Strategy"></a>
  - **Strategy** <a id="system-concept-Strategy"></a> [Working on Event](Event.md#system-concept-working-on-event): [Automation](Event.md#system-concept-automation) tính các parameter của `MqlTradeRequest` hoặc quyết định có thực hiện [Trading Action](#trading) hay không. Strategy theo Signal khai là [Object](../../Library/Entities/Defines/CommonDefines.mqh) `OBJECT_DE_TYPE_STRATEGY`.
  - **TradingGate** <a id="system-concept-TradingGate"></a>: Strategy không khai Object (vd [RiskManagement](#system-concept-RiskManagement), XGBoost), xét trước khi `CTradingControl` gửi `MqlTradeRequest`; On / Off theo Trading Setting.
  - Parameter mà Strategy tính là **role** của nó, trên một [Phạm vi](#trading) ([Quyết định × Phạm vi](#quyết-định--phạm-vi)); không cần đủ mọi parameter.
  - Manual cũng là một Strategy, StrategyID 0, có 2 role:
   + Entry: User chọn control
   + Lotsize: User chọn trong combobox.
   + Exit: User chủ động đóng lệnh.
  - Strategy gồm Slot và điều kiện: Slot là một indicator (source, params, TF) mà điều kiện đọc; Judge là luật của điều kiện, dùng lại giữa các Strategy.
  - Mỗi indicator với rule theo role của nó là một [Base Indicator Strategy](IndicatorConcept.md#base-indicator-strategy).
  - Strategy nghe [Event](Event.md#system-concept-event) của mọi loại Object trên các timeframe ([TF của Slot](#tf-của-slot)), ghép trên cùng nến, trong N nến hoặc theo thứ tự; value của [Indicator](IndicatorConcept.md#indicator-defines); hoặc Setting. Vd:

    | Object fire | Event |
    |---|---|
    | Signal trên [Indicator](IndicatorConcept.md#indicator-defines) | AO cắt 0, RSI rời vùng quá mua |
    | Signal trên [Indicator on Indicator](IndicatorConcept.md#indicator-defines) | RSI cắt MA của nó |
    | Trading / Account | P/L của Position hoặc Basket, margin level, equity / drawdown |
    | Market Structure / Pattern | Swing, BOS, Candle Pattern (Pin Bar…), Chart Pattern, Harmonic Pattern, Zone |

   + Vd Head & Shoulders (Reference 13. 17618), Cypher Harmonic (Reference 15. 17865) chỉ dựa trên Event của Pattern: `sl` = pivot X, `tp` theo các pivot.
   + Hướng (direction) là thuộc tính tùy loại Event: AO cắt 0 có hướng; button, Pin Bar, Swing High hoặc Inside Bar có thể không có hướng. Hướng của Event tự nó không phải quyết định giao dịch; Strategy diễn giải nó trong ngữ cảnh các Event được ghép.
 ### TF của Slot
  - [Strategy](#system-concept-Strategy) không có TF; chỉ Slot có TF, mỗi Slot có thể đặt riêng.
  - Slot không chỉ định Period (Default): các role của Slot được tính trên Period của cặp đang tính; [Trading Action](#trading) được thực hiện theo tick.
  - Slot có TF cụ thể (vd H1): luôn đọc TF đó, trên Period nào cũng vậy; TF đó phải có trong Setting Symbol + TF.
   + Đọc nến đã đóng gần nhất của TF Slot tại lúc nến của Period đang tính đóng; không nhìn trước.
   + Ví dụ: chart M1, Slot 1 H1, các Slot khác Default (M1).
  - Đổi params / TF của Slot thì kết quả cũ không còn đúng, phải tính lại.
 ### RiskManagement <a id="system-concept-RiskManagement"></a>
  - RiskManagement là một [Strategy](#system-concept-Strategy) tính `volume` theo `RiskMode`, `tp` theo `TakeProfitRatio`; chặn Entry và Exit theo giới hạn Basket / Portfolio ([Quyết định × Phạm vi](#quyết-định--phạm-vi)).
  - Concept và Setting (`Setting_Risk`, độc lập với Setting của Strategy) lấy từ reference của tác giả ([Reference-only](#reference-only)); chi tiết implementation ở [Settings](../../Library/Entities/Settings/AGENTS.md).
 ### Trading <a id="system-concept-Trading"></a>
  - Trading thực chất là gửi một `MqlTradeRequest` ra ngoài System, do `CTradingControl` thực hiện; mọi parameter của `MqlTradeRequest` do System điền bằng [Automation](Event.md#system-concept-automation) dựa trên [Event](Event.md#system-concept-event).
  - **Phạm vi:** những position / lệnh chờ mà request tác động.
   + **Order:** một lệnh (một ticket: **Position** hoặc lệnh chờ).
   + **Basket:** các Position đã deal trên một symbol + `ORDER_TYPE_BUY` / `ORDER_TYPE_SELL`, gộp mọi [Strategy](#system-concept-Strategy), kể cả lệnh không Magic.
   + **Portfolio:** mọi Position của account.
  - **Trading Action:** được định nghĩa bởi enum `ENUM_TRADE_REQUEST_ACTIONS`.
  - **Ghép role:** `CTradingControl` ghép các parameter do nhiều [Strategy](#system-concept-Strategy) tính.
   + Vd `type` của MA Crossover, `sl` của Base PSAR / ATR, `volume` và Exit Basket của RiskManagement.
   + Cùng một parameter từ nhiều [Strategy](#system-concept-Strategy): lấy giá trị tốt nhất (`sl` gần giá vào nhất; Trailing = `sl` tính lại khi lệnh đang chạy, dời có lợi nhất); riêng `volume` và `type` loại trừ nhau.
  - **Trading Setting:** On / Off từng role lấy từ [Strategy](#system-concept-Strategy) nào; `Setting_Risk` là một phần ([Settings](../../Library/Entities/Settings/AGENTS.md), mục CRiskSetting).
 ### BackTest
  Hai mức đo, không thay nhau:
   - **Một [Strategy](#system-concept-Strategy):** độ tin cậy của Strategy đó trước khi bật Trading On; Strategy ghép còn phải hơn các base của nó ([IndicatorConcept.md](IndicatorConcept.md#base-indicator-strategy)).
   - **Một phương án:** khi Trading ghép role từ nhiều [Strategy](#system-concept-Strategy) ([Trading](#trading)), backtest cả phương án đó; không suy ra từ kết quả của từng Strategy riêng lẻ.
## Quyết định × Phạm vi
| Quyết định | Order (một lệnh) | Basket | Portfolio (account) |
|---|---|---|---|
| **Entry** (giá vào: market hoặc lệnh chờ) | [Strategy](#system-concept-Strategy) mở theo signal ([Rule và role](IndicatorConcept.md#rule-và-role)) | Thêm leg: grid, averaging | Chặn Entry theo giới hạn account ([RiskManagement](#system-concept-RiskManagement)) |
| **Lot** (khối lượng lệnh: lot, margin cap) | RiskManagement tính volume theo khoảng SL ([RiskManagement](#system-concept-RiskManagement)) | | |
| **SL** (mức dừng lỗ lúc vào lệnh) | [Base Indicator](IndicatorConcept.md#rule-và-role) hoặc [Strategy](#system-concept-Strategy) cung cấp SL | | |
| **Trailing** (dời SL khi lệnh đang chạy) | [Base Indicator](IndicatorConcept.md#rule-và-role) hoặc [Strategy](#system-concept-Strategy) cung cấp Trailing | | |
| **TP** (một hoặc nhiều mức) | Base và [Strategy](#system-concept-Strategy) cung cấp TP ([RiskManagement](#system-concept-RiskManagement)) | TP chung hoặc hoà vốn có trọng số | |
| **Exit** | [Strategy](#system-concept-Strategy) cung cấp Exit theo điều kiện signal ([Rule và role](IndicatorConcept.md#rule-và-role)) | Cắt lỗ hoặc quản lý Basket ([RiskManagement](#system-concept-RiskManagement)) | Cắt theo giới hạn Portfolio ([RiskManagement](#system-concept-RiskManagement)) |

## Reference-only

- **Strategy:** `D:\MT5-Dev\Experts\Allan Munene Mutiiria\Automating Trading Strategies`
  - Các file `.mq5` được đánh số theo bài; Profitunity là bài 01.
- **Risk Management:** `D:\MT5-Dev\Experts\Solomon Anietie Sunday\Risk Management`
  - Concept giữ tên của tác giả để rà soát đối chiếu được với bản gốc ([Clear Understand](../AGENTS.md#rulegate-clear-understand)).
- **Khác biệt chung của cả hai reference so với [System](../AGENTS.md#system):**
  - Không có Event: hỏi trong OnTick, nên không có [Automation](Event.md#system-concept-automation).
  - Mỗi EA làm đơn lẻ với một strategy; System chạy nhiều [Strategy](#system-concept-Strategy) cùng lúc, phân biệt bằng StrategyID trong magic.
  - Khi implement: chỉ lấy concept, làm lại theo [Working on Event](Event.md#system-concept-working-on-event) và đồng bộ theo [Sync Everywhere](../AGENTS.md#rulegate-sync-everywhere).
- **Cách dùng:**
  - Trước tiên cần khớp kết quả EA gốc; khác biệt về hành vi (vd nến đang chạy, phạm vi account, nhiều strategy) cần có backtest chứng minh.
  - Mục tiêu là tìm ra quyết định chung của [Strategy](#system-concept-Strategy), không sao chép logic riêng của từng EA.
