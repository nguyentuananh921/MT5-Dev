//+------------------------------------------------------------------+
//| StrategyDualPath.mq5                                             |
//| EA V6 SQLLite without GUI, trade or chart objects: the same      |
//| collections and init order, to time the EA's judge of a new bar |
//| next to the Python rows of the same bar.                         |
//+------------------------------------------------------------------+
#property strict
#include "..\..\Library\Collections\Settings\SymbolTFManager.mqh"
#include "..\..\Library\Collections\Settings\IndicatorTemplateManager.mqh"
#include "..\..\Library\Collections\Settings\BarInformationManager.mqh"
#include "..\..\Library\Collections\Settings\StrategyManager.mqh"
#include "..\..\Library\Collections\Settings\SyncManager.mqh"
#include "..\..\Library\Collections\IndicatorsCollection.mqh"
#include "..\..\Library\Collections\BarTimeSeriesCollection.mqh"
#include "..\..\Library\Collections\SignalsCollection.mqh"
#include "..\..\Library\Collections\StrategyCollection.mqh"
#include "..\..\Library\Collections\KronosForecastCollection.mqh"
#include "..\..\Library\Services\DELib\PythonBridge.mqh"

input string InpProgram = "EA V6 SQLLite";   // the EA whose Database this reads (MQL5\Files\<program>\Database)

CSymbolTFManager          m_SymbolTFManager;
CIndicatorTemplateManager m_IndicatorTemplateManager;
CBarInformationManager    m_BarInformationManager;
CStrategyManager          m_StrategyManager;
CSyncManager              m_SyncManager;
CIndicatorsCollection     m_IndicatorsCollection;
CBarTimeSeriesCollection  m_BarTimeSeriesCollection;
CSignalsCollection        m_SignalsCollection;
CStrategyCollection       m_StrategyCollection;
CKronosForecastCollection m_KronosForecastCollection;
CPythonBridge            m_PythonBridge;
CDatabaseService         *m_DatabaseService=NULL;
datetime                  g_last_bar=0;

//+------------------------------------------------------------------+
int OnInit()
  {
   const string account_key=::AccountInfoString(ACCOUNT_COMPANY)+::AccountInfoString(ACCOUNT_SERVER)+"_"+(string)::AccountInfoInteger(ACCOUNT_LOGIN);
   //--- hardcoded to the EA V6 database (Test: the name is not taken from this program's folder)
   m_DatabaseService=new CDatabaseService("Database","Accounts",account_key+".sqlite3",account_key,InpProgram+"\\File",InpProgram+"\\Database","EA V6 SQLLite_Common.sqlite3");
   if(m_DatabaseService==NULL || !m_DatabaseService.OnInitEvent())
      return INIT_FAILED;
   //--- the order of the EA's OnInit (no chart, GUI, trade, history or market)
   m_SymbolTFManager.SetDatabaseService(m_DatabaseService);
   m_SymbolTFManager.OnInitEvent();
   m_IndicatorTemplateManager.SetDatabaseService(m_DatabaseService);
   m_IndicatorTemplateManager.OnInitEvent();
   m_BarInformationManager.SetDatabaseService(m_DatabaseService);
   m_BarInformationManager.OnInitEvent();
   m_StrategyManager.SetDatabaseService(m_DatabaseService);
   m_StrategyManager.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);
   m_StrategyManager.SetBarInformationManager(&m_BarInformationManager);
   m_StrategyManager.SetSymbolTFManager(&m_SymbolTFManager);
   m_StrategyManager.OnInitEvent();
   m_SyncManager.SetDatabaseService(m_DatabaseService);
   m_SyncManager.OnInitEvent();
   m_IndicatorsCollection.SetSymbolTFManager(&m_SymbolTFManager);
   m_IndicatorsCollection.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);
   if(!m_IndicatorsCollection.OnInitEvent())
      return INIT_FAILED;
   m_BarTimeSeriesCollection.SetSyncManager(&m_SyncManager);
   m_BarTimeSeriesCollection.SetSymbolTFManager(&m_SymbolTFManager);
   m_BarTimeSeriesCollection.SetBarInformationManager(&m_BarInformationManager);
   if(!m_BarTimeSeriesCollection.OnInitEvent())
      return INIT_FAILED;
   m_SignalsCollection.SetBarTimeSeriesCollection(&m_BarTimeSeriesCollection);
   m_SignalsCollection.SetSyncManager(&m_SyncManager);
   m_SignalsCollection.SetSymbolTFManager(&m_SymbolTFManager);
   m_SignalsCollection.SetIndicatorTemplateManager(&m_IndicatorTemplateManager);
   m_SignalsCollection.SetIndicatorsCollection(&m_IndicatorsCollection);
   m_SignalsCollection.SetStrategyManager(&m_StrategyManager);
   m_SignalsCollection.OnInitEvent();
   m_StrategyCollection.SetBarTimeSeriesCollection(&m_BarTimeSeriesCollection);
   m_StrategyCollection.SetSyncManager(&m_SyncManager);
   m_StrategyCollection.SetSymbolTFManager(&m_SymbolTFManager);
   m_StrategyCollection.SetStrategyManager(&m_StrategyManager);
   m_StrategyCollection.SetIndicatorsCollection(&m_IndicatorsCollection);
   m_StrategyCollection.SetSignalsCollection(&m_SignalsCollection);
   m_StrategyCollection.OnInitEvent();
   //--- Python starts itself here, as the EA's CPythonBridge (after every table is made)
   m_PythonBridge.SetDatabaseService(m_DatabaseService);
   m_PythonBridge.SetKronosForecastCollection(&m_KronosForecastCollection);
   m_PythonBridge.SetSymbolTFManager(&m_SymbolTFManager);
   m_PythonBridge.SetBarTimeSeriesCollection(&m_BarTimeSeriesCollection);
   m_PythonBridge.SetSignalsCollection(&m_SignalsCollection);
   m_PythonBridge.SetStrategyCollection(&m_StrategyCollection);
   m_PythonBridge.OnInitEvent();
   g_last_bar=::iTime(::Symbol(),(ENUM_TIMEFRAMES)::Period(),0);
   ::Print("StrategyDualPath started on ",::Symbol()," ",::EnumToString((ENUM_TIMEFRAMES)::Period())," (collections loaded once, no GUI)");
   return INIT_SUCCEEDED;
  }

