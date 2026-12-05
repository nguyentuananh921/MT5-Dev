//+------------------------------------------------------------------+
//|                                                EA V4 SQLLite.mq5 |
//+------------------------------------------------------------------+
#property strict
#include "Configuration\EA Configuration.mqh"   // what the EA decides (the database), before the library
#include "GUIPannel\GUIPannel.mqh"
//--- The EA is the parent: it owns its children and the models, and passes the events down to them
CAccountsCollection m_AccountsCollection; // the accounts: the table accounts, the account of the terminal has its row
CSymbolsCollection m_SymbolsCollection;   // the symbols of this account, read from the database
CSymbolTFManager   m_SymbolTFManager;     // the pairs Symbol+TF, read from the database
CIndicatorTemplateManager m_IndicatorTemplateManager;   // the indicator templates, read from the database
CBarInformationManager m_BarInformationManager;   // the information of a bar (the candle patterns), read from the database
CStrategyManager   m_StrategyManager;     // V5: the strategies (Setting_Strategy*): their indicators, conditions and parameters
CSyncManager       m_SyncManager;         // what was synced and up to where (Setting_Sync): Python and the library mark it, the markers look at it
CIndicatorsCollection m_IndicatorsCollection;   // the indicator of each template on each pair of Setting_SymbolTF: the one handle the signals read and the chart shows
CBarTimeSeriesCollection m_BarTimeSeriesCollection;   // the bars of every symbol and timeframe: the series are added when a class asks for them
CSignalsCollection m_SignalsCollection;   // the signals of the indicator templates on the bars: the table SignalsCollection
CStrategyCollection m_StrategyCollection; // V5: the entries and exits of the strategies on the pairs: the table StrategyCollection
CHistoryCollection m_HistoryCollection;   // the history of the terminal in RAM (GetList), no table (Change in V5)
CMarketCollection  m_MarketCollection;    // the pending orders and the positions on the account: RAM only (GetList)
CTradeEventsCollection m_TradeEventsCollection;   // the trading events of the account: RAM only, no table (Change in V5)
CTradingControl    m_TradingControl;      // the trading requests and the pending requests of them (RAM), on the lists of the collections (V1 CTradingEngine::m_trading_control)
CGraphElementsCollection m_GraphElementsCollection;   // the layer over the chart and the markers on it
CPythonBridge      m_PythonBridge;        // starts Python when it is not running: the tables are made before, Python only adds rows
CBarMarkerCollection m_BarMarkerCollection;   // the markers of what was found on the candles of the chart (BarTimeSeriesCollection, SignalsCollection)
CKronosForecastCollection m_KronosForecastCollection;   // V5: the bars Kronos foretells for the chart pair, pushed by server.py on the socket of m_PythonBridge
CChartObj         *m_ChartObj=NULL;       // the chart the EA runs on
CGUIPannel         m_GUIPannel;
CDatabaseService *m_DatabaseService = NULL;
//+------------------------------------------------------------------+
int OnInit()
  {
   // Build account key & open Account DB   
   string account_key =::AccountInfoString(ACCOUNT_COMPANY) + ::AccountInfoString(ACCOUNT_SERVER) + "_" + (string)::AccountInfoInteger(ACCOUNT_LOGIN);
   if(m_DatabaseService == NULL)   // a chart change keeps it (OnDeinit): its databases stay open (CDatabaseService::OnInitEvent, m_first_start)
      m_DatabaseService = new CDatabaseService("Database", "Accounts", account_key + ".sqlite3", account_key, EA_FILE_FOLDER);
   if(m_DatabaseService == NULL || !m_DatabaseService.OnInitEvent())
     {
      if(m_DatabaseService != NULL)
        {
         delete m_DatabaseService;
         m_DatabaseService = NULL;
        }
      return INIT_FAILED;
     }
   //--- Every model writes its own table, after the tables it depends on: timeframes, accounts, then symbols, then Setting_SymbolTF
   if(m_ChartObj==NULL)   // a chart change keeps it (OnDeinit): CChartObj::OnInitEvent reads the view of the new TF
      m_ChartObj=new CChartObj(::ChartID());
   // makes Setting_IndicatorTemplate and the table timeframes (all the TFs of MT5, which Setting_SymbolTF refers to)
    m_IndicatorTemplateManager.SetDatabaseService(m_DatabaseService);
    if(!m_IndicatorTemplateManager.OnInitEvent())
      return INIT_FAILED;   
    m_ChartObj.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);
    if(!m_ChartObj.OnInitEvent())
      return INIT_FAILED;    
   // m_AccountsCollection  
    m_AccountsCollection.SetDatabaseService(m_DatabaseService);
    if(!m_AccountsCollection.OnInitEvent()) return INIT_FAILED;
   // m_SymbolTFManager: the center, before m_SymbolsCollection (which reads the symbols from its RAM)
    m_SymbolTFManager.SetDatabaseService(m_DatabaseService);
    m_SymbolTFManager.OnInitEvent();
   // m_SymbolsCollection
    m_SymbolsCollection.SetSymbolTFManager(&m_SymbolTFManager);   // the center: every work with the database goes through it
    if(!m_SymbolsCollection.OnInitEvent())
      {
       ::Print(__FUNCTION__," > failed to OnInitEvent SymbolsCollection");
       return INIT_FAILED;
      }
   // m_BarInformationManager
    m_BarInformationManager.SetDatabaseService(m_DatabaseService);
    m_BarInformationManager.OnInitEvent();   // makes Setting_BarInformation and Setting_BarSetup, fills what every type of information is
   // m_StrategyManager
    m_StrategyManager.SetDatabaseService(m_DatabaseService);
    m_StrategyManager.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);   // the templates of its indicator slots: made when a strategy is ON
    m_StrategyManager.SetBarInformationManager(&m_BarInformationManager);
    m_StrategyManager.SetSymbolTFManager(&m_SymbolTFManager);   // 2026-11-30: the tf of a slot is a pair of Setting_SymbolTF: added when a strategy is ON, available follows
    m_StrategyManager.OnInitEvent();   // makes Setting_Strategy*, writes the catalog (CSetting_Profitunity ...), reads them to RAM
   // m_SyncManager
    m_SyncManager.SetDatabaseService(m_DatabaseService);
    m_SyncManager.OnInitEvent();   // makes Setting_Sync: the collections move their old table of progress there when they open the file of the account
   // m_HistoryCollection + m_MarketCollection
    m_HistoryCollection.OnInitEvent();   // RAM only (Change in V5: no table Orders)
   // m_TradeEventsCollection
    m_TradeEventsCollection.OnInitEvent();   // RAM only (Change in V5: no table TradeEvent)
    m_MarketCollection.RefreshMarket();     // the first call loads the list: no event
    m_HistoryCollection.RefreshHistory();   // the first call loads the past: no event
   // m_TradingControl (DoEasy CEngine::CollectionOnInit)
    m_TradingControl.OnInit(m_AccountsCollection.GetCurrentAccount(),&m_SymbolsCollection,&m_MarketCollection,&m_HistoryCollection,&m_TradeEventsCollection);
    m_TradingControl.SetDatabaseService(m_DatabaseService);
    m_TradingControl.OnInitEvent();   // makes TradingOrderDetail, puts the Bid / Ask of the deals of the history on RAM (after RefreshHistory)
    //Set EA Magic Number
     m_TradingControl.SetMagic((ulong)inpMagicNumber);
     m_TradingControl.SetAsyncEnabled(true);   // OrderSendAsync on Entry / Close so UI does not block on broker round-trip
     m_TradingControl.SetStrategyManager(&m_StrategyManager);   // New in V5: which strategy is ON in trading (STRATEGY_EVENT_ENTRY)
     m_TradingControl.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);   // New in V5: the base that gives the stop (StopLossTemplateId)
     m_TradingControl.SetIndicatorsCollection(&m_IndicatorsCollection);           // and its value on the pair
   // m_IndicatorsCollection (its series copy the buffers of MT5 on RAM, nothing in the database)
    m_IndicatorsCollection.SetSymbolTFManager(&m_SymbolTFManager);   // the pairs
    m_IndicatorsCollection.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);   // the templates
    if(!m_IndicatorsCollection.OnInitEvent())
      {
       ::Print(__FUNCTION__," > failed to OnInitEvent IndicatorsCollection");
       return INIT_FAILED;
      }
   // m_BarTimeSeriesCollection
    m_BarTimeSeriesCollection.SetSyncManager(&m_SyncManager);
    m_BarTimeSeriesCollection.SetSymbolTFManager(&m_SymbolTFManager);   // the pairs the library keeps up to date after OnInit
    m_BarTimeSeriesCollection.SetBarInformationManager(&m_BarInformationManager);   // the parameters of the types it finds
    if(!m_BarTimeSeriesCollection.OnInitEvent())   // a series for every pair of Setting_SymbolTF
      {
        ::Print(__FUNCTION__," > failed to OnInitEvent BarTimeSeriesCollection");
        return INIT_FAILED;
       }
   // m_GraphElementsCollection
    m_GraphElementsCollection.OnInitEvent();   // the layer is made before the panel windows, so they stack above it
   // m_SignalsCollection
    m_SignalsCollection.SetBarTimeSeriesCollection(&m_BarTimeSeriesCollection);   // the bars the signals are found on
    m_SignalsCollection.SetSyncManager(&m_SyncManager);
    m_SignalsCollection.SetSymbolTFManager(&m_SymbolTFManager);   // the pairs the library keeps up to date after OnInit
    m_SignalsCollection.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);   // the templates whose signals it finds
    m_SignalsCollection.SetIndicatorsCollection(&m_IndicatorsCollection);   // the indicator of a template on a pair: its values in RAM (the new bars are judged on them)
    m_SignalsCollection.SetStrategyManager(&m_StrategyManager);   // 2026-12-01: no strategy ON, no signal is judged live (a click of the panel waits for nothing)
    m_SignalsCollection.OnInitEvent();   // a series for every template on every pair
   // m_StrategyCollection
    m_StrategyCollection.SetBarTimeSeriesCollection(&m_BarTimeSeriesCollection);
    m_StrategyCollection.SetSyncManager(&m_SyncManager);
    m_StrategyCollection.SetSymbolTFManager(&m_SymbolTFManager);
    m_StrategyCollection.SetStrategyManager(&m_StrategyManager);   // the strategies, the table StrategyCollection
    m_StrategyCollection.SetIndicatorsCollection(&m_IndicatorsCollection);
    m_StrategyCollection.SetSignalsCollection(&m_SignalsCollection);   // New in V5: the basic signal of a slot (rule "signal": AO of Profitunity)   // the values of the slots on RAM: the new bars are judged on them
    m_StrategyCollection.OnInitEvent();   // a series for every strategy on every pair
   // m_PythonBridge
    m_PythonBridge.SetDatabaseService(m_DatabaseService);
    m_PythonBridge.SetKronosForecastCollection(&m_KronosForecastCollection);   // the lines of the forecast of the chart pair go to it
    m_PythonBridge.SetSymbolTFManager(&m_SymbolTFManager);   // the pairs told to server.py (watch), the names of the table timeframes
    m_PythonBridge.SetBarTimeSeriesCollection(&m_BarTimeSeriesCollection);   // the rows Python found on the bars go to it, it tells them
    m_PythonBridge.SetSignalsCollection(&m_SignalsCollection);   // the rows of the signals of the templates go to it, it tells them
    m_PythonBridge.SetStrategyCollection(&m_StrategyCollection);   // the entries and exits of the strategies go to it, it tells them
    m_PythonBridge.OnInitEvent();   // after every table is made: Python starts when it finds none running
   // m_BarMarkerCollection
    m_BarMarkerCollection.SetChartObj(m_ChartObj);
    m_BarMarkerCollection.SetGraphElementsCollection(&m_GraphElementsCollection);
    m_BarMarkerCollection.SetBarTimeSeriesCollection(&m_BarTimeSeriesCollection);
    m_BarMarkerCollection.SetSignalsCollection(&m_SignalsCollection);
    m_BarMarkerCollection.SetSymbolTFManager(&m_SymbolTFManager);
    m_BarMarkerCollection.SetBarInformationManager(&m_BarInformationManager);   // given to the markers: they decide what they show
    m_BarMarkerCollection.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);
    m_BarMarkerCollection.SetStrategyCollection(&m_StrategyCollection);   // the entries of the strategies
    m_BarMarkerCollection.SetStrategyManager(&m_StrategyManager);         // show_on_chart of each strategy
   // m_GUIPannel
    m_GUIPannel.SetSymbolsCollection(&m_SymbolsCollection);
    m_GUIPannel.SetHistoryCollection(&m_HistoryCollection);   // the tables of the Trade Manage window are read through it
    m_GUIPannel.SetTradingControl(&m_TradingControl);   // the changes of the SL / TP of a position (Order detail)
    m_GUIPannel.SetAccountsCollection(&m_AccountsCollection);   // the balance of the status bar, the profit of the caption
    m_GUIPannel.SetMarketCollection(&m_MarketCollection);   // the numbers of the positions on the caption
    m_GUIPannel.SetChartObj(m_ChartObj);   // New in V5: the width of the chart it keeps (the tooltip of a Trading Action), the chart is not asked
    m_GUIPannel.SetSymbolTFManager(&m_SymbolTFManager);
    m_GUIPannel.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);
    m_GUIPannel.SetBarInformationManager(&m_BarInformationManager);
    m_GUIPannel.SetStrategyManager(&m_StrategyManager);   // the strategies of the Strategy tab
    m_GUIPannel.SetBarMarkerCollection(&m_BarMarkerCollection);   // the popup of a candle reads what was found on it (RAM)
    m_GUIPannel.SetGraphElementsCollection(&m_GraphElementsCollection);   // and lights the box of the candle on its marker
    if(!m_GUIPannel.OnInit(_UninitReason))
        return(INIT_FAILED);
   ::EventSetMillisecondTimer(EA_TIMER_MS);
   DispatchBusEvents();   // V5: the events the children sent in OnInit
   return(INIT_SUCCEEDED);
  }
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
   ::EventKillTimer();
   //--- Every reason: the markers and the box on the candle go (a chart change: the new TF has other candles, its first CHARTEVENT_CHART_CHANGE draws them).
   //--- Each child looks at the reason itself
   m_BarMarkerCollection.DeleteMarkers();
   m_KronosForecastCollection.DeleteBars();   // a chart change: the forecast of the new pair comes when it is watched (OnInit)
   m_BarTimeSeriesCollection.OnDeinitEvent(reason);   // a chart change: the rows read for the view of the old TF go (read again when it comes back)
   m_SignalsCollection.OnDeinitEvent(reason);
   m_StrategyCollection.OnDeinitEvent(reason);
   m_PythonBridge.OnDeinitEvent(reason);   // the EA is closed: the row of Python is cleared, Python stops with its workers
   m_TradingControl.OnDeinitEvent(reason);   // the keys of Setting_Risk changed on RAM, the lifecycle of the baskets still open (TradingOrderDetail)
   m_GUIPannel.OnDeinit(reason);
   //--- A chart change (or new inputs): the EA starts again at once with the same account. Every object stays, RAM keeps what was judged
   if(reason==REASON_CHARTCHANGE || reason==REASON_PARAMETERS)
      return;
   //--- V5 Calculation Rule: only Python saves to DB, the library judges on RAM only: nothing waits to be written
   if(m_ChartObj!=NULL)
     {
      delete m_ChartObj;
      m_ChartObj=NULL;
     }
   m_AccountsCollection.UpdateDataToDB();   // while m_DatabaseService is still alive
   if(m_DatabaseService != NULL)
    {
     delete m_DatabaseService;
     m_DatabaseService = NULL;
    }
  }
