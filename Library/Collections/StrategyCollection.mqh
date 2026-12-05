//+------------------------------------------------------------------+
//|                                           StrategyCollection.mqh |
//|                                     Copyright 2026, Anhnt        |
//| The results of the strategies, as CSignalsCollection for the     |
//| templates: a CStrategyBase for each strategy on each symbol of   |
//| Setting_SymbolTF: its rows of StrategyCollection read from DB    |
//| once (Python writes them), then each new bar judged on RAM by    |
//| the rule of the strategy (UseCases\Strategies). New in V5        |
//| Change 2026-11-29 (Concepts.md, TF của Slot: a strategy has no   |
//| tf): one series a symbol (was a pair). The tf of its rows is     |
//| JudgedTimeframe (a slot on the Default: the chart Period, as the |
//| example "chart M1, Slot 1 H1, the others Default (M1)")          |
//+------------------------------------------------------------------+
#ifndef __STRATEGYCOLLECTION_MQH__
#define __STRATEGYCOLLECTION_MQH__
 #include "..\Entities\Defines\EventDefines.mqh"
 #include "..\Entities\Strategies\StrategyBase.mqh"
 #include "BarTimeSeriesCollection.mqh"
 #include "Settings\SyncManager.mqh"
 #include "Settings\SymbolTFManager.mqh"
 #include "Settings\StrategyManager.mqh"
 #include "IndicatorsCollection.mqh"
 #include "SignalsCollection.mqh"   // New in V5: the basic signal of a slot (rule "signal")
 #include "PendingPairs.mqh"
 #include "StrategyPairSlots.mqh"
 #include "..\UseCases\Strategies\StrategyEngine.mqh"   // Change in V5: one engine for every strategy (was StrategyProfitunity.mqh)
