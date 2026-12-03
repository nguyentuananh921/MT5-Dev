//+------------------------------------------------------------------+
//|                                   DoubleBottomBatchValidator.mqh |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.00"

#ifndef PART86_DOUBLEBOTTOMBATCHVALIDATOR_MQH
#define PART86_DOUBLEBOTTOMBATCHVALIDATOR_MQH

#include "PatternLibrary.mqh"
#include "DoubleBottomValidator.mqh"

#define DOUBLE_BOTTOM_REPORT_SCHEMA "1"
#define DOUBLE_BOTTOM_VALIDATOR_REVISION "P86-1"

//--- Separates completed validation from successful report publication
struct SDoubleBottomBatchSummary
  {
   datetime          generated_at;
   bool              validation_complete;
   int               total;
   int               invalid_count;
   int               candidate_count;
   int               confirmed_count;
   int               failed_count;
   string            report_file;
  };

//+------------------------------------------------------------------+
//| Resets the counts and report state before a batch                |
//+------------------------------------------------------------------+
void InitDoubleBottomBatchSummary(SDoubleBottomBatchSummary &summary)
  {
   summary.generated_at = 0;
   summary.validation_complete = false;
   summary.total = 0;
   summary.invalid_count = 0;
   summary.candidate_count = 0;
   summary.confirmed_count = 0;
   summary.failed_count = 0;
   summary.report_file = "";
  }

//+------------------------------------------------------------------+
//| Counts only explicitly recognized validation states              |
//+------------------------------------------------------------------+
bool CountDoubleBottomBatchStatus(const ENUM_DOUBLE_BOTTOM_STATUS status,
                                  SDoubleBottomBatchSummary &summary)
  {
   switch(status)
     {
      case DOUBLE_BOTTOM_INVALID:
         summary.invalid_count++;
         return(true);
      case DOUBLE_BOTTOM_CANDIDATE:
         summary.candidate_count++;
         return(true);
      case DOUBLE_BOTTOM_CONFIRMED:
         summary.confirmed_count++;
         return(true);
      case DOUBLE_BOTTOM_FAILED:
         summary.failed_count++;
         return(true);
     }
   return(false);
  }

//+------------------------------------------------------------------+
//| Quotes a CSV field, including embedded commas and line breaks    |
//+------------------------------------------------------------------+
string QuoteDoubleBottomBatchCsvField(const string value)
  {
   string escaped = value;
   StringReplace(escaped, "\"", "\"\"");
   return("\"" + escaped + "\"");
  }

//+------------------------------------------------------------------+
//| Preserves seventeen significant digits without symbol metadata   |
//+------------------------------------------------------------------+
string DoubleBottomBatchNumber(const double value)
  {
   return(StringFormat("%.17g", value));
  }

//+------------------------------------------------------------------+
//| Creates the report directory without changing source records     |
//+------------------------------------------------------------------+
bool PrepareDoubleBottomSummaryFolder(string &error)
  {
   string folders[2];
   folders[0] = STORAGE_FOLDER;
   folders[1] = GetPatternFolder(PATTERN_DOUBLE_BOTTOM_CANDIDATE);
   for(int i = 0; i < 2; i++)
     {
      ResetLastError();
      if(!FolderCreate(folders[i]))
        {
         int code = GetLastError();
         if(code != ERR_FILE_IS_DIRECTORY)
           {
            error = "Cannot create report folder. Error: " + IntegerToString(code);
            return(false);
           }
        }
     }
   return(true);
  }

