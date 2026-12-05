//+------------------------------------------------------------------+
//|                                                    GUIPannel.mqh |
//|EA Code Base on https://www.mql5.com/en/articles/4727             |
//|Library base on Link https://www.mql5.com/en/code/19703           |
//+------------------------------------------------------------------+
#ifndef __GUIPANNEL_MQH__
#define __GUIPANNEL_MQH__
#include "GUIPannel_Define.mqh"
#ifndef CGUIPANNEL_MQH_DECLARATION
#define CGUIPANNEL_MQH_DECLARATION
  class CGUIPannel : public CGBaseObj
   {
    private:
     // Private Pointer variables, every model is owned by the EA
      CSymbolsCollection                 *m_SymbolsCollection;                // the symbols of this account: the combobox of the caption lists them
      CSymbolTFManager                   *m_SymbolTFManager;                  // the Symbol+TF pairs the TF switch lists
      CIndicatorTemplateManager          *m_IndicatorTemplateManager;         // the indicator templates of the Quick Setting tab
      CBarInformationManager             *m_BarInformationManager;            // the information of a bar (the candle patterns) of the Candle tab
      CStrategyManager                   *m_StrategyManager;                  // the strategies of the Strategy tab
      CBarMarkerCollection               *m_BarMarkerCollection;              // the rows of a candle joined on RAM (load on demand): the popup of a candle asks it
      CGraphElementsCollection           *m_GraphElementsCollection;          // the layer and the markers: the popup lights the box of its candle
      CHistoryCollection                 *m_HistoryCollection;                // the history of the terminal on RAM: the tables of the Trade Manage window are read through it
      CTradingControl                    *m_TradingControl;                   // the changes of the SL / TP of a position (TradingOrderDetail): the Order detail window
      CAccountsCollection                *m_AccountsCollection;               // the account in RAM: the equity of the status bar, the profit of the caption
      CMarketCollection                  *m_MarketCollection;                 // the positions in RAM: their numbers on the caption
      CChartObj                          *m_ChartObj;                         // New in V5: the chart (what it shows, its size), never asked again: the place of the tooltip of a Trading Action
     // For Layer 2 GUI Control Elements implementation in GUIPannel_Window_Main.mqh
      CWindow                             m_window_main;
      CStatusBar                          m_status_bar;
      CLabel                              m_status_caption[STATUS_LABELS_TOTAL]; // children of each item of m_status_bar (they move with it): the caption on top,
      CLabel                              m_status_value[STATUS_LABELS_TOTAL];   // its value under it (the item itself has no text)
      CLabel                              m_status_equity_icon;                  // a child of the Equity item: the arrow, moved next to the number (PlaceStatusBar_EquityIcon)
      int                                 m_equity_icon_image;                   // last image drawn on m_status_equity_icon: redrawn only when it changes
      string                              m_margin_level_text;                   // last margin level text/color drawn: avoids redrawing when unchanged
      color                               m_margin_level_color;
      CMenuBar                            m_menu_bar;
      CComboBox                           m_combobox_SymbolTF;                 // a child of the caption bar of m_window_main: the Symbols of the CSymbolsCollection
      CLabel                              m_label_PositionBuy;                 // children of the caption bar, left of the combobox: the number of the Buy positions (green),
      CLabel                              m_label_PositionSell;                // of the Sell positions (red),
      CLabel                              m_label_Profit;                      // the floating profit (not while the window is collapsed)
      CLabel                              m_label_Profit_icon;                 // child of m_label_Profit: icon redrawn only when profit sign/visibility changes
      int                                 m_caption_profit_icon;                 // last image index drawn on m_label_Profit_icon (WRONG_VALUE: none yet)
      color                               m_caption_profit_color;                // last text color drawn on m_label_Profit
      CButtonsGroup                       m_btngroup_tf_switch;                // a child of m_window_main above the tabs: the TFs of the chart Symbol
     // Main Tabs
      CTabs                               m_tabs_main;      
     //Trade tab
      //--- The top row (Concepts.md, Trading): Auto, Manual (the two ways of the Entry), Risk (every position), Trade Manage; one section open at a time
      CSections                           m_sections_trade_automation_setting; // Automation Entry ON / OFF, the strategies that take part in trading (Setting_Risk.EntryStrategies)
      bool                                m_trade_bodies_made;                 // 2026-11-28: the bodies of Auto and Risk are made (on demand: the first click on one of their headers)
      bool                                m_pending_manual_sync;               // Manual results wait until the Trading tab and Manual section are open
      CSections                           m_sections_trade_manual_settup;      // Manual: the Entry by hand (RAM), and Action in it
      CSections                           m_sections_trade_risk;               // Risk: Setting_Risk on RAM for every position: Lot Size, Stop Loss, Trailing, the groups of the author
      CButton                             m_btn_tradeManage;                   // in the Trading tab: opens m_window_tradeManage
      CButtonTriggered                    m_btn_triggered_manual_trade_dirrection; // in m_sections_trade_manual_settup: pressed Buy, released Sell; m_btn_manual_open_position follows it
      CButton                             m_btn_manual_open_position;          // in Manual, next to the direction: opens the direction chosen (TRADE_SETUP_EVENT_SEND), its text and colour follow it
      CLabel                              m_label_manual_sl;                   // in m_sections_trade_manual_settup: the stop of the bases ON for the direction (CTradingControl::ManualPlan)
      CLabel                              m_label_manual_tp;                   // and the take profit
      CLabel                              m_label_manual_maxlot;               // and the MaxLot of the risk (capped by the margin)
      int                                 m_manual_order_type;                 // the item of m_combobox_manual_order_type (0 Market; the others are not sent yet): m_btn_manual_open_position sends it
      CComboBox                           m_combobox_manual_order_type;        // in Manual: Market, Limit, Stop, Stop Limit
      CButton                             m_btn_close_lose;                    // in Action: closes the positions in loss of the EA on the chart symbol (TRADE_SETUP_EVENT_CLOSE, dparam < 0); text: Lose + their profit
      CButton                             m_btn_close_profit;                  // and the ones in profit (dparam > 0)
      CButton                             m_btn_manual_close_buy;              // in Action: closes the Buy positions of the EA on the chart symbol (TRADE_SETUP_EVENT_CLOSE); text: Buy + their profit
      CButton                             m_btn_manual_close_sell;             // and the Sell ones
      CButton                             m_btn_manual_close_all_Position;     // in Action: All, closes every position of the account (TRADE_SETUP_EVENT_CLOSE_ALL, emergency, no confirmation)
      //--- Change 2026-11-27 (Library\Entities\Controls\AGENTS.md): the floating profit of each button of Action is a child CLabel of the button (Parent Child), not a
      //--- property of CButton: a change of the profit draws only this label. Order: Buy, Sell, Lose, Profit, All (ActionButton)
      CLabel                              m_label_action_value[5];
      string                              m_action_value_drawn[5];             // what each label shows now: drawn again only when it changes and is visible
      CButton                            *ActionButton(const int index);       // the button of Action of m_label_action_value[index]
      CComboBox                           m_combobox_manual_lot;               // in m_sections_trade_manual_settup: MinLot .. MaxLot of the Automation, step VolumeStep (CSymbol)
      CTextEdit                           m_edit_manual_magic;                 // in m_sections_trade_manual_settup: the magic of the Manual Entry, typed (first: the EA's)
      string                              m_trade_risk_groups[];               // the grp of Setting_Risk of each section of m_sections_trade_risk after Trailing (index - TRADE_RISK_SECTION_TOTAL)
     // Quick Setting tab of m_tabs_main (GUIPannel_TabQuickSetting.mqh)
      CTabs                               m_tabs_quickSetting;  
     //Indicator tab
        CSections                         m_sections_indicator;   // one section for each group of the indicators: a row for each template, the switches of its flags
        CButton                           m_btn_add_indicator;                 // in the tab: opens m_window_addIndicator
     //Symbol TF tab
      CTreeView                           m_treeview_SymbolTF;
      CTable                              m_table_SymbolTFSeting;
      bool                                m_symboltf_tab_populated;            // populated on first open of the Symbol TF tab
     //Candle Tab
        CSections                         m_sections_candle;      // one section for each ENUM_BAR_INFORMATION_GROUP: its toggle (the information switch) shows or hides the CBarMarker of the group on the chart, its body has the types
     //Strategy Tab
        CSections                         m_sections_strategy;    // one section for each strategy: its toggles (show, trade, available), a row for each of its slots
     //Risk Management Tab
        CSections                         m_sections_risk;        // one section for each input group of Setting_Risk (grp) with a key shown: a row for each key
        string                            m_risk_groups[];        // the grp of each section of m_sections_risk, in the order of the inputs
     // Trade Manage window (GUIPannel_Window_TradeManager.mqh): the tabs of the positions, the button of the columns of the table of the tab
      CWindow                             m_window_tradeManage;
      bool                                m_trade_manage_made;                 // created on demand when Trade Manage is first opened
      CTabs                               m_tabs_tradeManage;
      CButtonTriggered                    m_btn_table_columns;
      CTable                              m_table_trade_history; // the History tab (GUIPannel_Window_TradeManagerTabHistory.mqh): the trades
      CTable                              m_table_open_position; // the Open tab (GUIPannel_Window_TradeManagerPosition.mqh): the positions open now, their SL / TP
      CTable                              m_table_open_position_by_basket; // the By Basket tab (GUIPannel_Window_TradeManagerOpenPositionByBasket.mqh): the baskets open now
      string                              m_shown_open_position[];         // the rows m_table_open_position shows (the position id of each): same rows, only the changed cells are drawn
      string                              m_shown_open_position_by_basket[]; // the rows m_table_open_position_by_basket shows (symbol and side of each)
      //--- New 2026-11-27: the box of a basket (Manage of a row of the By Basket tab): its SL / TP for every position of the basket (CTradeSetupBox::SetManage,
      //--- TRADE_SETUP_EVENT_MODIFY). A child of m_GraphElementsCollection (it hears the mouse over the chart). A basket of another symbol: the chart moves
      //--- there first (m_box_basket_symbol waits for OnInit of the chart change)
      CTradeSetupBox                      m_box_basket;
      string                              m_box_basket_symbol;               // the basket waiting for the chart to be on its symbol ("": none)
      bool                                m_box_basket_buy;                  // and its side
      void                                ManageBasket(const string symbol,const bool buy);   // the box shown for the basket (the chart moved to its symbol first)
      void                                ShowBox_Basket(void);              // the chart is on the symbol of m_box_basket_symbol: the box shows the basket
     // Order detail window (GUIPannel_Window_OrderDetail.mqh): what happened to a position
      CWindow                             m_window_order_detail;
      CTable                              m_table_order_detail;
      long                                m_order_detail_position;             // the position shown in m_window_order_detail: its trading events fill the table again (live, on RAM)
      CButtonTriggered                    m_btn_order_detail_columns;          // New 2026-11-28: the Columns button on the caption of m_window_order_detail (as m_btn_table_columns)
     // Candle information popup (GUIPannel_Window_CandleInfo.mqh): what was found in a candle, on its TF and the shorter ones
      CWindow                             m_window_candle_infomation;
      CTable                              m_table_candle_information_atBar;
      datetime                            m_candle_info_shown_bar;             // the open time of the candle the popup shows, 0 = hidden
      datetime                            m_candle_info_last_bar;              // the candle the popup was asked for while Shift stays down: it is not asked again
      bool                                m_candle_info_by_marker;             // opened by a CBarMarker: stays while the cursor is on it
     // For Trading Action (GUIPannel_Window_TradingInfo.mqh, 2026-11-29): the entries and exits of the strategies in a candle, Tab + hover (or a marker of an entry)
      CWindow                             m_window_trading_infomation;
      CTable                              m_table_trading_information_atBar;
      CKeys                               m_keys;                              // the state of Tab (not in the sparam of CHARTEVENT_MOUSE_MOVE)
      datetime                            m_trading_info_shown_bar;            // the open time of the candle the window shows, 0 = hidden
      datetime                            m_trading_info_last_bar;             // the candle asked while Tab stays down: it is not asked again
      bool                                m_trading_info_by_marker;            // opened by a CBarMarker: stays while the cursor is on it
     // Add Indicator window (GUIPannel_TabQuickSetting_AddIndicator.mqh): the tree of the types and the form of the parameters
      CWindow                             m_window_addIndicator;
      bool                                m_add_indicator_made;                // created on demand when Add Indicator / Edit Slot is first opened
      CTreeView                           m_treeview_indicator;
      CFrame                              m_frame_indicator_parameter;         // the form
      CTextEdit                           m_param_edits[INDICATOR_PARAM_SLOTS_MAX];   // plain numeric params, caption = param name
      CComboBox                           m_param_combo[INDICATOR_PARAM_SLOTS_MAX];   // enum-like params (Method, Applied Price...)
      CButton                             m_btn_add_indicator_form;            // in the form: gives the manager the new template (Save: the slot of a strategy)
      ENUM_INDICATOR                      m_current_param_type;                // type the form shows, IND_CUSTOM = none
      CComboBox                           m_combo_param_tf;                    // in the form: the timeframe of the strategy slot being edited
      long                                m_edit_strategy_id;                  // the form edits a slot of this strategy (Edit of the Strategy tab), WRONG_VALUE = it adds a template
      string                              m_edit_strategy_slot;
     //Private Method
     // For GUI implemented in GUIPannel_Lifecycle.mqh
      bool                                CreateGUIPannel(void);
     // For Main Window m_window_main implementation in GUIPannel_Window_Main.mqh
      bool                                CreateWindow_Main(const string caption_text,const int x_gap,const int y_gap);
      bool                                CreateComboBox_SymbolTF(const int x_gap,const int y_gap);
      bool                                BuildTFSwitchButtons(const int x_gap=M_CONTROL_BORDER_GAP,const int y_gap=M_TF_SWITCH_Y);
      ENUM_TIMEFRAMES                     GetTFSwitchSelection(void);   // "All" = PERIOD_CURRENT
      void                                SyncComboBox_SymbolTF(void);
      void                                ArrangeComboBox_SymbolTF(void);
      bool                                CreateLabel_Caption(void);
      void                                UpdateCaption_Position(void);   // the numbers of the positions and the profit, placed right to left from the combobox
     //For Main Tab
      bool                                CreateTab_Main(const int x_gap,const int y_gap);
     //For the Quick Setting tab implementation in GUIPannel_TabQuickSetting.mqh
      bool                                CreateTab_QuickSetting(const int x_gap,const int y_gap);
     // For the Trade Manage window implementation in GUIPannel_Window_TradeManager.mqh
      bool                                AddButton_TradeManualSetup(const int section,CButton &button,const string text,const uint icon,const string key,const int column,const int row,const int width);   // a button of Manual / Action
      void                                SyncButton_OpenPosition(void);      // the text and the icon of m_btn_manual_open_position follow the direction
      void                                SyncButtons_Action(void);           // the buttons of Action: the group and the floating profit of what each closes
      bool                                CreateSections_TradingRisk(void);   // m_sections_trade_automation_setting (Auto) and m_sections_trade_risk (Risk), after m_sections_trade_manual_settup
      void                                PopulateSections_TradingRisk(void); // the rows of Auto; of Risk: Lot Size (the modes, their values), Stop Loss, Trailing (the bases), the other keys
     //--- A row [name][switch] / a value of a key of Setting_Risk in the sections of a tab (the Trading tab, the Risk Management tab); flag_icon 0: the name only
      bool                                AddRow_TradingRisk(CTabs &tabs,const int tab,CSections &sections,const int section,const int row,const long value,const string text,const int label_width,
                                                             const uint flag_icon,const int switch_column,const string key,const int slot,const string param="",const bool switch_only=false);
      bool                                AddValue_TradingRisk(CTabs &tabs,const int tab,CSections &sections,const int section,const int row,const int column,const long value,const string param,const double number,const string key,
                                                               const int digits=2,const double step=0.1);
      bool                                AddEnum_TradingRisk(CTabs &tabs,const int tab,CSections &sections,const int section,const int row,const int column,const long value,const string param,
                                                              const string &items[],const int selected,const string key);
      void                                SyncSections_TradingRisk(void);     // the switches, the values and the headers follow Setting_Risk
      void                                SyncValues_TradingRisk(CSections &sections);   // the spin boxes / comboboxes of the keys (param = the name) take the value on RAM
      int                                 EnableOfKey_TradingRisk(CRiskSetting *risk,const int property);   // the Enable switch a key counts under (its controls locked when OFF)
      string                              BaseIds_TradingRisk(const int section);   // the ids of the bases of Stop Loss / Trailing (their header toggle ON)
      int                                 SectionOfKey_TradeRisk(CRiskSetting *risk,const int property);     // the section of m_sections_trade_risk of a key of Setting_Risk (WRONG_VALUE: not there)
      int                                 SwitchOfSection_TradeRisk(CRiskSetting *risk,const int section);   // the Enable key on the header of Adaptive Risk / Basket Risk / Portfolio Risk
      void                                OpenOne_Trading(const long header_id); // the top row: a section opened closes the other two
      bool                                CreateSections_TradeManualSetup(void);   // m_sections_trade_manual_settup: Manual (direction + Open, Order Type, SL, TP, MaxLot, the lot, the magic), Action
      void                                SyncSections_TradeManualSetup(void);     // the results of the Automation for the direction (CTradingControl::ManualPlan), the lots up to MaxLot
      bool                                CreateButton_TradeManage(void);
      void                                OnEvent_Tab_Trading(const int id,const long &lparam,const double &dparam,const string &sparam);   // GUIPannel_TabTrading.mqh
      bool                                CreateWindow_TradeManage(const string caption_text,const int x_gap,const int y_gap);
      bool                                CreateTabs_TradeManage(void);
      bool                                CreateTable_Trade(CTable &table,const string name,const int tab,const int columns,const string &captions[],const int &widths[],const int &numbers[],
                                                            const int direction_column,const int &spread_columns[],const int detail_column);
      CTable                             *TableOfTab_TradeManage(const int tab);
      string                              LayoutFile_TradeManage(const int tab) const;
      string                              LayoutFile_OrderDetail(void) const;   // New 2026-11-28
      void                                SaveLayout_Table(CTable &table,const string file);
      void                                LoadLayout_Table(CTable &table,const string file);
      int                                 FillTable_Trade(CTable &table,const string &cells[],const int rows,const int columns,const int symbol_column,const int &spread_columns[],
                                                          const int fee_column,const int volume_column,const int commission_column,const int swap_column);
      void                                FormatTradeRows(CTable &table,const int rows,const int symbol_column,const int direction_column,const int profit_column,const int detail_column);
      bool                                UpdateTable_TradeCells(CTable &table,const string &cells[],const int rows,const int columns,const string &keys[],string &shown_keys[],
                                                                 const int direction_column,const int profit_column);
      bool                                EnsureTradeManageWindow(void);
      void                                OpenWindow_TradeManage(void);
      void                                OnEvent_Window_TradeManage(const int id,const long &lparam,const double &dparam,const string &sparam);
      void                                OnEvent_Window_OrderDetail(const int id,const long &lparam,const double &dparam,const string &sparam);   // New 2026-11-28: its Columns button
     // For the History tab of the Trade Manage window implementation in GUIPannel_Window_TradeManagerTabHistory.mqh
      bool                                CreateTable_TradeManagerTabHistory(void);
      void                                FillTable_TradeManagerTabHistory(void);
     // For the Open tab of the Trade Manage window implementation in GUIPannel_Window_TradeManagerPosition.mqh
      bool                                CreateTable_TradeManagerPosition(void);
      void                                FillTable_TradeManagerPosition(void);
     // For the By Basket tab of the Trade Manage window implementation in GUIPannel_Window_TradeManagerOpenPositionByBasket.mqh
      bool                                CreateTable_TradeManagerOpenPositionByBasket(void);
      void                                FillTable_TradeManagerOpenPositionByBasket(void);
     // For the Order detail window implementation in GUIPannel_Window_OrderDetail.mqh
      bool                                CreateWindow_OrderDetail(const string caption_text,const int x_gap,const int y_gap);
      void                                OpenWindow_OrderDetail(const long position_id);
      void                                FillTable_OrderDetail(const long position_id);
     // For the Candle tab implementation in GUIPannel_TabQuickSetting_Candle.mqh
      bool                                CreateSections_BarInformation(void);
      bool                                CreateBody_BarInformation(const int section);
      bool                                CreateBlock_BarInformation(const int section,int &row,const ENUM_BAR_INFOR_TYPE type,const string name,const int candles,const bool have_buy,const bool have_sell,const bool show_buy,const bool show_sell,const bool sound,const bool message);
      void                                SyncSections_BarInformation(void);
      void                                OnEvent_Tab_Candle(const int id,const long &lparam,const double &dparam,const string &sparam);
     // For the Strategy tab implementation in GUIPannel_TabQuickSetting_Strategy.mqh
      bool                                CreateSections_Strategy(void);
      bool                                CreateBody_Strategy(const int section);
      bool                                AddRow_Strategy(const int section,CStrategySetting *strategy);
      void                                RebuildRows_Strategy(void);
      string                              SlotText_Strategy(CStrategyIndicatorSetting *slot);
      void                                OpenWindow_EditSlot_Strategy(const long value);
      void                                SaveSlot_Strategy(void);
      void                                SyncSections_Strategy(void);
      void                                OnEvent_Tab_Strategy(const int id,const long &lparam,const double &dparam,const string &sparam);
     // For the Risk Management tab implementation in GUIPannel_TabQuickSetting_Risk.mqh
      bool                                KeyShown_RiskSetting(CRiskSetting *risk,const int property);
      //--- A row of one property of Setting_Risk, the control by its type (bool a switch, ENUM_ a combobox, int / double a spin box, string a text box): both tabs
      bool                                AddKeyRow_RiskSetting(CTabs &tabs,const int tab,CSections &sections,const int section,const int row,const int property,const int label_width,
                                                                const int column,const string key);
      bool                                CreateSections_RiskSetting(void);
      bool                                CreateBody_RiskSetting(const int section);
      void                                PopulateSections_RiskSetting(void);
      void                                SyncSections_RiskSetting(void);
      void                                OnEvent_Tab_Risk(const int id,const long &lparam,const double &dparam,const string &sparam);
     // For the Indicator tab implementation in GUIPannel_TabQuickSetting_Indicator.mqh
      bool                                CreateSections_IndicatorTemplateSetting(const int y);
      bool                                CreateBody_IndicatorTemplateSetting(const int section);
      bool                                AddRow_IndicatorTemplateSetting(const int section,const int row,const long id,const string display,const bool show,const bool buy,const bool sell,const bool sound,const bool message);
      void                                PopulateSections_IndicatorTemplateSetting(void);
      void                                SyncSections_IndicatorTemplateSetting(void);
   long              RowHandle_IndicatorTemplateSetting(const ENUM_INDICATOR type,const string params_text);
      bool                                TemplateOfId_IndicatorTemplateSetting(const long id,ENUM_INDICATOR &type,string &params_text);
      void                                OnEvent_Tab_Indicator(const int id,const long &lparam,const double &dparam,const string &sparam);
     // For the Add Indicator window implementation in GUIPannel_TabQuickSetting_AddIndicator.mqh
      bool                                EnsureAddIndicatorWindow(void);
      bool                                CreateWindow_AddIndicator(const string caption_text,const int x_gap,const int y_gap);
      void                                OpenWindow_AddIndicator(void);
      void                                Mode_AddIndicator(const long strategy_id,const string slot);
      bool                                CreateTreeView_IndicatorTemplateSetting(const int x_gap,const int y_gap);
      void                                PopulateTreeView_IndicatorTemplateSetting(void);
      void                                SyncTreeView_IndicatorTemplateSetting(void);
      bool                                CreateCFrame_IndicatorParameter(const int x_gap,const int y_gap);
      void                                ShowCFrame_IndicatorParameter(const ENUM_INDICATOR type,const string params_text="");
      bool                                ReadCFrame_IndicatorParameter(MqlParam &params[]);
      void                                OnClickAddIndicatorBtnOnForm(void);
      void                                OnEvent_Window_AddIndicator(const int id,const long &lparam,const double &dparam,const string &sparam);
     // For the Symbol TF tab implementation in GUIPannel_TabQuickSetting_SymbolTF.mqh
      bool                                CreateTreeView_SymbolTFSetting(const int x_gap,const int y_gap);
      void                                PopulateTreeView_SymbolTFSetting(void);
      void                                SyncTreeView_SymbolTFSetting(void);
      void                                OnClickTreeView_SymbolTFSetting(const long item_id);
      bool                                CreateTable_SymbolTFSetting(const int x,const int y);
      void                                PopulateTable_SymbolTFSetting(void);
      void                                SyncTable_SymbolTFSetting(void);
      void                                DeleteRow_SymbolTFSetting(const string sym,const ENUM_TIMEFRAMES tf);
      void                                OnCheckTableSymbolTFSetting(const string sym,const ENUM_TIMEFRAMES tf,const int col,const bool on);
      void                                EnsureSymbolTFTabPopulated(void);
      void                                OnEvent_Tab_SymbolTF(const int id,const long &lparam,const double &dparam,const string &sparam);
     // For the Candle information popup implementation in GUIPannel_Window_CandleInfo.mqh
      bool                                CreateWindow_CandleInfo(void);
      bool                                MouseOverAnyWindow(const int px,const int py);
      datetime                            BarTimeOfCursor_CandleInfo(const int x,const int y);
      //--- 2026-11-29: the popups of a candle (Candle, Trading information) share these: the column of a candle, the place beside it
      bool                                ShownBarColumn(const datetime bar_time,int &left,int &right);
      void                                MoveWindowBesideCandle(CWindow &window,const datetime bar_time,const int cursor_x,const int cursor_y);
      bool                                KeepBesideCandle(CWindow &window,const datetime bar_time,const bool key_held,const int x,const int y);
      int                                 PopulateTable_CandleInfo(const datetime bar_time);
      void                                AddRow_CandleInfo(int &count,const string label,const int source,const ENUM_TIMEFRAMES timeframe,const ENUM_SIGNAL_DIRECTION side,const datetime time,
                                                            string &row_label[],string &row_tf[],int &row_source[],int &row_side[],datetime &row_time[]);
      string                              SourceName_CandleInfo(const int source);
      bool                                OpenWindow_CandleInfo(const int cursor_x,const int cursor_y,const datetime bar_time,const bool by_marker);
      void                                HideWindow_CandleInfo(void);
      void                                OnEvent_Window_CandleInfo(const int id,const long &lparam,const double &dparam,const string &sparam);
     // For the Trading information window in GUIPannel_Window_TradingInfo.mqh (2026-11-29)
      bool                                CreateWindow_TradingInfo(void);
      int                                 PopulateTable_TradingInfo(const datetime bar_time);
      bool                                OpenWindow_TradingInfo(const int cursor_x,const int cursor_y,const datetime bar_time,const bool by_marker);
      void                                HideWindow_TradingInfo(void);
      void                                OnEvent_Window_TradingInfo(const int id,const long &lparam,const double &dparam,const string &sparam);
     //Alert (GUIPannel_SoundAndMessageAlerts.mqh): a new row: its message at once, its sound at the next timer event of the timer (the last one of the timer events)
      string                              m_alert_sound;
      void                                OnEvent_Alert(const int id,const long &lparam,const double &dparam,const string &sparam);
     //Trading Action (GUIPannel_SoundAndMessageAlerts.mqh, New in V5): the message a trading event (CTradeEvent*) or RISK_EVENT_ENTRY_BLOCKED carries (sparam = symbol;message)
     //in a tooltip at the top right of the chart, was printed. The lines of the events close together stay together; it fades M_TOOLTIP_TRADE_SHOW_MS after the last one
      CTooltip                            m_tooltip_trade;
      string                              m_tooltip_trade_lines[];   // the lines shown now, the newest last
      uint                                m_tooltip_trade_fade_at;   // GetTickCount it fades at (0: not shown)
      uint                                m_tooltip_trade_hide_at;   // GetTickCount it is hidden at, after the fade (0: hidden)
      void                                OnEvent_TradeAction(const int id,const long &lparam,const double &dparam,const string &sparam);
      void                                OnTimer_TradeAction(void);
     //For status Bar on the bottom of Main Window
      bool                                CreateStatusBar(const int x_gap,const int y_gap);
      void                                ArrangeStatusBar(void);   // the labels of the item that stretches take its width (the window changed its width)
      void                                PlaceStatusBar_EquityIcon(void);   // the arrow just left of the centered number
      void                                UpdateStatusBar_BarTime(void);     // the time left of the bar of the chart TF (OnTimerEvent)
      void                                UpdateStatusBar_MarginLevel(void); // the margin level, its colour by MarginLevelSafe / MarginLevelDanger
      void                                UpdateStatusBar_SymbolSpread(void);
      void                                UpdateStatusBar_Equity(const ENUM_SIGNAL_DIRECTION side=SIGNAL_DIRECTION_NONE);
     //For MenuBar on top of Main Window
      bool                                CreateMenuBar(const int x_gap,const int y_gap);
     // 2026-11-30: pairs of Setting_SymbolTF added / deleted in this drain (3 ADDED of a strategy turned ON: 3 rebuilds of 4 s each, 14.7 s): rebuilt once in SyncPending
      bool                                m_pending_symboltf;         // the table, the tree and the TF switch of the pairs
      bool                                m_pending_symboltf_chart;   // a pair of the chart's Symbol: the rows of the Strategy tab too
    public:
     // Lifecycle methods implemented in GUIPannel_Lifecycle.mqh
                                          CGUIPannel(void);
                                         ~CGUIPannel(void) {}
      bool                                OnInit(const int uninit_reason=REASON_PROGRAM);
      void                                OnDeinit(const int reason);
      void                                OnTickEvent(void);
      virtual void                        OnTimerEvent(void);
      void                                OnTradeEvent(void);
      void                                OnTradeTransaction(const MqlTradeTransaction &trans);
      virtual void                        OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam);
     // 2026-11-30 (Collections Avoid Bug: many events asking one job in a drain, the job once at the end of the drain): the EA calls it at the end of DispatchBusEvents
      void                                SyncPending(void);
     // For Pointer
      void                                SetSymbolsCollection(CSymbolsCollection *collection)        { m_SymbolsCollection=collection; }
      void                                SetSymbolTFManager(CSymbolTFManager *manager)               { m_SymbolTFManager=manager; }
      void                                SetIndicatorTemplateManager(CIndicatorTemplateManager *manager) { m_IndicatorTemplateManager=manager; }
      void                                SetBarInformationManager(CBarInformationManager *manager)       { m_BarInformationManager=manager; }
      void                                SetStrategyManager(CStrategyManager *manager)                   { m_StrategyManager=manager; }
      void                                SetBarMarkerCollection(CBarMarkerCollection *collection)        { m_BarMarkerCollection=collection; }
      void                                SetGraphElementsCollection(CGraphElementsCollection *collection) { m_GraphElementsCollection=collection; }
      void                                SetHistoryCollection(CHistoryCollection *collection)            { m_HistoryCollection=collection; }
      void                                SetTradingControl(CTradingControl *control)                     { m_TradingControl=control; }
      void                                SetAccountsCollection(CAccountsCollection *collection)          { m_AccountsCollection=collection; }
      void                                SetMarketCollection(CMarketCollection *collection)              { m_MarketCollection=collection; }
      void                                SetChartObj(CChartObj *chart)                                   { m_ChartObj=chart; }
     // The tables of the Trade Manage window are read again (on a trading event)
      void                                RefreshTables_TradeManage(void);
   };