//+------------------------------------------------------------------+
void OnTick()
  {
   if(m_ChartObj!=NULL && !m_ChartObj.IsAvailable())   // the chart is changing
      return;
   //--- The clock event of the program: the objects that own data take their own tick (CSymbolsCollection refreshes the chart symbol; its series follow)
   if(!::MQLInfoInteger(MQL_TESTER))
      CBaseObj::EventSend((ushort)SYSTEM_EVENT_TICK,(long)::GetTickCount64(),0.0,::Symbol());
   else
     {
      //--- The tester has no OnChartEvent (as the DoEasy EAs): the objects are asked here; the signals and the strategies follow the ticks
      CAccount *account=m_AccountsCollection.GetCurrentAccount();
      if(account!=NULL)
         account.RefreshMoney();
      CSymbol *symbol=m_SymbolsCollection.GetSymbolObjByName(::Symbol());
      if(symbol!=NULL)
         symbol.RefreshTick();
      m_BarTimeSeriesCollection.RefreshSeries();
      m_SignalsCollection.RefreshSeries();
      m_StrategyCollection.RefreshSeries();
     }
   DispatchBusEvents();
  }
//+------------------------------------------------------------------+
void OnTimer()
  {
   if(m_ChartObj!=NULL && !m_ChartObj.IsAvailable())   // the chart is changing
      return;
   //--- The clock event of the program: every object that owns data takes its own step and fires its own changes
   //--- (the Market Watch check, the panel, the layer, the pending requests, the other series, the waiting pairs, Python, the money of the account)
   CBaseObj::EventSend((ushort)SYSTEM_EVENT_TIMER,(long)::GetTickCount64(),0.0,::Symbol());
   DispatchBusEvents();
  }
