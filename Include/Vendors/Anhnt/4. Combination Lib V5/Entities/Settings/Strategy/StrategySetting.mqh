//+------------------------------------------------------------------+
//|                                              StrategySetting.mqh |
//|                                     Copyright 2026, Anhnt        |
//| 1 instance = 1 row of Setting_Strategy and its rows of           |
//| Setting_StrategyIndicator (its slots) and                        |
//| Setting_StrategyCondition (its conditions)                       |
//| New in V5, as CBarInformationSetting                             |
//+------------------------------------------------------------------+
#ifndef __STRATEGYSETTING_MQH__
#define __STRATEGYSETTING_MQH__
 #include <Arrays\ArrayObj.mqh>
 #include "StrategyIndicatorSetting.mqh"
 #include "StrategyConditionSetting.mqh"
 #include "..\..\Defines\EventDefines.mqh"
#ifndef CSTRATEGYSETTING_MQH_DECLARATION
#define CSTRATEGYSETTING_MQH_DECLARATION
 class CStrategySetting : public CBaseObj
  {
    private:
     long                       m_strategy_id;     // identity
     string                     m_reference;       // a note to find where it comes from (the article, the EA)
     //--- No tf of its own: each slot has its tf (PERIOD_CURRENT: the Period it is judged / drawn / traded on)
     //--- Three flags, each its own meaning (Change 2026-11-28: trading_enabled / m_enabled_trading renamed, its meaning is not trading):
     //---  strategy_enabled: the first layer of the strategy (the user). ON: the templates of its slots are made, the strategy makes its signals; only then
     //---                    the others use it (the EA live, Python and XGBoost calculate, Risk trades it when it is in Setting_Risk.EntryStrategies).
     //---                    The strategies of the catalog may stay OFF: nothing is made for them
     //---  strategy_available: every slot has its source (a template of its params; another strategy or the user may have made it, OFF keeps it).
     //---                    A strategy may be available without being enabled (its slots are the ones of other strategies): it is still not used, not shown in
     //---                    Auto of the Trading tab, so it is never in Setting_Risk.EntryStrategies. Available alone means nothing for the user
     //---  show_on_chart:    only the drawing
     //--- Live (EA) and calculated (Python): strategy_enabled and strategy_available
     bool                       m_strategy_enabled; // Setting_Strategy.strategy_enabled
     bool                       m_strategy_available; // Setting_Strategy.strategy_available (m_available is the one of CBaseObj: the chart). 2026-11-28: was m_slots_available / available
     bool                       m_show_on_chart;   // its entries are drawn on the chart (CBarMarker)
     bool                       m_bar0;            // 2026-11-29: judged on bar 0 at each tick (Bar0)
     CArrayObj                  m_list_indicator;  // CStrategyIndicatorSetting, in the order of the table
     CArrayObj                  m_list_condition;  // CStrategyConditionSetting
    public:
                                CStrategySetting(const long strategy_id,const string name,const string reference);
                               ~CStrategySetting(void) {}
     long                       StrategyId(void)      const { return m_strategy_id;   }
     string                     Name(void)            const { return m_name;          }
     string                     Reference(void)       const { return m_reference;     }
   //--- show_on_chart fires STRATEGY_MANAGER_EVENT_SHOW_CHANGED when it changes, unless notify is false
     bool                       ShowOnChart(void)     const { return m_show_on_chart; }
     void                       ShowOnChart(const bool on,const bool notify=true);
   //--- strategy_enabled fires STRATEGY_MANAGER_EVENT_ENABLED_CHANGED, strategy_available STRATEGY_MANAGER_EVENT_AVAILABLE_CHANGED when they change, unless notify is false
     bool                       StrategyEnabled(void) const { return m_strategy_enabled; }
     void                       StrategyEnabled(const bool on,const bool notify=true);
     bool                       StrategyAvailable(void)  const { return m_strategy_available; }
     void                       StrategyAvailable(const bool on,const bool notify=true);
   //--- The EA judges it live (CStrategyCollection): enabled and its slots are there. Change 2026-11-28: was available and (enabled or shown)
     bool                       IsLive(void)          const { return m_strategy_available && m_strategy_enabled; }
   //--- 2026-11-29 (Concepts.md, Strategy: it hears the Events of the Objects of its slots, on their tf): every slot on a tf of its own: the Events come at
   //--- the bars of those tfs, the smallest of them holds them all (one list of entries for the symbol, whatever the chart: judged, saved and drawn on it).
   //--- A slot with no tf (PERIOD_CURRENT: the Period of the pair) returns PERIOD_CURRENT: every Period has its own entries
     ENUM_TIMEFRAMES            EventTimeframe(void) const;
   //--- 2026-11-29: judged on bar 0 at each tick (as a source EA that reads shift 0 in OnTick, Signal Pulse): an entry is the tick its conditions start to hold,
   //--- at the time of that tick. The EA judges it on RAM; the HistoryPythonTickWorker calculates and saves it from the ticks (Setting_Strategy.bar0)
     bool                       Bar0(void)            const { return m_bar0; }
     void                       Bar0(const bool on)         { m_bar0 = on;   }
   //--- The slots and the conditions: (1) one more, (2) how many, (3) one of them
     bool                       AddIndicator(const string slot,const ENUM_OBJECT_DE_TYPE collection,const long source_id,const ENUM_TIMEFRAMES tf,const string params);
     bool                       AddCondition(const string role,const ENUM_SIGNAL_DIRECTION signal_direction,const string slot,const string rule);
     int                        IndicatorsTotal(void) const { return m_list_indicator.Total(); }
     int                        ConditionsTotal(void) const { return m_list_condition.Total(); }
     CStrategyIndicatorSetting *Indicator(const int index) const { return m_list_indicator.At(index); }
     CStrategyIndicatorSetting *Indicator(const string slot) const;   // by its name (NULL: none)
     CStrategyConditionSetting *Condition(const int index) const { return m_list_condition.At(index); }
  };
