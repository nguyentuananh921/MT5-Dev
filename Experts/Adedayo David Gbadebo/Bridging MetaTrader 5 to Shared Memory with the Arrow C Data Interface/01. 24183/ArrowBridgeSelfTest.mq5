//+------------------------------------------------------------------+
//|                                       ArrowBridgeSelfTest.mq5    |
//|                                       https://www.mql5.com       |
//+------------------------------------------------------------------+
#property copyright "Adedayo Gbadebo"
#property link      "https://www.mql5.com"
#property version   "1.00"
#property script_show_inputs

#include <ArrowTickBridge/ArrowBufferWriter.mqh>

input string InpMappingName = "Local\\ArrowTickBridge_SelfTest";
input int    InpBatchSize   = 128;

//+------------------------------------------------------------------+
//| Script program start function                                    |
//+------------------------------------------------------------------+
void OnStart()
  {
   Print("=== ArrowTickBridge self-test ===");

   string reason;
   CArrowTickBridge bridge;
   if(!bridge.ContractOk(reason))
     {
      PrintFormat("FAIL: contract check - %s",reason);
      return;
     }
   Print("PASS: schema contract (ARROW_TICK_COLUMNS matches metadata arrays)");

   if(!bridge.Init(InpMappingName,InpBatchSize))
     {
      Print("FAIL: could not create/map shared memory segment");
      return;
     }
   PrintFormat("PASS: mapping created, slot_size=%d bytes, capacity=%d ticks",
               bridge.SlotSize(),bridge.Capacity());

   //--- pull a real batch straight from the terminal's tick history and
   //--- push it through the same WriteBatch() path the EA uses.
   MqlTick history[];
   int copied = CopyTicks(_Symbol,history,COPY_TICKS_ALL,0,InpBatchSize);
   if(copied<=0)
     {
      Print("FAIL: CopyTicks returned no data - open a chart for this symbol first");
      bridge.Deinit();
      return;
     }

   if(!bridge.WriteBatch(history,copied))
     {
      Print("FAIL: WriteBatch rejected the batch");
      bridge.Deinit();
      return;
     }
   PrintFormat("PASS: wrote %d real ticks from CopyTicks() into shared memory, batch_seq=%I64d",
               copied,bridge.BatchSeq());

   //--- Print the first and last tick so the value can be diffed by eye
   //--- against what arrow_tick_reader.py reports on the Python side -
   //--- this is the manual half of the correctness check described in
   //--- the article's validation plan.
   PrintFormat("First tick: time_msc=%I64d bid=%.5f ask=%.5f",
               history[0].time_msc,history[0].bid,history[0].ask);
   PrintFormat("Last  tick: time_msc=%I64d bid=%.5f ask=%.5f",
               history[copied-1].time_msc,history[copied-1].bid,history[copied-1].ask);

   Print("Run arrow_tick_reader.py against InpMappingName IMMEDIATELY while this");
   Print("script is still executing, then compare its printed first/last row");
   Print("against the two lines above. Note: this script's own handle closes as");
   Print("soon as OnStart() returns - for a persistent segment, start the");
   Print("ArrowTickStreamer EA on the same symbol first and point this test at");
   Print("its mapping name instead, so the OS-level refcount stays above zero.");
   Print("=== self-test complete ===");

   bridge.Deinit();
  }
//+------------------------------------------------------------------+
