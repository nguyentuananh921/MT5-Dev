//+------------------------------------------------------------------+
//|                                        ArrowTickStreamer.mq5     |
//|                                       https://www.mql5.com       |
//+------------------------------------------------------------------+
#property copyright "Adedayo Gbadebo"
#property link      "https://www.mql5.com"
#property version   "1.00"
#property description "Streams live ticks into a zero-copy Arrow C Data Interface shared memory ring for Python consumption."

#include <ArrowTickBridge/ArrowBufferWriter.mqh>

//--- Inputs
input string   InpMappingName   = "Local\\ArrowTickBridge_XAUUSD";  // Shared memory mapping name
input int      InpBatchSize     = 256;                              // Ticks per published batch
input int      InpFlushMs       = 250;                              // Max age (ms) before a partial batch is flushed
input bool     InpVerboseLog    = false;                            // Print per-batch diagnostics

//--- Globals
CArrowTickBridge g_bridge;
MqlTick          g_pending[];
int              g_pendingCount   = 0;
ulong            g_lastFlushMs    = 0;
long             g_totalTicksSent = 0;
long             g_totalBatches   = 0;

//+------------------------------------------------------------------+
//| Expert initialization function                                   |
//+------------------------------------------------------------------+
int OnInit()
  {
//--- Three-way contract check: ARROW_TICK_COLUMNS (compile-time),
//--- the writer's per-tick column loop (WriteBatch), and the schema
//--- the Python side expects must all agree before we touch WinAPI.
   string reason;
   CArrowTickBridge probe;
   if(!probe.ContractOk(reason))
     {
      PrintFormat("FATAL: Arrow schema contract mismatch - %s. Refusing to start.",reason);
      return(INIT_PARAMETERS_INCORRECT);
     }

   if(InpBatchSize<=0 || InpBatchSize>65536)
     {
      Print("FATAL: InpBatchSize must be between 1 and 65536.");
      return(INIT_PARAMETERS_INCORRECT);
     }

   if(!g_bridge.Init(InpMappingName,InpBatchSize))
     {
      Print("FATAL: could not initialise ArrowTickBridge shared memory mapping.");
      return(INIT_FAILED);
     }

   ArrayResize(g_pending,InpBatchSize);
   g_pendingCount = 0;
   g_lastFlushMs  = GetTickCount64();

   PrintFormat("ArrowTickStreamer ready. mapping='%s' batch_size=%d flush_ms=%d columns=%d",
               InpMappingName,InpBatchSize,InpFlushMs,ARROW_TICK_COLUMNS);

   EventSetMillisecondTimer(50);
   return(INIT_SUCCEEDED);
  }

//+------------------------------------------------------------------+
//| Expert deinitialization function                                 |
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
   EventKillTimer();
   if(g_pendingCount>0)
      FlushPending();
   g_bridge.Deinit();
   PrintFormat("ArrowTickStreamer stopped. total_ticks=%I64d total_batches=%I64d",
               g_totalTicksSent,g_totalBatches);
  }

//+------------------------------------------------------------------+
//| Expert tick function                                             |
//+------------------------------------------------------------------+
void OnTick()
  {
   MqlTick t;
   if(!SymbolInfoTick(_Symbol,t))
      return;

   g_pending[g_pendingCount] = t;
   g_pendingCount++;

   if(g_pendingCount>=ArraySize(g_pending))
      FlushPending();
  }

//+------------------------------------------------------------------+
//| Timer - guarantees low-traffic symbols still flush promptly      |
//+------------------------------------------------------------------+
void OnTimer()
  {
   if(g_pendingCount>0 && (GetTickCount64()-g_lastFlushMs)>=(ulong)InpFlushMs)
      FlushPending();
  }

//+------------------------------------------------------------------+
//| Publishes whatever ticks are currently buffered                  |
//+------------------------------------------------------------------+
void FlushPending()
  {
   if(g_pendingCount<=0)
      return;

   if(g_bridge.WriteBatch(g_pending,g_pendingCount))
     {
      g_totalTicksSent += g_pendingCount;
      g_totalBatches++;
      if(InpVerboseLog)
         PrintFormat("Published batch #%I64d: %d ticks (running total=%I64d)",
                     g_bridge.BatchSeq(),g_pendingCount,g_totalTicksSent);
     }
   else
      Print("WARNING: WriteBatch failed - shared memory mapping may have been closed.");

   g_pendingCount = 0;
   g_lastFlushMs  = GetTickCount64();
  }
//+------------------------------------------------------------------+