//+------------------------------------------------------------------+
void OnTrade()
  {
   if(m_ChartObj!=NULL && !m_ChartObj.IsAvailable())   // the chart is changing
     {
      return;
     }
   //--- The clock event of the program: the market and the account own their data, they read the terminal again and fire their changes
   CBaseObj::EventSend((ushort)SYSTEM_EVENT_TRADE,(long)::GetTickCount64(),0.0,::Symbol());
   DispatchBusEvents();
   CArrayObj *list_changes=m_MarketCollection.GetListChanges();
   if(m_HistoryCollection.IsEvent() || m_MarketCollection.IsEvent() || (list_changes!=NULL && list_changes.Total()>0))
     {
      m_TradeEventsCollection.Refresh(m_HistoryCollection.GetList(),m_MarketCollection.GetList(),list_changes,m_MarketCollection.GetListControl(),m_HistoryCollection.IsEvent(),
                                      m_MarketCollection.IsEvent(),m_HistoryCollection.NewOrders(),m_MarketCollection.NewPendingOrders(),m_MarketCollection.NewPositions(),
                                      m_HistoryCollection.NewDeals(),m_MarketCollection.ChangedVolumeValue(),m_HistoryCollection.GetNewDealsList());
      m_HistoryCollection.ConsumeEvents();
     }
   m_GUIPannel.OnTradeEvent();
   DispatchBusEvents();   // the events of the trade (were lost on the chart in OnTrade: EventChartCustom error 4104)
   CAccount *account=m_AccountsCollection.GetCurrentAccount();
  }
