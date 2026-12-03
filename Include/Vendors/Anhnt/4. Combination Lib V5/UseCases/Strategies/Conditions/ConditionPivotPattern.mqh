//+------------------------------------------------------------------+
//|                                        ConditionPivotPattern.mqh |
//|                                     Copyright 2026, Anhnt        |
//| Rule "pivot_pattern": the Entry of a pivot pattern (Harmonic,    |
//| Chart Pattern) of the type of the slot (COLLECTION_SERIES_ID) on |
//| the bar: FOUND (the bar completes the Pivot Point Reversal of    |
//| the last pivot D) or CONFIRM (the bar confirms the swing of D).  |
//| One row for both: the engine ANDs the rows of a side, so FOUND   |
//| and CONFIRM are one event here (CBarControl::PatternEntry).      |
//| The side is the side of the pattern (Bearish: SELL).             |
//| Reference: Allan Munene Mutiiria\Automating Trading Strategies   |
//| (08, 15, 27-33): not ported, the lock of one trade per X         |
//| (g_lockedPatternX) and "no position on the symbol": in System    |
//| each Entry is an Event (Trading AGENTS.md, canOpenTrade)         |
//| Python: Strategy\engine.py _pivot_pattern, FOUND and CONFIRM     |
//| (pivot_patterns.founds / confirms) for the history. New in V5    |
//+------------------------------------------------------------------+
#ifndef __CONDITIONPIVOTPATTERN_MQH__
#define __CONDITIONPIVOTPATTERN_MQH__
 #include "ConditionJudge.mqh"
 #include "..\..\..\Entities\BarSeries\BarControl.mqh"
 class CConditionPivotPattern : public CConditionJudge
  {
   public:
    virtual string    Rule(void) const { return "pivot_pattern"; }
    virtual bool      IsEvent(void) const { return true; }   // 2026-11-29: an Event, not a state (CConditionJudge::IsEvent)
    virtual bool      Direction(CStrategySlots *slots,const string slot,const string symbol,const ENUM_TIMEFRAMES timeframe,const int shift,ENUM_SIGNAL_DIRECTION &side) const;
  };
 bool CConditionPivotPattern::Direction(CStrategySlots *slots,const string slot,const string symbol,const ENUM_TIMEFRAMES timeframe,const int shift,ENUM_SIGNAL_DIRECTION &side) const
  {
   side=SIGNAL_DIRECTION_NONE;
   ENUM_BAR_INFOR_TYPE type;
   CBarControl *control=slots.Bars(slot,type);
   const datetime time=::iTime(symbol,timeframe,shift);
   if(control==NULL || time==0)
      return false;   // the bars of the pair are not there yet
   return control.PatternEntry(type,time,side);
  }
#endif // __CONDITIONPIVOTPATTERN_MQH__
