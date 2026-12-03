//+------------------------------------------------------------------+
//|                                DoubleBottomHistoricalScanner.mqh |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.02"

#ifndef PART87_SCANNER_MQH
#define PART87_SCANNER_MQH

#include "DoubleBottomBatchValidator.mqh"
#include "PatternExtractor.mqh"
#include "PatternStorage.mqh"
#include "PatternLibrary.mqh"
#include "DoubleBottomValidator.mqh"

#define DOUBLE_BOTTOM_DETECTION_FILE "REFERENCE_MATCHES.csv"

//--- Stores the limits applied specifically to historical discovery
struct SDoubleBottomScanSettings
  {
   int               bars_to_scan;
   int               max_low_separation;
   int               followup_bars;
   int               max_detections;
   int               profile_points;
   int               min_reference_samples;
   int               reference_neighbors;
   double            min_reference_similarity_score;
   bool              exclude_recorded_intervals;
  };

//--- Identifies one unique pair and its final result in the scan range
struct SDoubleBottomDetection
  {
   ulong             id;
   int               range_start_index;
   int               range_end_index;
   ulong             best_reference_id;
   double            best_reference_similarity_score;
   double            reference_similarity_score;
   SDoubleBottomValidation result;
  };

//--- Summarizes one historical scan and its exported report
struct SDoubleBottomScanSummary
  {
   datetime          generated_at;
   string            symbol;
   ENUM_TIMEFRAMES   timeframe;
   datetime          history_start;
   datetime          history_end;
   int               bars_scanned;
   int               swing_lows;
   int               pairs_evaluated;
   int               reference_samples_total;
   int               reference_samples_used;
   int               reference_samples_skipped;
   int               structural_candidates;
   int               similarity_rejected;
   int               recorded_intervals_skipped;
   int               detections;
   int               candidate_count;
   int               confirmed_count;
   int               failed_count;
   int               duplicates_skipped;
   bool              truncated;
   string            report_file;
  };

//+------------------------------------------------------------------+
//| Initializes the historical scan settings                         |
//+------------------------------------------------------------------+
void InitDoubleBottomScanSettings(SDoubleBottomScanSettings &settings,
                                  const int bars_to_scan,
                                  const int max_low_separation,
                                  const int followup_bars,
                                  const int max_detections,
                                  const int profile_points,
                                  const int min_reference_samples,
                                  const int reference_neighbors,
                                  const double min_reference_similarity_score,
                                  const bool exclude_recorded_intervals)
  {
   settings.bars_to_scan = bars_to_scan;
   settings.max_low_separation = max_low_separation;
   settings.followup_bars = followup_bars;
   settings.max_detections = max_detections;
   settings.profile_points = profile_points;
   settings.min_reference_samples = min_reference_samples;
   settings.reference_neighbors = reference_neighbors;
   settings.min_reference_similarity_score = min_reference_similarity_score;
   settings.exclude_recorded_intervals = exclude_recorded_intervals;
  }