#ifndef CSTRATEGYCOLLECTION_MQH_DECLARATION
#define CSTRATEGYCOLLECTION_MQH_DECLARATION
 class CStrategyCollection : public CBaseObj
  {
   private:
    CBarTimeSeriesCollection *m_BarTimeSeriesCollection;   // the EA holds it: the bars of a pair (the rows of them are read)
    CSymbolTFManager         *m_SymbolTFManager;           // the EA holds it: the pairs the library keeps (Setting_SymbolTF)
    CSyncManager             *m_SyncManager;               // the EA holds it: Python wrote its part
    CStrategyManager         *m_StrategyManager;           // the EA holds it: the strategies, the table StrategyCollection
    CIndicatorsCollection    *m_IndicatorsCollection;      // the EA holds it: the indicator of a slot on a pair, its values on RAM (the new bars are judged on them)
    CSignalsCollection       *m_SignalsCollection;         // New in V5: the EA holds it: the basic signal of a slot (rule "signal"), judged there before
    
    CArrayObj                 m_list;                      // the strategies on the pairs (CStrategyBase, owned)
    CPendingPairs             m_pending;                   // New in V5: the pairs whose new bar is not judged yet (RetryPending)
    //CStrategyEngine           m_engine;                    // New in V5: the events of the conditions of any strategy combined (Concept.md)
    CStrategyEngine           m_strategyengine;            // New in V5: the events of the conditions of any strategy combined (Concept.md)
    CStrategyPairSlots        m_slots;                     // New in V5: the slots of the strategy on the pair judged now, as the engine reads them
   //--- At a new closed bar of the tf of the strategy (isNewBar of a source EA): its slots refreshed, the engine gives the moves,
   //--- each move stored and told (CStrategyBase::StoreRow). WRONG_VALUE: the values are not on RAM yet, the pair waits (RetryPending)
    int               Calculate(CStrategyBase *series);
   //--- 2026-11-29: a strategy on bar 0 (CStrategySetting::Bar0, as a source EA in OnTick): judged at each tick of its symbol on bar 0; an entry is the tick its
   //--- conditions start to hold, at the time of the tick: on RAM and told (Trading); the HistoryPythonTickWorker saves the same rows. (1) a series, (2) every one of a symbol
    int               CalculateTick(CStrategyBase *series);
    void              JudgeTick(const string symbol);
   //--- New in V5: every strategy of a pair judged. False: one is not ready (or Python writes): the pair waits
    bool              JudgePair(const string symbol,const ENUM_TIMEFRAMES timeframe);
    int               FindIndex(const long strategy_id,const string symbol);
    CStrategyBase    *GetOrCreateSeries(const long strategy_id,const string symbol);
   //--- 2026-11-29: the tf of the rows of a series on RAM (JudgedTimeframe on the chart Period)
    ENUM_TIMEFRAMES   RowsTimeframe(CStrategyBase *series) const { return this.JudgedTimeframe(series.StrategyId(),::Period()); }
   //--- Every strategy on a symbol; the series of a symbol go when it has no pair left in Setting_SymbolTF
    void              CreateSeries(const string symbol);
    void              DeleteSeries(const string symbol);
   //--- The rows of a series (1) on the bars of its tf on RAM, (2) from_time to to_time, go to RAM next to what is there. Returns the rows added (WRONG_VALUE: not read)
    int               ReadDataFromDB(CStrategyBase *series);
    int               ReadRowsFromDB(CStrategyBase *series,const datetime from_time,const datetime to_time);
   public:
   //--- 2026-11-29: the tf a strategy is judged on (its series that the chart draws and the trading takes): CStrategySetting::EventTimeframe, else the
   //--- current Period. One place for Calculate and CBarMarkerCollection
    ENUM_TIMEFRAMES   JudgedTimeframe(const long strategy_id,const ENUM_TIMEFRAMES current) const;
    void              SetBarTimeSeriesCollection(CBarTimeSeriesCollection *collection) { this.m_BarTimeSeriesCollection=collection; }
    void              SetSymbolTFManager(CSymbolTFManager *manager)                   { this.m_SymbolTFManager=manager; }
    void              SetSyncManager(CSyncManager *manager)                           { this.m_SyncManager=manager; }
    void              SetStrategyManager(CStrategyManager *manager)                   { this.m_StrategyManager=manager; }
    void              SetIndicatorsCollection(CIndicatorsCollection *collection)      { this.m_IndicatorsCollection=collection; }
    void              SetSignalsCollection(CSignalsCollection *collection)            { this.m_SignalsCollection=collection; }
   //--- A strategy on a symbol (NULL: none): a row of Python goes to it (CStrategyBase::StoreRow) when its tf is RowsTimeframe
    CStrategyBase    *GetSeries(const long strategy_id,const string symbol);
   //--- The strategies on the pairs: their rows on RAM are read by the views (CBarMarkerCollection)
    CArrayObj        *GetList(void)                                                    { return &this.m_list; }
   //--- Lifecycle: a series for every strategy on every pair (the rows come after Python: PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE)
    bool              OnInitEvent(void);
   //--- A chart change (REASON_CHARTCHANGE): RAM keeps the rows of the bars of each series of the pairs only
    void              OnDeinitEvent(const int reason);
   //--- Python wrote its part (PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE), a pair was added or deleted
    bool              OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam);
   //--- Change in V5 (as CSignalsCollection): judged at SERIES_EVENTS_NEW_BAR (OnChartEvent), nothing is asked while nothing is new.
   //--- (1) every symbol: the tester only (no OnChartEvent there); (2) OnTimer: the pairs that wait, a symbol that rests is skipped
    void              RefreshSeries(void);
    void              RetryPending(void);
   //--- The rows of the bars of every series go to RAM
    bool              ReadDataFromDB(void);
   //--- The rows of a series from_time to to_time go to RAM next to what is there (CBarMarkerCollection asks it, after Python). Returns the rows added (WRONG_VALUE: not read)
    int               ReadDataFromDB(CStrategyBase *series,const datetime from_time,const datetime to_time);
                      CStrategyCollection(void) : m_BarTimeSeriesCollection(NULL),m_SymbolTFManager(NULL),m_SyncManager(NULL),m_StrategyManager(NULL),m_IndicatorsCollection(NULL),m_SignalsCollection(NULL)
                                                  { this.m_object_type=COLLECTION_STRATEGY_ID; }
                     ~CStrategyCollection(void) {}
  };
