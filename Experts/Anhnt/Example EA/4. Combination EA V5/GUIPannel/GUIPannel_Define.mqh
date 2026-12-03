//+------------------------------------------------------------------+
//|                                             GUIPannel_Define.mqh |
//+------------------------------------------------------------------+
//--- The Enums and Macros of CGUIPannel
#ifndef __GUIPANNEL_DEFINE_MQH__
#define __GUIPANNEL_DEFINE_MQH__
 #include <Combination Lib V5\Entities\Defines\GUIDefines.mqh>
 // For GUI controls
  #include <Combination Lib V5\Entities\Controls\Window.mqh>
  #include <Combination Lib V5\Entities\Controls\StatusBar.mqh>
  #include <Combination Lib V5\Entities\Controls\Menu\MenuBar.mqh>
  #include <Combination Lib V5\Entities\Controls\ComboBox.mqh>
  #include <Combination Lib V5\Entities\Controls\Button.mqh>
  #include <Combination Lib V5\Entities\Controls\Frame.mqh>
  #include <Combination Lib V5\Entities\Controls\Sections.mqh>
  #include <Combination Lib V5\Entities\Controls\TextEdit.mqh>
  #include <Combination Lib V5\Entities\Controls\ButtonsGroup.mqh>
  #include <Combination Lib V5\Entities\Controls\Tabs.mqh>
  #include <Combination Lib V5\Entities\Controls\TreeView.mqh>
  #include <Combination Lib V5\Entities\Controls\Table\Table.mqh>
  #include <Combination Lib V5\Entities\Controls\Menu\ContextMenu.mqh>
  #include <Combination Lib V5\Entities\Controls\Tooltip.mqh>
 #include <Combination Lib V5\Services\Keys.mqh>   // 2026-11-29: Tab held opens the Trading information window (CKeys::KeyTabState)
 // The models the panel shows
  #include <Combination Lib V5\Collections\AccountsCollection.mqh>   // the equity of the status bar
  #include <Combination Lib V5\Collections\SymbolsCollection.mqh>
  #include <Combination Lib V5\Collections\Settings\SymbolTFManager.mqh>
  #include <Combination Lib V5\Collections\Settings\IndicatorTemplateManager.mqh>
  #include <Combination Lib V5\Collections\Settings\BarInformationManager.mqh>
  #include <Combination Lib V5\Collections\Settings\StrategyManager.mqh>
  #include <Combination Lib V5\Collections\BarTimeSeriesCollection.mqh>   // what was found on a candle
  #include <Combination Lib V5\Collections\SignalsCollection.mqh>
  #include <Combination Lib V5\Collections\HistoryCollection.mqh>   // the history of the terminal: the tables of the Trade Manage window
 #include <Combination Lib V5\Trading\TradingControl.mqh>          // the changes of the SL / TP of a position: the Order detail window
  #include <Combination Lib V5\Collections\MarketCollection.mqh>    // the positions: their numbers on the caption
  #include <Combination Lib V5\Collections\GraphElementsCollection.mqh>   // the markers: the popup lights the box of its candle
  #include <Combination Lib V5\Collections\BarMarkerCollection.mqh>   // the rows of a candle on RAM: the popup reads them
  #include <Combination Lib V5\Entities\Graph\Composite\BarMarker.mqh>
  #include <Combination Lib V5\Entities\Graph\Composite\TradeSetupBox.mqh>   // the box of a basket (Manage of the By Basket tab)
 // Define GUI control
  #define M_SUBWINDOW_MAIN                0  //The EA runs in the main window of its own chart: one EA instance per chart
  // Main panel window m_window_main
    #define M_WINDOW_MAIN_WIDTH         480
    #define M_WINDOW_MAIN_HEIGHT        (480+M_CONTROL_BORDER_GAP+M_CONTROL_BORDER_GAP+M_CONTROL_HEIGHT+M_CONTROL_BORDER_GAP+(M_TAB_MAIN_HEIGHT-M_CONTROL_HEIGHT)+(M_STATUS_BAR_HEIGHT-M_CONTROL_HEIGHT))   // and the row of the TF switch, the header of the tabs is taller than a row, the status bar has two lines
    #define M_WINDOW_MIN_WIDTH          M_WINDOW_MAIN_WIDTH    // the window is not dragged smaller than it is made: the rows of the tabs would be cut
    #define M_WINDOW_MIN_HEIGHT         M_WINDOW_MAIN_HEIGHT
    #define M_SYMBOLTF_COMBO_WIDTH      130
    #define M_SYMBOLTF_COMBO_LIST_HEIGHT 110
    #define M_CAPTION_LABEL_PADDING     4           // the caption: the labels of the positions and of the profit, left of the combobox, as wide as their text + this on each side
    #define M_CAPTION_LABEL_SLACK       8           // and this more: the text never meets the "..." of CLabel
    #define M_CAPTION_LABEL_GAP         2           // between two of them
    #define M_CAPTION_LABEL_Y           2           // from the top of the caption (the bottom the same)
    #define M_CAPTION_LABEL_ICON        16          // the icon before the number (ORDER_BUY / ORDER_SELL / PROFIT_GREEN / PROFIT_RED of ImageDataDefine.mqh)
    #define M_CAPTION_LABEL_ICON_GAP    2           // between the icon and the number
    #define M_COLOR_CAPTION_LABEL_BACK  clrWhite    // their background: the text (M_COLOR_PROFIT, M_COLOR_LOSS) stands out on the blue caption
    #define M_MENU_BAR_Y                M_CONTROL_HEIGHT   //The menu bar is right below the caption
    #define M_TF_SWITCH_Y               (M_MENU_BAR_Y+M_CONTROL_HEIGHT+M_CONTROL_BORDER_GAP)   // the TF buttons are right below the menu bar
   //Rows of m_window_main from the top, a M_CONTROL_BORDER_GAP between two of them: caption, menu bar, TF switch, header of m_tabs_main, body of m_tabs_main.
   //The y of m_tabs_main is the top of its body: its header is the row above it
    #define M_TAB_MAIN_HEIGHT           40   // the header of m_tabs_main: the icon is 32x32
    #define M_TABS_MAIN_Y               (M_TF_SWITCH_Y+M_CONTROL_HEIGHT+M_CONTROL_BORDER_GAP+M_TAB_MAIN_HEIGHT)
  //For Tab m_tabs_main
    enum ENUM_TAB_MAIN
     {
      TAB_TAB_MAIN_TRADING,
      TAB_TAB_MAIN_QUICK_SETTING,
      TAB_TAB_MAIN_TOTAL
     };
  //For Tab m_tabs_quickSetting: a column of icon tabs at the left of the Quick Setting tab of m_tabs_main
    enum ENUM_TAB_QUICK_SETTING
     {
      TAB_QUICK_SETTING_INDICATOR,
      TAB_QUICK_SETTING_SYMBOL_TF,
      TAB_QUICK_SETTING_CANDLE,
      TAB_QUICK_SETTING_STRATEGY,
      TAB_QUICK_SETTING_RISK_MANAGEMENT,
      TAB_QUICK_SETTING_SMART_MONEY,
      TAB_QUICK_SETTING_TOTAL
     };
    #define M_TAB_QUICK_SETTING_WIDTH   40   // the icon is 32x32
   //m_sections_risk (the Risk Management tab, GUIPannel_TabQuickSetting_Risk.mqh): a section for each Setting_Risk.grp (the input group of the
   //author) that has a key shown, a row for each key (its index in CRiskSetting, param = its name), the control by Setting_Risk.type: bool a switch
   //(TRADE_SLOT_KEY_SWITCH), ENUM_ a combobox (TRADE_SLOT_KEY_ENUM), int / double a spin box (TRADE_SLOT_KEY_VALUE), string not shown.
   //Every key saved to DB, RiskMode and the amount of each mode too (also on the Trading tab, working on RAM): set here = saved at once
    enum ENUM_RISK_COLUMN
     {
      RISK_COLUMN_LABEL,
      RISK_COLUMN_VALUE,                     // the switch or the value
      RISK_COLUMN_TOTAL
     };
    #define M_RISK_LABEL_WIDTH          230
    #define M_RISK_COLUMN_VALUE         (M_RISK_LABEL_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_RISK_ENUM_WIDTH           130   // the combobox of an enum key: "Every position on the account" read whole
   //m_sections_candle: what a control of a type block stands for (the slot of the control, with the type)
    enum ENUM_CANDLE_SLOT
     {
      CANDLE_SLOT_SHOW_BUY,     // the switch of show_buy_signal
      CANDLE_SLOT_SHOW_SELL,    // the switch of show_sell_signal
      CANDLE_SLOT_SOUND_ALERT,  // the switch of sound_alert
      CANDLE_SLOT_MESSAGE_ALERT,// the switch of message_alert
      CANDLE_SLOT_CANDLES,      // the number of candles of the type
      CANDLE_SLOT_HEADER,       // the arrow and the name: opens the block
      CANDLE_SLOT_PARAM_LABEL,  // the name of a parameter that is a choice of two
      CANDLE_SLOT_PARAM_SWITCH, // a switch of a parameter that is a choice of two (the price basis), its name is the param of the control
      CANDLE_SLOT_PARAM         // an edit of a parameter of the type (its name is the param of the control)
     };
    enum ENUM_CANDLE_COLUMN   // the columns of the body of m_sections_candle
     {
      CANDLE_COLUMN_NAME,      // the arrow and the name of a type
      CANDLE_COLUMN_CANDLES,
      CANDLE_COLUMN_SHOW_BUY,
      CANDLE_COLUMN_SHOW_SELL,
      CANDLE_COLUMN_SOUND_ALERT,
      CANDLE_COLUMN_MESSAGE_ALERT,
      CANDLE_COLUMN_PARAM,     // the edits of the parameters, a little to the right of the name
      CANDLE_COLUMN_PARAM_VALUE, // the box of a parameter: where its switch is when it is a choice
      CANDLE_COLUMN_TOTAL
     };
    #define M_CANDLE_NAME_WIDTH         160   // a row of a type: the name, the candles, then the four switches (the icon of the flag and the switch, no text)
    #define M_CANDLE_CANDLES_WIDTH      30
    #define M_CANDLE_COLUMN_CANDLES     (M_CANDLE_NAME_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_CANDLE_COLUMN_SHOW_BUY  (M_CANDLE_COLUMN_CANDLES+M_CANDLE_CANDLES_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_CANDLE_COLUMN_SHOW_SELL (M_CANDLE_COLUMN_SHOW_BUY+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_CANDLE_COLUMN_SOUND_ALERT (M_CANDLE_COLUMN_SHOW_SELL+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_CANDLE_COLUMN_MESSAGE_ALERT (M_CANDLE_COLUMN_SOUND_ALERT+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    enum ENUM_CANDLE_TOGGLE   // the toggles of the header of a section of m_sections_candle
     {
      CANDLE_TOGGLE_SHOW,     // show_buy_signal and show_sell_signal of every type of the group
      CANDLE_TOGGLE_ALERT     // sound_alert and message_alert
     };
    #define M_CANDLE_TOGGLE_SHOW_X    ((M_CANDLE_COLUMN_SHOW_BUY+M_CANDLE_COLUMN_SHOW_SELL+M_FLAG_SWITCH_WIDTH-M_FLAG_SWITCH_WIDTH)/2)   // the toggle of the header over the two columns it rules: show_buy_signal, show_sell_signal
    #define M_CANDLE_TOGGLE_ALERT_X     ((M_CANDLE_COLUMN_SOUND_ALERT+M_CANDLE_COLUMN_MESSAGE_ALERT+M_FLAG_SWITCH_WIDTH-M_FLAG_SWITCH_WIDTH)/2)   // and sound_alert, message_alert
    #define M_CANDLE_PARAM_INDENT       20   // a parameter is a little to the right of the name of its type
    #define M_CANDLE_PARAM_WIDTH        (M_CANDLE_COLUMN_MESSAGE_ALERT+M_FLAG_SWITCH_WIDTH-M_CANDLE_PARAM_INDENT)   // it ends under the last switch
    #define M_CANDLE_COLUMN_PARAM_VALUE (M_CANDLE_PARAM_INDENT+M_CANDLE_PARAM_WIDTH-M_CANDLE_PARAM_EDIT_WIDTH)
    #define M_CANDLE_PARAM_DECIMALS     1    // a parameter in ATR or a multiplier has one decimal
    #define M_CANDLE_PARAM_DECIMAL_STEP 0.1
    #define M_CANDLE_PARAM_EDIT_WIDTH   70   // the box of a parameter edit, the name takes the rest
    #define M_CANDLE_PARAM_MAX          100  // a parameter is a percent of the candle
    #define M_CANDLE_PARAM_POINTS_MAX   10000   // the tolerance of Tweezer is in points
   //m_sections_indicator: a section for each group of the indicators, a row for each template: [delete][name][show_on_chart][buy_signal][sell_signal][sound_alert][message_alert]
    #define INDICATOR_SECTIONS_TOTAL    4
    const ENUM_INDICATOR_GROUP INDICATOR_SECTION_GROUPS[INDICATOR_SECTIONS_TOTAL]={INDICATOR_GROUP_TREND,INDICATOR_GROUP_OSCILLATOR,INDICATOR_GROUP_VOLUMES,INDICATOR_GROUP_ARROWS};   // the group of each section
    enum ENUM_INDICATOR_SLOT   // what a control of a row stands for (the slot of the control, with the id of the template)
     {
      INDICATOR_SLOT_DELETE,
      INDICATOR_SLOT_LABEL,
      INDICATOR_SLOT_SHOW_ON_CHART,
      INDICATOR_SLOT_BUY_SIGNAL,
      INDICATOR_SLOT_SELL_SIGNAL,
      INDICATOR_SLOT_SOUND_ALERT,
      INDICATOR_SLOT_MESSAGE_ALERT
     };
    enum ENUM_INDICATOR_COLUMN   // the columns of the body of m_sections_indicator
     {
      INDICATOR_COLUMN_DELETE,
      INDICATOR_COLUMN_LABEL,
      INDICATOR_COLUMN_SHOW,
      INDICATOR_COLUMN_BUY_SIGNAL,
      INDICATOR_COLUMN_SELL_SIGNAL,
      INDICATOR_COLUMN_SOUND_ALERT,
      INDICATOR_COLUMN_MESSAGE_ALERT,
      INDICATOR_COLUMN_TOTAL
     };
    #define M_INDICATOR_LABEL_WIDTH        195
    #define M_INDICATOR_COLUMN_LABEL       (M_CONTROL_HEIGHT+M_CONTROL_BORDER_GAP)
    #define M_INDICATOR_COLUMN_SHOW        (M_INDICATOR_COLUMN_LABEL+M_INDICATOR_LABEL_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_INDICATOR_COLUMN_BUY_SIGNAL  (M_INDICATOR_COLUMN_SHOW+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_INDICATOR_COLUMN_SELL_SIGNAL (M_INDICATOR_COLUMN_BUY_SIGNAL+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_INDICATOR_COLUMN_SOUND_ALERT (M_INDICATOR_COLUMN_SELL_SIGNAL+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_INDICATOR_COLUMN_MESSAGE_ALERT (M_INDICATOR_COLUMN_SOUND_ALERT+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    enum ENUM_INDICATOR_TOGGLE   // the toggles of the header of a section of m_sections_indicator
     {
      INDICATOR_TOGGLE_SHOW,     // show_on_chart of every template of the group
      INDICATOR_TOGGLE_SIGNAL,   // buy_signal and sell_signal
      INDICATOR_TOGGLE_ALERT     // sound_alert and message_alert
     };
    #define M_INDICATOR_TOGGLE_SHOW_X      (M_INDICATOR_COLUMN_SHOW)   // the toggle of a section over the column it rules
    #define M_INDICATOR_TOGGLE_SIGNAL_X    ((M_INDICATOR_COLUMN_BUY_SIGNAL+M_INDICATOR_COLUMN_SELL_SIGNAL)/2)     // the toggle of a section over the two columns it rules
    #define M_INDICATOR_TOGGLE_ALERT_X     ((M_INDICATOR_COLUMN_SOUND_ALERT+M_INDICATOR_COLUMN_MESSAGE_ALERT)/2)
    #define M_BUTTON_ADD_WIDTH          80
   //m_sections_strategy: a section for each strategy of CStrategyManager, a row for each slot: [edit][name (params)][tf]
    enum ENUM_STRATEGY_TOGGLE   // the toggles of the header of a section of m_sections_strategy
     {
      STRATEGY_TOGGLE_SHOW,      // show_on_chart of the strategy: its entries on the chart (CBarMarker)
      STRATEGY_TOGGLE_ENABLED,     // strategy_enabled: ON makes the templates of its slots (available); taking part in trading is the Trading tab, Auto
      STRATEGY_TOGGLE_AVAILABLE  // every slot has its source: written by CStrategyManager, a click does not change it
     };
    enum ENUM_STRATEGY_SLOT     // what a control of a row stands for
     {
      STRATEGY_SLOT_EDIT,        // edits the indicator of the slot in the strategy (not wired yet)
      STRATEGY_SLOT_LABEL,
      STRATEGY_SLOT_TF
     };
    enum ENUM_STRATEGY_COLUMN   // the columns of the body of m_sections_strategy
     {
      STRATEGY_COLUMN_EDIT,
      STRATEGY_COLUMN_LABEL,
      STRATEGY_COLUMN_TF,
      STRATEGY_COLUMN_TOTAL
     };
    #define M_STRATEGY_SLOTS_MAX           100   // the value of a row: the section * M_STRATEGY_SLOTS_MAX + the slot
    #define M_STRATEGY_ROW_TF              (M_STRATEGY_SLOTS_MAX-1)   // the "slot" of the first row: the tf of the strategy
    //--- New in V5: the tooltip of a Trading Action / a blocked Entry, at the top right of the chart (GUIPannel_SoundAndMessageAlerts.mqh)
    #define M_TOOLTIP_TRADE_WIDTH          560    // its width
    #define M_TOOLTIP_TRADE_GAP            5      // from the top and the right of the chart
    #define M_TOOLTIP_TRADE_LINES          10     // the newest lines kept while it shows
    #define M_TOOLTIP_TRADE_LINE_CHARS     85     // a longer line is cut at a ", " before this
    #define M_TOOLTIP_TRADE_SHOW_MS        6000   // shown after the last event, then it fades (CTooltip::OnTimerEvent, ~0.3 s)
    #define M_TOOLTIP_TRADE_HIDE_MS        600    // after the fade it is hidden (a transparent canvas would still be over the chart)
    #define M_STRATEGY_TOGGLE_SHOW_X       (M_INDICATOR_TOGGLE_SHOW_X)     // the toggles stand where those of the Indicator tab are
    #define M_STRATEGY_TOGGLE_ENABLED_X      (M_INDICATOR_TOGGLE_SIGNAL_X)
    #define M_STRATEGY_TOGGLE_AVAILABLE_X  (M_INDICATOR_TOGGLE_ALERT_X)
   //m_window_addIndicator (Add Indicator): the tree of the types (left) and the form of the parameters (right)
    //#define PARAM_ROW_H               26    // a control and a gap M_CONTROL_HEIGHT
    #define PARAM_ROW_H               M_CONTROL_HEIGHT    // a control and a gap M_CONTROL_HEIGHT
    #define INDICATOR_PARAM_LABEL_W   150
    #define INDICATOR_PARAM_FIELD_W   110   // Change in V5 (was 80): a source of the Applied Price, RSI(14,CLOSE), is read whole
    #define M_TREEVIEW_ADDINDICATOR_WIDTH  200   // the tree of the types in the Add Indicator window
    #define PARAM_FORM_X              (M_CONTROL_BORDER_GAP + M_TREEVIEW_ADDINDICATOR_WIDTH + M_CONTROL_BORDER_GAP)
    #define PARAM_FORM_Y              (M_CONTROL_HEIGHT + M_CONTROL_BORDER_GAP)   // below the caption of the window
    #define INDICATOR_FRAME_W         (M_WINDOW_MAIN_WIDTH - PARAM_FORM_X - 2 * M_CONTROL_BORDER_GAP)   // the form takes what is left of the window, as wide as the main window
    #define INDICATOR_FRAME_H         (M_CONTROL_HEIGHT + (INDICATOR_PARAM_SLOTS_MAX + 1) * PARAM_ROW_H + M_CONTROL_HEIGHT + 2 * M_CONTROL_BORDER_GAP)   // the caption, a row for each slot, the tf of a strategy slot (Edit), the Add button
    #define M_STRATEGY_TF_TOTAL       10    // the tf of a strategy slot: Default (PERIOD_CURRENT: no Period set), then M1 .. MN1
    const ENUM_TIMEFRAMES STRATEGY_TFS[M_STRATEGY_TF_TOTAL]={PERIOD_CURRENT,PERIOD_M1,PERIOD_M5,PERIOD_M15,PERIOD_M30,PERIOD_H1,PERIOD_H4,PERIOD_D1,PERIOD_W1,PERIOD_MN1};
    #define M_WINDOW_ADDINDICATOR_WIDTH    M_WINDOW_MAIN_WIDTH
    #define M_WINDOW_ADDINDICATOR_HEIGHT   (PARAM_FORM_Y + INDICATOR_FRAME_H + M_CONTROL_BORDER_GAP)
   //m_window_candle_infomation (GUIPannel_Window_CandleInfo.mqh): the popup of what was found in a candle
    #define CANDLE_INFO_WINDOW_W        (50+M_ICON16_WIDTH+M_TF_WITHICON_WIDTH+M_INDICATOR_PARATEXT_WIDTH+20)
    #define CANDLE_INFO_WINDOW_H        220
    #define CANDLE_INFO_CURSOR_INSET    15   // how far INSIDE the popup's near edge the cursor sits when it appears, not a gap
    #define CANDLE_INFO_CANDLE_GAP      40   // room between the candle column and the popup: clears a CBarMarker
    #define CANDLE_INFO_SOURCE_STRATEGY (BAR_INFORMATION_SIGNAL+1)   // the entry of a strategy (CStrategyCollection): after the groups and the signal of an indicator
    #define CANDLE_INFO_SOURCE_TOTAL    (CANDLE_INFO_SOURCE_STRATEGY+1)   // the source of a row is its group (ENUM_BAR_INFORMATION_GROUP), the signal of an indicator, or a strategy
    #define COLUMNS_CANDLEINFO_TOTAL    4
    #define COL_CI_TIME     0
    #define COL_CI_SOURCE   1
    #define COL_CI_TF       2
    #define COL_CI_INFO     3
    const int CANDLEINFO_WIDTH[COLUMNS_CANDLEINFO_TOTAL] = {M_TIME_WIDTH, M_ICON16_WIDTH, M_TF_WITHICON_WIDTH, M_INDICATOR_PARATEXT_WIDTH};
    const ENUM_ALIGN_MODE CANDLEINFO_HEADER_ALIGN[COLUMNS_CANDLEINFO_TOTAL] = {ALIGN_CENTER, ALIGN_CENTER, ALIGN_CENTER, ALIGN_LEFT};
    const ENUM_ALIGN_MODE CANDLEINFO_CONTENT_ALIGN[COLUMNS_CANDLEINFO_TOTAL] = {ALIGN_LEFT, ALIGN_LEFT, ALIGN_LEFT, ALIGN_LEFT};
    const int CANDLEINFO_TEXT_X_OFFSET[COLUMNS_CANDLEINFO_TOTAL] = {5, 5, 5, 5};
    const int CANDLEINFO_IMAGE_X_OFFSET[COLUMNS_CANDLEINFO_TOTAL] = {0, 2, 3, 3};
   //m_window_trading_infomation (GUIPannel_Window_TradingInfo.mqh, 2026-11-29): the entries and exits of the strategies in a candle: Time (to the second) | Strategy | Role | Price
    #define COLUMNS_TRADINGINFO_TOTAL   4
    #define COL_TI_TIME     0
    #define COL_TI_STRATEGY 1
    #define COL_TI_ROLE     2
    #define COL_TI_PRICE    3   // the price of the next tick (Ask: a BUY opened / a SELL closed, else Bid)
    const int TRADINGINFO_WIDTH[COLUMNS_TRADINGINFO_TOTAL] = {M_TIME_WIDTH+30, M_INDICATOR_PARATEXT_WIDTH, 80, 90};
    const ENUM_ALIGN_MODE TRADINGINFO_HEADER_ALIGN[COLUMNS_TRADINGINFO_TOTAL] = {ALIGN_CENTER, ALIGN_LEFT, ALIGN_LEFT, ALIGN_RIGHT};
    const ENUM_ALIGN_MODE TRADINGINFO_CONTENT_ALIGN[COLUMNS_TRADINGINFO_TOTAL] = {ALIGN_LEFT, ALIGN_LEFT, ALIGN_LEFT, ALIGN_RIGHT};
    const int TRADINGINFO_TEXT_X_OFFSET[COLUMNS_TRADINGINFO_TOTAL] = {5, 5, 5, 5};
    const int TRADINGINFO_IMAGE_X_OFFSET[COLUMNS_TRADINGINFO_TOTAL] = {0, 0, 3, 0};
    #define TRADING_INFO_WINDOW_W       (M_TIME_WIDTH+30+M_INDICATOR_PARATEXT_WIDTH+80+90+20)
    #define TRADING_INFO_WINDOW_H       CANDLE_INFO_WINDOW_H
   //m_table_SymbolTFSeting: Symbol, TF, Buy, Sell, Sound, Message
    #define COLUMNS_SYMBOLTF_TOTAL 6
    #define M_TREEVIEW_WIDTH            110   // m_treeview_SymbolTF
   //The Trade Manage window (GUIPannel_Window_TradeManager.mqh): a tab for each kind of position
    enum ENUM_TAB_TRADE
     {
      TAB_TRADE_OPEN_POSITION_BY_SYMBOL,
      TAB_TRADE_OPEN_POSITION,
      TAB_TRADE_OPEN_POSITION_BY_BASKET,
      TAB_TRADE_PENDING_POSITION,
      TAB_TRADE_HISTORY_POSITION,
      TAB_TRADE_TOTAL
     };
    #define M_BUTTON_TRADEMANAGE_WIDTH   100
    #define M_BUTTON_TRADEMANAGE_TAB_WIDTH 100  // Trade Manage of the Trading tab (the window keeps M_BUTTON_TRADEMANAGE_WIDTH for its Columns button)
    //--- The Trading tab, the top row left to right (Concepts.md, Trading): Auto and Manual, the two ways of the Entry; Risk, every position; Trade Manage.
    //--- Each is the pinned header of its CSections (SetPinnedHeader): one open at a time, its body goes down from the top row over the width of the tab
    #define M_TRADE_MANUAL_HEADER_WIDTH  80               // the header of Manual (no toggle)
    #define M_TRADE_RISK_HEADER_WIDTH    60               // the header of Risk (no toggle)
    #define M_TRADE_AUTO_TOP             0                // the three CSections of the tab: their first header on the top row
    #define M_TRADE_AUTO_TOGGLE_X        50               // the toggle of the header of Auto (from the indent of the body): right of "Auto"; the header button ends there
    #define M_TRADE_MANUAL_PIN_X         (M_SECTION_BODY_INDENT+M_TRADE_AUTO_TOGGLE_X+M_SECTION_TEXT_TOGGLE_WIDTH+M_CONTROL_BORDER_GAP)   // right of the toggle of Auto
    #define M_TRADE_RISK_PIN_X           (M_TRADE_MANUAL_PIN_X+M_TRADE_MANUAL_HEADER_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_TRADING_X_TRADEMANAGE      (M_CONTROL_BORDER_GAP+M_TRADE_RISK_PIN_X+M_TRADE_RISK_HEADER_WIDTH+M_CONTROL_BORDER_GAP)   // right of the header of Risk
    #define M_TRADE_RISK_TOGGLE_X        100              // the toggle of the headers of Lot Size, Stop Loss, Trailing, Basket Risk, Portfolio Risk: right of "Portfolio Risk"
    #define M_TRADE_SWITCH_ONLY_WIDTH    24               // the switch of a strategy in Auto: the switch only (16 wide), no flag
    //--- m_sections_trade_automation_setting (left): the Automation is only ON / OFF: Auto, a row for each strategy available [name][switch], the value of
    //--- the row = its strategy_id. Everything else of the tab is set by hand (m_sections_trade_manual_settup)
    enum ENUM_TRADE_AUTO_SECTION
     {
      TRADE_AUTO_SECTION_AUTO,               // the toggle of its header: every strategy below ON / OFF; the strategies available: their switch = take part in trading
                                             // (Setting_Risk.EntryStrategies), not strategy_enabled (the Strategy tab: that one makes the templates of the slots)
      TRADE_AUTO_SECTION_TOTAL
     };
    enum ENUM_TRADE_AUTO_COLUMN
     {
      TRADE_AUTO_COLUMN_LABEL,
      TRADE_AUTO_COLUMN_SWITCH,
      TRADE_AUTO_COLUMN_TOTAL
     };
    #define M_TRADE_AUTO_LABEL_WIDTH     115
    #define M_TRADE_AUTO_COLUMN_SWITCH   (M_TRADE_AUTO_LABEL_WIDTH+M_CONTROL_BORDER_GAP)
    //--- m_sections_trade_manual_settup: the Entry by hand (Manual), working on RAM. A row [name][control]; Manual: [the direction][Open], Order Type,
    //--- SL, TP, MaxLot (the results of the risk), the lot, the magic in the column of the switches; Action (in Manual): the positions closed, each button
    //--- with the floating profit of what it closes (CTradingControl::FloatingProfit)
    enum ENUM_TRADE_MANUAL_SECTION
     {
      TRADE_MANUAL_SECTION_ENTRY,            // [the direction][Open], Order Type, SL, TP, MaxLot, the lot chosen, the magic
      TRADE_MANUAL_SECTION_ACTION,           // [Buy][Sell], [Lose][Profit] (the EA on the chart symbol, TRADE_SETUP_EVENT_CLOSE), [All] (the account, TRADE_SETUP_EVENT_CLOSE_ALL)
      TRADE_MANUAL_SECTION_TOTAL
     };
    #define TRADE_MANUAL_ROW_ORDERTYPE   1      // the rows of Manual: 0 the direction and Open, then Order Type, SL, TP, MaxLot, Lot, Magic
    #define TRADE_MANUAL_ROW_SL          2
    #define TRADE_MANUAL_ROW_LOT         5
    #define TRADE_MANUAL_ROW_MAGIC       6
    #define M_TRADE_ACTION_WIDTH         115    // a button of Action: the group and its floating profit ("Profit  +12.34")
    #define M_TRADE_ACTION_VALUE_GAP     6      // the floating profit (a child CLabel of the button, m_label_action_value) ends this far from its right edge
    #define M_TRADE_BASKET_BUTTON_WIDTH  76     // a button of a row of the By Basket tab (Manage, Close): the icon and the word
    //--- m_sections_trade_risk: Setting_Risk on RAM, for every position (the Automation Entry and the Manual Entry alike). Nested in Risk, one open at a
    //--- time; a switch has the slot of its section. Lot Size: the value of the row = the mode; Stop Loss, Trailing: the id of the template. Every other key:
    //--- a row [name][control] (value = the property) in the section of its meaning (SectionOfKey_TradeRisk): Lot Size, Stop Loss, or a section for its
    //--- input group after Trailing (index TRADE_RISK_SECTION_TOTAL + the group)
    enum ENUM_TRADE_RISK_SECTION
     {
      TRADE_RISK_SECTION_RISK,               // the pinned header on the top row
      TRADE_RISK_SECTION_LOTSIZE,            // Setting_Risk.RiskMode, and the value of each mode (Fixed lot size: the lot of the Manual Entry)
      TRADE_RISK_SECTION_STOPLOSS,           // Setting_Risk.StopLossTemplates
      TRADE_RISK_SECTION_TRAILING,           // Setting_Risk.TrailingTemplates
      TRADE_RISK_SECTION_TOTAL
     };
    enum ENUM_TRADE_MANUAL_COLUMN              // the columns of m_sections_trade_manual_settup and m_sections_trade_risk
     {
      TRADE_MANUAL_COLUMN_LABEL,
      TRADE_MANUAL_COLUMN_SWITCH,
      TRADE_MANUAL_COLUMN_VALUE,
      TRADE_MANUAL_COLUMN_KEY,               // the control of a key of Setting_Risk (AddKeyRow_RiskSetting): right of its name, the names are long
      TRADE_MANUAL_COLUMN_TOTAL
     };
    #define M_TRADE_KEY_LABEL_WIDTH      145    // the name of a key of Setting_Risk in m_sections_trade_manual_settup
    #define M_TRADE_MANUAL_COLUMN_KEY    (M_TRADE_KEY_LABEL_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_TRADE_MANUAL_LABEL_WIDTH   115
    #define M_TRADE_MANUAL_ENTRY_WIDTH   105    // the controls of the Manual Entry (in the column of the switches)
    #define M_TRADE_KEY_VALUE_WIDTH      60     // the spin box of a key of Setting_Risk (the Trading tab, the Risk Management tab)
    #define M_TRADE_MANUAL_COLUMN_SWITCH (M_TRADE_MANUAL_LABEL_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_TRADE_MANUAL_COLUMN_VALUE  (M_TRADE_MANUAL_COLUMN_SWITCH+M_FLAG_SWITCH_WIDTH+M_CONTROL_BORDER_GAP)
    #define M_TRADE_LOT_ITEMS_MAX        50     // the lots of m_combobox_manual_lot: from MaxLot down by the volume step, at most this many
    //--- The slots of the two sections that are not a section (a switch of a section has the slot of its section)
    #define TRADE_SLOT_LABEL             100    // a name
    #define TRADE_SLOT_KEY_VALUE         101    // the value of an int / double key of Setting_Risk (param = its name)
    #define TRADE_SLOT_KEY_SWITCH        102    // a bool key of Setting_Risk (param = its name)
    #define TRADE_SLOT_DIRECTION         103    // m_btn_triggered_manual_trade_dirrection
    #define TRADE_SLOT_RESULT            104    // SL, TP, MaxLot
    #define TRADE_SLOT_LOT               105    // m_combobox_manual_lot
    #define TRADE_SLOT_KEY_ENUM          106  // an ENUM_ key of Setting_Risk (param = its name): a combobox of the texts of the author (RiskEnumItems)
    #define TRADE_SLOT_MAGIC             107    // m_edit_manual_magic
    #define TRADE_SLOT_ACTION            108    // a button of Manual (Open) or of Action (Buy / Sell / Lose / Profit / All): the click is found by ObjectID
    #define TRADE_SLOT_KEY_TEXT          109    // a string key of Setting_Risk (param = its name): a text box
    #define TRADE_SLOT_ORDERTYPE         110    // m_combobox_manual_order_type
    #define M_WINDOW_TRADEMANAGE_WIDTH   900
    #define M_WINDOW_TRADEMANAGE_HEIGHT  380
   //The History tab (GUIPannel_Window_TradeManagerTabHistory.mqh): the trades, one row for each position that was closed. Its deals (IN and OUT, with the Bid and the Ask)
   //are in the Order detail window, the Profit and the costs here are the sums of its deals
    #define TRADE_ROWS_MAX               500    // the newest trades shown
    enum ENUM_COLUMN_TRADE
     {
      COL_T_SYMBOL,COL_T_DIRECTION,COL_T_REASON,COL_T_VOLUME,COL_T_TIME_HOLD,COL_T_COMMISSION,COL_T_SWAP,COL_T_POSITION_ID,
      COL_T_BASKET_ID,   // CTradingControl::BasketId (RAM), blank: not known
      COL_T_TIME_OPEN,COL_T_TIME_CLOSE,COL_T_PRICE_OPEN,COL_T_PRICE_CLOSE,COL_T_FEE,
      COL_T_COMMENT,     // New 2026-11-28: the comment of its first deal in (MT5: "Manual", the comment of a strategy...)
      COL_T_PROFIT,COL_T_DETAIL,
      COLUMNS_TRADE_TOTAL
     };
    #define TRADE_REASON_TOTAL           7      // the reasons of a trade: the source of the deal that closed it, an icon with a tooltip (ENUM_DEAL_REASON 0..6)
    const string TRADE_REASON_VALUE[TRADE_REASON_TOTAL]={"CLIENT","MOBILE","WEB","EXPERT","SL","TP","SO"};   // the text of the cell, the order of the icons
    const string TRADE_REASON_TOOLTIP[TRADE_REASON_TOTAL]={"The order was placed from a desktop terminal","The order was placed from a mobile application","The order was placed from a web platform",
                                                           "The order was placed from an MQL5-program, i.e. by an Expert Advisor or a script","The order was placed as a result of Stop Loss activation",
                                                           "The order was placed as a result of Take Profit activation","The order was placed as a result of the Stop Out event"};
    #define M_COMMENT_WIDTH              120    // New 2026-11-28: the Comment of a trade / a deal, the Source of an action (Order detail)
    const string TRADE_CAPTION[COLUMNS_TRADE_TOTAL]={"Symbol","Direction","Reason","Vol","Time hold","Commission","Swap","Position ID","Basket ID","Time open","Time close","Price open","Price close","Fee","Comment",
                                                     "Profit","Detail"};
    const int    TRADE_WIDTH[COLUMNS_TRADE_TOTAL]={M_SYMBOL_WITHICON_WIDTH,M_ICON16_WIDTH,M_ICON16_WIDTH,M_LOT_WIDTH,M_DURATION_WIDTH,M_MONEY_WIDTH,M_MONEY_WIDTH,M_TICKET_WIDTH,
                                                  M_TICKET_WIDTH,M_DATETIME_WIDTH,M_DATETIME_WIDTH,M_PRICE_WIDTH,M_PRICE_WIDTH,M_MONEY_WIDTH,M_COMMENT_WIDTH,M_MONEY_WIDTH,M_ICON16_WIDTH};
    const int    TRADE_NUMBER_COLUMNS[]={COL_T_VOLUME,COL_T_TIME_HOLD,COL_T_COMMISSION,COL_T_SWAP,COL_T_FEE,COL_T_PRICE_OPEN,COL_T_PRICE_CLOSE,COL_T_PROFIT};
   //The Open tab (GUIPannel_Window_TradeManagerPosition.mqh): the positions open now, one row each (CMarketCollection), with their SL and TP;
   //it starts as the trades do (Symbol, Direction), the widths are the ones of the trades; the Detail opens the Order detail window
    enum ENUM_COLUMN_OPEN_POSITION
     {
      COL_P_SYMBOL,COL_P_DIRECTION,COL_P_VOLUME,COL_P_TIME_HOLD,COL_P_SWAP,COL_P_POSITION_ID,COL_P_TIME_OPEN,
      COL_P_PRICE_OPEN,COL_P_SL,COL_P_TP,COL_P_PRICE_CURRENT,
      COL_P_COMMENT,     // New 2026-11-28: the comment of the position (MT5)
      COL_P_PROFIT,COL_P_DETAIL,
      COLUMNS_OPEN_POSITION_TOTAL
     };
    const string OPEN_POSITION_CAPTION[COLUMNS_OPEN_POSITION_TOTAL]={"Symbol","Direction","Vol","Time hold","Swap","Position ID","Time open","Price open","SL","TP","Price","Comment","Profit","Detail"};
    const int    OPEN_POSITION_WIDTH[COLUMNS_OPEN_POSITION_TOTAL]={M_SYMBOL_WITHICON_WIDTH,M_ICON16_WIDTH,M_LOT_WIDTH,M_DURATION_WIDTH,M_MONEY_WIDTH,M_TICKET_WIDTH,M_DATETIME_WIDTH,
                                                                   M_PRICE_WIDTH,M_PRICE_WIDTH,M_PRICE_WIDTH,M_PRICE_WIDTH,M_COMMENT_WIDTH,M_MONEY_WIDTH,M_ICON16_WIDTH};
    const int    OPEN_POSITION_NUMBER_COLUMNS[]={COL_P_VOLUME,COL_P_TIME_HOLD,COL_P_SWAP,COL_P_PRICE_OPEN,COL_P_SL,COL_P_TP,COL_P_PRICE_CURRENT,COL_P_PROFIT};
   //The By Basket tab (GUIPannel_Window_TradeManagerOpenPositionByBasket.mqh): one row for each basket open now (Concepts.md, Phạm vi: a symbol and a side),
   //what CMarketCollection::BasketState gives (every magic), its BasketID on RAM (CTradingControl::BasketId); the widths are the ones of the trades
    enum ENUM_COLUMN_BASKET
     {
      COL_B_SYMBOL,COL_B_DIRECTION,COL_B_BASKET_ID,COL_B_POSITIONS,COL_B_VOLUME,COL_B_TIME_OPEN,COL_B_PRICE_OPEN,COL_B_PRICE_CURRENT,COL_B_MARGIN,COL_B_PROFIT,
      COL_B_MANAGE,COL_B_CLOSE,   // New 2026-11-27: buttons: the box of the basket (its SL / TP), close the basket
      COLUMNS_BASKET_TOTAL
     };
    const string BASKET_CAPTION[COLUMNS_BASKET_TOTAL]={"Symbol","Direction","Basket ID","Positions","Vol","Time open","Price open","Price","Margin","Profit","Manage","Close"};
    const int    BASKET_WIDTH[COLUMNS_BASKET_TOTAL]={M_SYMBOL_WITHICON_WIDTH,M_ICON16_WIDTH,M_TICKET_WIDTH,M_LOT_WIDTH,M_LOT_WIDTH,M_DATETIME_WIDTH,M_PRICE_WIDTH,M_PRICE_WIDTH,M_MONEY_WIDTH,M_MONEY_WIDTH,
                                                    M_TRADE_BASKET_BUTTON_WIDTH,M_TRADE_BASKET_BUTTON_WIDTH};   // the buttons: the icon and the word
    const int    BASKET_NUMBER_COLUMNS[]={COL_B_POSITIONS,COL_B_VOLUME,COL_B_PRICE_OPEN,COL_B_PRICE_CURRENT,COL_B_MARGIN,COL_B_PROFIT};
   //The colours of the Profit and the Net: a gain is green, a loss is red
    #define M_COLOR_PROFIT               C'0,160,0'
    #define M_COLOR_LOSS                 C'200,0,0'
   //The Order detail window (GUIPannel_Window_OrderDetail.mqh): what happened to a position, from its order to its deals
    #define M_WINDOW_ORDERDETAIL_WIDTH   M_WINDOW_TRADEMANAGE_WIDTH
    #define M_WINDOW_ORDERDETAIL_HEIGHT  300
    #define ORDER_DETAIL_ROWS_MAX        200    // the rows shown
    enum ENUM_COLUMN_ORDER_DETAIL   // starts as the trades do: Symbol, Direction; the widths are the ones of the trades
     {
      COL_O_SYMBOL,COL_O_DIRECTION,COL_O_TIME,COL_O_EVENT,COL_O_PRICE_OPEN,COL_O_SL,COL_O_TP,COL_O_VOLUME,COL_O_BID,COL_O_ASK,COL_O_SPREAD,
      COL_O_SOURCE,      // New 2026-11-28: who did it (TradingOrderDetail.source: "Entry S<id>", "Manual", "Trailing", "SL", "TP", "Basket"...)
      COL_O_COMMENT,     // New 2026-11-28: the comment of the order / the deal (MT5)
      COLUMNS_ORDER_DETAIL_TOTAL
     };
    const string ORDER_DETAIL_CAPTION[COLUMNS_ORDER_DETAIL_TOTAL]={"Symbol","Direction","Time","Event","Price open","SL","TP","Vol","Bid","Ask","Spread","Source","Comment"};
    const int    ORDER_DETAIL_WIDTH[COLUMNS_ORDER_DETAIL_TOTAL]={M_SYMBOL_WITHICON_WIDTH,M_ICON16_WIDTH,M_DATETIME_SEC_WIDTH,M_EVENT_WIDTH,M_PRICE_WIDTH,M_PRICE_WIDTH,M_PRICE_WIDTH,M_LOT_WIDTH,M_PRICE_WIDTH,M_PRICE_WIDTH,M_SPREAD_WIDTH,
                                                                 M_COMMENT_WIDTH,M_COMMENT_WIDTH};
    const int    ORDER_DETAIL_NUMBER_COLUMNS[]={COL_O_PRICE_OPEN,COL_O_SL,COL_O_TP,COL_O_VOLUME,COL_O_BID,COL_O_ASK,COL_O_SPREAD};
    const int    ORDER_DETAIL_SPREAD_COLUMNS[]={COL_O_SPREAD};
  //For menu
    enum ENUM_MENU_ITEM
     {
      MENU_ITEM_HELP,
     };
    #define ENUM_MENU_ITEM_WIDTH         85
  // Status bar items, left to right: two lines each, a caption (small, gray) over its value (bold), both centered in the item
   #define STATUS_LABELS_TOTAL 4
   enum ENUM_STATUS_BAR_ITEM
    {
      STATUS_BAR_EQUITY=0,          // the first item stretches: it takes what the others leave (CStatusBar); an arrow next to the number
      STATUS_BAR_SYMBOL_SPREAD,     // the spread of the chart symbol, points
      STATUS_BAR_SYMBOL_TIME,       // the time left of the bar of the chart TF (OnTimerEvent)
      STATUS_BAR_MARGIN_LEVEL,      // the margin level of the account against MarginLevelSafe / MarginLevelDanger of Setting_Risk (the margin cap of the risk)
    };
   #define M_STATUS_BAR_HEIGHT         36    // the caption line and the value line
   #define M_STATUS_CAPTION_HEIGHT     14
   #define M_STATUS_SPREAD_WIDTH       80
   #define M_STATUS_TIME_WIDTH         80
   #define M_STATUS_MARGIN_WIDTH       100
   #define M_STATUS_ICON_GAP           4     // between the arrow of the equity and its number
   const int STATUS_BAR_WIDTH[STATUS_LABELS_TOTAL] = {0, M_STATUS_SPREAD_WIDTH, M_STATUS_TIME_WIDTH, M_STATUS_MARGIN_WIDTH};   // the order of ENUM_STATUS_BAR_ITEM, 0 = stretches
   #define M_COLOR_MARGIN_WARNING      clrDarkOrange   // the margin level between MarginLevelDanger and MarginLevelSafe
#endif // __GUIPANNEL_DEFINE_MQH__