//+------------------------------------------------------------------+
void OnTradeTransaction(const MqlTradeTransaction &trans,const MqlTradeRequest &request,const MqlTradeResult &result)
  {
   m_TradingControl.OnTradeTransaction(trans,request,result);
   m_GUIPannel.OnTradeTransaction(trans);
   //--- Event-driven history (O(1) HistoryOrderSelect/HistoryDealSelect, no full HistorySelect in OnTrade);
   //--- MT5 queues OnTradeTransaction and never drops it, so a new deal/historical order refreshes market + trade events immediately
   if(m_HistoryCollection.OnTradeTransaction(trans))
      OnTrade();
  }
//+------------------------------------------------------------------+
void OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   if(m_ChartObj!=NULL && !m_ChartObj.IsAvailable())   // the chart is changing
      return;
   m_SyncManager.SetPythonLive(m_PythonBridge.IsLive());   // 2026-12-04: the strategies are judged by Python while it is connected
   DispatchEvent(id,lparam,dparam,sparam);
   DispatchBusEvents();
  }
//+------------------------------------------------------------------+
//| (is CNewTickObj to be an exception, as the Indicator? Event.md).  |
//| Each custom event (by its name): how many, its time, and the time |
//| of each child on it. The time of the debug itself is not given    |
//+------------------------------------------------------------------+
//--- The name of an event of EventDefines.mqh: the groups follow each other (*_NEXT_CODE), the trade events are below EVENTS_START_CODE
//+------------------------------------------------------------------+
//| New in V5: the bus of the EA. The children send their events with |
//| CBaseObj::EventSend (a queue in the program, not the chart): the |
//| EA (the parent) takes them in order at the end of each handler    |
//| and gives each to every child, as an event of the chart           |
//+------------------------------------------------------------------+
void DispatchBusEvents(void)
  {
   ushort id;
   long lparam;
   double dparam;
   string sparam;
   while((m_ChartObj==NULL || m_ChartObj.IsAvailable()) && CBaseObj::EventNext(id,lparam,dparam,sparam))
     {
      const ulong debug_click_t0=::GetMicrosecondCount();   // MY DEBUG: a click of a CButton, how long the EA takes to handle it
      DispatchEvent(CHARTEVENT_CUSTOM+id,lparam,dparam,sparam);   // an event a child sends while it handles one goes at the end of the queue: taken here too
      if(id==CLICK_EVENT_BUTTON)   // MY DEBUG
         ::Print("MY DEBUG CLICK_EVENT_BUTTON \"",sparam,"\" handled in ",(::GetMicrosecondCount()-debug_click_t0)/1000.0," ms, at ",::TimeToString(::TimeLocal(),TIME_SECONDS));   // MY DEBUG
     }
   //--- New 2026-11-26: the markers the events of this drain asked are drawn once (14 events at a new bar: was one SyncMarkers each)
   m_BarMarkerCollection.SyncPending();
   m_GUIPannel.SyncPending();   // 2026-11-30: the pairs added / deleted in this drain: the GUI rebuilt once (3 pairs of a strategy ON: was 3 × 4 s)
   m_PythonBridge.OnEvent();   // 2026-12-01: after the drain, so a click of the panel (TRADE_SETUP_EVENT_SEND) is dispatched before Python is polled; its rows go at the next drain (16 ms)
  }