//+------------------------------------------------------------------+
//| Checks that the historical scan limits are usable                |
//+------------------------------------------------------------------+
bool CheckDoubleBottomScanSettings(
   const SDoubleBottomSettings &validation_settings,
   const SDoubleBottomScanSettings &scan_settings,
   string &error)
  {
   if(!CheckDoubleBottomSettings(validation_settings, error))
      return(false);
   if(scan_settings.bars_to_scan < 20 || scan_settings.bars_to_scan > 100000)
     {
      error = "Bars to scan must be between 20 and 100000.";
      return(false);
     }
   if(scan_settings.max_low_separation <
      validation_settings.min_low_separation)
     {
      error = "Maximum low separation cannot be smaller than the minimum.";
      return(false);
     }
   if(scan_settings.followup_bars < 1 || scan_settings.followup_bars > 100000)
     {
      error = "Follow-up bars must be between 1 and 100000.";
      return(false);
     }
   if(scan_settings.max_detections < 1)
     {
      error = "Maximum detections must be at least 1.";
      return(false);
     }
   if(scan_settings.profile_points < 8 ||
      scan_settings.profile_points > 128)
     {
      error = "Reference profile points must be between 8 and 128.";
      return(false);
     }
   if(scan_settings.min_reference_samples < 1)
     {
      error = "At least one reference sample must be required.";
      return(false);
     }
   if(scan_settings.reference_neighbors < 1)
     {
      error = "Reference neighbors must be at least 1.";
      return(false);
     }
   if(!MathIsValidNumber(scan_settings.min_reference_similarity_score) ||
      scan_settings.min_reference_similarity_score < 25.0 ||
      scan_settings.min_reference_similarity_score > 100.0)
     {
      error = "Minimum reference similarity must be between 25 and 100.";
      return(false);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Resets one historical scan summary                               |
//+------------------------------------------------------------------+
void InitDoubleBottomScanSummary(SDoubleBottomScanSummary &summary)
  {
   summary.generated_at = 0;
   summary.symbol = "";
   summary.timeframe = PERIOD_CURRENT;
   summary.history_start = 0;
   summary.history_end = 0;
   summary.bars_scanned = 0;
   summary.swing_lows = 0;
   summary.pairs_evaluated = 0;
   summary.reference_samples_total = 0;
   summary.reference_samples_used = 0;
   summary.reference_samples_skipped = 0;
   summary.structural_candidates = 0;
   summary.similarity_rejected = 0;
   summary.recorded_intervals_skipped = 0;
   summary.detections = 0;
   summary.candidate_count = 0;
   summary.confirmed_count = 0;
   summary.failed_count = 0;
   summary.duplicates_skipped = 0;
   summary.truncated = false;
   summary.report_file = GetPatternFolder(PATTERN_DOUBLE_BOTTOM_CANDIDATE) +
                         DOUBLE_BOTTOM_DETECTION_FILE;
  }

//+------------------------------------------------------------------+
//| Creates the folder used by the historical reference report       |
//+------------------------------------------------------------------+
bool PrepareDoubleBottomDetectionFolder(string &error)
  {
   ResetLastError();
   if(!FolderCreate(STORAGE_FOLDER))
     {
      int err = GetLastError();
      if(err != ERR_FILE_IS_DIRECTORY)
        {
         error = "Could not create the pattern-library folder. Error: " +
                 IntegerToString(err);
         return(false);
        }
     }

   string folder = GetPatternFolder(PATTERN_DOUBLE_BOTTOM_CANDIDATE);
   ResetLastError();
   if(!FolderCreate(folder))
     {
      int err = GetLastError();
      if(err != ERR_FILE_IS_DIRECTORY)
        {
         error = "Could not create the double-bottom folder. Error: " +
                 IntegerToString(err);
         return(false);
        }
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Converts completed chart bars into one temporary history sample  |
//+------------------------------------------------------------------+
bool LoadDoubleBottomScanHistory(const string symbol,
                                 const ENUM_TIMEFRAMES timeframe,
                                 const int bars_to_scan,
                                 SPatternSample &history,
                                 string &error)
  {
   MqlRates rates[];
   ResetLastError();
//--- Start at shift one so the current forming candle is excluded
   int copied = CopyRates(symbol, timeframe, 1, bars_to_scan, rates);
   if(copied < 2 || !SeriesInfoInteger(symbol, timeframe, SERIES_SYNCHRONIZED))
     {
      error = "Could not copy enough completed bars. Error: " +
              IntegerToString(GetLastError());
      return(false);
     }
   ArraySetAsSeries(rates, false);

   InitPatternSample(history, 0, PATTERN_DOUBLE_BOTTOM_CANDIDATE, symbol, timeframe,
                     rates[0].time, rates[copied - 1].time,
                     "Historical scan source");
   for(int i = 0; i < copied; i++)
     {
      SCandleData candle;
      candle.time = rates[i].time;
      candle.open = rates[i].open;
      candle.high = rates[i].high;
      candle.low = rates[i].low;
      candle.close = rates[i].close;
      candle.tick_volume = rates[i].tick_volume;
      CalculateCandleDerived(candle);
      candle.norm_open = 0.0;
      candle.norm_high = 0.0;
      candle.norm_low = 0.0;
      candle.norm_close = 0.0;
      if(!MathIsValidNumber(candle.open) || !MathIsValidNumber(candle.high) ||
         !MathIsValidNumber(candle.low) || !MathIsValidNumber(candle.close) ||
         candle.low <= 0.0 || candle.low > MathMin(candle.open,candle.close) ||
         candle.high < MathMax(candle.open,candle.close) ||
         (i > 0 && candle.time <= history.candles[i-1].time) ||
         !AddCandleToSample(history, candle))
        {
         error = "Invalid history candle or allocation failure.";
         return(false);
        }
     }
   if(!NormalizeSample(history))
     {
      error = "The copied history could not be normalized.";
      return(false);
     }
   history.start_time = history.candles[0].time;
   history.end_time = history.candles[history.bars - 1].time;
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Restricts one normalized profile value to a stable range         |
//+------------------------------------------------------------------+
double ClampDoubleBottomProfileValue(const double value)
  {
   if(value < -1.0)
      return(-1.0);
   if(value > 2.0)
      return(2.0);
   return(value);
  }

//+------------------------------------------------------------------+
//| Interpolates one candle field at a fractional sequence position  |
//+------------------------------------------------------------------+
double InterpolateDoubleBottomProfilePrice(
   const SPatternSample &sample,
   const int first_index,
   const int second_index,
   const double sequence_position,
   const bool use_low)
  {
   int left_offset = (int)MathFloor(sequence_position);
   int right_offset = (int)MathCeil(sequence_position);
   int maximum_offset = second_index - first_index;
   left_offset = MathMin(maximum_offset, MathMax(0, left_offset));
   right_offset = MathMin(maximum_offset, MathMax(0, right_offset));
   int left_index = first_index + left_offset;
   int right_index = first_index + right_offset;
   double left_price = sample.candles[left_index].close;
   double right_price = sample.candles[right_index].close;
   if(use_low)
     {
      left_price = sample.candles[left_index].low;
      right_price = sample.candles[right_index].low;
     }
   if(left_offset == right_offset)
      return(left_price);
   double fraction = sequence_position - left_offset;
   return(left_price + (right_price - left_price) * fraction);
  }

//+------------------------------------------------------------------+
//| Builds fixed-length close and low profiles for one structure     |
//+------------------------------------------------------------------+
bool BuildDoubleBottomShapeProfile(
   const SPatternSample &sample,
   const SDoubleBottomValidation &result,
   const int profile_points,
   double &profile[],
   string &error)
  {
   ArrayResize(profile, 0);
   int first = result.first_low_index;
   int second = result.second_low_index;
   if(first < 0 || second <= first || second >= sample.bars ||
      result.pattern_depth <= 0.0 || profile_points < 2 || profile_points > 128)
     {
      error = "The structure cannot be converted into a shape profile.";
      return(false);
     }

   int dimension = profile_points * 2;
   if(sample.bars != ArraySize(sample.candles) ||
      !MathIsValidNumber(result.pattern_depth) || !MathIsValidNumber(result.neckline_price) ||
      ArrayResize(profile, dimension) != dimension)
     {
      error = "Invalid profile inputs or allocation failure.";
      return(false);
     }
   double average_low = result.neckline_price - result.pattern_depth;
   double sequence_span = (double)(second - first);
   for(int point = 0; point < profile_points; point++)
     {
      double position = sequence_span * point /
                        (double)(profile_points - 1);
      double close_price = InterpolateDoubleBottomProfilePrice(
                              sample, first, second, position, false);
      double low_price = InterpolateDoubleBottomProfilePrice(
                            sample, first, second, position, true);
      profile[point] = ClampDoubleBottomProfileValue(
                          (close_price - average_low) / result.pattern_depth);
      profile[profile_points + point] = ClampDoubleBottomProfileValue(
                                           (low_price - average_low) / result.pattern_depth);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Converts profile distance into a similarity score                |
//+------------------------------------------------------------------+
double CalculateDoubleBottomProfileSimilarity(
   double &candidate_profile[],
   double &reference_profiles[],
   const int reference_offset,
   const int profile_dimension)
  {
   if(profile_dimension < 1 || reference_offset < 0 ||
      ArraySize(candidate_profile) < profile_dimension ||
      reference_offset > ArraySize(reference_profiles)-profile_dimension)
      return(-1.0);
   double squared_error = 0.0;
   for(int i = 0; i < profile_dimension; i++)
     {
      double difference = candidate_profile[i] -
                          reference_profiles[reference_offset + i];
      squared_error += difference * difference;
     }
   double root_mean_square_error =
      MathSqrt(squared_error / profile_dimension);
   return(100.0 / (1.0 + root_mean_square_error));
  }

//+------------------------------------------------------------------+
//| Builds usable profiles from the stored sample library            |
//+------------------------------------------------------------------+
bool PrepareDoubleBottomReferenceProfiles(
   CPatternLibrary *library,
   const SDoubleBottomSettings &validation_settings,
   const SDoubleBottomScanSettings &scan_settings,
   ulong &reference_ids[],
   double &reference_profiles[],
   SDoubleBottomScanSummary &summary,
   string &error)
  {
   ArrayResize(reference_ids, 0);
   ArrayResize(reference_profiles, 0);
   if(CheckPointer(library) == POINTER_INVALID || !library.IsReady())
     {
      error = "The pattern library is not available.";
      return(false);
     }

   SPatternSample samples[];
   if(!library.GetAllSamples(samples))
     {
      error = "Cannot allocate the reference snapshot.";
      return(false);
     }
   summary.reference_samples_total = ArraySize(samples);
   int dimension = scan_settings.profile_points * 2;
   for(int i = 0; i < summary.reference_samples_total; i++)
     {
      SDoubleBottomValidation validation;
      bool accepted = ValidateDoubleBottom(samples[i], validation_settings,
                                           validation);
      if(validation.execution_error)
        {
         error = validation.reason;
         return(false);
        }
      if(!accepted ||
         (validation.status != DOUBLE_BOTTOM_CANDIDATE &&
          validation.status != DOUBLE_BOTTOM_CONFIRMED))
        {
         summary.reference_samples_skipped++;
         continue;
        }

      double profile[];
      string profile_error;
      if(!BuildDoubleBottomShapeProfile(samples[i], validation,
                                        scan_settings.profile_points,
                                        profile, profile_error))
        {
         error = profile_error;
         return(false);
        }

      int reference_index = ArraySize(reference_ids);
      if(reference_index >= 100000 ||
         ArrayResize(reference_ids, reference_index + 1) != reference_index + 1 ||
         ArrayResize(reference_profiles, (reference_index+1)*dimension) != (reference_index+1)*dimension)
        {
         error = "Cannot allocate reference profiles.";
         return(false);
        }
      reference_ids[reference_index] = samples[i].id;

      for(int value = 0; value < dimension; value++)
         reference_profiles[reference_index * dimension + value] =
            profile[value];
     }

   summary.reference_samples_used = ArraySize(reference_ids);
   if(summary.reference_samples_used < scan_settings.min_reference_samples)
     {
      error = "Only " + IntegerToString(summary.reference_samples_used) +
              " usable reference sample(s) were found; " +
              IntegerToString(scan_settings.min_reference_samples) +
              " are required.";
      return(false);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Compares one candidate with the nearest stored references        |
//+------------------------------------------------------------------+
bool CompareDoubleBottomWithReferences(
   const SPatternSample &history,
   const SDoubleBottomValidation &result,
   const SDoubleBottomScanSettings &scan_settings,
   ulong &reference_ids[],
   double &reference_profiles[],
   ulong &best_reference_id,
   double &best_similarity_score,
   double &consensus_similarity_score,
   string &error)
  {
   double candidate_profile[];
   if(!BuildDoubleBottomShapeProfile(history, result,
                                     scan_settings.profile_points,
                                     candidate_profile, error))
      return(false);

   int reference_count = ArraySize(reference_ids);
   int neighbor_count = MathMin(scan_settings.reference_neighbors,
                                reference_count);
   double nearest_similarities[];
   ulong nearest_ids[];
   if(neighbor_count < 1 || ArraySize(reference_profiles) != reference_count*scan_settings.profile_points*2 ||
      ArrayResize(nearest_similarities, neighbor_count) != neighbor_count ||
      ArrayResize(nearest_ids, neighbor_count) != neighbor_count)
     {
      error = "Invalid reference arrays or allocation failure.";
      return(false);
     }
   ArrayInitialize(nearest_similarities, -1.0);
   ArrayInitialize(nearest_ids, 0);

   int dimension = scan_settings.profile_points * 2;
   for(int reference = 0; reference < reference_count; reference++)
     {
      double similarity = CalculateDoubleBottomProfileSimilarity(
                             candidate_profile, reference_profiles,
                             reference * dimension, dimension);
      //--- Insert the score into the descending nearest-neighbor list
      for(int position = 0; position < neighbor_count; position++)
        {
         if(similarity <= nearest_similarities[position])
            continue;
         for(int shift = neighbor_count - 1; shift > position; shift--)
           {
            nearest_similarities[shift] = nearest_similarities[shift - 1];
            nearest_ids[shift] = nearest_ids[shift - 1];
           }
         nearest_similarities[position] = similarity;
         nearest_ids[position] = reference_ids[reference];
         break;
        }
     }

   best_reference_id = nearest_ids[0];
   best_similarity_score = nearest_similarities[0];
   consensus_similarity_score = 0.0;
   for(int i = 0; i < neighbor_count; i++)
      consensus_similarity_score += nearest_similarities[i];
   consensus_similarity_score /= neighbor_count;
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Checks whether both detected lows already belong to one sample   |
//+------------------------------------------------------------------+
bool IsRecordedDoubleBottomInterval(
   SPatternSample &samples[],
   const SPatternSample &history,
   const SDoubleBottomValidation &result)
  {
   datetime first_low_time = history.candles[result.first_low_index].time;
   datetime second_low_time = history.candles[result.second_low_index].time;
   for(int i = 0; i < ArraySize(samples); i++)
     {
      if(samples[i].symbol != history.symbol ||
         samples[i].timeframe != history.timeframe)
         continue;
      if(first_low_time >= samples[i].start_time &&
         first_low_time <= samples[i].end_time &&
         second_low_time >= samples[i].start_time &&
         second_low_time <= samples[i].end_time)
         return(true);
     }
   return(false);
  }

//+------------------------------------------------------------------+
//| Finds a competing interpretation of the same second low          |
//+------------------------------------------------------------------+
int FindEquivalentDoubleBottomDetection(
   SDoubleBottomDetection &detections[],
   const SDoubleBottomValidation &result)
  {
   for(int i = 0; i < ArraySize(detections); i++)
     {
      if(detections[i].result.second_low_index == result.second_low_index)
         return(i);
     }
   return(-1);
  }

//+------------------------------------------------------------------+
//| Assigns one accepted pivot pair to a detection record            |
//+------------------------------------------------------------------+
void SetDoubleBottomDetection(
   SDoubleBottomDetection &detection,
   const ulong id,
   const SDoubleBottomValidation &result,
   const int evaluation_end,
   const int pivot_strength,
   const ulong best_reference_id,
   const double best_reference_similarity_score,
   const double reference_similarity_score)
  {
   detection.id = id;
   detection.range_start_index =
      MathMax(0, result.first_low_index - pivot_strength);
   detection.range_end_index = evaluation_end;
   if(result.status == DOUBLE_BOTTOM_CONFIRMED)
      detection.range_end_index = result.breakout_index;
   else
      if(result.status == DOUBLE_BOTTOM_FAILED)
         detection.range_end_index = result.failure_index;
   detection.best_reference_id = best_reference_id;
   detection.best_reference_similarity_score =
      best_reference_similarity_score;
   detection.reference_similarity_score = reference_similarity_score;
   detection.result = result;
  }

//+------------------------------------------------------------------+
//| Appends one accepted pivot pair to the detection collection      |
//+------------------------------------------------------------------+
bool AddDoubleBottomDetection(
   SDoubleBottomDetection &detections[],
   const SDoubleBottomValidation &result,
   const int evaluation_end,
   const int pivot_strength,
   const ulong best_reference_id,
   const double best_reference_similarity_score,
   const double reference_similarity_score)
  {
   int count = ArraySize(detections);
   if(ArrayResize(detections, count + 1) != count+1)
      return(false);
   SetDoubleBottomDetection(detections[count], (ulong)(count + 1),
                            result, evaluation_end, pivot_strength,
                            best_reference_id,
                            best_reference_similarity_score,
                            reference_similarity_score);
   return(true);
  }

//+------------------------------------------------------------------+
//| Orders detections by the time of their second low                |
//+------------------------------------------------------------------+
void SortDoubleBottomDetections(SDoubleBottomDetection &detections[])
  {
//--- Insertion sort keeps the parallel result data in one structure
   for(int i = 1; i < ArraySize(detections); i++)
     {
      SDoubleBottomDetection current = detections[i];
      int j = i - 1;
      while(j >= 0 &&
            detections[j].result.second_low_index >
            current.result.second_low_index)
        {
         detections[j + 1] = detections[j];
         j--;
        }
      detections[j + 1] = current;
     }
   for(int i = 0; i < ArraySize(detections); i++)
      detections[i].id = (ulong)(i + 1);
  }

//+------------------------------------------------------------------+
//| Counts the retained detection statuses                           |
//+------------------------------------------------------------------+
void CountDoubleBottomDetectionStatuses(
   SDoubleBottomDetection &detections[],
   SDoubleBottomScanSummary &summary)
  {
   summary.detections = ArraySize(detections);
   for(int i = 0; i < summary.detections; i++)
     {
      ENUM_DOUBLE_BOTTOM_STATUS status = detections[i].result.status;
      if(status == DOUBLE_BOTTOM_CONFIRMED)
         summary.confirmed_count++;
      else
         if(status == DOUBLE_BOTTOM_FAILED)
            summary.failed_count++;
         else
            summary.candidate_count++;
     }
  }

//+------------------------------------------------------------------+
//| Returns the quoted precision of the scanned symbol               |
//+------------------------------------------------------------------+
int GetDoubleBottomDetectionPriceDigits(const string symbol)
  {
   long digits = 8;
   if(!SymbolInfoInteger(symbol, SYMBOL_DIGITS, digits))
      return(8);
   return((int)digits);
  }

//+------------------------------------------------------------------+
//| Quotes one historical-detection CSV text field                   |
//+------------------------------------------------------------------+
string QuoteDoubleBottomDetectionCsvField(const string value)
  {
   string escaped = value;
   StringReplace(escaped, "\"", "\"\"");
   return("\"" + escaped + "\"");
  }

//+------------------------------------------------------------------+
//| Writes settings, totals, and reference-guided matches to CSV     |
//+------------------------------------------------------------------+
bool SaveDoubleBottomDetectionSummary(
   const SPatternSample &history,
   SDoubleBottomDetection &detections[],
   const SDoubleBottomSettings &validation_settings,
   const SDoubleBottomScanSettings &scan_settings,
   const SDoubleBottomScanSummary &summary,
   string &error)
  {
   if(!PrepareDoubleBottomDetectionFolder(error))
      return(false);

   string report = "SECTION,METADATA\r\nREPORT_SCHEMA,SCANNER_REVISION,REFERENCE_SCOPE,SIMILARITY_MEANING,SCAN_CLOCK\r\n1,P87-1,ALL_ELIGIBLE_LIBRARY_SYMBOLS_AND_TIMEFRAMES,UNCALIBRATED_SCORE_25_TO_100,TERMINAL_LOCAL_TIME\r\nSECTION,SUMMARY\r\n";
//--- Describe the scanned market interval and retained totals
   report += "SCAN_TIME" + "," +
             "PATTERN_TYPE" + "," +
             "SYMBOL" + "," +
             "TIMEFRAME_INT" + "," +
             "HISTORY_START" + "," +
             "HISTORY_END" + "," +
             "BARS_SCANNED" + "," +
             "SWING_LOWS" + "," +
             "PAIRS_EVALUATED" + "," +
             "REFERENCE_TOTAL" + "," +
             "REFERENCE_USED" + "," +
             "REFERENCE_SKIPPED" + "," +
             "STRUCTURAL_CANDIDATES" + "," +
             "SIMILARITY_REJECTED" + "," +
             "RECORDED_INTERVALS_SKIPPED" + "," +
             "MATCHES" + "," +
             "CANDIDATE" + "," +
             "CONFIRMED" + "," +
             "FAILED" + "," +
             "DUPLICATES_SKIPPED" + "," +
             "TRUNCATED" + "\r\n";
   report += TimeToString(summary.generated_at, TIME_DATE|TIME_SECONDS) + "," +
             "DOUBLE_BOTTOM_CANDIDATE" + "," +
             QuoteDoubleBottomDetectionCsvField(summary.symbol) + "," +
             IntegerToString((int)summary.timeframe) + "," +
             TimeToString(summary.history_start) + "," +
             TimeToString(summary.history_end) + "," +
             IntegerToString(summary.bars_scanned) + "," +
             IntegerToString(summary.swing_lows) + "," +
             IntegerToString(summary.pairs_evaluated) + "," +
             IntegerToString(summary.reference_samples_total) + "," +
             IntegerToString(summary.reference_samples_used) + "," +
             IntegerToString(summary.reference_samples_skipped) + "," +
             IntegerToString(summary.structural_candidates) + "," +
             IntegerToString(summary.similarity_rejected) + "," +
             IntegerToString(summary.recorded_intervals_skipped) + "," +
             IntegerToString(summary.detections) + "," +
             IntegerToString(summary.candidate_count) + "," +
             IntegerToString(summary.confirmed_count) + "," +
             IntegerToString(summary.failed_count) + "," +
             IntegerToString(summary.duplicates_skipped) + "," +
             (summary.truncated ? "1" : "0") + "\r\n";

   report += "SECTION,SETTINGS\r\n";
//--- Preserve both validator rules and historical search limits
   report += "PIVOT_STRENGTH" + "," +
             "MIN_LOW_SEPARATION" + "," +
             "MAX_LOW_DIFFERENCE_PCT" + "," +
             "MIN_DEPTH_PCT" + "," +
             "MIN_SYMMETRY_PCT" + "," +
             "BREAKOUT_BUFFER_PCT" + "," +
             "FAILURE_TOLERANCE_PCT" + "," +
             "REQUESTED_BARS" + "," +
             "MAX_LOW_SEPARATION" + "," +
             "FOLLOWUP_BARS" + "," +
             "MAX_DETECTIONS" + "," +
             "PROFILE_POINTS" + "," +
             "MIN_REFERENCE_SAMPLES" + "," +
             "REFERENCE_NEIGHBORS" + "," +
             "MIN_REFERENCE_SIMILARITY_SCORE" + "," +
             "EXCLUDE_RECORDED_INTERVALS" + "\r\n";
   report += IntegerToString(validation_settings.pivot_strength) + "," +
             IntegerToString(validation_settings.min_low_separation) + "," +
             DoubleBottomBatchNumber(validation_settings.max_low_difference_pct) + "," +
             DoubleBottomBatchNumber(validation_settings.min_depth_pct) + "," +
             DoubleBottomBatchNumber(validation_settings.min_symmetry_pct) + "," +
             DoubleBottomBatchNumber(validation_settings.breakout_buffer_pct) + "," +
             DoubleBottomBatchNumber(validation_settings.failure_tolerance_pct) + "," +
             IntegerToString(scan_settings.bars_to_scan) + "," +
             IntegerToString(scan_settings.max_low_separation) + "," +
             IntegerToString(scan_settings.followup_bars) + "," +
             IntegerToString(scan_settings.max_detections) + "," +
             IntegerToString(scan_settings.profile_points) + "," +
             IntegerToString(scan_settings.min_reference_samples) + "," +
             IntegerToString(scan_settings.reference_neighbors) + "," +
             DoubleBottomBatchNumber(scan_settings.min_reference_similarity_score) + "," +
             (scan_settings.exclude_recorded_intervals ? "1" : "0") + "\r\n";

   report += "SECTION,RESULTS\r\n";
   report += "MATCH_ID" + "," +
             "STATUS" + "," +
             "STRUCTURAL_SCORE" + "," +
             "REFERENCE_SIMILARITY_SCORE" + "," +
             "BEST_REFERENCE_ID" + "," +
             "BEST_REFERENCE_SIMILARITY_SCORE" + "," +
             "RANGE_START" + "," +
             "RANGE_END" + "," +
             "FIRST_LOW_TIME" + "," +
             "SECOND_LOW_TIME" + "," +
             "NECKLINE_TIME" + "," +
             "DECISION_TIME" + "," +
             "FIRST_LOW_INDEX" + "," +
             "SECOND_LOW_INDEX" + "," +
             "NECKLINE_INDEX" + "," +
             "BREAKOUT_INDEX" + "," +
             "FAILURE_INDEX" + "," +
             "SEPARATION_BARS" + "," +
             "FIRST_LOW_PRICE" + "," +
             "SECOND_LOW_PRICE" + "," +
             "NECKLINE_PRICE" + "," +
             "PATTERN_DEPTH" + "," +
             "DEPTH_PCT" + "," +
             "LOW_DIFFERENCE_PCT" + "," +
             "SYMMETRY_PCT" + "," +
             "RECOVERY_PCT" + "," +
             "REASON" + "\r\n";


   for(int i = 0; i < ArraySize(detections); i++)
     {
      SDoubleBottomDetection detection = detections[i];
      SDoubleBottomValidation result = detection.result;
      int decision_index = result.breakout_index;
      if(result.status == DOUBLE_BOTTOM_FAILED)
         decision_index = result.failure_index;
      string decision_time = "";
      if(decision_index >= 0 && decision_index < history.bars)
         decision_time = TimeToString(history.candles[decision_index].time);
      report += IntegerToString(detection.id) + "," +
                DoubleBottomStatusToString(result.status) + "," +
                DoubleBottomBatchNumber(result.score) + "," +
                DoubleBottomBatchNumber(detection.reference_similarity_score) + "," +
                IntegerToString(detection.best_reference_id) + "," +
                DoubleBottomBatchNumber(detection.best_reference_similarity_score) + "," +
                TimeToString(history.candles[detection.range_start_index].time) + "," +
                TimeToString(history.candles[detection.range_end_index].time) + "," +
                TimeToString(history.candles[result.first_low_index].time) + "," +
                TimeToString(history.candles[result.second_low_index].time) + "," +
                TimeToString(history.candles[result.neckline_index].time) + "," +
                decision_time + "," +
                IntegerToString(result.first_low_index) + "," +
                IntegerToString(result.second_low_index) + "," +
                IntegerToString(result.neckline_index) + "," +
                IntegerToString(result.breakout_index) + "," +
                IntegerToString(result.failure_index) + "," +
                IntegerToString(result.separation_bars) + "," +
                DoubleBottomBatchNumber(result.first_low_price) + "," +
                DoubleBottomBatchNumber(result.second_low_price) + "," +
                DoubleBottomBatchNumber(result.neckline_price) + "," +
                DoubleBottomBatchNumber(result.pattern_depth) + "," +
                DoubleBottomBatchNumber(result.depth_pct) + "," +
                DoubleBottomBatchNumber(result.low_difference_pct) + "," +
                DoubleBottomBatchNumber(result.symmetry_pct) + "," +
                DoubleBottomBatchNumber(result.recovery_pct) + "," +
                QuoteDoubleBottomDetectionCsvField(result.reason) + "\r\n";
     }
//--- Verify the complete payload before replacing the current report
   uchar bytes[];
   int count = StringToCharArray(report, bytes, 0, WHOLE_ARRAY, CP_UTF8)-1;
   if(count <= 0)
     {
      error = "Cannot encode the scan report.";
      return(false);
     }
   string temporary = summary.report_file + "." + IntegerToString((long)GetMicrosecondCount()) + ".tmp";
   if(FileIsExist(temporary))
     {
      error = "Temporary filename collision; retry.";
      return(false);
     }
   ResetLastError();
   int handle = FileOpen(temporary, FILE_WRITE|FILE_BIN);
   if(handle == INVALID_HANDLE)
     {
      error = "Cannot open scan report. Error: " + IntegerToString(GetLastError());
      return(false);
     }
   bool ok = WriteDoubleBottomBatchBytes(handle, bytes, count, error);
   ResetLastError();
   FileClose(handle);
   if(GetLastError() != 0)
     {
      error = "Scan report close failed.";
      ok = false;
     }
   if(ok)
      ok = VerifyDoubleBottomBatchFile(temporary, bytes, count, error);
   if(ok && !FileMove(temporary, 0, summary.report_file, FILE_REWRITE))
     {
      error = "Cannot replace scan report. Check path, permissions and locks. Error: " + IntegerToString(GetLastError());
      ok = false;
     }
   if(!ok)
     {
      if(FileIsExist(temporary) && !FileDelete(temporary))
         error += " Temporary file cleanup failed.";
      return(false);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Finds accepted double-bottom pairs in completed chart history    |
//+------------------------------------------------------------------+
bool ScanDoubleBottomHistory(
   CPatternLibrary *library,
   const string symbol,
   const ENUM_TIMEFRAMES timeframe,
   const SDoubleBottomSettings &validation_settings,
   const SDoubleBottomScanSettings &scan_settings,
   SPatternSample &history,
   SDoubleBottomDetection &detections[],
   SDoubleBottomScanSummary &summary,
   string &error)
  {
   InitDoubleBottomScanSummary(summary);
   ArrayResize(detections, 0);
   if(!CheckDoubleBottomScanSettings(validation_settings, scan_settings,
                                     error))
      return(false);

   SPatternSample recorded[];
   if(CheckPointer(library) == POINTER_INVALID || !library.IsReady() || !library.GetAllSamples(recorded))
     {
      error = "Cannot obtain the stored collection.";
      return(false);
     }
//--- Build the reference set once before examining historical pairs
   ulong reference_ids[];
   double reference_profiles[];
   if(!PrepareDoubleBottomReferenceProfiles(library, validation_settings,
         scan_settings, reference_ids,
         reference_profiles, summary,
         error))
      return(false);
   if(!LoadDoubleBottomScanHistory(symbol, timeframe,
                                   scan_settings.bars_to_scan,
                                   history, error))
      return(false);

   summary.symbol = symbol;
   summary.timeframe = timeframe;
   summary.history_start = history.start_time;
   summary.history_end = history.end_time;
   summary.bars_scanned = history.bars;

//--- Discover each swing low once before evaluating eligible pairs
   int swing_lows[];
   summary.swing_lows = FindValidationSwingLows(
                           history, validation_settings.pivot_strength, swing_lows);
   if(summary.swing_lows < 0)
     {
      error = "Cannot allocate historical swing-low indices.";
      return(false);
     }
   for(int first = 0; first < summary.swing_lows - 1; first++)
     {
      for(int second = first + 1; second < summary.swing_lows; second++)
        {
         if(IsStopped())
           {
            error = "Historical scan interrupted.";
            return(false);
           }
         int first_index = swing_lows[first];
         int second_index = swing_lows[second];
         int separation = second_index - first_index;
         if(separation < validation_settings.min_low_separation)
            continue;
         if(separation > scan_settings.max_low_separation)
            break;

         summary.pairs_evaluated++;
         int evaluation_end = MathMin(history.bars - 1,
                                      second_index +
                                      scan_settings.followup_bars);
         SDoubleBottomValidation result;
         if(!EvaluateDoubleBottomPairRange(history, validation_settings,
                                           first_index, second_index,
                                           evaluation_end, result))
            continue;
         summary.structural_candidates++;

         //--- Exclude intervals the trader has already stored as references
         if(scan_settings.exclude_recorded_intervals &&
            IsRecordedDoubleBottomInterval(recorded, history, result))
           {
            summary.recorded_intervals_skipped++;
            continue;
           }

         //--- Require agreement with several of the nearest stored examples
         ulong best_reference_id = 0;
         double best_similarity_score = 0.0;
         double reference_similarity_score = 0.0;
         string comparison_error;
         if(!CompareDoubleBottomWithReferences(
               history, result, scan_settings, reference_ids,
               reference_profiles, best_reference_id,
               best_similarity_score, reference_similarity_score,
               comparison_error))
           {
            error = comparison_error;
            return(false);
           }
         if(reference_similarity_score <
            scan_settings.min_reference_similarity_score)
           {
            summary.similarity_rejected++;
            continue;
           }

         int equivalent = FindEquivalentDoubleBottomDetection(detections,
                          result);
         if(equivalent >= 0)
           {
            summary.duplicates_skipped++;
            if(reference_similarity_score >
               detections[equivalent].reference_similarity_score)
               SetDoubleBottomDetection(detections[equivalent],
                                        detections[equivalent].id,
                                        result, evaluation_end,
                                        validation_settings.pivot_strength,
                                        best_reference_id,
                                        best_similarity_score,
                                        reference_similarity_score);
            continue;
           }
         if(!AddDoubleBottomDetection(detections, result, evaluation_end,
                                      validation_settings.pivot_strength,
                                      best_reference_id,
                                      best_similarity_score,
                                      reference_similarity_score))
           {
            error = "Cannot allocate retained results.";
            return(false);
           }
        }
     }

   SortDoubleBottomDetections(detections);
   if(ArraySize(detections) > scan_settings.max_detections)
     {
      ArrayResize(detections, scan_settings.max_detections);
      summary.truncated = true;
     }
   CountDoubleBottomDetectionStatuses(detections, summary);
   summary.generated_at = TimeLocal();
   return(SaveDoubleBottomDetectionSummary(history, detections,
                                           validation_settings,
                                           scan_settings, summary, error));
  }

//+------------------------------------------------------------------+
//| Builds a compact drawable sample from one reference match        |
//+------------------------------------------------------------------+
bool BuildDoubleBottomDetectionSample(
   const SPatternSample &history,
   const SDoubleBottomDetection &detection,
   SPatternSample &sample,
   SDoubleBottomValidation &result,
   string &error)
  {
   int first = detection.range_start_index;
   int last = detection.range_end_index;
   if(first < 0 || last < first || last >= history.bars)
     {
      error = "The detection range is outside the scanned history.";
      return(false);
     }

   InitPatternSample(sample, detection.id, PATTERN_DOUBLE_BOTTOM_CANDIDATE,
                     history.symbol, history.timeframe,
                     history.candles[first].time,
                     history.candles[last].time,
                     "Reference-guided historical match");
   for(int i = first; i <= last; i++)
     {
      if(!AddCandleToSample(sample, history.candles[i]))
        {
         error = "Cannot allocate the review sample.";
         return(false);
        }
     }
   if(!NormalizeSample(sample))
     {
      error = "The selected detection could not be normalized.";
      return(false);
     }

//--- Translate history indices into the compact sample coordinates
   result = detection.result;
   result.first_low_index -= first;
   result.second_low_index -= first;
   result.neckline_index -= first;
   if(result.breakout_index >= 0)
      result.breakout_index -= first;
   if(result.failure_index >= 0)
      result.failure_index -= first;
   sample.start_time = sample.candles[0].time;
   sample.end_time = sample.candles[sample.bars - 1].time;
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
#endif // PART87_SCANNER_MQH