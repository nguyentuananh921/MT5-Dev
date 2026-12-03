//+------------------------------------------------------------------+
//|                                           ConditionBandTouch.mqh |
//|                                     Copyright 2026, Anhnt        |
//| Rule "band_touch": the close of the bar at or beyond a band of   |
//| the slot (Bollinger Bands: buffer 1 upper, buffer 2 lower): at   |
//| or below the lower = BUY, at or above the upper = SELL. A state, |
//| as the signal of Envelopes (closed beyond a band).               |
//| Reference: Christian Benjamin, Price Action Analysis Toolkit     |
//| Development 07. 16861 Signal_Pulse_EA (close <= lower / >= upper |
//| on M5, M15, M30: one slot a tf). New in V5 (2026-11-28)          |
//+------------------------------------------------------------------+
#ifndef __CONDITIONBANDTOUCH_MQH__
#define __CONDITIONBANDTOUCH_MQH__
 #include "ConditionJudge.mqh"
 #define CONDITION_BAND_UPPER   (1)   // the buffer of the upper band (iBands UPPER_BAND)
 #define CONDITION_BAND_LOWER   (2)   // the buffer of the lower band (iBands LOWER_BAND)
 class CConditionBandTouch : public CConditionJudge
  {
   public:
    virtual string    Rule(void) const { return "band_touch"; }
    virtual bool      Direction(CStrategySlots *slots,const string slot,const string symbol,const ENUM_TIMEFRAMES timeframe,const int shift,ENUM_SIGNAL_DIRECTION &side) const;
  };
 bool CConditionBandTouch::Direction(CStrategySlots *slots,const string slot,const string symbol,const ENUM_TIMEFRAMES timeframe,const int shift,ENUM_SIGNAL_DIRECTION &side) const
  {
   side=SIGNAL_DIRECTION_NONE;
   CIndicatorDE *bands=slots.Indicator(slot);
   const datetime time=::iTime(symbol,timeframe,shift);
   if(bands==NULL || time==0)
      return false;
   const double upper=bands.Value(CONDITION_BAND_UPPER,time),lower=bands.Value(CONDITION_BAND_LOWER,time);
   if(!Known(upper) || !Known(lower))
      return false;
   const double close=::iClose(symbol,timeframe,shift);
   if(close<=lower)
      side=SIGNAL_DIRECTION_BUY;
   else if(close>=upper)
      side=SIGNAL_DIRECTION_SELL;
   return true;
  }
#endif // __CONDITIONBANDTOUCH_MQH__
