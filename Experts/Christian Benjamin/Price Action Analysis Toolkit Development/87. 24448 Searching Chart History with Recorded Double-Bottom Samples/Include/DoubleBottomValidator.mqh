//+------------------------------------------------------------------+
//|                                    DoubleBottomValidator.mqh     |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.00"

#ifndef PART84_DOUBLEBOTTOMVALIDATOR_MQH
#define PART84_DOUBLEBOTTOMVALIDATOR_MQH

#include "PatternData.mqh"

//--- Describes the structural state assigned to a recorded sample
enum ENUM_DOUBLE_BOTTOM_STATUS
  {
   DOUBLE_BOTTOM_INVALID = 0,
   DOUBLE_BOTTOM_CANDIDATE,
   DOUBLE_BOTTOM_CONFIRMED,
   DOUBLE_BOTTOM_FAILED
  };

//--- Stores the configurable rules used by the validator
struct SDoubleBottomSettings
  {
   int               pivot_strength;
   int               min_low_separation;
   double            max_low_difference_pct;
   double            min_depth_pct;
   double            min_symmetry_pct;
   double            breakout_buffer_pct;
   double            failure_tolerance_pct;
  };

//--- Stores the selected structure and its calculated measurements
struct SDoubleBottomValidation
  {
   ENUM_DOUBLE_BOTTOM_STATUS status;
   bool              execution_error;
   int               first_low_index;
   int               second_low_index;
   int               neckline_index;
   int               breakout_index;
   int               failure_index;
   int               separation_bars;
   double            first_low_price;
   double            second_low_price;
   double            neckline_price;
   double            pattern_depth;
   double            depth_pct;
   double            low_difference_pct;
   double            symmetry_pct;
   double            recovery_pct;
   double            score;
   string            reason;
  };

//+------------------------------------------------------------------+
//| Initialize the double-bottom validation settings                 |
//+------------------------------------------------------------------+
void InitDoubleBottomSettings(SDoubleBottomSettings &settings,
                              const int pivot_strength,
                              const int min_low_separation,
                              const double max_low_difference_pct,
                              const double min_depth_pct,
                              const double min_symmetry_pct,
                              const double breakout_buffer_pct,
                              const double failure_tolerance_pct)
  {
   settings.pivot_strength = pivot_strength;
   settings.min_low_separation = min_low_separation;
   settings.max_low_difference_pct = max_low_difference_pct;
   settings.min_depth_pct = min_depth_pct;
   settings.min_symmetry_pct = min_symmetry_pct;
   settings.breakout_buffer_pct = breakout_buffer_pct;
   settings.failure_tolerance_pct = failure_tolerance_pct;
  }

//+------------------------------------------------------------------+
//| Reset one validation result                                      |
//+------------------------------------------------------------------+
void InitDoubleBottomValidation(SDoubleBottomValidation &result)
  {
   result.status = DOUBLE_BOTTOM_INVALID;
   result.execution_error = false;
   result.first_low_index = -1;
   result.second_low_index = -1;
   result.neckline_index = -1;
   result.breakout_index = -1;
   result.failure_index = -1;
   result.separation_bars = 0;
   result.first_low_price = 0.0;
   result.second_low_price = 0.0;
   result.neckline_price = 0.0;
   result.pattern_depth = 0.0;
   result.depth_pct = 0.0;
   result.low_difference_pct = 0.0;
   result.symmetry_pct = 0.0;
   result.recovery_pct = 0.0;
   result.score = 0.0;
   result.reason = "Not evaluated.";
  }

//+------------------------------------------------------------------+
//| Restrict a measurement to the range from zero to one hundred     |
//+------------------------------------------------------------------+
double ClampValidationPercent(const double value)
  {
   if(value < 0.0)
      return(0.0);
   if(value > 100.0)
      return(100.0);
   return(value);
  }

