//+------------------------------------------------------------------+
//|                                            StrategyPairSlots.mqh |
//|                                     Copyright 2026, Anhnt        |
//| The slots of a strategy on a pair (the port CStrategySlots of     |
//| UseCases): its indicator and its basic signal by the name of the |
//| slot, through the collections, on the tf of the slot             |
//| (PERIOD_CURRENT: the tf of the pair). New in V5 (was             |
//| SlotIndicator / SlotSignal of CStrategyCollection)               |
//+------------------------------------------------------------------+
#ifndef __STRATEGYPAIRSLOTS_MQH__
#define __STRATEGYPAIRSLOTS_MQH__
 #include "..\UseCases\Strategies\StrategySlots.mqh"
 #include "Settings\StrategyManager.mqh"
 #include "IndicatorsCollection.mqh"
 #include "SignalsCollection.mqh"
 #include "BarTimeSeriesCollection.mqh"   // New in V5: the bars of a pair, their rows of Bar information (a slot COLLECTION_SERIES_ID)
#ifndef CSTRATEGYPAIRSLOTS_MQH_DECLARATION
#define CSTRATEGYPAIRSLOTS_MQH_DECLARATION
 class CStrategyPairSlots : public CStrategySlots
  {
   private:
    CIndicatorsCollection *m_IndicatorsCollection;   // the EA holds them
    CSignalsCollection    *m_SignalsCollection;
    CStrategyManager      *m_StrategyManager;
    CBarTimeSeriesCollection *m_BarTimeSeriesCollection;   // New in V5: the EA holds it
    CStrategySetting      *m_strategy;               // the strategy and the pair asked now
    string                 m_symbol;
    ENUM_TIMEFRAMES        m_timeframe;
   public:
                           CStrategyPairSlots(void) : m_IndicatorsCollection(NULL),m_SignalsCollection(NULL),m_StrategyManager(NULL),m_BarTimeSeriesCollection(NULL),m_strategy(NULL),
                                                      m_timeframe(PERIOD_CURRENT) {}
    void                   SetBarTimeSeriesCollection(CBarTimeSeriesCollection *collection) { this.m_BarTimeSeriesCollection=collection; }
    void                   SetCollections(CIndicatorsCollection *indicators,CSignalsCollection *signals,CStrategyManager *manager)
                              { this.m_IndicatorsCollection=indicators; this.m_SignalsCollection=signals; this.m_StrategyManager=manager; }
    void                   SetPair(CStrategySetting *strategy,const string symbol,const ENUM_TIMEFRAMES timeframe)
                              { this.m_strategy=strategy; this.m_symbol=symbol; this.m_timeframe=timeframe; }
    virtual CIndicatorDE  *Indicator(const string slot);
    virtual CSignal       *Signal(const string slot);
    virtual CBarControl   *Bars(const string slot,ENUM_BAR_INFOR_TYPE &type);
    virtual bool           Levels(const string slot,double &level_high,double &level_low);
  };
#endif // CSTRATEGYPAIRSLOTS_MQH_DECLARATION
#ifndef CSTRATEGYPAIRSLOTS_MQH_IMPLEMENTATION
#define CSTRATEGYPAIRSLOTS_MQH_IMPLEMENTATION
 CIndicatorDE *CStrategyPairSlots::Indicator(const string slot)
  {
   CStrategyIndicatorSetting *row=(this.m_strategy!=NULL ? this.m_strategy.Indicator(slot) : NULL);
   string params_text;
   if(row==NULL || this.m_IndicatorsCollection==NULL || this.m_StrategyManager==NULL || !this.m_StrategyManager.Read_RAM(row,params_text))
      return NULL;
   return this.m_IndicatorsCollection.GetIndicator((ENUM_INDICATOR)row.SourceId(),params_text,this.m_symbol,(row.Timeframe()!=PERIOD_CURRENT ? row.Timeframe() : this.m_timeframe));
  }
 CSignal *CStrategyPairSlots::Signal(const string slot)
  {
   CStrategyIndicatorSetting *row=(this.m_strategy!=NULL ? this.m_strategy.Indicator(slot) : NULL);
   string params_text;
   if(row==NULL || this.m_SignalsCollection==NULL || this.m_StrategyManager==NULL || !this.m_StrategyManager.Read_RAM(row,params_text))
      return NULL;
   return this.m_SignalsCollection.GetSeries((ENUM_INDICATOR)row.SourceId(),params_text,this.m_symbol,(row.Timeframe()!=PERIOD_CURRENT ? row.Timeframe() : this.m_timeframe));
  }
 CBarControl *CStrategyPairSlots::Bars(const string slot,ENUM_BAR_INFOR_TYPE &type)
  {
   type=(ENUM_BAR_INFOR_TYPE)WRONG_VALUE;
   CStrategyIndicatorSetting *row=(this.m_strategy!=NULL ? this.m_strategy.Indicator(slot) : NULL);
   if(row==NULL || row.Collection()!=COLLECTION_SERIES_ID || this.m_BarTimeSeriesCollection==NULL)
      return NULL;
   CBarSeriesDE *series=this.m_BarTimeSeriesCollection.GetSeries(this.m_symbol,(row.Timeframe()!=PERIOD_CURRENT ? row.Timeframe() : this.m_timeframe));
   if(series==NULL)
      return NULL;
   type=(ENUM_BAR_INFOR_TYPE)row.SourceId();
   return series.GetBarControl();
  }
 bool CStrategyPairSlots::Levels(const string slot,double &level_high,double &level_low)
  {
   level_high=0.0;
   level_low=0.0;
   CStrategyIndicatorSetting *row=(this.m_strategy!=NULL ? this.m_strategy.Indicator(slot) : NULL);
   CIndicatorTemplateManager *templates=(this.m_StrategyManager!=NULL ? this.m_StrategyManager.IndicatorTemplateManager() : NULL);
   return (row!=NULL && row.Collection()==COLLECTION_SIGNALS_ID && templates!=NULL && templates.Read_RAM((ENUM_INDICATOR)row.SourceId(),level_high,level_low));
  }
#endif // CSTRATEGYPAIRSLOTS_MQH_IMPLEMENTATION
#endif // __STRATEGYPAIRSLOTS_MQH__