#endif // CGUIPANNEL_MQH_DECLARATION
 #include "GUIPannel_Lifecycle.mqh"                    //Implementation of Init, Deinit and other lifecycle events
 #include "GUIPannel_Window_Main.mqh"                  //Implementation of Main Window m_window_main
  #include "GUIPannel_TabQuickSetting.mqh"             //Implementation of the Quick Setting tab of m_tabs_main
   #include "GUIPannel_TabQuickSetting_Indicator.mqh"   //The Indicator tab: the table of the indicator templates
   #include "GUIPannel_TabQuickSetting_Candle.mqh"      //The Candle tab: a switch for each group of the information of a bar
   #include "GUIPannel_TabQuickSetting_Strategy.mqh"    //The Strategy tab: a section for each strategy, a row for each of its slots
   #include "GUIPannel_TabQuickSetting_Risk.mqh"        //The Risk Management tab: a section for each tier of Setting_Risk, a row for each key
   #include "GUIPannel_TabQuickSetting_AddIndicator.mqh"   //The Add Indicator window, opened by the Add button of the Indicator tab
   #include "GUIPannel_TabQuickSetting_SymbolTF.mqh"   //The Symbol TF tab: the tree and the table of the pairs
 #include "GUIPannel_TabTrading.mqh"                     //The Trading tab of m_tabs_main: the row of buttons, Auto, Lot Size, Stop Loss, Trailing, the Manual Entry
 #include "GUIPannel_Window_TradeManager.mqh"            //The Trade Manage window: the tabs and the helpers of its tables
  #include "GUIPannel_Window_TradeManagerTabHistory.mqh"   //The History tab of the Trade Manage window: the trades
  #include "GUIPannel_Window_TradeManagerPosition.mqh"     //The Open tab of the Trade Manage window: the positions open now
  #include "GUIPannel_Window_TradeManagerOpenPositionByBasket.mqh"   //The By Basket tab of the Trade Manage window: the baskets open now
 #include "GUIPannel_Window_OrderDetail.mqh"             //The Order detail window
 #include "GUIPannel_SoundAndMessageAlerts.mqh"        //The message and the sound of a new row
 #include "GUIPannel_Window_CandleInfo.mqh"            //The popup of what was found in a candle
 #include "GUIPannel_Window_TradingInfo.mqh"           //2026-11-29: the window of the entries and exits of the strategies in a candle (Tab)
#endif // __GUIPANNEL_MQH__