//+------------------------------------------------------------------+
//| Rejects mismatched arrays, unknown states and inconsistent totals|
//+------------------------------------------------------------------+
bool CheckDoubleBottomBatchRows(SPatternSample &samples[],
                                SDoubleBottomValidation &results[],
                                const SDoubleBottomBatchSummary &summary,
                                string &error)
  {
   int count = ArraySize(samples);
   if(!summary.validation_complete || count < 1 ||
      count != ArraySize(results) || count != summary.total)
     {
      error = "Incomplete batch or inconsistent sample/result sizes.";
      return(false);
     }
   SDoubleBottomBatchSummary counted;
   InitDoubleBottomBatchSummary(counted);
   for(int i = 0; i < count; i++)
     {
      if(results[i].execution_error ||
         !CountDoubleBottomBatchStatus(results[i].status, counted))
        {
         error = "Batch contains an execution error or unknown status.";
         return(false);
        }
     }
   if(counted.invalid_count != summary.invalid_count ||
      counted.candidate_count != summary.candidate_count ||
      counted.confirmed_count != summary.confirmed_count ||
      counted.failed_count != summary.failed_count)
     {
      error = "Batch counters do not match result rows.";
      return(false);
     }
   return(true);
  }

//+------------------------------------------------------------------+
//| Writes the complete UTF-8 payload and checks byte count and flush|
//+------------------------------------------------------------------+
bool WriteDoubleBottomBatchBytes(const int handle, uchar &bytes[],
                                 const int count, string &error)
  {
   ResetLastError();
   uint written = FileWriteArray(handle, bytes, 0, count);
   int code = GetLastError();
   if(written != (uint)count || code != 0)
     {
      error = "Report write failed. Error: " + IntegerToString(code);
      return(false);
     }
   ResetLastError();
   FileFlush(handle);
   code = GetLastError();
   if(code != 0)
     {
      error = "Report flush failed. Error: " + IntegerToString(code);
      return(false);
     }
   return(true);
  }

//+------------------------------------------------------------------+
//| Reopens the closed file and compares every byte with the payload |
//+------------------------------------------------------------------+
bool VerifyDoubleBottomBatchFile(const string path, uchar &expected[],
                                 const int count, string &error)
  {
   ResetLastError();
   int handle = FileOpen(path, FILE_READ|FILE_BIN);
   if(handle == INVALID_HANDLE)
     {
      error = "Cannot reopen report for verification. Error: " +
              IntegerToString(GetLastError());
      return(false);
     }
   uchar actual[];
   bool ok = FileSize(handle) == (ulong)count;
   if(ok)
      ok = ArrayResize(actual, count) == count;
   if(ok)
      ok = FileReadArray(handle, actual, 0, count) == (uint)count;
   FileClose(handle);
   if(ok)
     {
      for(int i = 0; i < count; i++)
        {
         if(actual[i] != expected[i])
           {
            ok = false;
            break;
           }
        }
     }
   if(!ok)
      error = "Report byte verification failed.";
   return(ok);
  }

