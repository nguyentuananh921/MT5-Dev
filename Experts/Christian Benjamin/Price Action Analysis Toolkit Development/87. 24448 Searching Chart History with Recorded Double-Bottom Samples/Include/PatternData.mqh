//+------------------------------------------------------------------+
//|                                                  PatternData.mqh |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.0"

#ifndef PART83_PATTERNDATA_MQH
#define PART83_PATTERNDATA_MQH

//--- Enumerates the pattern categories supported by the library
enum ENUM_PATTERN_TYPE
  {
   PATTERN_DOUBLE_BOTTOM_CANDIDATE = 0
  };

//--- Describes candle direction after comparing open and close
enum ENUM_CANDLE_DIRECTION
  {
   CANDLE_BULLISH,
   CANDLE_BEARISH,
   CANDLE_DOJI
  };

#define MAX_NOTES_LENGTH 256
#define STORAGE_FOLDER "PatternLibrary\\"

//+------------------------------------------------------------------+
//| Accepts concrete standard chart periods only                     |
//+------------------------------------------------------------------+
bool PatternTimeframeValid(ENUM_TIMEFRAMES tf)
  {
   switch(tf)
     {
      case PERIOD_M1:
      case PERIOD_M2:
      case PERIOD_M3:
      case PERIOD_M4:
      case PERIOD_M5:
      case PERIOD_M6:
      case PERIOD_M10:
      case PERIOD_M12:
      case PERIOD_M15:
      case PERIOD_M20:
      case PERIOD_M30:
      case PERIOD_H1:
      case PERIOD_H2:
      case PERIOD_H3:
      case PERIOD_H4:
      case PERIOD_H6:
      case PERIOD_H8:
      case PERIOD_H12:
      case PERIOD_D1:
      case PERIOD_W1:
      case PERIOD_MN1:
         return(true);
     }
   return(false);
  }

//--- Stores raw, derived and normalized values for one candle
struct SCandleData
  {
   datetime          time;
   double            open, high, low, close;
   long              tick_volume;
   double            range, body, upper_wick, lower_wick;
   ENUM_CANDLE_DIRECTION direction;
   double            norm_open, norm_high, norm_low, norm_close;
  };

//--- Stores metadata and the complete candle sequence for one sample
struct SPatternSample
  {
   ulong             id;
   ENUM_PATTERN_TYPE pattern_type;
   string            symbol;
   ENUM_TIMEFRAMES   timeframe;
   datetime          start_time, end_time;
   int               bars;
   double            price_high, price_low;
   SCandleData       candles[];
   string            notes;
   double            norm_reference_price;
   bool              is_normalized;
  };

//+------------------------------------------------------------------+
//| Calculate candle range, body, wicks and direction                |
//+------------------------------------------------------------------+
void CalculateCandleDerived(SCandleData &candle)
  {
//--- Derive the candle geometry from its OHLC prices
   candle.range = candle.high - candle.low;
   candle.body = MathAbs(candle.close - candle.open);
   candle.upper_wick = candle.high - MathMax(candle.open, candle.close);
   candle.lower_wick = MathMin(candle.open, candle.close) - candle.low;
   double diff = candle.close - candle.open;
   double tolerance = candle.range * 0.10;
//--- A body no larger than 10% of the range is a descriptive doji label.
   if(candle.body <= tolerance)
      candle.direction = CANDLE_DOJI;
   else
      if(diff > 0.0)
         candle.direction = CANDLE_BULLISH;
      else
         candle.direction = CANDLE_BEARISH;
  }

//+------------------------------------------------------------------+
//| Copy one candle structure                                        |
//+------------------------------------------------------------------+
void CopyCandleData(const SCandleData &src, SCandleData &dst)
  {
   dst = src;
  }

//+------------------------------------------------------------------+
//| Initialize an empty pattern sample                               |
//+------------------------------------------------------------------+
void InitPatternSample(SPatternSample &sample, ulong id, ENUM_PATTERN_TYPE type,
                       string symbol, ENUM_TIMEFRAMES tf,
                       datetime start, datetime end, string notes = "")
  {
//--- Store sample identity and reset all calculated fields
   sample.id = id;
   sample.pattern_type = type;
   sample.symbol = symbol;
   sample.timeframe = tf;
   sample.start_time = start;
   sample.end_time = end;
   sample.notes = notes;
   sample.bars = 0;
   sample.price_high = 0.0;
   sample.price_low = DBL_MAX;
   sample.norm_reference_price = 0.0;
   sample.is_normalized = false;
   ArrayResize(sample.candles, 0);
  }

//+------------------------------------------------------------------+
//| Append one candle and update the sample boundaries               |
//+------------------------------------------------------------------+
bool AddCandleToSample(SPatternSample &sample, const SCandleData &candle)
  {
//--- Grow the dynamic array by one element and copy the candle
   int idx = ArraySize(sample.candles);
   if(ArrayResize(sample.candles, idx + 1) != idx + 1)
      return(false);
   CopyCandleData(candle, sample.candles[idx]);
//--- Maintain the high, low and bar count incrementally
   if(candle.high > sample.price_high)
      sample.price_high = candle.high;
   if(candle.low < sample.price_low)
      sample.price_low = candle.low;
   sample.bars = idx + 1;
   return(true);
  }

//+------------------------------------------------------------------+
//+------------------------------------------------------------------+
//| Normalize candle prices as percentage changes from first close   |
//+------------------------------------------------------------------+
bool NormalizeSample(SPatternSample &sample)
  {
//--- Technical normalization requires at least two candles and a valid base
   if(sample.bars < 2 || sample.bars != ArraySize(sample.candles))
      return(false);
   double ref = sample.candles[0].close;
   if(!MathIsValidNumber(ref) || ref <= 0.0)
      return(false);
   sample.norm_reference_price = ref;
//--- Express every OHLC value relative to the same reference close
   for(int i = 0; i < sample.bars; i++)
     {
      sample.candles[i].norm_open  = (sample.candles[i].open  - ref) / ref * 100.0;
      sample.candles[i].norm_high  = (sample.candles[i].high  - ref) / ref * 100.0;
      sample.candles[i].norm_low   = (sample.candles[i].low   - ref) / ref * 100.0;
      sample.candles[i].norm_close = (sample.candles[i].close - ref) / ref * 100.0;
     }
   sample.is_normalized = true;
   return(true);
  }

#endif
//+------------------------------------------------------------------+