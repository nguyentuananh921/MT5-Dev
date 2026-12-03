//+------------------------------------------------------------------+
//|                                          BarMarkerCollection.mqh |
//| Change from V4 4. Combination EA V4\Services\BarMarkerSync.mqh   |
//| moved to Library, renamed CBarMarkerSync -> CBarMarkerCollection |
//+------------------------------------------------------------------+

#ifndef __BARMARKERCOLLECTION_MQH__
#define __BARMARKERCOLLECTION_MQH__
 #include "..\Entities\Bases\BaseObj.mqh"
 #include "..\Entities\Graph\Composite\BarMarker.mqh"
 #include "..\Entities\Graph\Composite\StrategyTrade.mqh"
 #include "..\Entities\Graph\Composite\PivotPatternShape.mqh"
 #include "..\Entities\Chart\ChartObj.mqh"
 #include "GraphElementsCollection.mqh"
 #include "BarTimeSeriesCollection.mqh"
 #include "SignalsCollection.mqh"
 #include "StrategyCollection.mqh"
 #include "Settings\SymbolTFManager.mqh"
 #include "Settings\BarInformationManager.mqh"
 #include "..\Entities\Defines\BarDefines.mqh"
 #include "..\Entities\Defines\EventDefines.mqh"
 #define BAR_MARKER_NAME            "BarMarker_"
#ifndef CBARMARKERCOLLECTION_MQH_DECLARATION
#define CBARMARKERCOLLECTION_MQH_DECLARATION
 //--- A row on RAM the views read (the markers, the popup of a candle): the pair, what found it, the bar and the side
 struct SBarMarkerRow
  {
   long              tf;            // the TF of the pair
   long              collection;    // COLLECTION_SERIES_ID (a type of information), COLLECTION_SIGNALS_ID (an indicator template) or COLLECTION_STRATEGY_ID (the entry of a strategy)
   long              type;          // ENUM_BAR_INFOR_TYPE, ENUM_INDICATOR or the strategy_id
   string            params;        // the params of the template ("" for a type)
   long              time;          // the open time of the bar (of the chart candle for the entry of a strategy: the Join of the view)
   long              side;          // SIGNAL_DIRECTION_BUY or SIGNAL_DIRECTION_SELL
   long              at;            // 2026-11-29: when it happened: the time of the row (the entry of a strategy on bar 0: its tick, to the second)
  };
 #define BAR_MARKER_TRADE_NAME      "StrategyTrade_"
 #define BAR_MARKER_PIVOT_NAME      "PivotPattern_"
 //+------------------------------------------------------------------+
 //| Draws what was found on the candles of the chart                 |
 //| Avoid Bug (skills\rules\2. CodingRule.md), measured 2026-11-26:   |
 //| a function that asks the chart (ChartSymbol, ChartPeriod,         |
 //| ChartGetInteger, ObjectGet*, ObjectFind) waits for it, up to      |
 //| ~1 s, and the whole EA waits (the bus). So here:                  |
 //|  - OnChartEvent looks at the id (and the symbol of the event with |
 //|    ::Symbol()) before it asks the chart                           |
 //|  - each Sync (markers, trades, pivot patterns) keeps what is      |
 //|    still wanted, deletes what is not, makes only the new ones:    |
 //|    never all deleted and made again                               |
 //|  - the symbol and the period are asked once a Sync (SyncMarkers   |
 //|    gives them to SyncTrades and SyncPivotPatterns)                |
 //+------------------------------------------------------------------+
 class CBarMarkerCollection : public CBaseObj
  {
   private:
    CChartObj                 *m_ChartObj;                   // EA owns: the chart, the bars it shows
    CGraphElementsCollection  *m_GraphElementsCollection;    // EA owns: the markers are its children
    CBarTimeSeriesCollection  *m_BarTimeSeriesCollection;    // EA owns: the owner of the tables the types are asked to
    CSignalsCollection        *m_SignalsCollection;          // EA owns: the owner of the tables the signals are asked to
    CSymbolTFManager          *m_SymbolTFManager;            // EA owns: what is shown (the sides of the chart pair), given to CBarMarker::Arrange
    CBarInformationManager    *m_BarInformationManager;      // EA owns: what is shown (the types of each side), given to CBarMarker::Arrange
    CIndicatorTemplateManager *m_IndicatorTemplateManager;   // EA owns: what is shown (the templates of each side), given to CBarMarker::Arrange
    CStrategyCollection       *m_StrategyCollection;         // EA owns: the entries of the strategies on the pairs
    CStrategyManager          *m_StrategyManager;            // EA owns: what is shown (show_on_chart of each strategy), given to CBarMarker::Arrange
    datetime                   m_pending_bars[];             // the candles events told since the last SyncPending (once each)
    bool                       m_pending_all;                // an event asked every candle in view (scroll, zoom, Python wrote, a type changed)
    string                     m_pivot_pair;                 // New in V5: the pair of the cache below (another pair: the cache goes)
    string                     m_pivot_key[];                // New in V5: a row of a pivot pattern (type_time-of-D_side) whose first pivot is known
    long                       m_pivot_x[];                  //            the time of its first pivot (X): asked of CBarControl::PivotPoints once a row
    bool                       m_mouse_down;                 // New in V5: the left button is down (a click on a pattern: down and up at the same place)
    string                     m_press_shape;                //            the pattern it went down on ("" none)
    int                        m_press_x,m_press_y;
   //--- A candle to draw again at SyncPending (once, however many events tell it)
    void                       AddPending(const datetime bar);
   //--- The candles and sides of the rows, sorted and once each: time of the candle * 2 + the side
    void                       Collect(const SBarMarkerRow &rows[],long &keys[]);
   //--- The rows on RAM from_time to to_time of (1) the series of a pair (the types of information, CBarControl), (2) the series of a template on a pair, after the ones in the list.
   //--- Nothing is filtered: the view decides what it shows
    void                       CollectTypes(CBarSeriesDE *series,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[]);
    void                       CollectIndicators(CSignal *series,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[]);
   //--- (3) the entries and exits of a strategy on a pair (params: the role)
    void                       CollectStrategies(CStrategyBase *series,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[]);
   //--- The trades of the strategies of the chart pair that the chart shows (CStrategyTrade, entry to exit): kept, deleted or made as the markers, then placed.
   //--- The symbol and the period are SyncMarkers' (not asked again)
    void                       SyncTrades(const string symbol,const ENUM_TIMEFRAMES timeframe);
   //--- New in V5: the pivot patterns (Harmonic, Chart Pattern) of the chart pair whose last pivot the chart shows, drawn as the EAs of the Reference draw them
   //--- (CPivotPatternShape: kept, deleted or made as the markers of SyncMarkers). The badge of the bar stays CBarMarker's; a type or a side the user does not show is not drawn
    void                       SyncPivotPatterns(const string symbol,const ENUM_TIMEFRAMES timeframe);
   //--- New in V5: the time of the first pivot (X) of the row of a pivot pattern on the bar d_time, 0: not known (the bars are not there). Cached: a row is asked once
    long                       PivotX(CBarSeriesDE *series,const string pair,const ENUM_BAR_INFOR_TYPE type,const long d_time,const long side);
   //--- New in V5: the pattern drawn on the chart point x, y (NULL: none). Only at a click: the chart is asked once (as CStrategyTrade::Arrange)
    CPivotPatternShape        *PatternAt(const int x,const int y);
   //--- New in V5: the mouse: down and up on the same pattern tells BAR_MARKER_EVENT_PATTERN_CLICK (a drag of the chart does not)
    void                       OnMouse(const long lparam,const double dparam,const string sparam);
   public:
                               CBarMarkerCollection(void) : m_ChartObj(NULL),m_GraphElementsCollection(NULL),m_BarTimeSeriesCollection(NULL),m_SignalsCollection(NULL),m_SymbolTFManager(NULL),
                                                            m_BarInformationManager(NULL),m_IndicatorTemplateManager(NULL),m_StrategyCollection(NULL),m_StrategyManager(NULL),
                                                            m_pending_all(false),m_pivot_pair(""),m_mouse_down(false),m_press_shape(""),m_press_x(0),m_press_y(0) { }
   //--- New 2026-11-26: OnChartEvent only notes what is to be drawn; the EA calls this once at the end of each drain of its bus (DispatchBusEvents):
   //--- the events of one candle (a signal of each template, the patterns, the entries: 14 at a new bar) are drawn once, not once each
   //--- (was 110-520 ms each, a new bar held the EA 1.7 s, MY DEBUG 2026-11-26)
    void                       SyncPending(void);
   //--- The classes it asks (the EA owns them)
    void                       SetChartObj(CChartObj *chart)                                  { this.m_ChartObj=chart;                   }
    void                       SetGraphElementsCollection(CGraphElementsCollection *collection) { this.m_GraphElementsCollection=collection; }
    void                       SetBarTimeSeriesCollection(CBarTimeSeriesCollection *collection) { this.m_BarTimeSeriesCollection=collection; }
    void                       SetSignalsCollection(CSignalsCollection *collection)           { this.m_SignalsCollection=collection;     }
    void                       SetSymbolTFManager(CSymbolTFManager *manager)                  { this.m_SymbolTFManager=manager;          }
    void                       SetBarInformationManager(CBarInformationManager *manager)      { this.m_BarInformationManager=manager;    }
    void                       SetIndicatorTemplateManager(CIndicatorTemplateManager *manager) { this.m_IndicatorTemplateManager=manager; }
    void                       SetStrategyCollection(CStrategyCollection *collection)         { this.m_StrategyCollection=collection;    }
    void                       SetStrategyManager(CStrategyManager *manager)                  { this.m_StrategyManager=manager;          }
   //--- The rows of the TFs asked of a symbol from_time to to_time (both in), joined on RAM; what RAM has not is loaded first (load on demand).
   //--- The markers of the chart and the popup of a candle read it. Returns how many
    int                        Read_RAM(const string symbol,const long &asked_tfs[],const datetime from_time,const datetime to_time,SBarMarkerRow &rows[]);
   //--- 2026-11-29: only the entries and exits of the strategies, joined to the candles of the chart from_time to to_time (the Trading information window). Returns how many
    int                        ReadStrategies_RAM(const string symbol,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[]);
   //--- The user changed what is shown: the markers are drawn again
    void                       OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam);
   //--- The markers and the box on the candle go (OnDeinit)
    void                       DeleteMarkers(void);
   //--- The markers of the chart: a marker for each candle and side found, with its sources (CBarMarker decides what it shows)
    void                       SyncMarkers(const datetime time=0);   // time: only the markers of that candle (an event told it), 0: the whole chart
  };