//+------------------------------------------------------------------+
//| An event of the chart or of the bus to every child               |
//+------------------------------------------------------------------+
void DispatchEvent(const int id,const long lparam,const double dparam,const string sparam)
  {
   if(m_ChartObj!=NULL)
      m_ChartObj.OnChartEvent(id,lparam,dparam,sparam);   // the chart changed: its indicators are compared; the terminal made the objects of a trade: the panel goes back on top
   m_SymbolsCollection.OnChartEvent(id,lparam,dparam,sparam);   // the clock events: the Market Watch check (timer), the tick of the chart symbol (tick)
   m_MarketCollection.OnChartEvent(id,lparam,dparam,sparam);   // the clock events: a trade makes the market read the terminal again
   m_AccountsCollection.OnChartEvent(id,lparam,dparam,sparam);   // a term of the account changed: its row of the table accounts
   m_StrategyManager.OnChartEvent(id,lparam,dparam,sparam);   // New in V5: a template came or went, a slot changed: available of the strategies it touches
   m_SyncManager.OnChartEvent(id,lparam,dparam,sparam);   // Python wrote more marks: RAM first, the collections read it next; a parameter changed: its marks go
   m_PythonBridge.OnChartEvent(id,lparam,dparam,sparam);   // a template or a pair came or went: Python calculates its history at once
   m_GUIPannel.OnChartEvent(id,lparam,dparam,sparam);
   m_TradingControl.OnChartEvent(id,lparam,dparam,sparam);   // the panel asked to close every position (emergency)
   m_GraphElementsCollection.OnChartEvent(id,lparam,dparam,sparam);   // the layer follows the chart, the markers hear the mouse
   //--- V2 CSignalsCollection: DeleteSignal BEFORE the indicator: the judge of a CSignal holds its CIndicatorDE (1-1), so a pair or a template deleted: the signals go
   //--- first; added: the indicators are made first, then their signals
   const bool deleted=(id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_DELETE || id==CHARTEVENT_CUSTOM+INDICATOR_TEMPLATE_MANAGER_EVENT_DELETE);
   if(deleted)
      m_SignalsCollection.OnChartEvent(id,lparam,dparam,sparam);
   m_IndicatorsCollection.OnChartEvent(id,lparam,dparam,sparam);   // a pair or a template added or deleted: its indicators are made or go
   m_BarTimeSeriesCollection.OnChartEvent(id,lparam,dparam,sparam);   // a parameter of a type changed: its rows on RAM go
   if(!deleted)
      m_SignalsCollection.OnChartEvent(id,lparam,dparam,sparam);   // a template or a pair added: their signals are made on the indicators; a new bar: its signals are judged
   m_StrategyCollection.OnChartEvent(id,lparam,dparam,sparam);  // a new bar: its strategies are judged, before the markers: the rows are on RAM when they are drawn
   m_BarMarkerCollection.OnChartEvent(id,lparam,dparam,sparam);   //--- A pair picked in the panel: the manager moves the chart itself
   m_KronosForecastCollection.OnChartEvent(id,lparam,dparam,sparam);   // a new bar of the chart pair: the bars foretold it reached go
   m_SymbolTFManager.OnChartEvent(id,lparam,dparam,sparam,m_ChartObj);
  }