#endif // CSTRATEGYSETTING_MQH_DECLARATION
#ifndef CSTRATEGYSETTING_MQH_IMPLEMENTATION
#define CSTRATEGYSETTING_MQH_IMPLEMENTATION
 CStrategySetting::CStrategySetting(const long strategy_id,const string name,const string reference) :
                                    m_strategy_id(strategy_id),m_reference(reference),m_strategy_enabled(false),m_strategy_available(false),m_show_on_chart(false),m_bar0(false)
  {
   this.m_object_type=OBJECT_DE_TYPE_STRATEGY_SETTING;
   this.m_name=name;   // the name Python, the Web and the user call it
  }
 //--- The event: lparam = the strategy_id
 void CStrategySetting::ShowOnChart(const bool on,const bool notify=true)
  {
   if(m_show_on_chart == on)
      return;
   m_show_on_chart = on;
   if(notify)
      this.EventSend((ushort)STRATEGY_MANAGER_EVENT_SHOW_CHANGED, m_strategy_id, 0.0, "");
  }
 void CStrategySetting::StrategyEnabled(const bool on,const bool notify=true)
  {
   if(m_strategy_enabled == on)
      return;
   m_strategy_enabled = on;
   if(notify)
      this.EventSend((ushort)STRATEGY_MANAGER_EVENT_ENABLED_CHANGED, m_strategy_id, 0.0, "");
  }
 void CStrategySetting::StrategyAvailable(const bool on,const bool notify=true)
  {
   if(m_strategy_available == on)
      return;
   m_strategy_available = on;
   if(notify)
      this.EventSend((ushort)STRATEGY_MANAGER_EVENT_AVAILABLE_CHANGED, m_strategy_id, 0.0, "");
  }
 bool CStrategySetting::AddIndicator(const string slot,const ENUM_OBJECT_DE_TYPE collection,const long source_id,const ENUM_TIMEFRAMES tf,const string params)
  {
   CStrategyIndicatorSetting *row = new CStrategyIndicatorSetting(slot, collection, source_id, tf, params);
   if(row == NULL)
      return false;
   if(!m_list_indicator.Add(row))
     {
      delete row;
      return false;
     }
   return true;
  }
 CStrategyIndicatorSetting *CStrategySetting::Indicator(const string slot) const
  {
   for(int i = 0; i < m_list_indicator.Total(); i++)
     {
      CStrategyIndicatorSetting *row = m_list_indicator.At(i);
      if(row != NULL && row.Slot() == slot)
         return row;
     }
   return NULL;
  }
 ENUM_TIMEFRAMES CStrategySetting::EventTimeframe(void) const
  {
   ENUM_TIMEFRAMES out = PERIOD_CURRENT;
   for(int i = 0; i < m_list_indicator.Total(); i++)
     {
      CStrategyIndicatorSetting *row = m_list_indicator.At(i);
      if(row == NULL)
         continue;
      if(row.Timeframe() == PERIOD_CURRENT)
         return PERIOD_CURRENT;   // a slot on the Period of the pair: the strategy follows the Period
      if(out == PERIOD_CURRENT || ::PeriodSeconds(row.Timeframe()) < ::PeriodSeconds(out))
         out = row.Timeframe();
     }
   return out;
  }
 bool CStrategySetting::AddCondition(const string role,const ENUM_SIGNAL_DIRECTION signal_direction,const string slot,const string rule)
  {
   CStrategyConditionSetting *row = new CStrategyConditionSetting(role, signal_direction, slot, rule);
   if(row == NULL)
      return false;
   if(!m_list_condition.Add(row))
     {
      delete row;
      return false;
     }
   return true;
  }
#endif // CSTRATEGYSETTING_MQH_IMPLEMENTATION
#endif // __STRATEGYSETTING_MQH__