//+------------------------------------------------------------------+
//| Check that all validation settings are usable                    |
//+------------------------------------------------------------------+
bool CheckDoubleBottomSettings(const SDoubleBottomSettings &settings,
                               string &error)
  {
//--- Reject non-finite settings before threshold comparisons
   if(!MathIsValidNumber(settings.max_low_difference_pct) ||
      !MathIsValidNumber(settings.min_depth_pct) ||
      !MathIsValidNumber(settings.min_symmetry_pct) ||
      !MathIsValidNumber(settings.breakout_buffer_pct) ||
      !MathIsValidNumber(settings.failure_tolerance_pct))
     {
      error = "Validation thresholds must be finite.";
      return(false);
     }
   if(settings.pivot_strength < 1 || settings.pivot_strength > 100000)
     {
      error = "Pivot strength must be between 1 and 100000.";
      return(false);
     }
   if(settings.min_low_separation < 2 || settings.min_low_separation > 100000)
     {
      error = "Minimum low separation must be between 2 and 100000 bars.";
      return(false);
     }
   if(settings.max_low_difference_pct <= 0.0)
     {
      error = "Maximum low difference must be positive.";
      return(false);
     }
   if(settings.min_depth_pct <= 0.0)
     {
      error = "Minimum pattern depth must be positive.";
      return(false);
     }
   if(settings.min_symmetry_pct < 0.0 || settings.min_symmetry_pct > 100.0)
     {
      error = "Minimum symmetry must be between 0 and 100.";
      return(false);
     }
   if(settings.breakout_buffer_pct < 0.0 || settings.failure_tolerance_pct < 0.0)
     {
      error = "Breakout and failure tolerances cannot be negative.";
      return(false);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Check whether one candle is a local swing low                    |
//+------------------------------------------------------------------+
bool IsValidationSwingLow(const SPatternSample &sample,
                          const int index,
                          const int strength)
  {
   bool lower_on_left = false;
   bool lower_on_right = false;
   double candidate_low = sample.candles[index].low;

//--- Compare the candidate with the same number of candles per side
   for(int offset = 1; offset <= strength; offset++)
     {
      double left_low = sample.candles[index - offset].low;
      double right_low = sample.candles[index + offset].low;
      if(candidate_low > left_low || candidate_low > right_low)
         return(false);
      if(candidate_low < left_low)
         lower_on_left = true;
      if(candidate_low < right_low)
         lower_on_right = true;
     }
   return(lower_on_left && lower_on_right);
  }

//+------------------------------------------------------------------+
//| Collect local swing-low indices from one sample                  |
//+------------------------------------------------------------------+
int FindValidationSwingLows(const SPatternSample &sample,
                            const int strength,
                            int &indices[])
  {
   ArrayResize(indices, 0);
   for(int i = strength; i < sample.bars - strength; i++)
     {
      if(!IsValidationSwingLow(sample, i, strength))
         continue;

      int count = ArraySize(indices);
      if(count > 0 && i - indices[count - 1] <= strength)
        {
         //--- Retain only the lower candle from a compact low cluster
         if(sample.candles[i].low < sample.candles[indices[count - 1]].low)
            indices[count - 1] = i;
         continue;
        }
      if(ArrayResize(indices, count + 1) != count + 1)
         return(-1);
      indices[count] = i;
     }
   return(ArraySize(indices));
  }

//+------------------------------------------------------------------+
//| Locate the highest candle between two swing lows                 |
//+------------------------------------------------------------------+
int FindValidationNeckline(const SPatternSample &sample,
                           const int first_low,
                           const int second_low)
  {
   int neckline = -1;
   double highest = -DBL_MAX;
   double midpoint = ((double)first_low + second_low) / 2.0;

//--- Prefer the most central candle when equal highs are encountered
   for(int i = first_low + 1; i < second_low; i++)
     {
      double current_high = sample.candles[i].high;
      if(current_high > highest)
        {
         highest = current_high;
         neckline = i;
        }
      else
         if(current_high == highest &&
            MathAbs(i - midpoint) < MathAbs(neckline - midpoint))
            neckline = i;
     }
   return(neckline);
  }

//+------------------------------------------------------------------+
//| Calculate a weighted conformity score for one accepted pair      |
//+------------------------------------------------------------------+
double CalculateDoubleBottomScore(const SDoubleBottomSettings &settings,
                                  const double low_difference_pct,
                                  const double depth_pct,
                                  const double symmetry_pct,
                                  const double recovery_pct)
  {
   double similarity = 100.0 - low_difference_pct /
                       settings.max_low_difference_pct * 100.0;
   similarity = ClampValidationPercent(similarity);
   double depth_quality = depth_pct / settings.min_depth_pct * 50.0;
   depth_quality = ClampValidationPercent(depth_quality);
   double recovery = ClampValidationPercent(recovery_pct);

//--- Weight similarity most heavily while retaining shape and recovery
   double score = similarity * 0.35 + symmetry_pct * 0.25 +
                  depth_quality * 0.20 + recovery * 0.20;
   return(ClampValidationPercent(score));
  }

//+------------------------------------------------------------------+
//| Evaluate one possible pair of swing lows                         |
//+------------------------------------------------------------------+
bool EvaluateDoubleBottomPairRange(const SPatternSample &sample,
                                   const SDoubleBottomSettings &settings,
                                   const int first_low,
                                   const int second_low,
                                   const int last_index,
                                   SDoubleBottomValidation &result)
  {
   InitDoubleBottomValidation(result);
   int evaluation_end = MathMin(last_index, sample.bars - 1);
   if(sample.bars != ArraySize(sample.candles) || first_low < 0 ||
      second_low <= first_low || second_low >= sample.bars || evaluation_end < second_low)
      return(false);
   int separation = second_low - first_low;
   if(separation < settings.min_low_separation)
      return(false);

//--- Use the highest high between the lows as the neckline
   int neckline = FindValidationNeckline(sample, first_low, second_low);
   if(neckline <= first_low || neckline >= second_low)
      return(false);

   double first_price = sample.candles[first_low].low;
   double second_price = sample.candles[second_low].low;
   double neckline_price = sample.candles[neckline].high;
   double average_low = (first_price + second_price) / 2.0;
   double depth = neckline_price - average_low;
   if(depth <= 0.0)
      return(false);

   double reference = sample.candles[0].close;
   if(reference <= 0.0)
      return(false);

//--- Apply the mandatory depth, similarity and symmetry rules
   double depth_pct = depth / reference * 100.0;
   double low_difference_pct = MathAbs(first_price - second_price) /
                               depth * 100.0;
   int left_bars = neckline - first_low;
   int right_bars = second_low - neckline;
   int longer_side = left_bars;
   if(right_bars > longer_side)
      longer_side = right_bars;
   int shorter_side = left_bars;
   if(right_bars < shorter_side)
      shorter_side = right_bars;
   double symmetry_pct = (double)shorter_side / longer_side * 100.0;

   if(depth_pct < settings.min_depth_pct ||
      low_difference_pct > settings.max_low_difference_pct ||
      symmetry_pct < settings.min_symmetry_pct)
      return(false);

//--- Measure the strongest closing-price recovery after the second low
   double highest_close = sample.candles[second_low].close;
   for(int i = second_low + 1; i <= evaluation_end; i++)
      if(sample.candles[i].close > highest_close)
         highest_close = sample.candles[i].close;
   double recovery_pct = (highest_close - average_low) / depth * 100.0;
   recovery_pct = ClampValidationPercent(recovery_pct);

//--- Populate the accepted structural measurements
   result.status = DOUBLE_BOTTOM_CANDIDATE;
   result.first_low_index = first_low;
   result.second_low_index = second_low;
   result.neckline_index = neckline;
   result.separation_bars = separation;
   result.first_low_price = first_price;
   result.second_low_price = second_price;
   result.neckline_price = neckline_price;
   result.pattern_depth = depth;
   result.depth_pct = depth_pct;
   result.low_difference_pct = low_difference_pct;
   result.symmetry_pct = symmetry_pct;
   result.recovery_pct = recovery_pct;
   result.score = CalculateDoubleBottomScore(settings, low_difference_pct,
                  depth_pct, symmetry_pct,
                  recovery_pct);
   result.reason = "The structure passed all mandatory rules but has no decisive close.";

//--- Classify the first decisive close after the second low
   double breakout_level = neckline_price +
                           depth * settings.breakout_buffer_pct / 100.0;
   double lower_low = MathMin(first_price, second_price);
   double failure_level = lower_low -
                          depth * settings.failure_tolerance_pct / 100.0;
   for(int i = second_low + 1; i <= evaluation_end; i++)
     {
      if(sample.candles[i].close > breakout_level)
        {
         result.status = DOUBLE_BOTTOM_CONFIRMED;
         result.breakout_index = i;
         result.reason = "A candle closed above the neckline before invalidation.";
         break;
        }
      if(sample.candles[i].close < failure_level)
        {
         result.status = DOUBLE_BOTTOM_FAILED;
         result.failure_index = i;
         result.reason = "A candle closed below the failure level before breakout.";
         break;
        }
     }
   return(true);
  }

//+------------------------------------------------------------------+
//| Evaluates a pair over the complete stored sample                 |
//+------------------------------------------------------------------+
bool EvaluateDoubleBottomPair(const SPatternSample &sample,
                              const SDoubleBottomSettings &settings,
                              const int first_low,
                              const int second_low,
                              SDoubleBottomValidation &result)
  {
   return(EvaluateDoubleBottomPairRange(sample, settings, first_low,
                                        second_low, sample.bars-1, result));
  }

//+------------------------------------------------------------------+
//| Validate one recorded sample and retain its highest-scoring pair |
//+------------------------------------------------------------------+
bool ValidateDoubleBottom(const SPatternSample &sample,
                          const SDoubleBottomSettings &settings,
                          SDoubleBottomValidation &result)
  {
   InitDoubleBottomValidation(result);
   string settings_error;
   if(!CheckDoubleBottomSettings(settings, settings_error))
     {
      result.reason = settings_error;
      return(false);
     }

//--- Verify array bounds and raw prices for callers outside the library
   if(sample.bars < 1 || sample.bars > 100000 ||
      ArraySize(sample.candles) != sample.bars)
     {
      result.reason = "The sample has an invalid candle count.";
      return(false);
     }
   for(int i = 0; i < sample.bars; i++)
     {
      SCandleData c = sample.candles[i];
      if(!MathIsValidNumber(c.open) || !MathIsValidNumber(c.high) ||
         !MathIsValidNumber(c.low) || !MathIsValidNumber(c.close) ||
         c.low <= 0.0 || c.low > MathMin(c.open, c.close) ||
         c.high < MathMax(c.open, c.close) ||
         (i > 0 && c.time <= sample.candles[i - 1].time))
        {
         result.reason = "The sample has invalid prices or candle order.";
         return(false);
        }
     }
   int minimum_bars = settings.pivot_strength * 2 +
                      settings.min_low_separation + 1;
   if(sample.bars < minimum_bars ||
      ArraySize(sample.candles) < sample.bars)
     {
      result.reason = "The sample does not contain enough complete candles.";
      return(false);
     }

//--- Find all local lows before evaluating possible pairs
   int swing_lows[];
   int swing_count = FindValidationSwingLows(sample,
                     settings.pivot_strength,
                     swing_lows);
   if(swing_count < 0)
     {
      result.execution_error = true;
      result.reason = "Unable to allocate swing-low indices.";
      return(false);
     }
   if(swing_count < 2)
     {
      result.reason = "Fewer than two qualifying swing lows were found.";
      return(false);
     }

//--- Compare each chronological pair and retain the highest-scoring structure
   bool found = false;
   for(int first = 0; first < swing_count - 1; first++)
     {
      for(int second = first + 1; second < swing_count; second++)
        {
         SDoubleBottomValidation candidate;
         if(!EvaluateDoubleBottomPair(sample, settings,
                                      swing_lows[first], swing_lows[second],
                                      candidate))
            continue;
         if(!found || candidate.score > result.score)
           {
            result = candidate;
            found = true;
           }
        }
     }

   if(!found)
     {
      result.reason = "Swing lows were found, but no pair passed all mandatory rules.";
      return(false);
     }
   return(true);
  }

//+------------------------------------------------------------------+
//| Convert a validation status into panel text                      |
//+------------------------------------------------------------------+
string DoubleBottomStatusToString(const ENUM_DOUBLE_BOTTOM_STATUS status)
  {
   if(status == DOUBLE_BOTTOM_CANDIDATE)
      return("CANDIDATE");
   if(status == DOUBLE_BOTTOM_CONFIRMED)
      return("CONFIRMED");
   if(status == DOUBLE_BOTTOM_FAILED)
      return("FAILED");
   return("INVALID");
  }
//+------------------------------------------------------------------+
#endif // PART84_DOUBLEBOTTOMVALIDATOR_MQH