#endif // CBARMARKERCOLLECTION_MQH_DECLARATION
#ifndef CBARMARKERCOLLECTION_MQH_IMPLEMENTATION
#define CBARMARKERCOLLECTION_MQH_IMPLEMENTATION
 //+------------------------------------------------------------------+
 //| The candles and sides of the rows, sorted, once each            |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::Collect(const SBarMarkerRow &rows[],long &keys[])
  {
   const int total=::ArraySize(rows);
   long all[];
   ::ArrayResize(all,total);
   for(int r=0;r<total;r++)
      all[r]=rows[r].time*2+rows[r].side;
   ::ArraySort(all);
   ::ArrayResize(keys,0,total);
   for(int r=0;r<total;r++)
     {
      const int n=::ArraySize(keys);
      if(n>0 && keys[n-1]==all[r])
         continue;   // the same candle and side again: the sources come together in one marker
      ::ArrayResize(keys,n+1,total);
      keys[n]=all[r];
     }
  }
 //+------------------------------------------------------------------+
 //| The rows of the types of information of a series on RAM         |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::CollectTypes(CBarSeriesDE *series,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[])
  {
   if(series==NULL)
      return;
   //--- V5: the rows are the bits of the bars: the bars before the series read for a view, then the bars of the series (both sorted by the time)
   CArrayObj *lists[2];
   lists[0]=series.GetBarControl().GetList();
   lists[1]=series.GetList();
   for(int l=0;l<2;l++)
     {
      CArrayObj *list=lists[l];
      int low=0,high=list.Total();
      while(low<high)
        {
         int mid=(low+high)/2;
         CBar *bar=list.At(mid);
         if(bar!=NULL && bar.Time()<from_time)
            low=mid+1;
         else
            high=mid;
        }
      for(int i=low;i<list.Total();i++)
        {
         CBar *bar=list.At(i);
         if(bar==NULL)
            continue;
         if(bar.Time()>to_time)
            break;
         if(bar.GetProperty(BAR_PROP_INFORMATION_CANDLE)==0 && bar.GetProperty(BAR_PROP_INFORMATION_SMART_MONEY)==0)
            continue;
         for(int type=BAR_INFOR_TYPE_HAMMER;type<=BAR_INFOR_TYPE_LAST;type++)
           {
            const ENUM_SIGNAL_DIRECTION side=bar.InformationSide((ENUM_BAR_INFOR_TYPE)type);
            if(side!=SIGNAL_DIRECTION_BUY && side!=SIGNAL_DIRECTION_SELL)
               continue;
            const int n=::ArraySize(rows);
            ::ArrayResize(rows,n+1,1000);
            rows[n].tf=(long)series.Timeframe();
            rows[n].collection=COLLECTION_SERIES_ID;
            rows[n].type=type;
            rows[n].params="";
            rows[n].time=(long)bar.Time();
            rows[n].side=(long)side;
            rows[n].at=rows[n].time;
           }
        }
     }
  }
 //+------------------------------------------------------------------+
 //| The rows of the signals of a template on a pair on RAM          |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::CollectIndicators(CSignal *series,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[])
  {
   if(series==NULL)
      return;
   //--- V5: the rows of the series (V2 HistoryTime / HistoryDir), sorted by the time of the bar: the first row of from_time is searched
   int low=0,high=series.HistoryTotal();
   while(low<high)
     {
      int mid=(low+high)/2;
      if(series.HistoryTime(mid)<from_time)
         low=mid+1;
      else
         high=mid;
     }
   for(int i=low;i<series.HistoryTotal();i++)
     {
      if(series.HistoryTime(i)>to_time)
         break;
      const long side=(long)series.HistoryDir(i);
      if(side!=(long)SIGNAL_DIRECTION_BUY && side!=(long)SIGNAL_DIRECTION_SELL)
         continue;
      const int n=::ArraySize(rows);
      ::ArrayResize(rows,n+1,1000);
      rows[n].tf=(long)series.Timeframe();
      rows[n].collection=COLLECTION_SIGNALS_ID;
      rows[n].type=(long)series.TypeIndicator();
      rows[n].params=series.ParamsText();
      rows[n].time=(long)series.HistoryTime(i);
      rows[n].side=side;
      rows[n].at=rows[n].time;
     }
  }
 //+------------------------------------------------------------------+
 //| The entries and exits of a strategy series on RAM, each on       |
 //| the candle of the chart that holds its time                      |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::CollectStrategies(CStrategyBase *series,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[])
  {
   if(series==NULL)
      return;
   const string symbol=series.Symbol();
   const ENUM_TIMEFRAMES chart_tf=this.m_ChartObj.Timeframe();
   //--- Change 2026-11-29 (Concepts.md, TF của Slot: a strategy has no tf; the view joins an entry and the candle of the chart): the time of an entry is
   //--- (1) on bar 0 (CStrategySetting::Bar0): its tick, the row time itself; (2) else the open of the bar of the tf its rows were calculated on (tf_enum),
   //--- the Event when that bar closes: the candle of the chart that holds its last second (M5 10:35 -> the M1 candle 10:39, on M5 the bar itself).
   //--- Was: a row at a whole multiple of the tf taken for a bar (an entry on bar 0 at :00 went to the wrong candle), the loop stopped at the bar end
   //--- of an entry on bar 0 (the popup of one candle had none of them)
   CStrategySetting *setting=(this.m_StrategyManager!=NULL ? this.m_StrategyManager.Read_RAM(series.StrategyId()) : NULL);
   const ENUM_TIMEFRAMES rows_tf=this.m_StrategyCollection.JudgedTimeframe(series.StrategyId(),chart_tf);   // the tf of its rows on RAM (the series has no tf)
   const int closes_in=(setting!=NULL && setting.Bar0() ? 0 : ::PeriodSeconds(rows_tf)-1);
   const datetime last=(datetime)(to_time+::PeriodSeconds(chart_tf)-1);   // a candle of the chart holds the bars of a shorter tf until its end
   int low=0,high=series.HistoryTotal();
   while(low<high)
     {
      int mid=(low+high)/2;
      if(series.HistoryTime(mid)+closes_in<from_time)
         low=mid+1;
      else
         high=mid;
     }
   for(int i=low;i<series.HistoryTotal();i++)
     {
      const long at=(long)series.HistoryTime(i)+closes_in;
      if(at>(long)last)
         break;
      const long side=(long)series.HistoryDir(i);
      if(side!=(long)SIGNAL_DIRECTION_BUY && side!=(long)SIGNAL_DIRECTION_SELL)
         continue;
      const int shift=::iBarShift(symbol,chart_tf,(datetime)at,false);
      const datetime candle=(shift>=0 ? ::iTime(symbol,chart_tf,shift) : 0);
      if(candle<from_time || candle>to_time)
         continue;
      const int n=::ArraySize(rows);
      ::ArrayResize(rows,n+1,1000);
      rows[n].tf=(long)rows_tf;
      rows[n].collection=COLLECTION_STRATEGY_ID;
      rows[n].type=series.StrategyId();
      rows[n].params=STRATEGY_ROLE_ENTRY;   // the role: an exit is on the side it closes
      if(series.HistoryExit(i))
         rows[n].params=STRATEGY_ROLE_EXIT;
      rows[n].time=(long)candle;   // the tf of the row stays the tf_enum its rows were calculated on
      rows[n].side=side;
      rows[n].at=(long)series.HistoryTime(i);   // the time of the row: the tick of an entry on bar 0
     }
  }
 //+------------------------------------------------------------------+
 //| The rows of the TFs asked, joined on RAM. Load on demand: what is |
 //| asked before the 1000 bars of a series is read, nothing between   |
 //+------------------------------------------------------------------+
 int CBarMarkerCollection::Read_RAM(const string symbol,const long &asked_tfs[],const datetime from_time,const datetime to_time,SBarMarkerRow &rows[])
  {
   ::ArrayResize(rows,0);
   if(this.m_BarTimeSeriesCollection==NULL || this.m_SignalsCollection==NULL)
      return 0;
   for(int t=0;t<::ArraySize(asked_tfs);t++)
     {
      const ENUM_TIMEFRAMES timeframe=(ENUM_TIMEFRAMES)asked_tfs[t];
      CBarSeriesDE *series=this.m_BarTimeSeriesCollection.GetSeries(symbol,timeframe);
      CBar *oldest=(series!=NULL && series.GetList().Total()>0 ? series.GetList().At(0) : NULL);
      if(oldest==NULL)
         continue;   // not a pair of Setting_SymbolTF
      const datetime known=oldest.Time();   // RAM has the rows of the 1000 bars of the series
      if(from_time<known)   // the view asks before them: only what it asks is read (a row RAM has already is not read twice)
        {
         const datetime load_to=(datetime)::MathMin((long)to_time,(long)known-1);
         const ulong debug_t0=::GetMicrosecondCount();
         const int debug_types=series.GetBarControl().ReadDataFromDB(from_time,load_to);
         const int debug_signals=this.m_SignalsCollection.ReadDataFromDB(symbol,timeframe,from_time,load_to);
         string debug_text="MY DEBUG CBarMarkerCollection::Read_RAM "+symbol+" "+::EnumToString(timeframe)+": "+::TimeToString(from_time)+" .. "+::TimeToString(load_to)+
                           " is before RAM (oldest bar "+::TimeToString(known)+"), read from DB "+(string)debug_types+" rows of types and "+(string)debug_signals+
                           " rows of signals in "+(string)((::GetMicrosecondCount()-debug_t0)/1000)+" ms";
         ::Print(debug_text);
        }
      this.CollectTypes(series,from_time,to_time,rows);
      CArrayObj *series_list=this.m_SignalsCollection.GetList();   // a series for each template on each pair (a deleted template has no series any more)
      for(int s=0;s<series_list.Total();s++)
        {
         CSignal *signals=series_list.At(s);
         if(signals!=NULL && signals.Symbol()==symbol && signals.Timeframe()==timeframe)
            this.CollectIndicators(signals,from_time,to_time,rows);
        }
     }
   this.ReadStrategies_RAM(symbol,from_time,to_time,rows);
   return ::ArraySize(rows);
  }
 //+------------------------------------------------------------------+
 //| The entries and exits of the strategies of a symbol whose candle  |
 //| of the chart is from_time to to_time, after the rows there. A     |
 //| strategy has no tf (Concepts.md, TF của Slot): the rows of the tf  |
 //| they were calculated on (CStrategyCollection::JudgedTimeframe:    |
 //| the chart Period for a strategy with a slot on the Default, the    |
 //| smallest tf of its slots for the others: on every chart tf)        |
 //+------------------------------------------------------------------+
 int CBarMarkerCollection::ReadStrategies_RAM(const string symbol,const datetime from_time,const datetime to_time,SBarMarkerRow &rows[])
  {
   CArrayObj *strategy_list=(this.m_StrategyCollection!=NULL && this.m_ChartObj!=NULL ? this.m_StrategyCollection.GetList() : NULL);   // a series for each strategy on each symbol
   for(int s=0;strategy_list!=NULL && s<strategy_list.Total();s++)
     {
      CStrategyBase *strategy=strategy_list.At(s);
      if(strategy==NULL || strategy.Symbol()!=symbol)
         continue;
      //--- Load on demand: what is asked before the bars of the tf of its rows is read from DB
      const ENUM_TIMEFRAMES rows_tf=this.m_StrategyCollection.JudgedTimeframe(strategy.StrategyId(),this.m_ChartObj.Timeframe());
      CBarSeriesDE *bars=(this.m_BarTimeSeriesCollection!=NULL ? this.m_BarTimeSeriesCollection.GetSeries(symbol,rows_tf) : NULL);
      CBar *oldest=(bars!=NULL && bars.GetList().Total()>0 ? bars.GetList().At(0) : NULL);
      if(oldest!=NULL && from_time<oldest.Time())
         this.m_StrategyCollection.ReadDataFromDB(strategy,from_time,(datetime)::MathMin((long)to_time+::PeriodSeconds(this.m_ChartObj.Timeframe())-1,(long)oldest.Time()-1));
      this.CollectStrategies(strategy,from_time,to_time,rows);
     }
   return ::ArraySize(rows);
  }
 //+------------------------------------------------------------------+
 //| The markers of the bars the chart shows: scrolled or zoomed, the  |
 //| ones that came into view are made, the ones that left go. An event |
 //| tells one candle: only its markers are read and compared           |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::SyncMarkers(const datetime time=0)
  {
   if(this.m_ChartObj==NULL || this.m_GraphElementsCollection==NULL)
      return;
   const ulong debug_start=::GetMicrosecondCount();   // MY DEBUG: the time before Read_RAM (VisibleRange, ChartSymbol, ChartPeriod wait for the chart?)
   datetime from_time=time,to_time=time;
   if(time==0 && !this.m_ChartObj.VisibleRange(from_time,to_time))
      return;   // the chart has not its bars yet: the markers stay as they are
   const string symbol=this.m_ChartObj.Symbol();
   const ENUM_TIMEFRAMES timeframe=this.m_ChartObj.Timeframe();
   long asked_tfs[1];
   asked_tfs[0]=(long)timeframe;
   const ulong debug_t0=::GetMicrosecondCount();
   SBarMarkerRow rows[];
   this.Read_RAM(symbol,asked_tfs,from_time,to_time,rows);
   const ulong debug_t1=::GetMicrosecondCount();
   int debug_created=0;
   long keys[];            // what is to be drawn, sorted: time of the candle * 2 + the side (SIGNAL_DIRECTION_BUY / SIGNAL_DIRECTION_SELL)
   this.Collect(rows,keys);
   int total=::ArraySize(keys);
   //--- The rows in the order of the keys (key * rows + the row): the sources of a marker come one after the other
   const int rows_total=::ArraySize(rows);
   long order[];
   ::ArrayResize(order,rows_total);
   for(int r=0;r<rows_total;r++)
      order[r]=(rows[r].time*2+rows[r].side)*rows_total+r;
   ::ArraySort(order);
   int next=0;
   //--- A marker whose candle and side are still found stays (it gets its sources again), one that is not found any more goes
   CBarMarker *markers[];
   ::ArrayResize(markers,total);
   for(int i=0;i<total;i++)
      markers[i]=NULL;
   bool released=false;
   for(int i=this.m_GraphElementsCollection.ChildrenTotal()-1;i>=0;i--)
     {
      CGBaseObj *child=this.m_GraphElementsCollection.Child(i);
      CBarMarker *old=dynamic_cast<CBarMarker *>(child);
      if(old==NULL)
         continue;
      long key=::StringToInteger(::StringSubstr(old.Name(),::StringLen(BAR_MARKER_NAME)));
      if(time!=0 && key/2!=(long)time)
         continue;   // an event told one candle: the markers of the others are not looked at
      int low=0,high=total;
      while(low<high)
        {
         int mid=(low+high)/2;
         if(keys[mid]<key)
            low=mid+1;
         else
            high=mid;
        }
      if(low<total && keys[low]==key && markers[low]==NULL)
        {
         markers[low]=old;
         continue;
        }
      if(!released)
         CBarMarker::ReleaseBox();
      released=true;
      this.m_GraphElementsCollection.DeleteChild(child);
      delete child;
     }
   //--- Every marker is made before any is placed: the first geometry query after a new object waits for the chart to rebuild
   for(int i=0;i<total;i++)
     {
      if(markers[i]!=NULL)
         continue;
      CBarMarker *marker=new CBarMarker();
      if(marker==NULL || !marker.Create(this.m_ChartObj.ID(),0,BAR_MARKER_NAME+(string)keys[i]) || !this.m_GraphElementsCollection.AddChild(marker))
        {
         delete marker;
         continue;
        }
      markers[i]=marker;
      debug_created++;
     }
   const ulong debug_t2=::GetMicrosecondCount();
   //--- Each marker gets its candle and its sources
   for(int i=0;i<total;i++)
     {
      if(markers[i]==NULL)
         continue;
      long types[],ind_types[],strategies[],strategy_exits[];
      string ind_params[];
      for(;next<rows_total && order[next]/rows_total<=keys[i];next++)
        {
         const int r=(int)(order[next]%rows_total);
         if(order[next]/rows_total<keys[i])
            continue;
         if(rows[r].collection==COLLECTION_SERIES_ID)
           {
            const int n=::ArraySize(types);
            ::ArrayResize(types,n+1,8);
            types[n]=rows[r].type;
           }
         else if(rows[r].collection==COLLECTION_STRATEGY_ID && rows[r].params==STRATEGY_ROLE_EXIT)
           {
            const int n=::ArraySize(strategy_exits);
            ::ArrayResize(strategy_exits,n+1,4);
            strategy_exits[n]=rows[r].type;
           }
         else if(rows[r].collection==COLLECTION_STRATEGY_ID)
           {
            const int n=::ArraySize(strategies);
            ::ArrayResize(strategies,n+1,4);
            strategies[n]=rows[r].type;
           }
         else
           {
            const int n=::ArraySize(ind_types);
            ::ArrayResize(ind_types,n+1,8);
            ::ArrayResize(ind_params,n+1,8);
            ind_types[n]=rows[r].type;
            ind_params[n]=rows[r].params;
           }
        }
      datetime bar_time=(datetime)(keys[i]/2);
      bool is_buy=(keys[i]%2==SIGNAL_DIRECTION_BUY);
      int shift=::iBarShift(symbol,timeframe,bar_time,false);
      if(shift<0)
         continue;
      markers[i].SetMarker(bar_time,::iHigh(symbol,timeframe,shift),::iLow(symbol,timeframe,shift),is_buy,types,ind_types,ind_params,strategies,strategy_exits);
     }
   const ulong debug_t3=::GetMicrosecondCount();
   //--- The markers decide what they show, then the badges are placed: an event told one candle, the badges from it (the ones before it stay)
   CBarMarker::Arrange(this.m_GraphElementsCollection,this.m_ChartObj,this.m_SymbolTFManager,this.m_BarInformationManager,this.m_IndicatorTemplateManager,this.m_StrategyManager,time);
   const ulong debug_t3a=::GetMicrosecondCount();
   this.SyncTrades(symbol,timeframe);
   const ulong debug_t3b=::GetMicrosecondCount();
   this.SyncPivotPatterns(symbol,timeframe);
   const ulong debug_t4=::GetMicrosecondCount();
   ::ChartRedraw(this.m_ChartObj.ID());
   const ulong debug_t5=::GetMicrosecondCount();
   string debug_candle="all in view";
   if(time!=0)
      debug_candle=::TimeToString(time);
   //--- MY DEBUG: the time of each step (before = VisibleRange, ChartSymbol, ChartPeriod; Arrange, SyncTrades, SyncPivotPatterns apart)
   string debug_text="MY DEBUG CBarMarkerCollection::SyncMarkers "+symbol+" "+::EnumToString(timeframe)+" candle "+debug_candle+", "+
                     (string)rows_total+" rows, "+(string)total+" markers ("+(string)debug_created+" new). before "+(string)((debug_t0-debug_start)/1000)+
                     " ms, Read_RAM "+(string)((debug_t1-debug_t0)/1000)+" ms, create "+(string)((debug_t2-debug_t1)/1000)+" ms, SetMarker "+(string)((debug_t3-debug_t2)/1000)+
                     " ms, Arrange "+(string)((debug_t3a-debug_t3)/1000)+" ms, SyncTrades "+(string)((debug_t3b-debug_t3a)/1000)+" ms, SyncPivotPatterns "+
                     (string)((debug_t4-debug_t3b)/1000)+" ms, ChartRedraw "+(string)((debug_t5-debug_t4)/1000)+" ms, total "+(string)((debug_t5-debug_start)/1000)+" ms";
   ::Print(debug_text);
  }
 //+------------------------------------------------------------------+
 //| The trades of the strategies on the chart pair that the chart     |
 //| shows: a trade a CStrategyTrade. Change 2026-11-26: kept, deleted |
 //| or made as the markers of SyncMarkers (was: every trade deleted   |
 //| and made again at each call; class header: Avoid Bug)             |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::SyncTrades(const string symbol,const ENUM_TIMEFRAMES timeframe)
  {
   if(this.m_ChartObj==NULL || this.m_GraphElementsCollection==NULL || this.m_StrategyCollection==NULL)
      return;
   //--- The trades wanted: the ones of the strategies of the chart pair in view (name = strategy_entry_exit)
   string wanted[];
   long wanted_id[];
   datetime wanted_entry[],wanted_exit[];
   bool wanted_buy[];
   datetime from_time=0,to_time=0;
   const bool in_view=this.m_ChartObj.VisibleRange(from_time,to_time);
   CArrayObj *list=this.m_StrategyCollection.GetList();
   int debug_series=0,debug_rows=0,debug_trades=0,debug_kept=0,debug_deleted=0,debug_made=0;
   for(int s=0;in_view && s<list.Total();s++)
     {
      CStrategyBase *series=list.At(s);
      if(series==NULL || series.Symbol()!=symbol)
         continue;   // 2026-11-29: one series a symbol, its rows of the tf it is judged on (CStrategyCollection::JudgedTimeframe)
      datetime entries[],exits[];
      bool is_buy[];
      const int total=series.Trades(entries,exits,is_buy);
      debug_series++;
      debug_rows+=series.HistoryTotal();
      debug_trades+=total;
      for(int t=0;t<total;t++)
        {
         if(exits[t]<from_time || entries[t]>to_time+::PeriodSeconds(timeframe))
            continue;   // the trade is out of the view
         const int n=::ArraySize(wanted);
         ::ArrayResize(wanted,n+1,32);
         ::ArrayResize(wanted_id,n+1,32);
         ::ArrayResize(wanted_entry,n+1,32);
         ::ArrayResize(wanted_exit,n+1,32);
         ::ArrayResize(wanted_buy,n+1,32);
         wanted[n]=BAR_MARKER_TRADE_NAME+(string)series.StrategyId()+"_"+(string)(long)entries[t]+"_"+(string)(long)exits[t];
         wanted_id[n]=series.StrategyId();
         wanted_entry[n]=entries[t];
         wanted_exit[n]=exits[t];
         wanted_buy[n]=is_buy[t];
        }
     }
   //--- A trade not wanted any more goes; the names of the ones that stay are kept
   string kept[];
   for(int i=this.m_GraphElementsCollection.ChildrenTotal()-1;i>=0;i--)
     {
      CGBaseObj *child=this.m_GraphElementsCollection.Child(i);
      if(dynamic_cast<CStrategyTrade *>(child)==NULL)
         continue;
      bool is_wanted=false;
      for(int w=0;w<::ArraySize(wanted) && !is_wanted;w++)
         is_wanted=(wanted[w]==child.Name());
      if(is_wanted)
        {
         const int n=::ArraySize(kept);
         ::ArrayResize(kept,n+1,32);
         kept[n]=child.Name();
         debug_kept++;
         continue;
        }
      this.m_GraphElementsCollection.DeleteChild(child);
      delete child;
      debug_deleted++;
     }
   if(!in_view)
      return;   // the chart has not its bars yet: every trade went, as before
   //--- A wanted trade that is not on the chart yet is made
   for(int w=0;w<::ArraySize(wanted);w++)
     {
      bool is_kept=false;
      for(int k=0;k<::ArraySize(kept) && !is_kept;k++)
         is_kept=(kept[k]==wanted[w]);
      if(is_kept)
         continue;
      CStrategyTrade *trade=new CStrategyTrade();
      if(trade==NULL || !trade.Create(this.m_ChartObj.ID(),wanted[w],wanted_id[w],wanted_entry[w],wanted_exit[w],wanted_buy[w]) ||
         !this.m_GraphElementsCollection.AddChild(trade))
        {
         delete trade;
         continue;
        }
      const int n=::ArraySize(kept);
      ::ArrayResize(kept,n+1,32);
      kept[n]=wanted[w];
      debug_made++;
     }
   CStrategyTrade::Arrange(this.m_GraphElementsCollection,this.m_ChartObj,this.m_StrategyManager);
   string debug_text="MY DEBUG CBarMarkerCollection::SyncTrades "+symbol+" "+::EnumToString(timeframe)+" view "+::TimeToString(from_time)+" .. "+::TimeToString(to_time)+": "+
                     (string)debug_series+" strategy series of the pair, "+(string)debug_rows+" rows on RAM, "+(string)debug_trades+" trades paired, "+
                     (string)debug_kept+" lines kept, "+(string)debug_deleted+" deleted, "+(string)debug_made+" made in the view";
   ::Print(debug_text);
  }
 //+------------------------------------------------------------------+
 //| New in V5: the pivot patterns of the chart pair in view           |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::SyncPivotPatterns(const string symbol,const ENUM_TIMEFRAMES timeframe)
  {
   if(this.m_ChartObj==NULL || this.m_GraphElementsCollection==NULL || this.m_BarTimeSeriesCollection==NULL || this.m_BarInformationManager==NULL)
      return;
   //--- Change 2026-11-26: as SyncMarkers does with CBarMarker, a shape whose pattern is still wanted stays, one not wanted any more goes,
   //--- only a new one is made. Was: every shape deleted and made again at each call (29 shapes made in 2-10 s, the bus waited: each
   //--- native object waits for the chart, CGStdBaseObj::CreateObject / CGStd*Obj::Create)
   const ulong debug_t0=::GetMicrosecondCount();   // MY DEBUG: the shapes kept, deleted and made at each call
   int debug_kept=0,debug_deleted=0,debug_made=0;
   //--- The shapes wanted: the pivot patterns of the chart pair in view, of a type and a side the user shows.
   //--- Change 2026-11-28: one shape for each first pivot (X) of a type and side, the newest D of it, as the EAs of the Reference (08. 17223: the objects are
   //--- named by X.time, a later D of the same X draws over them). Was: one shape for each row (each D): two D of one X A B C were two shapes on top of each
   //--- other, the fills of their same triangle X A B cancelled out (filled objects behind the candles are drawn mixed) and two names were written.
   //--- name = type_X_side_D (another D of the X: another name, the old shape goes); group = type_X_side
   string wanted[],wanted_group[];
   int wanted_row[];
   long wanted_d[];
   datetime from_time=0,to_time=0;
   CBarSeriesDE *series=NULL;
   SBarMarkerRow rows[];
   if(this.m_ChartObj.VisibleRange(from_time,to_time))
      series=this.m_BarTimeSeriesCollection.GetSeries(symbol,timeframe);   // SyncMarkers' symbol and period (not asked again)
   if(series!=NULL)
      this.CollectTypes(series,from_time,to_time,rows);
   const string pair=symbol+"_"+(string)(int)timeframe;
   for(int r=0;r<::ArraySize(rows);r++)
     {
      const ENUM_BAR_INFOR_TYPE type=(ENUM_BAR_INFOR_TYPE)rows[r].type;
      if(!CBarPattern::IsPivotPattern(type))
         continue;
      CBarInformationSetting *setting=this.m_BarInformationManager.Read_RAM(type);
      const bool is_buy=(rows[r].side==SIGNAL_DIRECTION_BUY);
      if(setting==NULL || !(is_buy ? setting.ShowBuy() : setting.ShowSell()))
         continue;   // the user does not show this side of the type: no badge, no drawing
      const long x_time=this.PivotX(series,pair,type,rows[r].time,rows[r].side);
      if(x_time==0)
         continue;   // its pivots are not on the bars of RAM
      const string group=(string)(long)type+"_"+(string)x_time+"_"+(string)rows[r].side;
      const string name=BAR_MARKER_PIVOT_NAME+group+"_"+(string)rows[r].time;
      int same=-1;
      for(int w=0;w<::ArraySize(wanted_group) && same<0;w++)
         if(wanted_group[w]==group)
            same=w;
      if(same>=0)
        {
         if(rows[r].time>wanted_d[same])
           {
            wanted[same]=name;   // a later D of the same X: it is the one drawn
            wanted_row[same]=r;
            wanted_d[same]=rows[r].time;
           }
         continue;
        }
      const int n=::ArraySize(wanted);
      ::ArrayResize(wanted,n+1,32);
      ::ArrayResize(wanted_group,n+1,32);
      ::ArrayResize(wanted_row,n+1,32);
      ::ArrayResize(wanted_d,n+1,32);
      wanted[n]=name;
      wanted_group[n]=group;
      wanted_row[n]=r;
      wanted_d[n]=rows[r].time;
     }
   //--- A shape not wanted any more goes; the names of the ones that stay are kept
   string kept[];
   for(int i=this.m_GraphElementsCollection.ChildrenTotal()-1;i>=0;i--)
     {
      CGBaseObj *child=this.m_GraphElementsCollection.Child(i);
      if(dynamic_cast<CPivotPatternShape *>(child)==NULL)
         continue;
      bool is_wanted=false;
      for(int w=0;w<::ArraySize(wanted) && !is_wanted;w++)
         is_wanted=(wanted[w]==child.Name());
      if(is_wanted)
        {
         const int n=::ArraySize(kept);
         ::ArrayResize(kept,n+1,32);
         kept[n]=child.Name();
         debug_kept++;
         continue;
        }
      this.m_GraphElementsCollection.DeleteChild(child);
      delete child;
      debug_deleted++;
     }
   const ulong debug_t1=::GetMicrosecondCount();
   //--- A wanted shape that is not on the chart yet is made (a row told twice is made once: its name goes to kept)
   for(int w=0;w<::ArraySize(wanted);w++)
     {
      bool is_kept=false;
      for(int k=0;k<::ArraySize(kept) && !is_kept;k++)
         is_kept=(kept[k]==wanted[w]);
      if(is_kept)
         continue;
      const int r=wanted_row[w];
      const ENUM_BAR_INFOR_TYPE type=(ENUM_BAR_INFOR_TYPE)rows[r].type;
      long times[];
      double prices[];
      bool highs[];
      if(series.GetBarControl().PivotPoints(type,(datetime)rows[r].time,times,prices,highs)==0)
         continue;
      CBarInformationSetting *setting=this.m_BarInformationManager.Read_RAM(type);
      const bool is_buy=(rows[r].side==SIGNAL_DIRECTION_BUY);
      string title=setting.Name();
      if(type>=BAR_INFOR_TYPE_GARTLEY && type<=BAR_INFOR_TYPE_FIVE_DRIVES)
         title=(is_buy ? "Bullish " : "Bearish ")+title;   // New in V5: the side in the name of a Harmonic, as the Reference ("Bearish Butterfly")
      CPivotPatternShape *shape=new CPivotPatternShape();
      if(shape==NULL || !shape.Create(this.m_ChartObj.ID(),wanted[w],type,times,prices,highs,is_buy,title) ||
         !this.m_GraphElementsCollection.AddChild(shape))
        {
         delete shape;
         continue;
        }
      const int n=::ArraySize(kept);
      ::ArrayResize(kept,n+1,32);
      kept[n]=wanted[w];
      debug_made++;
     }
   string debug_text="MY DEBUG CBarMarkerCollection::SyncPivotPatterns: "+(string)debug_kept+" shapes kept, "+(string)debug_deleted+" deleted in "+
                     (string)((debug_t1-debug_t0)/1000)+" ms, "+(string)debug_made+" made in "+(string)((::GetMicrosecondCount()-debug_t1)/1000)+" ms";
   ::Print(debug_text);
  }
 //+------------------------------------------------------------------+
 //| New in V5: the first pivot (X) of the row of a pivot pattern,    |
 //| asked of CBarControl::PivotPoints once a row (Avoid Bug: the View |
 //| does only what changed). Another pair: the cache goes            |
 //+------------------------------------------------------------------+
 long CBarMarkerCollection::PivotX(CBarSeriesDE *series,const string pair,const ENUM_BAR_INFOR_TYPE type,const long d_time,const long side)
  {
   if(pair!=this.m_pivot_pair)
     {
      this.m_pivot_pair=pair;
      ::ArrayResize(this.m_pivot_key,0,64);
      ::ArrayResize(this.m_pivot_x,0,64);
     }
   const string key=(string)(long)type+"_"+(string)d_time+"_"+(string)side;
   for(int i=0;i<::ArraySize(this.m_pivot_key);i++)
      if(this.m_pivot_key[i]==key)
         return this.m_pivot_x[i];
   long times[];
   double prices[];
   bool highs[];
   if(series==NULL || series.GetBarControl().PivotPoints(type,(datetime)d_time,times,prices,highs)==0)
      return 0;   // not cached: asked again when the bars are there
   const int n=::ArraySize(this.m_pivot_key);
   ::ArrayResize(this.m_pivot_key,n+1,64);
   ::ArrayResize(this.m_pivot_x,n+1,64);
   this.m_pivot_key[n]=key;
   this.m_pivot_x[n]=times[0];
   return times[0];
  }
 //+------------------------------------------------------------------+
 //| New in V5: the pattern drawn on the point x, y of the chart       |
 //+------------------------------------------------------------------+
 CPivotPatternShape *CBarMarkerCollection::PatternAt(const int x,const int y)
  {
   if(this.m_GraphElementsCollection==NULL || this.m_ChartObj==NULL)
      return NULL;
   //--- No pattern drawn: the chart is not asked
   bool any=false;
   for(int i=0;i<this.m_GraphElementsCollection.ChildrenTotal() && !any;i++)
      any=(dynamic_cast<CPivotPatternShape *>(this.m_GraphElementsCollection.Child(i))!=NULL);
   if(!any)
      return NULL;
   //--- One reference point of the chart, as CStrategyTrade::Arrange: the first visible bar at the top price
   const string sym=this.m_ChartObj.Symbol();
   const ENUM_TIMEFRAMES tf=this.m_ChartObj.Timeframe();
   const int first_visible_bar=this.m_ChartObj.FirstVisibleBars();
   const int scale=this.m_ChartObj.Scale();
   const int height=this.m_ChartObj.HeightInPixels();
   const double price_max=this.m_ChartObj.PriceMax();
   const double price_min=this.m_ChartObj.PriceMin();
   const datetime ref_time=::iTime(sym,tf,first_visible_bar);
   int ref_x=0,ref_y=0;
   if(height<=0 || price_max<=price_min || ref_time==0 || !::ChartTimePriceToXY(this.m_ChartObj.ID(),0,ref_time,price_max,ref_x,ref_y))
      return NULL;
   const double pixels=height/(price_max-price_min);
   for(int i=this.m_GraphElementsCollection.ChildrenTotal()-1;i>=0;i--)
     {
      CPivotPatternShape *shape=dynamic_cast<CPivotPatternShape *>(this.m_GraphElementsCollection.Child(i));
      if(shape!=NULL && shape.HitTest(sym,tf,first_visible_bar,ref_x,ref_y,scale,pixels,price_max,x,y))
         return shape;
     }
   return NULL;
  }
 //+------------------------------------------------------------------+
 //| New in V5: the left button down on a pattern, then up on it at   |
 //| the same place (not a drag of the chart): the chart shows it from |
 //| its first pivot to its last (as a click on a CStrategyTrade line) |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::OnMouse(const long lparam,const double dparam,const string sparam)
  {
   const int x=(int)lparam,y=(int)dparam;
   const bool left=((((int)::StringToInteger(sparam))&MOUSE_BUTT_KEY_STATE_LEFT)!=0);
   if(left)
     {
      if(this.m_mouse_down)
         return;   // still down: asked once, when it went down
      this.m_mouse_down=true;
      this.m_press_x=x;
      this.m_press_y=y;
      CPivotPatternShape *pressed=this.PatternAt(x,y);
      this.m_press_shape=(pressed!=NULL ? pressed.Name() : "");
      return;
     }
   if(!this.m_mouse_down)
      return;
   this.m_mouse_down=false;
   const string press_shape=this.m_press_shape;
   this.m_press_shape="";
   if(press_shape=="" || ::MathAbs(x-this.m_press_x)>PIVOT_SHAPE_HIT_PIXELS || ::MathAbs(y-this.m_press_y)>PIVOT_SHAPE_HIT_PIXELS)
      return;   // not on a pattern, or the chart was dragged
   CPivotPatternShape *shape=this.PatternAt(x,y);
   if(shape==NULL || shape.Name()!=press_shape)
      return;
   const ENUM_SIGNAL_DIRECTION side=(shape.IsBuy() ? SIGNAL_DIRECTION_BUY : SIGNAL_DIRECTION_SELL);
   this.EventSend((ushort)BAR_MARKER_EVENT_PATTERN_CLICK,this.EventPack(shape.FirstTime(),(long)shape.PatternType(),side,false),(double)(long)shape.LastTime(),this.m_ChartObj.Symbol());
  }
 //+------------------------------------------------------------------+
 //| The markers and the box on the candle go                         |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::DeleteMarkers(void)
  {
   if(this.m_GraphElementsCollection==NULL)
      return;   // OnInit stopped before OnInitEvent: no marker was made
   CBarMarker::ReleaseBox();
   for(int i=this.m_GraphElementsCollection.ChildrenTotal()-1;i>=0;i--)
     {
      CGBaseObj *child=this.m_GraphElementsCollection.Child(i);
      if(dynamic_cast<CBarMarker *>(child)==NULL && dynamic_cast<CStrategyTrade *>(child)==NULL && dynamic_cast<CPivotPatternShape *>(child)==NULL)
         continue;
      this.m_GraphElementsCollection.DeleteChild(child);
      delete child;
     }
  }
 //+------------------------------------------------------------------+
 //| A candle to draw again at SyncPending, once                      |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::AddPending(const datetime bar)
  {
   const int total=::ArraySize(this.m_pending_bars);
   for(int i=0;i<total;i++)
      if(this.m_pending_bars[i]==bar)
         return;
   ::ArrayResize(this.m_pending_bars,total+1,16);
   this.m_pending_bars[total]=bar;
  }
 //+------------------------------------------------------------------+
 //| What the events of the drain asked, drawn once: every candle in   |
 //| view (it holds the candles told too), else each candle told       |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::SyncPending(void)
  {
   if(!this.m_pending_all && ::ArraySize(this.m_pending_bars)==0)
      return;
   if(this.m_ChartObj==NULL || !this.m_ChartObj.IsAvailable())
      return;   // the chart is changing: kept for the next drain
   if(this.m_pending_all)
      this.SyncMarkers();
   else
      for(int i=0;i<::ArraySize(this.m_pending_bars);i++)
         this.SyncMarkers(this.m_pending_bars[i]);
   this.m_pending_all=false;
   ::ArrayResize(this.m_pending_bars,0,16);
  }
 //+------------------------------------------------------------------+
 //| What changed what the markers show                               |
 //+------------------------------------------------------------------+
 void CBarMarkerCollection::OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   if(this.m_ChartObj==NULL)
      return;   // OnInit stopped before the setters
   //--- The id is looked at first, the chart is read after (&& stops at the id): ChartSymbol / ChartPeriod wait for the chart,
   //--- they were read at every event (TICK_EVENT_NEW, ACCOUNT_EVENT_PROPERTY_CHANGED: up to 949 ms an event, MY DEBUG DispatchEvent 2026-11-26)
   //--- CChartObj: the chart shows other bars or prices: the rows of the bars in view (Read_RAM loads what RAM has not)
   //--- Change 2026-11-26: a branch notes what is to be drawn (AddPending, m_pending_all), SyncPending draws it once at the end of the drain
   //--- New in V5: the mouse: a click on a pattern (the chart is asked only when the left button goes down or up)
   if(id==CHARTEVENT_MOUSE_MOVE)
     {
      this.OnMouse(lparam,dparam,sparam);
      return;
     }
   //--- New in V5: a parameter of a type changed (its rows and their pivots may change): the first pivots are asked again
   if(id==CHARTEVENT_CUSTOM+BAR_INFORMATION_MANAGER_EVENT_SETUP_CHANGED)
      this.m_pivot_pair="";
   if(id==CHARTEVENT_CUSTOM+CHART_OBJ_EVENT_VISIBLE_CHANGE && (long)dparam==(long)this.m_ChartObj.Timeframe())
     {
      this.m_pending_all=true;
      return;
     }
   //--- The data changed: the rows are read again
   if((id==CHARTEVENT_CUSTOM+SERIES_EVENTS_PATTERN || id==CHARTEVENT_CUSTOM+SERIES_EVENTS_SWING || id==CHARTEVENT_CUSTOM+SERIES_EVENTS_BOS ||
       id==CHARTEVENT_CUSTOM+SERIES_EVENTS_CHOCH || id==CHARTEVENT_CUSTOM+SERIES_EVENTS_SIGNAL ||
       id==CHARTEVENT_CUSTOM+SERIES_EVENTS_PATTERN_FOUND || id==CHARTEVENT_CUSTOM+SERIES_EVENTS_PATTERN_INVALID) && (long)dparam==(long)this.m_ChartObj.Timeframe())
     {
      datetime bar;
      long key;
      ENUM_SIGNAL_DIRECTION side;
      bool is_new;
      string symbol,extra;
      this.EventUnpack(lparam,bar,key,side,is_new);
      this.EventUnpackText(sparam,symbol,extra);
      //--- The symbol of the event is compared with ::Symbol() first (the program's chart, no wait), the chart is asked only when it matches:
      //--- an event of another pair on the same tf waited for ChartSymbol for nothing (137-175 ms, MY DEBUG DispatchEvent 2026-11-26)
      if(symbol==::Symbol() && symbol==this.m_ChartObj.Symbol())
         this.AddPending(bar);   // the library found something on a candle of the chart pair
     }
   //--- A strategy entered or exited (dparam = the tf of its series, its key = the strategy_id): the candle of the chart that holds the bar
   if(id==CHARTEVENT_CUSTOM+STRATEGY_EVENT_ENTRY || id==CHARTEVENT_CUSTOM+STRATEGY_EVENT_EXIT)
     {
      datetime bar;
      long key;
      ENUM_SIGNAL_DIRECTION side;
      bool is_new;
      string symbol,extra;
      this.EventUnpack(lparam,bar,key,side,is_new);
      this.EventUnpackText(sparam,symbol,extra);
      if(symbol==::Symbol() && this.m_StrategyCollection!=NULL)   // another pair: the chart is not asked (as above)
        {
         const string chart_symbol=this.m_ChartObj.Symbol();
         const ENUM_TIMEFRAMES chart_tf=this.m_ChartObj.Timeframe();
         //--- Change 2026-11-29 (a strategy has no tf, the view joins): the rows of the tf the strategy is drawn from on this chart (the smallest tf of its slots:
         //--- on every chart tf). Was: dparam == the chart tf only (an entry of Signal Pulse, M5, was not drawn live on M1). The candle as CollectStrategies
         CStrategySetting *setting=(this.m_StrategyManager!=NULL ? this.m_StrategyManager.Read_RAM(key) : NULL);
         const datetime at=(datetime)((long)bar+(setting!=NULL && setting.Bar0() ? 0 : ::PeriodSeconds((ENUM_TIMEFRAMES)(long)dparam)-1));
         const int shift=::iBarShift(chart_symbol,chart_tf,at,false);
         if(symbol==chart_symbol && (long)dparam==(long)this.m_StrategyCollection.JudgedTimeframe(key,chart_tf) && shift>=0)
            this.AddPending(::iTime(chart_symbol,chart_tf,shift));
        }
     }
   //--- Python wrote its part and the collections read it to RAM (they hear it before), a template went, the rows of a type went (its parameter changed): drawn once
   if(id==CHARTEVENT_CUSTOM+PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE ||
      id==CHARTEVENT_CUSTOM+INDICATOR_TEMPLATE_MANAGER_EVENT_DELETE ||
      id==CHARTEVENT_CUSTOM+BAR_INFORMATION_MANAGER_EVENT_SETUP_CHANGED)
      this.m_pending_all=true;
   //--- The view: a switch of what is shown changed, the data did not. The markers decide again (CBarMarker::Arrange)
   if((id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_BUYSELL_CHANGED && sparam==this.m_ChartObj.Symbol() && (ENUM_TIMEFRAMES)lparam==this.m_ChartObj.Timeframe()) ||
      id==CHARTEVENT_CUSTOM+BAR_INFORMATION_MANAGER_EVENT_SHOW_CHANGED ||
      id==CHARTEVENT_CUSTOM+INDICATOR_TEMPLATE_MANAGER_EVENT_BUYSELL_CHANGED ||
      id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_SHOW_CHANGED)
     {
      CBarMarker::Arrange(this.m_GraphElementsCollection,this.m_ChartObj,this.m_SymbolTFManager,this.m_BarInformationManager,this.m_IndicatorTemplateManager,this.m_StrategyManager);
      CStrategyTrade::Arrange(this.m_GraphElementsCollection,this.m_ChartObj,this.m_StrategyManager);
      ::ChartRedraw(this.m_ChartObj.ID());
     }
  }
#endif // CBARMARKERCOLLECTION_MQH_IMPLEMENTATION
#endif // __BARMARKERCOLLECTION_MQH__