#endif // CSTRATEGYCOLLECTION_MQH_DECLARATION
#ifndef CSTRATEGYCOLLECTION_MQH_IMPLEMENTATION
#define CSTRATEGYCOLLECTION_MQH_IMPLEMENTATION
 bool CStrategyCollection::OnInitEvent(void)
  {
   if(this.m_SymbolTFManager==NULL || this.m_StrategyManager==NULL)
      return false;
   string symbols[];
   ENUM_TIMEFRAMES timeframes[];
   int pairs=this.m_SymbolTFManager.Read_RAM(symbols,timeframes);
   for(int i=0;i<pairs;i++)
      this.CreateSeries(symbols[i]);
   //--- 2026-11-29: a chart change emptied the series of a strategy with a slot on the Default (OnDeinitEvent): the rows of the new chart Period
   if(this.m_SyncManager!=NULL && this.m_SyncManager.IsPythonDone())
      this.ReadDataFromDB();
   return true;
  }
 void CStrategyCollection::OnDeinitEvent(const int reason)
  {
   if(reason!=REASON_CHARTCHANGE || this.m_BarTimeSeriesCollection==NULL || this.m_StrategyManager==NULL)
      return;
   for(int i=0;i<this.m_list.Total();i++)
     {
      CStrategyBase *series=this.m_list.At(i);
      CStrategySetting *strategy=(series!=NULL ? this.m_StrategyManager.Read_RAM(series.StrategyId()) : NULL);
      if(strategy==NULL)
         continue;
      //--- Change 2026-11-29: a slot on the Default: its rows are the ones of the chart Period, another one now (OnInitEvent reads them)
      if(strategy.EventTimeframe()==PERIOD_CURRENT)
        {
         series.Clear();
         continue;
        }
      CBarSeriesDE *bars=this.m_BarTimeSeriesCollection.GetSeries(series.Symbol(),this.RowsTimeframe(series));
      CBar *oldest=(bars!=NULL && bars.GetList().Total()>0 ? bars.GetList().At(0) : NULL);
      if(oldest!=NULL)
         series.DeleteRows(oldest.Time());
     }
  }
 int CStrategyCollection::FindIndex(const long strategy_id,const string symbol)
  {
   for(int i=0;i<this.m_list.Total();i++)
     {
      CStrategyBase *series=this.m_list.At(i);
      if(series!=NULL && series.StrategyId()==strategy_id && series.Symbol()==symbol)
         return i;
     }
   return -1;
  }
 CStrategyBase *CStrategyCollection::GetOrCreateSeries(const long strategy_id,const string symbol)
  {
   int index=this.FindIndex(strategy_id,symbol);
   if(index>=0)
      return this.m_list.At(index);
   CStrategyBase *series=new CStrategyBase();
   if(series==NULL)
      return NULL;
   series.SetKey(strategy_id,symbol);
   if(!this.m_list.Add(series))
     {
      delete series;
      return NULL;
     }
   return series;
  }
 CStrategyBase *CStrategyCollection::GetSeries(const long strategy_id,const string symbol)
  {
   const int index=this.FindIndex(strategy_id,symbol);
   return (index>=0 ? this.m_list.At(index) : NULL);
  }
 void CStrategyCollection::CreateSeries(const string symbol)
  {
   long ids[];
   int total=this.m_StrategyManager.Read_RAM(ids);
   for(int s=0;s<total;s++)
      this.GetOrCreateSeries(ids[s],symbol);
  }
 void CStrategyCollection::DeleteSeries(const string symbol)
  {
   ENUM_TIMEFRAMES tfs[];
   if(this.m_SymbolTFManager!=NULL && this.m_SymbolTFManager.Read_RAM(symbol,tfs)>0)
      return;   // the symbol has another pair: its series stay
   for(int i=this.m_list.Total()-1;i>=0;i--)
     {
      CStrategyBase *series=this.m_list.At(i);
      if(series!=NULL && series.Symbol()==symbol)
         this.m_list.Delete(i);
     }
  }
 bool CStrategyCollection::ReadDataFromDB(void)
  {
   bool done=true;
   int loaded=0;
   for(int i=0;i<this.m_list.Total();i++)
     {
      const int rows=this.ReadDataFromDB((CStrategyBase *)this.m_list.At(i));
      done=(rows>=0 && done);
      loaded+=(rows>0 ? rows : 0);
     }
   ::Print("Complete ",__FUNCTION__," > ",loaded," rows of StrategyCollection read for the ",this.m_list.Total()," series (strategy, symbol), chart Period ",::EnumToString(::Period()));
   return done;
  }
 int CStrategyCollection::ReadDataFromDB(CStrategyBase *series)
  {
   if(series==NULL || this.m_BarTimeSeriesCollection==NULL)
      return WRONG_VALUE;
   CBarSeriesDE *bars=this.m_BarTimeSeriesCollection.GetSeries(series.Symbol(),this.RowsTimeframe(series));
   CArrayObj *list_bars=(bars!=NULL ? bars.GetList() : NULL);
   if(list_bars==NULL || list_bars.Total()==0)
      return 0;   // the tf of its rows is not a pair of Setting_SymbolTF (Concepts.md, TF của Slot: it has to be)
   CBar *oldest=list_bars.At(0);
   CBar *newest=list_bars.At(list_bars.Total()-1);
   if(oldest==NULL || newest==NULL)
      return WRONG_VALUE;
   series.DeleteRows(newest.Time()+1);   // every row is read again
   return this.ReadRowsFromDB(series,oldest.Time(),(datetime)((long)newest.Time()+::PeriodSeconds(this.RowsTimeframe(series))-1));   // an entry on bar 0 is inside its bar
  }
 int CStrategyCollection::ReadDataFromDB(CStrategyBase *series,const datetime from_time,const datetime to_time)
  {
   if(this.m_SyncManager==NULL || !this.m_SyncManager.IsPythonDone())
      return 0;   // Python writes the pairs now: read after PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE
   return this.ReadRowsFromDB(series,from_time,to_time);
  }
 int CStrategyCollection::ReadRowsFromDB(CStrategyBase *series,const datetime from_time,const datetime to_time)
  {
   if(series==NULL || this.m_StrategyManager==NULL)
      return WRONG_VALUE;
   long times[],sides[];
   string roles[];
   const int total=this.m_StrategyManager.ReadDataFromDB(series.Symbol(),this.RowsTimeframe(series),from_time,to_time,series.StrategyId(),times,roles,sides);
   if(total==WRONG_VALUE)
      return WRONG_VALUE;
   int loaded=0;
   for(int r=0;r<total;r++)
      if(series.AddRow((datetime)times[r],roles[r],(ENUM_SIGNAL_DIRECTION)sides[r]))   // a row there already is kept
         loaded++;
   return loaded;
  }
 int CStrategyCollection::Calculate(CStrategyBase *series)
  {
   CStrategySetting *strategy=(this.m_StrategyManager!=NULL ? this.m_StrategyManager.Read_RAM(series.StrategyId()) : NULL);
   if(this.m_SyncManager!=NULL && this.m_SyncManager.IsPythonLive())
      return 0;   // 2026-12-04: Python is live: its rows come on the socket (StoreRow), the EA judges nothing
   if(strategy==NULL || this.m_SyncManager==NULL || !this.m_SyncManager.IsPythonDone())
      return 0;   // the history is read after Python (PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE): the positions open come from it
   if(!strategy.IsLive())
      return 0;   // New in V5: not available, or neither On nor shown: Python has its past, nothing is judged live
   if(strategy.Bar0())
      return 0;   // 2026-11-29: judged at each tick (CalculateTick), not at the bar that closed
   //--- Change 2026-11-29 (Concepts.md, Strategy: the Events of the Objects of its slots, on their tf): a strategy whose slots all have a tf is judged on the
   //--- smallest of them, whatever the chart (one list of entries for the symbol, traded as it comes); with a slot on the Default: on the chart Period.
   //--- The series has no tf any more: the tf is RowsTimeframe (Python has every other Period)
   const ENUM_TIMEFRAMES timeframe=this.RowsTimeframe(series);
   const datetime bar=::iTime(series.Symbol(),timeframe,1);
   if(bar==0 || series.JudgedTo()==bar)
      return 0;   // Profitunity: no new closed bar of its tf since the last tick (isNewBar of the source EA)
   string roles[];
   ENUM_SIGNAL_DIRECTION sides[];
   //--- Change in V5: no strategy by its name any more: its slots on the pair, every indicator slot refreshed (the bar that just closed with its last value:
   //--- the only refresh of a slot, CIndicatorsCollection does none), then the engine reads the events of its conditions
   this.m_slots.SetCollections(this.m_IndicatorsCollection,this.m_SignalsCollection,this.m_StrategyManager);
   this.m_slots.SetBarTimeSeriesCollection(this.m_BarTimeSeriesCollection);   // New in V5: a slot of Bar information (rule "pivot_pattern")
   this.m_slots.SetPair(strategy,series.Symbol(),timeframe);
   for(int s=0;s<strategy.IndicatorsTotal();s++)
     {
      CStrategyIndicatorSetting *slot=strategy.Indicator(s);
      CIndicatorDE *indicator=(slot!=NULL && slot.Collection()==COLLECTION_SIGNALS_ID ? this.m_slots.Indicator(slot.Slot()) : NULL);
      if(indicator!=NULL)
         indicator.GetSeriesData().Refresh();
     }
   const int moves=this.m_strategyengine.Calculate(strategy,::GetPointer(this.m_slots),series.Symbol(),timeframe,1,
                                           series.OpenTotal(SIGNAL_DIRECTION_BUY),series.OpenTotal(SIGNAL_DIRECTION_SELL),roles,sides);
   if(moves==WRONG_VALUE)
      return WRONG_VALUE;   // not judged: the pair waits (RetryPending)
   series.SetJudgedTo(bar);
   for(int i=0;i<moves;i++)
      series.StoreRow(bar,roles[i],sides[i],true,timeframe);   // RAM only: Python saves the same row, its line of this bar is refused
   return moves;
  }
 int CStrategyCollection::CalculateTick(CStrategyBase *series)
  {
   if(this.m_SyncManager!=NULL && this.m_SyncManager.IsPythonLive())
      return 0;   // 2026-12-04: Python is live: its tick rows come on the socket
   CStrategySetting *strategy=(this.m_StrategyManager!=NULL ? this.m_StrategyManager.Read_RAM(series.StrategyId()) : NULL);
   if(strategy==NULL || !strategy.Bar0() || !strategy.IsLive())
      return 0;
   const ENUM_TIMEFRAMES timeframe=this.RowsTimeframe(series);   // the smallest tf of its slots: the tf_enum Python saves its rows with
   this.m_slots.SetCollections(this.m_IndicatorsCollection,this.m_SignalsCollection,this.m_StrategyManager);
   this.m_slots.SetBarTimeSeriesCollection(this.m_BarTimeSeriesCollection);
   this.m_slots.SetPair(strategy,series.Symbol(),timeframe);
   for(int s=0;s<strategy.IndicatorsTotal();s++)
     {
      CStrategyIndicatorSetting *slot=strategy.Indicator(s);
      CIndicatorDE *indicator=(slot!=NULL && slot.Collection()==COLLECTION_SIGNALS_ID ? this.m_slots.Indicator(slot.Slot()) : NULL);
      if(indicator!=NULL)
         indicator.GetSeriesData().Refresh();   // bar 0 with the value of this tick
     }
   //--- Change 2026-11-29 (Event.md: no poll; IndicatorConcept.md: each condition is the Signal of the Base of its slot): an Event of a Base is its Signal
   //--- turning to a side; the Events are those of the slots on the smallest tf (timeframe: BB M5, Stoch M5 of Signal Pulse). On one of them, the rest of
   //--- the logic is checked: every entry row of that side holds (the slots on a bigger tf as states). Was: the whole side starting to hold (HoldsStart)
   ENUM_SIGNAL_DIRECTION events[];
   if(!this.m_strategyengine.Events(strategy,::GetPointer(this.m_slots),series.Symbol(),timeframe,0,events))
      return 0;   // a value is not there yet: the next tick
   bool fired[2]={false,false};   // an Event of a slot on the smallest tf: BUY, SELL
   for(int c=0;c<::ArraySize(events);c++)
     {
      CStrategyConditionSetting *row=strategy.Condition(c);
      CStrategyIndicatorSetting *slot=(row!=NULL ? strategy.Indicator(row.Slot()) : NULL);
      const bool event=series.RowEvent(c,events[c]);   // every row keeps its side (the next tick)
      if(!event || slot==NULL || slot.Timeframe()!=timeframe || row.Role()!=STRATEGY_ROLE_ENTRY || events[c]!=row.SignalDirection())
         continue;
      fired[(events[c]==SIGNAL_DIRECTION_SELL ? 1 : 0)]=true;
     }
   const datetime now=::TimeCurrent();
   int made=0;
   const ENUM_SIGNAL_DIRECTION side_of[2]={SIGNAL_DIRECTION_BUY,SIGNAL_DIRECTION_SELL};
   for(int k=0;k<2;k++)
     {
      if(!fired[k] || !this.m_strategyengine.Holds(strategy,events,STRATEGY_ROLE_ENTRY,side_of[k]))
         continue;   // no Event of its side, or the rest of the logic does not hold
      if(series.StoreRow(now,STRATEGY_ROLE_ENTRY,side_of[k],true,timeframe))   // RAM only, told: the Trading takes it now. Python saves the same row (WorkingOnRamSaveToDB.md: Calculation Data)
         made++;
     }
   return made;
  }
 void CStrategyCollection::JudgeTick(const string symbol)
  {
   for(int i=0;i<this.m_list.Total();i++)
     {
      CStrategyBase *series=this.m_list.At(i);
      if(series!=NULL && series.Symbol()==symbol)
         this.CalculateTick(series);
     }
  }
 ENUM_TIMEFRAMES CStrategyCollection::JudgedTimeframe(const long strategy_id,const ENUM_TIMEFRAMES current) const
  {
   CStrategySetting *strategy=(this.m_StrategyManager!=NULL ? this.m_StrategyManager.Read_RAM(strategy_id) : NULL);
   const ENUM_TIMEFRAMES event_tf=(strategy!=NULL ? strategy.EventTimeframe() : PERIOD_CURRENT);
   return (event_tf!=PERIOD_CURRENT ? event_tf : current);
  }
 void CStrategyCollection::RefreshSeries(void)
  {
   for(int i=0;i<this.m_list.Total();i++)
     {
      CStrategyBase *series=this.m_list.At(i);
      if(series!=NULL)
        {
         this.Calculate(series);
         this.CalculateTick(series);   // 2026-11-29: the tester (every tick): a strategy on bar 0
        }
     }
  }
 //+------------------------------------------------------------------+
 //| New in V5: every strategy of a pair (its own tf only: Calculate)  |
 //+------------------------------------------------------------------+
 bool CStrategyCollection::JudgePair(const string symbol,const ENUM_TIMEFRAMES timeframe)
  {
   if(this.m_SyncManager==NULL || !this.m_SyncManager.IsPythonDone())
      return false;   // the history is read after Python: the pair waits
   bool done=true;
   for(int i=0;i<this.m_list.Total();i++)
     {
      CStrategyBase *series=this.m_list.At(i);
      if(series!=NULL && series.Symbol()==symbol && this.RowsTimeframe(series)==timeframe && this.Calculate(series)==WRONG_VALUE)
         done=false;
     }
   return done;
  }
 //+------------------------------------------------------------------+
 //| New in V5: OnTimer, only the pairs that wait; a symbol that rests |
 //| is skipped until it ticks again                                   |
 //+------------------------------------------------------------------+
 void CStrategyCollection::RetryPending(void)
  {
   if(this.m_BarTimeSeriesCollection==NULL)
      return;
   for(int i=this.m_pending.Total()-1;i>=0;i--)
     {
      const string symbol=this.m_pending.Symbol(i);
      CBarTimeSeriesDE *timeseries=this.m_BarTimeSeriesCollection.GetTimeseries(symbol);
      if(timeseries==NULL)
        {
         this.m_pending.Delete(i);   // the pair is gone
         continue;
        }
      if(timeseries.IsPaused())
         continue;   // a closed market: it waits for its ticks
      if(this.JudgePair(symbol,this.m_pending.Timeframe(i)))
         this.m_pending.Delete(i);
     }
  }
 bool CStrategyCollection::OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   //--- A SYSTEM_EVENT_TIMER event: the pairs whose new bar was not judged yet try again (the tester has no clock event: OnTick asks)
   if(id==CHARTEVENT_CUSTOM+SYSTEM_EVENT_TIMER)
     {
      static ulong retry_ms=0;   // 4 timer events a second: a pair that waits is tried at this pace, not at every timer event
      if(!::MQLInfoInteger(MQL_TESTER) && ::GetTickCount64()-retry_ms>=250)
        {
         retry_ms=::GetTickCount64();
         this.RetryPending();
        }
      return false;
     }
   //--- 2026-11-29: a tick of a symbol (sparam): its strategies on bar 0 are judged (CalculateTick)
   if(id==CHARTEVENT_CUSTOM+TICK_EVENT_NEW)
     {
      if(this.m_SyncManager!=NULL && this.m_SyncManager.IsPythonDone())
         this.JudgeTick(sparam);
      return false;   // the others hear it too
     }
   //--- New in V5: a new bar of a pair (CBarSeriesDE: dparam = its TF, sparam = its symbol): its strategies are judged now, what is not ready waits
   if(id==CHARTEVENT_CUSTOM+SERIES_EVENTS_NEW_BAR)
     {
      if(!this.JudgePair(sparam,(ENUM_TIMEFRAMES)(long)dparam))
         this.m_pending.Add(sparam,(ENUM_TIMEFRAMES)(long)dparam);
      return true;
     }
   //--- Python wrote the first chunk of every pair: the rows go to RAM again
   //--- New in V5: a strategy became live or not (On, shown, available): its newest closed bar is judged at the next timer events too
   const bool read=(id==CHARTEVENT_CUSTOM+PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE);
   if(read || id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_ENABLED_CHANGED || id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_SHOW_CHANGED ||
      id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_AVAILABLE_CHANGED)
     {
      bool done=(read ? this.ReadDataFromDB() : true);
      //--- New in V5: the bars closed while Python wrote are judged at the next timer events (RetryPending)
      string symbols[];
      ENUM_TIMEFRAMES timeframes[];
      int pairs=(this.m_SymbolTFManager!=NULL ? this.m_SymbolTFManager.Read_RAM(symbols,timeframes) : 0);
      for(int i=0;i<pairs;i++)
         this.m_pending.Add(symbols[i],timeframes[i]);
      return done;
     }
   //--- A pair: lparam = its TF, sparam = its symbol
   if(id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_ADDED)
     {
      this.CreateSeries(sparam);
      return true;
     }
   if(id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_DELETE)
     {
      this.DeleteSeries(sparam);
      return true;
     }
   return false;
  }
#endif // CSTRATEGYCOLLECTION_MQH_IMPLEMENTATION
#endif // __STRATEGYCOLLECTION_MQH__
