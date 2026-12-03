//+------------------------------------------------------------------+
//|                                                StrategySlots.mqh |
//|                                     Copyright 2026, Anhnt        |
//| The port of a strategy to its slots on a pair: what the judges   |
//| of its conditions read (Concept.md: the sources of the events).  |
//| CStrategyPairSlots (Collections) implements it. New in V5        |
//+------------------------------------------------------------------+
#ifndef __STRATEGYSLOTS_MQH__
#define __STRATEGYSLOTS_MQH__
 #include <Object.mqh>
 #include "..\..\Entities\Indicators\IndicatorDE.mqh"
 #include "..\..\Entities\Signals\Signal.mqh"
 #include "..\..\Entities\Defines\BarDefines.mqh"
 class CBarControl;   // New in V5: the rows of the types of information of the bars of a pair (Entities\BarSeries\BarControl.mqh)
 class CStrategySlots : public CObject
  {
   public:
   //--- The indicator of a slot (its values on RAM), its basic signal (rule "signal"): NULL when its template is not made yet
    virtual CIndicatorDE *Indicator(const string slot) { return NULL; }
    virtual CSignal      *Signal(const string slot)    { return NULL; }
   //--- New in V5: a slot of Bar information (COLLECTION_SERIES_ID): the control of the bars of the pair on the tf of the slot, and the type of the slot.
   //--- NULL when the series of the pair is not there
    virtual CBarControl  *Bars(const string slot,ENUM_BAR_INFOR_TYPE &type) { type=(ENUM_BAR_INFOR_TYPE)WRONG_VALUE; return NULL; }
   //--- 2026-11-29: the levels of the rule of the indicator of a slot (overbought / oversold: the ones of its type until the levels of a slot). False: none
    virtual bool          Levels(const string slot,double &level_high,double &level_low) { level_high=0.0; level_low=0.0; return false; }
  };
#endif // __STRATEGYSLOTS_MQH__