//+------------------------------------------------------------------+
//| Writes and verifies a separate report for this completed batch   |
//+------------------------------------------------------------------+
bool SaveDoubleBottomBatchSummary(SPatternSample &samples[],
                                  SDoubleBottomValidation &results[],
                                  const SDoubleBottomSettings &settings,
                                  SDoubleBottomBatchSummary &summary,
                                  string &error)
  {
   summary.report_file = "";
   if(!CheckDoubleBottomSettings(settings, error) ||
      !CheckDoubleBottomBatchRows(samples, results, summary, error) ||
      !PrepareDoubleBottomSummaryFolder(error))
      return(false);

//--- Mark each CSV section and record the contracts needed for comparison
   string report = "SECTION,SUMMARY\r\n";
   report += "REPORT_SCHEMA,VALIDATOR_REVISION,SAMPLE_FORMAT,BATCH_TIME,TIME_BASIS,PATTERN_TYPE,TOTAL,INVALID,CANDIDATE,CONFIRMED,FAILED\r\n";
   report += DOUBLE_BOTTOM_REPORT_SCHEMA + "," + DOUBLE_BOTTOM_VALIDATOR_REVISION +
             ",2," + TimeToString(summary.generated_at, TIME_DATE|TIME_SECONDS) +
             ",LAST_KNOWN_SERVER_TIME_AFTER_VALIDATION,DOUBLE_BOTTOM_CANDIDATE," +
             IntegerToString(summary.total) + "," + IntegerToString(summary.invalid_count) +
             "," + IntegerToString(summary.candidate_count) + "," +
             IntegerToString(summary.confirmed_count) + "," + IntegerToString(summary.failed_count) + "\r\n";
   report += "SECTION,SETTINGS\r\n";
   report += "PIVOT_STRENGTH,MIN_LOW_SEPARATION,MAX_LOW_DIFFERENCE_PCT,MIN_DEPTH_PCT,MIN_SYMMETRY_PCT,BREAKOUT_BUFFER_PCT,FAILURE_TOLERANCE_PCT\r\n";
   report += IntegerToString(settings.pivot_strength) + "," +
             IntegerToString(settings.min_low_separation) + "," +
             DoubleBottomBatchNumber(settings.max_low_difference_pct) + "," +
             DoubleBottomBatchNumber(settings.min_depth_pct) + "," +
             DoubleBottomBatchNumber(settings.min_symmetry_pct) + "," +
             DoubleBottomBatchNumber(settings.breakout_buffer_pct) + "," +
             DoubleBottomBatchNumber(settings.failure_tolerance_pct) + "\r\n";
   report += "SECTION,RESULTS\r\n";
   report += "SAMPLE_ID,SYMBOL,TIMEFRAME_INT,START_TIME,END_TIME,BARS,STATUS,SCORE,FIRST_LOW_INDEX,SECOND_LOW_INDEX,NECKLINE_INDEX,BREAKOUT_INDEX,FAILURE_INDEX,SEPARATION_BARS,FIRST_LOW_PRICE,SECOND_LOW_PRICE,NECKLINE_PRICE,PATTERN_DEPTH,DEPTH_PCT,LOW_DIFFERENCE_PCT,SYMMETRY_PCT,RECOVERY_PCT,REASON\r\n";
   for(int i = 0; i < ArraySize(samples); i++)
     {
      //--- Serialize stored values without querying the active chart or symbol
      SPatternSample sample = samples[i];
      SDoubleBottomValidation result = results[i];
      report += IntegerToString(sample.id) + "," + QuoteDoubleBottomBatchCsvField(sample.symbol) +
                "," + IntegerToString((int)sample.timeframe) + "," +
                TimeToString(sample.start_time, TIME_DATE|TIME_SECONDS) + "," +
                TimeToString(sample.end_time, TIME_DATE|TIME_SECONDS) + "," +
                IntegerToString(sample.bars) + "," + DoubleBottomStatusToString(result.status) + "," +
                DoubleBottomBatchNumber(result.score) + "," +
                IntegerToString(result.first_low_index) + "," + IntegerToString(result.second_low_index) + "," +
                IntegerToString(result.neckline_index) + "," + IntegerToString(result.breakout_index) + "," +
                IntegerToString(result.failure_index) + "," + IntegerToString(result.separation_bars) + "," +
                DoubleBottomBatchNumber(result.first_low_price) + "," +
                DoubleBottomBatchNumber(result.second_low_price) + "," +
                DoubleBottomBatchNumber(result.neckline_price) + "," +
                DoubleBottomBatchNumber(result.pattern_depth) + "," +
                DoubleBottomBatchNumber(result.depth_pct) + "," +
                DoubleBottomBatchNumber(result.low_difference_pct) + "," +
                DoubleBottomBatchNumber(result.symmetry_pct) + "," +
                DoubleBottomBatchNumber(result.recovery_pct) + "," +
                QuoteDoubleBottomBatchCsvField(result.reason) + "\r\n";
     }

//--- Use a per-run filename and never overwrite an existing report
   string stamp = TimeToString(TimeLocal(), TIME_DATE|TIME_SECONDS);
   StringReplace(stamp, ".", "");
   StringReplace(stamp, ":", "");
   StringReplace(stamp, " ", "_");
   string path = GetPatternFolder(PATTERN_DOUBLE_BOTTOM_CANDIDATE) +
                 "VALIDATION_SUMMARY_" + stamp + "_" +
                 IntegerToString((long)GetMicrosecondCount()) + ".csv";
   string temporary = path + ".tmp";
   if(FileIsExist(path) || FileIsExist(temporary))
     {
      error = "Report filename collision; retry the batch.";
      return(false);
     }
   uchar bytes[];
   int count = StringToCharArray(report, bytes, 0, WHOLE_ARRAY, CP_UTF8) - 1;
   if(count <= 0)
     {
      error = "Cannot encode report as UTF-8.";
      return(false);
     }
   ResetLastError();
   int handle = FileOpen(temporary, FILE_WRITE|FILE_BIN);
   if(handle == INVALID_HANDLE)
     {
      error = "Cannot open report file. Check path, permissions, disk and file locks. Error: " +
              IntegerToString(GetLastError());
      return(false);
     }
   bool ok = WriteDoubleBottomBatchBytes(handle, bytes, count, error);
   ResetLastError();
   FileClose(handle);
   int close_error = GetLastError();
   if(close_error != 0)
     {
      error = "Report close diagnostic: " + IntegerToString(close_error);
      ok = false;
     }
   if(ok)
      ok = VerifyDoubleBottomBatchFile(temporary, bytes, count, error);
   if(ok)
     {
      ResetLastError();
      ok = FileMove(temporary, 0, path, 0);
      if(!ok)
         error = "Cannot publish report. Error: " + IntegerToString(GetLastError());
     }
   if(!ok)
     {
      if(FileIsExist(temporary) && !FileDelete(temporary))
         error += " Temporary file cleanup failed: " + temporary;
      return(false);
     }
   summary.report_file = path;
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Validates a copied collection before attempting report export    |
//+------------------------------------------------------------------+
bool ValidateDoubleBottomLibrary(CPatternLibrary *library,
                                 const SDoubleBottomSettings &settings,
                                 SDoubleBottomBatchSummary &summary,
                                 string &error)
  {
   InitDoubleBottomBatchSummary(summary);
   if(CheckPointer(library) == POINTER_INVALID || !library.IsReady())
     {
      error = "The pattern library is not available.";
      return(false);
     }
   if(!CheckDoubleBottomSettings(settings, error))
      return(false);
   SPatternSample samples[];
   if(!library.GetAllSamples(samples))
     {
      error = "Cannot allocate the sample snapshot.";
      return(false);
     }
   summary.total = ArraySize(samples);
   if(summary.total == 0)
     {
      error = "The pattern library does not contain any samples.";
      return(false);
     }
   SDoubleBottomValidation results[];
   if(ArrayResize(results, summary.total) != summary.total)
     {
      error = "Cannot allocate batch results.";
      return(false);
     }
   for(int i = 0; i < summary.total; i++)
     {
      if(IsStopped())
        {
         error = "Batch interrupted before completion.";
         return(false);
        }
      bool accepted = ValidateDoubleBottom(samples[i], settings, results[i]);
      if(results[i].execution_error ||
         accepted != (results[i].status != DOUBLE_BOTTOM_INVALID) ||
         !CountDoubleBottomBatchStatus(results[i].status, summary))
        {
         error = "Validator execution failed for sample #" +
                 IntegerToString(samples[i].id) + ": " + results[i].reason;
         return(false);
        }
     }
//--- This is the last known server time, not the report completion time
   summary.generated_at = TimeCurrent();
   summary.validation_complete = true;
   return(SaveDoubleBottomBatchSummary(samples, results, settings, summary, error));
  }
  
//+------------------------------------------------------------------+
#endif // PART86_DOUBLEBOTTOMBATCHVALIDATOR_MQH