//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
   if(m_DatabaseService!=NULL)
     {
      delete m_DatabaseService;
      m_DatabaseService=NULL;
     }
  }

//--- the computer's clock (local time, ms from GetTickCount64): the same clock as the Python timing lines
string ClockFromMs(const ulong total_ms)
  {
   return TimeToString((datetime)(total_ms/1000),TIME_SECONDS)+"."+StringFormat("%03d",(int)(total_ms%1000));
  }

//--- rows stored on RAM by every series of the collection (HistoryTotal, public)
int RowsTotal(void)
  {
   int total=0;
   CArrayObj *list=m_StrategyCollection.GetList();
   for(int i=0;i<list.Total();i++)
     {
      CStrategyBase *series=list.At(i);
      if(series!=NULL)
         total+=series.HistoryTotal();
     }
   return total;
  }

//+------------------------------------------------------------------+
void OnTick()
  {
   const datetime bar=::iTime(::Symbol(),(ENUM_TIMEFRAMES)::Period(),0);
   if(bar==g_last_bar)
      return;
   g_last_bar=bar;
   //--- the EA's judge of the new bar: the same refresh the tester path calls on every tick
   m_BarTimeSeriesCollection.RefreshSeries();
   m_SignalsCollection.RefreshSeries();
   //--- all strategies of the collection judged together by RefreshSeries (public; the tester path of the EA)
   const ulong start_total=(ulong)TimeLocal()*1000+::GetTickCount64()%1000;   // the computer's clock in ms: when the new bar was seen
   ::Print("EA Start: ",ClockFromMs(start_total));
   const ulong us=::GetMicrosecondCount();
   const int before=RowsTotal();
   m_StrategyCollection.RefreshSeries();
   const int moves=RowsTotal()-before;   // rows the EA stored for this bar (all series)
   const ulong judge_us=::GetMicrosecondCount()-us;
   ::Print("EA Finish: ",ClockFromMs(start_total+judge_us/1000)," judged ",m_StrategyCollection.GetList().Total()," series in ",judge_us/1000.0," ms, moves ",moves);
  }
//+------------------------------------------------------------------+
