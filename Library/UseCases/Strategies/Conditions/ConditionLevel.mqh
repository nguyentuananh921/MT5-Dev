//+------------------------------------------------------------------+
//|                                               ConditionLevel.mqh |
//|                                     Copyright 2026, Anhnt        |
//| Rule "level": buffer 0 of the slot below its oversold level =    |
//| BUY, above its overbought level = SELL (a state). The levels: of |
//| the slot (CStrategySlots::Levels: the ones of the type for now). |
//| Reference: Christian Benjamin, Price Action Analysis Toolkit     |
//| Development 07. 16861 Signal_Pulse_EA (k < 25 / k > 80 on the    |
//| three tf). New in V5 (2026-11-29)                                |
//+------------------------------------------------------------------+
#ifndef __CONDITIONLEVEL_MQH__
#define __CONDITIONLEVEL_MQH__
 #include "ConditionJudge.mqh"
 class CConditionLevel : public CConditionJudge
  {
   public:
    virtual string    Rule(void) const { return "level"; }
    virtual bool      Direction(CStrategySlots *slots,const string slot,const string symbol,const ENUM_TIMEFRAMES timeframe,const int shift,ENUM_SIGNAL_DIRECTION &side) const;
  };
 bool CConditionLevel::Direction(CStrategySlots *slots,const string slot,const string symbol,const ENUM_TIMEFRAMES timeframe,const int shift,ENUM_SIGNAL_DIRECTION &side) const
  {
   side=SIGNAL_DIRECTION_NONE;
   CIndicatorDE *indicator=slots.Indicator(slot);
   const datetime time=::iTime(symbol,timeframe,shift);
   double level_high=0.0,level_low=0.0;
   if(indicator==NULL || time==0 || !slots.Levels(slot,level_high,level_low))
      return false;
   const double value=indicator.Value(0,time);
   if(value==EMPTY_VALUE || !::MathIsValidNumber(value))
      return false;
   if(value<level_low)
      side=SIGNAL_DIRECTION_BUY;
   else if(value>level_high)
      side=SIGNAL_DIRECTION_SELL;
   return true;
  }
#endif // __CONDITIONLEVEL_MQH__
