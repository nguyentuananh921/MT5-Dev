//+------------------------------------------------------------------+
//|                                             PatternExtractor.mqh |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.0"

#ifndef PART83_PATTERNEXTRACTOR_MQH
#define PART83_PATTERNEXTRACTOR_MQH


#include "PatternData.mqh"

//+------------------------------------------------------------------+
//| Extract all candles between the rectangle's time coordinates     |
//+------------------------------------------------------------------+
bool ExtractFromRectangle(string symbol, ENUM_TIMEFRAMES tf, string rect_name,
                          SPatternSample &sample, string &error)
  {
//--- Confirm that the selection object exists on the current chart
   if(ObjectFind(0, rect_name) < 0 ||
      ObjectGetInteger(0, rect_name, OBJPROP_TYPE) != OBJ_RECTANGLE)
     {
      error = "Rectangle not found.";
      return(false);
     }
//--- Read and order the rectangle's two time anchors
   datetime t1 = (datetime)ObjectGetInteger(0, rect_name, OBJPROP_TIME, 0);
   datetime t2 = (datetime)ObjectGetInteger(0, rect_name, OBJPROP_TIME, 1);
   if(t1 == 0 || t2 == 0 || t1 == t2)
     {
      error = "Invalid time range.";
      return(false);
     }
   if(t1 > t2)
     {
      datetime tmp = t1;
      t1 = t2;
      t2 = tmp;
     }

//--- Request historical bars covered by the selected time interval
   MqlRates rates[];
   int copied = CopyRates(symbol, tf, t1, t2, rates);
   if(copied < 2 || copied > 100000 ||
      !SeriesInfoInteger(symbol, tf, SERIES_SYNCHRONIZED))
     {
      error = "Need 2-100000 candles and synchronized history.";
      return(false);
     }

//--- Convert each MqlRates record into the educational sample format
   InitPatternSample(sample, 0, PATTERN_DOUBLE_BOTTOM_CANDIDATE, symbol, tf, t1, t2, "");
   for(int i = 0; i < copied; i++)
     {
      //--- Copy raw prices and calculate candle-level features
      SCandleData c;
      c.time = rates[i].time;
      c.open = rates[i].open;
      c.high = rates[i].high;
      c.low = rates[i].low;
      c.close = rates[i].close;
      c.tick_volume = rates[i].tick_volume;
      CalculateCandleDerived(c);
      c.norm_open = c.norm_high = c.norm_low = c.norm_close = 0.0;
      if(!AddCandleToSample(sample, c))
        {
         error = "Unable to allocate candle storage.";
         return(false);
        }
     }
//--- Normalize price scale; no pattern validation or length alignment is performed.
   if(!NormalizeSample(sample))
     {
      error = "Normalization failed.";
      return(false);
     }
//--- Use actual copied bar times as the final sample boundaries
   sample.start_time = sample.candles[0].time;
   sample.end_time = sample.candles[sample.bars - 1].time;
   error = "";
   return(true);
  }

#endif
//+------------------------------------------------------------------+