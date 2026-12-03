//+------------------------------------------------------------------+
//|                                   Breakout Retest Reentry EA.mq5 |
//|                           Copyright 2026, Allan Munene Mutiiria. |
//|                                   https://t.me/Forex_Algo_Trader |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, Allan Munene Mutiiria."
#property link "https://t.me/Forex_Algo_Trader"
#property version "1.00"

//--- Stamp one shared prefix onto every chart object this program creates
#define OBJ_PREFIX "BRR_"

//--- Pull in the standard trade class that sends and modifies orders
#include <Trade\Trade.mqh>

//+------------------------------------------------------------------+
//| Enumerations                                                     |
//+------------------------------------------------------------------+
enum RangeState
  {
   RNG_ACTIVE,                   // Hold a formed consolidation that awaits its breakout
   RNG_BROKEN,                   // Hold a broken consolidation that awaits the return of price
   RNG_ARMED,                    // Hold price parked inside the retest zone
   RNG_IN_TRADE,                 // Hold a live position riding this setup
   RNG_DONE                      // Hold a retired setup kept only for inspection
  };

//+------------------------------------------------------------------+
//| Inputs                                                           |
//+------------------------------------------------------------------+
input group "GENERAL"
input long           InpMagicNumber        = 1107;              // Magic Number
input double         InpLotSize            = 0.01;              // Lot Size
input string         InpOrderComment       = "BRR";             // Order Comment
input int            InpScaleBars          = 50;                // Bars Measured For The Typical Candle Size

input group "CONSOLIDATION"
input int            InpMinRangeBars       = 20;                // Min Bars To Form A Consolidation
input int            InpMaxRangeBars       = 50;                // Max Bars Scanned For A Consolidation
input double         InpMaxHeightMult      = 5.0;               // Max Consolidation Height (x candle size)
input double         InpTouchTolMult       = 0.35;              // Touch Tolerance At Each Edge (x candle size)
input int            InpMinEdgeSwitches    = 3;                 // Min Times Price Must Swing Edge To Edge
input double         InpMaxDriftFrac       = 0.40;              // Max Net Drift Across The Container (fraction of height)
input int            InpMaxSetups          = 3;                 // Max Live Setups Tracked At Once

input group "BREAKOUT"
input int            InpMaxWaitBars        = 100;               // Bars To Wait For A Breakout Before Expiring
input double         InpBreakBufferMult    = 0.40;              // Close Must Exceed The Edge By (x candle size)
input double         InpMoveAwayMult       = 1.00;              // Price Must Leave The Zone By (x candle size)
input int            InpRetestWindowBars   = 20;                // Retest Window After Breakout (bars)

input group "RETEST AND ENTRY"
input double         InpZoneHalfMult       = 0.90;              // Retest Zone Half Width (x candle size)
input bool           InpRequireStrongClose = true;              // Require Strong Rejection Close
input int            InpMaxArmedBars       = 8;                 // Max Bars Allowed Inside The Zone

input group "STOP LOSS AND TAKE PROFIT"
input double         InpStopBufferMult     = 0.60;              // Stop Buffer Beyond Retest Extreme (x candle size)
input double         InpMinStopMult        = 2.00;              // Minimum Stop Distance (x candle size)
input double         InpRewardRiskRatio    = 2.0;               // Reward To Risk Ratio
input bool           InpUseTrailing        = true;              // Enable Trailing Stop
input int            InpTrailingStopPoints = 300;               // Trailing Stop (points)
input int            InpMinProfitToTrail   = 1000;              // Minimum Profit Before Trailing (points)

input group "REENTRY"
input int            InpMaxAttempts        = 2;                 // Max Trades Per Setup
input bool           InpRetireAfterWin     = true;              // Retire The Setup After A Win

input group "LOGGING"
input bool           InpShowLogs           = true;              // Print Logs To The Journal
input string         InpLogPrefix          = "BRR> ";           // Log Prefix

input group "CHART VISUALS"
input bool           InpDrawVisuals        = true;              // Draw Setup Structure On Chart
input int            InpArrowLabelSize     = 8;                 // Arrow Label Font Size
input color          InpRangeFill          = C'242,245,248';    // Consolidation Box Fill
input color          InpRangeBorder        = C'109,124,140';    // Consolidation Box Border
input color          InpZoneFill           = C'255,247,229';    // Retest Zone Fill
input color          InpBullColor          = C'21,101,192';     // Upside Breakout Color
input color          InpBearColor          = C'176,34,34';      // Downside Breakout Color
input color          InpDoneColor          = C'176,180,184';    // Finished Setup Color
input color          InpTpColor            = C'27,105,31';      // Take Profit Line Color
input color          InpSlColor            = C'176,34,34';      // Stop Loss Line Color

//+------------------------------------------------------------------+
//| Hold one tracked consolidation and its full setup lifecycle      |
//+------------------------------------------------------------------+
struct Range
  {
   int               id;             // Carry the unique id that builds the object names
   double            top;            // Carry the upper edge of the consolidation
   double            bottom;         // Carry the lower edge of the consolidation
   datetime          startTime;      // Carry the bar time of the first consolidation bar
   datetime          formedTime;     // Carry the bar time of the last consolidation bar
   datetime          waitFrom;       // Carry the bar time the current breakout wait began
   RangeState        state;          // Carry the current lifecycle state
   int               dir;            // Carry the breakout direction, +1 up, -1 down, 0 undecided
   double            level;          // Carry the broken edge that is now being retested
   datetime          breakTime;      // Carry the bar time of the breakout close
   int               breakIdx;       // Carry the attempt index this breakout belongs to
   double            zoneHalf;       // Carry the retest zone half width frozen at the break
   bool              leftZone;       // Flag price having moved clear of the zone after the break
   datetime          armTime;        // Carry the bar time price first entered the retest zone
   double            retestExtreme;  // Carry the deepest push into the zone, used as stop anchor
   int               attempts;       // Carry the number of trades already taken on this setup
   ulong             posId;          // Carry the position id while a trade runs
   datetime          endTime;        // Carry the bar time the setup reached its terminal state
   string            endReason;      // Carry the short reason the setup ended
  };

//+------------------------------------------------------------------+
//| Global Variables                                                 |
//+------------------------------------------------------------------+
CTrade      Trade;                       // Send and modify orders through this object
int         SymDigits = 0;               // Cache the price digits of the traded symbol
double      SymPoint = 0.0;              // Cache the point size of the traded symbol
double      g_candle = 0.0;              // Hold the typical candle size measured off the chart
datetime    g_lastBarTime = 0;           // Hold the bar time of the last processed chart bar
int         g_rangeSeq = 0;              // Feed unique setup ids from this running counter
Range       g_ranges[];                  // Hold every setup currently tracked

//+------------------------------------------------------------------+
//| Print a prefixed message to the journal                          |
//+------------------------------------------------------------------+
void Log(string message)
  {
//--- Print the message only while journal logging stays enabled
   if(InpShowLogs)
      Print(InpLogPrefix + message);
  }

//+------------------------------------------------------------------+
//| Decide whether chart visuals may be drawn                        |
//+------------------------------------------------------------------+
bool VisualsAllowed()
  {
//--- Suppress drawing inside a non visual backtest to keep the run fast
   if(MQLInfoInteger(MQL_TESTER) && !MQLInfoInteger(MQL_VISUAL_MODE))
      return false;
//--- Otherwise obey the user visuals toggle
   return InpDrawVisuals;
  }

//+------------------------------------------------------------------+
//| Format a price with the cached symbol digits                     |
//+------------------------------------------------------------------+
string P(double price)
  {
//--- Convert the price into text at the precision of the symbol
   return DoubleToString(price, SymDigits);
  }

//+------------------------------------------------------------------+
//| Scale a multiplier by the measured typical candle size           |
//+------------------------------------------------------------------+
double Sz(double mult)
  {
//--- Turn the chart relative multiplier into a plain price distance
   return mult * g_candle;
  }

//+------------------------------------------------------------------+
//| Count the closed chart bars since a given bar time               |
//+------------------------------------------------------------------+
int BarsSince(datetime t)
  {
//--- Read the bar shift of the reference time as the elapsed bar count
   return iBarShift(_Symbol, _Period, t);
  }

//+------------------------------------------------------------------+
//| Detect the open of a fresh chart bar                             |
//+------------------------------------------------------------------+
bool IsNewBar()
  {
//--- Read the open time of the bar that is currently forming
   datetime t = iTime(_Symbol, _Period, 0);
//--- Report a new bar and remember its time whenever that time changes
   if(t != g_lastBarTime)
     {
      //--- Store the fresh bar time as the processed marker
      g_lastBarTime = t;
      //--- Report that a new bar has just opened
      return true;
     }
//--- Report that the bar has not turned over yet
   return false;
  }

//+------------------------------------------------------------------+
//| Measure the typical candle size from the recent closed bars      |
//+------------------------------------------------------------------+
bool MeasureCandleSize()
  {
//--- Clamp the sample so the median always has enough bars to sit on
   int bars = MathMax(10, InpScaleBars);
//--- Demand enough history to fill the entire sample
   if(iBars(_Symbol, _Period) < bars + 2)
      return false;
//--- Collect the high to low span of every sampled closed bar
   double spans[];
   ArrayResize(spans, bars);
   for(int i = 0; i < bars; i++)
      spans[i] = iHigh(_Symbol, _Period, i + 1) - iLow(_Symbol, _Period, i + 1);
//--- Sort the spans so the middle value can be picked out
   ArraySort(spans);
//--- Take the median span, which shrugs off the occasional spike bar
   double median = spans[bars / 2];
//--- Reject a flat sample that would collapse every distance to zero
   if(median <= 0)
      return false;
//--- Cache the measured candle size for the rest of this bar
   g_candle = median;
//--- Report that the chart scale is ready to use
   return true;
  }

//+------------------------------------------------------------------+
//| Count the open positions this program owns on the symbol         |
//+------------------------------------------------------------------+
int CountOurPositions()
  {
//--- Start the running total at zero
   int count = 0;
//--- Walk every open position from the last one to the first
   for(int i = PositionsTotal() - 1; i >= 0; i--)
     {
      //--- Select the position through its ticket
      ulong ticket = PositionGetTicket(i);
      if(ticket == 0 || !PositionSelectByTicket(ticket))
         continue;
      //--- Skip a position opened by another program
      if(PositionGetInteger(POSITION_MAGIC) != InpMagicNumber)
         continue;
      //--- Skip a position that belongs to another symbol
      if(PositionGetString(POSITION_SYMBOL) != _Symbol)
         continue;
      //--- Count this position as one of ours
      count++;
     }
//--- Hand back the number of positions we own
   return count;
  }

//+------------------------------------------------------------------+
//| Find the open position carrying a position identifier            |
//+------------------------------------------------------------------+
ulong FindOpenPositionTicket(ulong posId)
  {
//--- Walk every open position from the last one to the first
   for(int i = PositionsTotal() - 1; i >= 0; i--)
     {
      //--- Select the position through its ticket
      ulong ticket = PositionGetTicket(i);
      if(ticket == 0 || !PositionSelectByTicket(ticket))
         continue;
      //--- Hand back the ticket of the position whose identifier matches
      if((ulong)PositionGetInteger(POSITION_IDENTIFIER) == posId)
         return ticket;
     }
//--- Report that no open position carries the identifier
   return 0;
  }

//+------------------------------------------------------------------+
//| Sum the closed profit of a position from the deal history        |
//+------------------------------------------------------------------+
double ClosedProfitOfPosition(ulong posId)
  {
//--- Start the running result at zero
   double total = 0.0;
//--- Load the deal history that belongs to that position
   if(!HistorySelectByPosition(posId))
      return 0.0;
//--- Walk the loaded deals from the last one to the first
   for(int i = HistoryDealsTotal() - 1; i >= 0; i--)
     {
      //--- Select the deal through its ticket
      ulong d = HistoryDealGetTicket(i);
      if(d == 0)
         continue;
      //--- Keep only the deals that actually closed volume
      long entry = HistoryDealGetInteger(d, DEAL_ENTRY);
      if(entry != DEAL_ENTRY_OUT && entry != DEAL_ENTRY_OUT_BY)
         continue;
      //--- Add the net result carried by this exit deal
      total += HistoryDealGetDouble(d, DEAL_PROFIT) + HistoryDealGetDouble(d, DEAL_SWAP) + HistoryDealGetDouble(d, DEAL_COMMISSION);
     }
//--- Hand back the summed closed profit
   return total;
  }

//+------------------------------------------------------------------+
//| Draw or update a horizontal price segment                        |
//+------------------------------------------------------------------+
void DrawHLevel(string name, datetime t1, datetime t2, double price, color clr, ENUM_LINE_STYLE style, int width)
  {
//--- Create the segment on first use, otherwise shift both anchors
   if(ObjectFind(0, name) < 0)
      ObjectCreate(0, name, OBJ_TREND, 0, t1, price, t2, price);
   else
     {
      //--- Move the left anchor onto the new start time
      ObjectMove(0, name, 0, t1, price);
      //--- Move the right anchor onto the new end time
      ObjectMove(0, name, 1, t2, price);
     }
//--- Apply the requested line color
   ObjectSetInteger(0, name, OBJPROP_COLOR, clr);
//--- Apply the requested line style
   ObjectSetInteger(0, name, OBJPROP_STYLE, style);
//--- Apply the requested line width
   ObjectSetInteger(0, name, OBJPROP_WIDTH, width);
//--- Keep the object a closed segment instead of an endless ray
   ObjectSetInteger(0, name, OBJPROP_RAY_RIGHT, false);
//--- Stop the user grabbing the object by mistake
   ObjectSetInteger(0, name, OBJPROP_SELECTABLE, false);
//--- Hide the object from the chart object list
   ObjectSetInteger(0, name, OBJPROP_HIDDEN, true);
//--- Draw the segment in front of the price bars
   ObjectSetInteger(0, name, OBJPROP_BACK, false);
  }

//+------------------------------------------------------------------+
//| Draw or update a chart text label                                |
//+------------------------------------------------------------------+
void DrawText(string name, datetime t, double price, string text, color clr, ENUM_ANCHOR_POINT anchor)
  {
//--- Create and style the label on first use only
   if(ObjectFind(0, name) < 0)
     {
      //--- Create the text object at the requested anchor point
      ObjectCreate(0, name, OBJ_TEXT, 0, t, price);
      //--- Apply the label font family
      ObjectSetString(0, name, OBJPROP_FONT, "Arial Bold");
      //--- Apply a compact font size that suits a busy chart
      ObjectSetInteger(0, name, OBJPROP_FONTSIZE, 8);
      //--- Stop the user grabbing the label by mistake
      ObjectSetInteger(0, name, OBJPROP_SELECTABLE, false);
      //--- Hide the label from the chart object list
      ObjectSetInteger(0, name, OBJPROP_HIDDEN, true);
     }
//--- Refresh the caption carried by the label
   ObjectSetString(0, name, OBJPROP_TEXT, text);
//--- Refresh the color of the label
   ObjectSetInteger(0, name, OBJPROP_COLOR, clr);
//--- Refresh the corner the text hangs from
   ObjectSetInteger(0, name, OBJPROP_ANCHOR, anchor);
//--- Reposition the label on the chart
   ObjectMove(0, name, 0, t, price);
  }

//+------------------------------------------------------------------+
//| Draw or update a solid rectangle shaded behind the candles       |
//+------------------------------------------------------------------+
void DrawRectFill(string name, datetime t1, double p1, datetime t2, double p2, color clr)
  {
//--- Create the rectangle on first use, otherwise shift both corners
   if(ObjectFind(0, name) < 0)
      ObjectCreate(0, name, OBJ_RECTANGLE, 0, t1, p1, t2, p2);
   else
     {
      //--- Move the first corner onto its new position
      ObjectMove(0, name, 0, t1, p1);
      //--- Move the second corner onto its new position
      ObjectMove(0, name, 1, t2, p2);
     }
//--- Paint the body of the rectangle in the fill color
   ObjectSetInteger(0, name, OBJPROP_COLOR, clr);
//--- Keep the shading solid rather than patterned
   ObjectSetInteger(0, name, OBJPROP_STYLE, STYLE_SOLID);
//--- Fill the rectangle so it reads as a block of shading
   ObjectSetInteger(0, name, OBJPROP_FILL, true);
//--- Push the fill behind the candles so price stays readable
   ObjectSetInteger(0, name, OBJPROP_BACK, true);
//--- Stop the user grabbing the rectangle by mistake
   ObjectSetInteger(0, name, OBJPROP_SELECTABLE, false);
//--- Hide the rectangle from the chart object list
   ObjectSetInteger(0, name, OBJPROP_HIDDEN, true);
  }

//+------------------------------------------------------------------+
//| Draw or update a hollow rectangle outline over the candles       |
//+------------------------------------------------------------------+
void DrawRectBorder(string name, datetime t1, double p1, datetime t2, double p2, color clr, ENUM_LINE_STYLE style)
  {
//--- Create the rectangle on first use, otherwise shift both corners
   if(ObjectFind(0, name) < 0)
      ObjectCreate(0, name, OBJ_RECTANGLE, 0, t1, p1, t2, p2);
   else
     {
      //--- Move the first corner onto its new position
      ObjectMove(0, name, 0, t1, p1);
      //--- Move the second corner onto its new position
      ObjectMove(0, name, 1, t2, p2);
     }
//--- Trace the outline in the border color
   ObjectSetInteger(0, name, OBJPROP_COLOR, clr);
//--- Apply the requested outline style
   ObjectSetInteger(0, name, OBJPROP_STYLE, style);
//--- Leave the shape hollow so only its outline shows
   ObjectSetInteger(0, name, OBJPROP_FILL, false);
//--- Keep the outline in front of the candles so the edges stay crisp
   ObjectSetInteger(0, name, OBJPROP_BACK, false);
//--- Stop the user grabbing the rectangle by mistake
   ObjectSetInteger(0, name, OBJPROP_SELECTABLE, false);
//--- Hide the rectangle from the chart object list
   ObjectSetInteger(0, name, OBJPROP_HIDDEN, true);
  }

//+------------------------------------------------------------------+
//| Draw an arrow on a candle with a label rotated along it          |
//+------------------------------------------------------------------+
void DrawArrowLabel(string name, datetime t, double price, bool up, color clr, string text)
  {
//--- Create the arrow on first use, otherwise reposition it
   if(ObjectFind(0, name) < 0)
      ObjectCreate(0, name, OBJ_ARROW, 0, t, price);
   else
      ObjectMove(0, name, 0, t, price);
//--- Pick the up or down glyph that matches the direction
   ObjectSetInteger(0, name, OBJPROP_ARROWCODE, up ? 217 : 218);
//--- Apply the direction color to the arrow
   ObjectSetInteger(0, name, OBJPROP_COLOR, clr);
//--- Keep the arrow thin so it reads as a pointer, not a blob
   ObjectSetInteger(0, name, OBJPROP_WIDTH, 1);
//--- Seat an upward arrow by its top so the tip touches the candle low
   if(up)
      ObjectSetInteger(0, name, OBJPROP_ANCHOR, ANCHOR_TOP);
//--- Seat a downward arrow by its bottom so the tip touches the candle high
   else
      ObjectSetInteger(0, name, OBJPROP_ANCHOR, ANCHOR_BOTTOM);
//--- Stop the user grabbing the arrow by mistake
   ObjectSetInteger(0, name, OBJPROP_SELECTABLE, false);
//--- Hide the arrow from the chart object list
   ObjectSetInteger(0, name, OBJPROP_HIDDEN, true);
//--- Build the label name off the arrow name
   string lbl = name + "_lbl";
//--- Create the label on first use, otherwise reposition it
   if(ObjectFind(0, lbl) < 0)
      ObjectCreate(0, lbl, OBJ_TEXT, 0, t, price);
   else
      ObjectMove(0, lbl, 0, t, price);
//--- Pad the caption so its text clears the arrow head
   ObjectSetString(0, lbl, OBJPROP_TEXT, "      " + text);
//--- Apply the label font family
   ObjectSetString(0, lbl, OBJPROP_FONT, "Calibri Bold");
//--- Apply the label font size taken from the inputs
   ObjectSetInteger(0, lbl, OBJPROP_FONTSIZE, InpArrowLabelSize);
//--- Match the label color to the arrow
   ObjectSetInteger(0, lbl, OBJPROP_COLOR, clr);
//--- Rotate the label so it runs away from the candle along the arrow
   ObjectSetDouble(0, lbl, OBJPROP_ANGLE, up ? -90 : 90);
//--- Hang an upward label off its left end so it reads downward
   if(up)
      ObjectSetInteger(0, lbl, OBJPROP_ANCHOR, ANCHOR_LEFT);
//--- Hang a downward label off its bottom so it reads upward
   else
      ObjectSetInteger(0, lbl, OBJPROP_ANCHOR, ANCHOR_BOTTOM);
//--- Stop the user grabbing the label by mistake
   ObjectSetInteger(0, lbl, OBJPROP_SELECTABLE, false);
//--- Hide the label from the chart object list
   ObjectSetInteger(0, lbl, OBJPROP_HIDDEN, true);
  }

//+------------------------------------------------------------------+
//| Build the object name stem that belongs to one setup             |
//+------------------------------------------------------------------+
string RngName(int id, string part)
  {
//--- Join the shared prefix, the setup id and the part name
   return OBJ_PREFIX + "S" + IntegerToString(id) + "_" + part;
  }

//+------------------------------------------------------------------+
//| Pick the color that represents the current state of a setup      |
//+------------------------------------------------------------------+
color RangeColor(const Range &rg)
  {
//--- Fade a finished setup into the retired color
   if(rg.state == RNG_DONE)
      return InpDoneColor;
//--- Paint a consolidation that has not broken yet in the neutral color
   if(rg.state == RNG_ACTIVE)
      return InpRangeBorder;
//--- Paint a broken consolidation in the color of its breakout direction
   return (rg.dir > 0) ? InpBullColor : InpBearColor;
  }

//+------------------------------------------------------------------+
//| Draw or refresh every object that belongs to one setup           |
//+------------------------------------------------------------------+
void DrawRange(const Range &rg)
  {
//--- Leave at once while drawing stays switched off
   if(!VisualsAllowed())
      return;
//--- Read the time of the forming bar as the live right edge
   datetime now = iTime(_Symbol, _Period, 0);
//--- Freeze the right edge on the end time once the setup is finished
   datetime right = (rg.state == RNG_DONE) ? rg.endTime : now;
//--- Resolve the color that represents the current state
   color clr = RangeColor(rg);
//--- Shade the container across the bars that actually formed it
   DrawRectFill(RngName(rg.id, "boxfill"), rg.startTime, rg.top, rg.formedTime, rg.bottom, InpRangeFill);
//--- Outline those same bars so the container edges stay crisp
   DrawRectBorder(RngName(rg.id, "boxline"), rg.startTime, rg.top, rg.formedTime, rg.bottom, clr, STYLE_SOLID);
//--- Name the container by the span it formed over so it is easy to find
   string when = TimeToString(rg.startTime, TIME_MINUTES) + "-" + TimeToString(rg.formedTime, TIME_MINUTES);
//--- Open the caption with that time span and the container height
   string tag = "range " + when + "  h " + P(rg.top - rg.bottom);
//--- Append the attempt count once the setup has been traded
   if(rg.attempts > 0)
      tag += "  #" + IntegerToString(rg.attempts);
//--- Append the closing reason once the setup is finished
   if(rg.state == RNG_DONE)
      tag += "  " + rg.endReason;
//--- Caption the container just above its upper edge
   DrawText(RngName(rg.id, "tag"), rg.startTime, rg.top, tag, clr, ANCHOR_LEFT_LOWER);
//--- Stop here while the consolidation has never been broken
   if(rg.breakTime == 0)
      return;
//--- Suffix the breakout objects with the attempt they belong to
   string a = IntegerToString(rg.breakIdx);
//--- Shade the retest zone from the last container bar so the pair connects
   DrawRectFill(RngName(rg.id, "zonefill" + a), rg.formedTime, rg.level + rg.zoneHalf, right, rg.level - rg.zoneHalf, InpZoneFill);
//--- Outline the zone in the setup color so it reads as part of the container
   DrawRectBorder(RngName(rg.id, "zoneline" + a), rg.formedTime, rg.level + rg.zoneHalf, right, rg.level - rg.zoneHalf, clr, STYLE_DOT);
//--- Trace the broken edge through the zone so the retest target stays exact
   DrawHLevel(RngName(rg.id, "lvl" + a), rg.formedTime, right, rg.level, clr, STYLE_SOLID, 1);
//--- Caption the zone with the formation time of the container behind it
   DrawText(RngName(rg.id, "zonetag" + a), rg.breakTime, rg.level - rg.zoneHalf, "retest of " + TimeToString(rg.startTime, TIME_MINUTES) + " range", clr, ANCHOR_LEFT_UPPER);
//--- Anchor the breakout marker on the outer side of the breakout candle
   double bo = (rg.dir > 0) ? iLow(_Symbol, _Period, BarsSince(rg.breakTime)) : iHigh(_Symbol, _Period, BarsSince(rg.breakTime));
//--- Draw the breakout arrow with its label running off that candle
   DrawArrowLabel(RngName(rg.id, "break" + a), rg.breakTime, bo, rg.dir > 0, clr, "Breakout");
  }

//+------------------------------------------------------------------+
//| Draw the entry, stop and target lines of a filled trade          |
//+------------------------------------------------------------------+
void DrawEntryLevels(const Range &rg, bool isBull, datetime t, double entry, double stop, double takeProfit)
  {
//--- Leave at once while drawing stays switched off
   if(!VisualsAllowed())
      return;
//--- Project the trade lines twenty bars into the future
   datetime t2 = t + PeriodSeconds(_Period) * 20;
//--- Resolve the color of the trade direction
   color clr = isBull ? InpBullColor : InpBearColor;
//--- Suffix these objects with the attempt so re-entries keep both sets
   string a = IntegerToString(rg.attempts);
//--- Read the time of the rejection candle that triggered the entry
   datetime tSig = iTime(_Symbol, _Period, 1);
//--- Anchor the entry marker on the outer side of that rejection candle
   double mk = isBull ? iLow(_Symbol, _Period, 1) : iHigh(_Symbol, _Period, 1);
//--- Draw the entry arrow with its label on the rejection candle
   DrawArrowLabel(RngName(rg.id, "entry" + a), tSig, mk, isBull, clr, isBull ? "Buy" : "Sell");
//--- Draw the entry price line in the direction color
   DrawHLevel(RngName(rg.id, "el" + a), t, t2, entry, clr, STYLE_SOLID, 1);
//--- Draw the stop loss line below or above the entry
   DrawHLevel(RngName(rg.id, "sl" + a), t, t2, stop, InpSlColor, STYLE_DASH, 1);
//--- Draw the take profit line out at the reward multiple
   DrawHLevel(RngName(rg.id, "tp" + a), t, t2, takeProfit, InpTpColor, STYLE_DASH, 1);
//--- Tag the entry line with its price and attempt number
   DrawText(RngName(rg.id, "elt" + a), t2, entry, "Entry " + P(entry) + " (#" + a + ")", clr, ANCHOR_LEFT);
//--- Tag the stop line with its price
   DrawText(RngName(rg.id, "slt" + a), t2, stop, "SL " + P(stop), InpSlColor, ANCHOR_LEFT);
//--- Tag the target line with its price and reward multiple
   DrawText(RngName(rg.id, "tpt" + a), t2, takeProfit, "TP " + P(takeProfit) + " (" + DoubleToString(InpRewardRiskRatio, 1) + "R)", InpTpColor, ANCHOR_LEFT);
  }

//+------------------------------------------------------------------+
//| Move a setup into its terminal state and freeze its drawing      |
//+------------------------------------------------------------------+
void EndRange(Range &rg, string reason)
  {
//--- Mark the setup as finished
   rg.state = RNG_DONE;
//--- Stamp the bar time the setup finished on
   rg.endTime = iTime(_Symbol, _Period, 1);
//--- Store the short reason that the caption will show
   rg.endReason = reason;
//--- Redraw once so the visuals freeze in the faded color
   DrawRange(rg);
//--- Report the closure to the journal
   Log("setup " + P(rg.bottom) + " to " + P(rg.top) + " finished: " + reason);
  }

//+------------------------------------------------------------------+
//| Drop finished setups once no fresh scan can collide with them    |
//+------------------------------------------------------------------+
void PruneRanges()
  {
//--- Walk the setups backward so the removals stay safe
   for(int i = ArraySize(g_ranges) - 1; i >= 0; i--)
     {
      //--- Keep every setup that is still live
      if(g_ranges[i].state != RNG_DONE)
         continue;
      //--- Keep a finished setup while a scan could still reach back over its bars
      if(BarsSince(g_ranges[i].endTime) <= InpMaxRangeBars)
         continue;
      //--- Drop it from memory only, its drawing survives until deinit
      for(int j = i; j < ArraySize(g_ranges) - 1; j++)
         g_ranges[j] = g_ranges[j + 1];
      //--- Shrink the array by the slot that was just released
      ArrayResize(g_ranges, ArraySize(g_ranges) - 1);
     }
  }

//+------------------------------------------------------------------+
//| Count the setups still working toward a trade                    |
//+------------------------------------------------------------------+
int CountLiveSetups()
  {
//--- Start the running total at zero
   int live = 0;
//--- Tally every setup that has not finished yet
   for(int i = 0; i < ArraySize(g_ranges); i++)
     {
      //--- Count this setup while it remains live
      if(g_ranges[i].state != RNG_DONE)
         live++;
     }
//--- Hand back the number of live setups
   return live;
  }

//+------------------------------------------------------------------+
//| Count how often price swings from one edge across to the other   |
//+------------------------------------------------------------------+
int CountEdgeSwitches(int bars, double top, double bottom)
  {
//--- Start the switch tally at zero
   int switches = 0;
//--- Remember the edge touched last, holding zero until the first touch
   int lastEdge = 0;
//--- Convert the touch tolerance into a price distance
   double tol = Sz(InpTouchTolMult);
//--- Walk the candidate from its oldest bar down to its newest bar
   for(int i = bars; i >= 1; i--)
     {
      //--- Decide which edge this bar reaches, if it reaches either
      int edge = 0;
      if(iHigh(_Symbol, _Period, i) >= top - tol)
         edge = 1;
      else
         if(iLow(_Symbol, _Period, i) <= bottom + tol)
            edge = -1;
      //--- Skip the bars that stay in the middle of the container
      if(edge == 0)
         continue;
      //--- Count a swing whenever the touched edge flips over
      if(lastEdge != 0 && edge != lastEdge)
         switches++;
      //--- Remember this edge for the next comparison
      lastEdge = edge;
     }
//--- Hand back the number of edge to edge swings
   return switches;
  }

//+------------------------------------------------------------------+
//| Measure the net drift from the start to the end of a candidate   |
//+------------------------------------------------------------------+
double MeasureDrift(int bars)
  {
//--- Use a third of the window on each side, never fewer than one bar
   int part = MathMax(1, bars / 3);
//--- Average the closes across the oldest third
   double early = 0.0;
   for(int i = bars; i > bars - part; i--)
      early += iClose(_Symbol, _Period, i);
   early /= part;
//--- Average the closes across the newest third
   double late = 0.0;
   for(int i = 1; i <= part; i++)
      late += iClose(_Symbol, _Period, i);
   late /= part;
//--- Hand back how far the newest third sits from the oldest third
   return MathAbs(late - early);
  }

//+------------------------------------------------------------------+
//| Measure the full price span a setup occupies on the chart        |
//+------------------------------------------------------------------+
void OccupiedSpan(const Range &rg, double &spanTop, double &spanBottom)
  {
//--- Start from the container edges the box is drawn between
   spanTop = rg.top;
   spanBottom = rg.bottom;
//--- Leave the span on the box while no retest zone exists yet
   if(rg.breakTime == 0)
      return;
//--- Stretch the span to swallow the retest band above the broken edge
   spanTop = MathMax(spanTop, rg.level + rg.zoneHalf);
//--- Stretch the span to swallow the retest band below the broken edge
   spanBottom = MathMin(spanBottom, rg.level - rg.zoneHalf);
  }

//+------------------------------------------------------------------+
//| Test whether a candidate clashes with anything already drawn     |
//+------------------------------------------------------------------+
bool OverlapsTrackedSetup(double top, double bottom, datetime startTime)
  {
//--- Read the last closed bar time as the right edge of the candidate
   datetime formedTime = iTime(_Symbol, _Period, 1);
//--- Compare the candidate against every setup still on the chart
   for(int i = 0; i < ArraySize(g_ranges); i++)
     {
      //--- Handle a finished setup whose drawing is frozen in the past
      if(g_ranges[i].state == RNG_DONE)
        {
         //--- Reject a candidate whose bars run under that faded drawing
         if(startTime <= g_ranges[i].endTime && formedTime >= g_ranges[i].startTime)
            return true;
         continue;
        }
      //--- Reject a candidate whose bars run under the live container box
      if(startTime <= g_ranges[i].formedTime && formedTime >= g_ranges[i].startTime)
         return true;
      //--- Measure how much price the live setup occupies with its zone
      double spanTop, spanBottom;
      OccupiedSpan(g_ranges[i], spanTop, spanBottom);
      //--- Reject a candidate that shares prices with that live setup
      if(bottom <= spanTop && top >= spanBottom)
         return true;
     }
//--- Report that the candidate stands clear of everything drawn
   return false;
  }

//+------------------------------------------------------------------+
//| Find the widest consolidation ending on the last closed bar      |
//+------------------------------------------------------------------+
bool FindConsolidation(double &top, double &bottom, int &bars)
  {
//--- Convert the tallest permitted height into a price distance
   double maxHeight = Sz(InpMaxHeightMult);
//--- Clamp the minimum bar count so a container always spans several bars
   int minBars = MathMax(3, InpMinRangeBars);
//--- Clamp the maximum bar count so the scan stays bounded
   int maxBars = MathMax(minBars, InpMaxRangeBars);
//--- Demand enough history to scan the widest candidate
   if(iBars(_Symbol, _Period) < maxBars + 2)
      return false;
//--- Track the widest window that still fits under the height cap
   int best = 0;
//--- Grow the window one bar at a time, since the height only ever grows
   for(int w = minBars; w <= maxBars; w++)
     {
      //--- Measure the highest high across the candidate window
      double hi = iHigh(_Symbol, _Period, iHighest(_Symbol, _Period, MODE_HIGH, w, 1));
      //--- Measure the lowest low across the candidate window
      double lo = iLow(_Symbol, _Period, iLowest(_Symbol, _Period, MODE_LOW, w, 1));
      //--- Stop growing as soon as the window breaches the height cap
      if(hi - lo > maxHeight)
         break;
      //--- Remember this window as the widest one that still qualifies
      best = w;
      top = hi;
      bottom = lo;
     }
//--- Reject the candidate when no window reached the minimum bar count
   if(best < minBars)
      return false;
//--- Reject a container too shallow to hold a sensible stop
   if(top - bottom < Sz(InpMinStopMult))
      return false;
//--- Demand enough edge to edge swings to prove price oscillated inside
   if(CountEdgeSwitches(best, top, bottom) < InpMinEdgeSwitches)
      return false;
//--- Reject a window that climbs from one edge to the other like a staircase
   if(MeasureDrift(best) > InpMaxDriftFrac * (top - bottom))
      return false;
//--- Reject a candidate sitting on top of a setup already tracked
   if(OverlapsTrackedSetup(top, bottom, iTime(_Symbol, _Period, best)))
      return false;
//--- Publish the bar count of the accepted consolidation
   bars = best;
//--- Report that a consolidation was found
   return true;
  }

//+------------------------------------------------------------------+
//| Register a freshly detected consolidation                        |
//+------------------------------------------------------------------+
void AddRange(double top, double bottom, int bars)
  {
//--- Grow the tracking array by one slot
   int n = ArraySize(g_ranges);
   ArrayResize(g_ranges, n + 1);
//--- Stamp a unique id that will build the object names
   g_ranges[n].id = ++g_rangeSeq;
//--- Store the upper edge of the container
   g_ranges[n].top = top;
//--- Store the lower edge of the container
   g_ranges[n].bottom = bottom;
//--- Store the bar time the container starts on
   g_ranges[n].startTime = iTime(_Symbol, _Period, bars);
//--- Store the bar time the container completed on
   g_ranges[n].formedTime = iTime(_Symbol, _Period, 1);
//--- Start the breakout wait from the moment the container completed
   g_ranges[n].waitFrom = g_ranges[n].formedTime;
//--- Start the setup off waiting for a breakout close
   g_ranges[n].state = RNG_ACTIVE;
//--- Leave the breakout direction undecided until the break lands
   g_ranges[n].dir = 0;
//--- Clear the retest level until an edge actually breaks
   g_ranges[n].level = 0;
//--- Clear the break time until a breakout happens
   g_ranges[n].breakTime = 0;
//--- Start the break suffix on the first attempt
   g_ranges[n].breakIdx = 0;
//--- Clear the zone width until the breakout freezes it
   g_ranges[n].zoneHalf = 0;
//--- Deny that price left a zone that does not exist yet
   g_ranges[n].leftZone = false;
//--- Clear the arm time until price enters the zone
   g_ranges[n].armTime = 0;
//--- Clear the retest extreme until the zone is touched
   g_ranges[n].retestExtreme = 0;
//--- Start the attempt counter at zero
   g_ranges[n].attempts = 0;
//--- Clear the position id until a trade opens
   g_ranges[n].posId = 0;
//--- Clear the end time until the setup finishes
   g_ranges[n].endTime = 0;
//--- Clear the end reason until the setup finishes
   g_ranges[n].endReason = "";
//--- Draw the fresh container onto the chart
   DrawRange(g_ranges[n]);
//--- Report the new container to the journal
   Log("consolidation found " + P(bottom) + " to " + P(top) + " over " + IntegerToString(bars) + " bars");
  }

//+------------------------------------------------------------------+
//| Scan the closed bars for one fresh consolidation                 |
//+------------------------------------------------------------------+
void DetectRanges()
  {
//--- Stop once the tracker already carries its full load of setups
   if(CountLiveSetups() >= InpMaxSetups)
      return;
//--- Allow only one unbroken container at a time so boxes never stack up
   for(int i = 0; i < ArraySize(g_ranges); i++)
     {
      //--- Leave as soon as a container is still waiting for its breakout
      if(g_ranges[i].state == RNG_ACTIVE)
         return;
     }
//--- Declare the outputs that the consolidation scan will fill
   double top, bottom;
   int bars;
//--- Register the container whenever the scan accepts one
   if(FindConsolidation(top, bottom, bars))
      AddRange(top, bottom, bars);
  }

//+------------------------------------------------------------------+
//| Open the trade of an armed setup on its rejection candle         |
//+------------------------------------------------------------------+
bool OpenTrade(Range &rg)
  {
//--- Read the breakout direction into a plain readable flag
   bool isBull = (rg.dir > 0);
//--- Enter at the market on the correct side of the spread
   double entry = isBull ? NormalizeDouble(SymbolInfoDouble(_Symbol, SYMBOL_ASK), SymDigits) : NormalizeDouble(SymbolInfoDouble(_Symbol, SYMBOL_BID), SymDigits);
//--- Place the stop beyond the deepest retest push by the configured buffer
   double stop = isBull ? rg.retestExtreme - Sz(InpStopBufferMult) : rg.retestExtreme + Sz(InpStopBufferMult);
//--- Push a buy stop lower when the retest landed too close to the entry
   if(isBull && entry - stop < Sz(InpMinStopMult))
      stop = entry - Sz(InpMinStopMult);
//--- Push a sell stop higher when the retest landed too close to the entry
   if(!isBull && stop - entry < Sz(InpMinStopMult))
      stop = entry + Sz(InpMinStopMult);
//--- Read the shortest stop distance the broker will accept
   double stopsLevel = SymbolInfoInteger(_Symbol, SYMBOL_TRADE_STOPS_LEVEL) * SymPoint;
//--- Widen a buy stop that would sit inside that broker limit
   if(isBull && entry - stop < stopsLevel)
      stop = entry - stopsLevel;
//--- Widen a sell stop that would sit inside that broker limit
   if(!isBull && stop - entry < stopsLevel)
      stop = entry + stopsLevel;
//--- Normalize the finished stop to the symbol precision
   stop = NormalizeDouble(stop, SymDigits);
//--- Measure the entry to stop distance that defines one R
   double riskDistance = MathAbs(entry - stop);
//--- Abandon the trade when that risk distance is unusable
   if(riskDistance <= 0)
     {
      //--- Report the sizing problem to the journal
      Log("invalid risk distance");
      return false;
     }
//--- Project the take profit out at the reward multiple of the stop
   double takeProfit = NormalizeDouble(isBull ? entry + InpRewardRiskRatio * riskDistance : entry - InpRewardRiskRatio * riskDistance, SymDigits);
//--- Use the configured lot size on every order
   double lots = InpLotSize;
//--- Send the market order on the correct side
   bool ok = isBull ? Trade.Buy(lots, _Symbol, entry, stop, takeProfit, InpOrderComment) : Trade.Sell(lots, _Symbol, entry, stop, takeProfit, InpOrderComment);
//--- Abandon the attempt when the server turned the order down
   if(!ok)
     {
      //--- Report the server response to the journal
      Log("open failed: " + Trade.ResultRetcodeDescription());
      return false;
     }
//--- Fall back on the order ticket as the position identifier
   ulong posId = Trade.ResultOrder();
//--- Read the deal that the fill produced
   ulong deal = Trade.ResultDeal();
//--- Prefer the true position id carried by that fill deal
   if(deal > 0 && HistoryDealSelect(deal))
      posId = (ulong)HistoryDealGetInteger(deal, DEAL_POSITION_ID);
//--- Count this fill as one attempt spent on the setup
   rg.attempts++;
//--- Bind the open position to the setup
   rg.posId = posId;
//--- Move the setup into its in trade state
   rg.state = RNG_IN_TRADE;
//--- Draw the entry, stop and target lines of this attempt
   DrawEntryLevels(rg, isBull, iTime(_Symbol, _Period, 0), entry, stop, takeProfit);
//--- Refresh the setup visuals in the direction color
   DrawRange(rg);
//--- Report the fill to the journal
   Log((isBull ? "BUY" : "SELL") + " filled @ " + P(entry) + "  SL " + P(stop) + "  TP " + P(takeProfit) + "  lots " + DoubleToString(lots, 2) + "  retest of " + P(rg.level) + "  attempt " + IntegerToString(rg.attempts));
//--- Report the successful fill back to the caller
   return true;
  }

//+------------------------------------------------------------------+
//| Check every gate that must stand open before an entry            |
//+------------------------------------------------------------------+
bool EntryGatesOpen(const Range &rg, string &why)
  {
//--- Block the entry while a position of ours is already running
   if(CountOurPositions() > 0)
     {
      why = "position already open";
      return false;
     }
//--- Block the entry once the setup has used up its attempts
   if(rg.attempts >= InpMaxAttempts)
     {
      why = "attempts exhausted";
      return false;
     }
//--- Report that every gate stands open
   return true;
  }

//+------------------------------------------------------------------+
//| Attempt the entry and fall back to waiting on a closed gate      |
//+------------------------------------------------------------------+
void TryEnter(Range &rg)
  {
//--- Prepare the text that will carry the blocking reason
   string why;
//--- Try to open the trade while every gate stands open
   if(EntryGatesOpen(rg, why))
     {
      //--- Leave once the order has gone through successfully
      if(OpenTrade(rg))
         return;
      //--- Fall through carrying the order failure as the reason
      why = "order failed";
     }
//--- Report the skipped rejection to the journal
   Log("rejection at " + P(rg.level) + " skipped: " + why);
//--- Drop back to waiting so the next rejection can still be taken
   rg.state = RNG_BROKEN;
//--- Refresh the setup visuals in the waiting state
   DrawRange(rg);
  }

//+------------------------------------------------------------------+
//| Run one setup through its lifecycle on the last closed bar       |
//+------------------------------------------------------------------+
void ProcessRange(Range &rg)
  {
//--- Leave a finished setup alone, it only lingers to be inspected
   if(rg.state == RNG_DONE)
      return;
//--- Read the high of the last closed bar
   double h = iHigh(_Symbol, _Period, 1);
//--- Read the low of the last closed bar
   double l = iLow(_Symbol, _Period, 1);
//--- Read the close of the last closed bar
   double c = iClose(_Symbol, _Period, 1);
//--- Read the time of the last closed bar
   datetime t1 = iTime(_Symbol, _Period, 1);
//--- Convert the breakout buffer into a price distance
   double buffer = Sz(InpBreakBufferMult);
//--- Handle the setup while it waits on a breakout close
   if(rg.state == RNG_ACTIVE)
     {
      //--- Expire a container that waited too long without breaking out
      if(BarsSince(rg.waitFrom) > InpMaxWaitBars)
        {
         EndRange(rg, "no breakout");
         return;
        }
      //--- Test for a close sitting clear above the upper edge
      bool upBreak = c > rg.top + buffer;
      //--- Test for a close sitting clear below the lower edge
      bool downBreak = c < rg.bottom - buffer;
      //--- Keep waiting while price still closes inside the container
      if(!upBreak && !downBreak)
         return;
      //--- Store the direction the breakout points the setup in
      rg.dir = upBreak ? 1 : -1;
      //--- Take the broken edge as the level that will be retested
      rg.level = upBreak ? rg.top : rg.bottom;
      //--- Stamp the bar the breakout closed on
      rg.breakTime = t1;
      //--- Bind the drawings of this breakout to the current attempt
      rg.breakIdx = rg.attempts;
      //--- Freeze the zone width so the band never resizes under price
      rg.zoneHalf = Sz(InpZoneHalfMult);
      //--- Note that price still sits in the zone it has just cut through
      rg.leftZone = false;
      //--- Move the setup into its broken state
      rg.state = RNG_BROKEN;
      //--- Draw the retest zone together with the breakout marker
      DrawRange(rg);
      //--- Report the breakout to the journal
      Log("breakout " + (upBreak ? "up through " : "down through ") + P(rg.level) + (rg.attempts > 0 ? " again (re-entry window)" : "") + ", waiting for retest");
      return;
     }
//--- Read the breakout direction into a plain readable flag
   bool isBull = (rg.dir > 0);
//--- Test whether the bar closed clear of the zone on the breakout side
   bool clear = isBull ? (c > rg.level + rg.zoneHalf + Sz(InpMoveAwayMult)) : (c < rg.level - rg.zoneHalf - Sz(InpMoveAwayMult));
//--- Test whether the bar reached back into the retest zone
   bool touched = isBull ? (l <= rg.level + rg.zoneHalf) : (h >= rg.level - rg.zoneHalf);
//--- Take the container midpoint as the line a real failure must cross
   double midpoint = (rg.top + rg.bottom) * 0.5;
//--- Test whether the bar closed back deep inside the container
   bool failed = isBull ? (c < midpoint) : (c > midpoint);
//--- Test whether the bar still closed on the breakout side of the edge
   bool closedBeyond = isBull ? (c > rg.level) : (c < rg.level);
//--- Test whether the close finished in the stronger half of its own bar
   bool strong = !InpRequireStrongClose || (h - l <= 0) || (isBull ? (c >= l + 0.5 * (h - l)) : (c <= h - 0.5 * (h - l)));
//--- Combine the three tests into a single rejection verdict
   bool rejected = touched && closedBeyond && strong;
//--- Handle the setup while it waits for price to come back
   if(rg.state == RNG_BROKEN)
     {
      //--- Finish the setup once the retest window has run out
      if(BarsSince(rg.breakTime) > InpRetestWindowBars)
        {
         EndRange(rg, "no retest");
         return;
        }
      //--- Finish the setup when price falls back inside the container
      if(failed)
        {
         EndRange(rg, "breakout failed");
         return;
        }
      //--- Record the moment price finally moves clear of the zone
      if(!rg.leftZone && clear)
        {
         //--- Allow a return to the zone to count as a retest from here on
         rg.leftZone = true;
         //--- Report that the setup now waits on that return
         Log("price left the zone at " + P(rg.level) + ", retest now possible");
         return;
        }
      //--- Ignore zone bars while price has never left, that is just the break
      if(!rg.leftZone)
         return;
      //--- Keep waiting while price has not come back to the zone
      if(!touched)
         return;
      //--- Stamp the bar price first re-entered the zone on
      rg.armTime = t1;
      //--- Seed the stop anchor with the push this bar made into the zone
      rg.retestExtreme = isBull ? l : h;
      //--- Take the trade at once when the touching bar already rejected
      if(rejected)
        {
         TryEnter(rg);
         return;
        }
      //--- Otherwise sit armed inside the zone waiting on the rejection
      rg.state = RNG_ARMED;
      //--- Refresh the setup visuals in the armed state
      DrawRange(rg);
      //--- Report the arming to the journal
      Log("retest of " + P(rg.level) + " armed, waiting for the rejection close");
      return;
     }
//--- Handle the setup while it sits armed inside the zone
   if(rg.state == RNG_ARMED)
     {
      //--- Deepen the stop anchor with the furthest push made so far
      rg.retestExtreme = isBull ? MathMin(rg.retestExtreme, l) : MathMax(rg.retestExtreme, h);
      //--- Finish the setup when price falls back inside the container
      if(failed)
        {
         EndRange(rg, "breakout failed");
         return;
        }
      //--- Take the trade once a strong close reclaims the broken edge
      if(closedBeyond && strong)
        {
         TryEnter(rg);
         return;
        }
      //--- Disarm after too many bars of chop inside the zone
      if(BarsSince(rg.armTime) > InpMaxArmedBars)
        {
         //--- Drop back to waiting for a cleaner retest
         rg.state = RNG_BROKEN;
         //--- Refresh the setup visuals in the waiting state
         DrawRange(rg);
         //--- Report the disarm to the journal
         Log("retest of " + P(rg.level) + " disarmed, chop in the zone");
        }
      return;
     }
//--- Handle the setup while it holds an open trade
   if(rg.state == RNG_IN_TRADE)
     {
      //--- Keep waiting while a position with this identifier is still open
      if(FindOpenPositionTicket(rg.posId) > 0)
         return;
      //--- Read the closed result of the finished position
      double pnl = ClosedProfitOfPosition(rg.posId);
      //--- Classify that outcome as a win or a loss
      bool won = (pnl > 0);
      //--- Report the closure to the journal
      Log("trade on the retest of " + P(rg.level) + " closed " + (won ? "WIN " : "LOSS ") + DoubleToString(pnl, 2));
      //--- Release the binding to the closed position
      rg.posId = 0;
      //--- Retire the setup after a win whenever that is configured
      if(won && InpRetireAfterWin)
        {
         EndRange(rg, "target hit");
         return;
        }
      //--- Retire the setup once its attempts are all used up
      if(rg.attempts >= InpMaxAttempts)
        {
         EndRange(rg, "attempts used");
         return;
        }
      //--- Send the setup back to waiting on a fresh breakout
      rg.state = RNG_ACTIVE;
      //--- Restart the breakout wait from the bar the trade closed on
      rg.waitFrom = t1;
      //--- Clear the old breakout so a new one has to form
      rg.breakTime = 0;
      //--- Clear the old arm time
      rg.armTime = 0;
      //--- Clear the old stop anchor
      rg.retestExtreme = 0;
      //--- Force the next breakout to leave the zone all over again
      rg.leftZone = false;
      //--- Refresh the setup visuals in the waiting state
      DrawRange(rg);
      //--- Report that the setup stands open for a re-entry
      Log("re-entry armed: needs a fresh breakout and retest");
      return;
     }
  }

//+------------------------------------------------------------------+
//| Trail the stop of one open position                              |
//+------------------------------------------------------------------+
void TrailOnePosition(ulong ticket)
  {
//--- Leave when the position can no longer be selected
   if(!PositionSelectByTicket(ticket))
      return;
//--- Leave when the position belongs to another program
   if(PositionGetInteger(POSITION_MAGIC) != InpMagicNumber)
      return;
//--- Leave when the position belongs to another symbol
   if(PositionGetString(POSITION_SYMBOL) != _Symbol)
      return;
//--- Read the side the position was opened on
   bool isBull = (PositionGetInteger(POSITION_TYPE) == POSITION_TYPE_BUY);
//--- Read the fill price of the position
   double entry = PositionGetDouble(POSITION_PRICE_OPEN);
//--- Read the stop price currently sitting on the position
   double currentStop = PositionGetDouble(POSITION_SL);
//--- Read the target price currently sitting on the position
   double currentTP = PositionGetDouble(POSITION_TP);
//--- Read the price the position would close at right now
   double px = isBull ? SymbolInfoDouble(_Symbol, SYMBOL_BID) : SymbolInfoDouble(_Symbol, SYMBOL_ASK);
//--- Leave until the trade runs ahead by the minimum profit
   if((isBull ? (px - entry) : (entry - px)) <= InpMinProfitToTrail * SymPoint)
      return;
//--- Place the new stop the configured points behind the current price
   double newStop = NormalizeDouble(isBull ? px - InpTrailingStopPoints * SymPoint : px + InpTrailingStopPoints * SymPoint, SymDigits);
//--- Leave unless the new stop would tighten the one already there
   if(isBull ? newStop <= currentStop : (currentStop != 0 && newStop >= currentStop))
      return;
//--- Send the modification and report it once the server accepts
   if(Trade.PositionModify(ticket, newStop, currentTP))
      Log("stop trailed to " + P(newStop));
  }

//+------------------------------------------------------------------+
//| Trail every open position that belongs to this program           |
//+------------------------------------------------------------------+
void TrailOpenPositions()
  {
//--- Walk every open position from the last one to the first
   for(int i = PositionsTotal() - 1; i >= 0; i--)
     {
      //--- Trail the position through its ticket
      ulong ticket = PositionGetTicket(i);
      if(ticket > 0)
         TrailOnePosition(ticket);
     }
  }

//+------------------------------------------------------------------+
//| Expert initialization function                                   |
//+------------------------------------------------------------------+
int OnInit()
  {
//--- Cache the symbol digits that every price format relies on
   SymDigits = (int)SymbolInfoInteger(_Symbol, SYMBOL_DIGITS);
//--- Cache the symbol point size that every distance conversion relies on
   SymPoint = _Point;
//--- Stamp our magic number onto every order this program sends
   Trade.SetExpertMagicNumber(InpMagicNumber);
//--- Allow a little slippage so market entries still fill
   Trade.SetDeviationInPoints(30);
//--- Reject a lot size that could never be sent
   if(InpLotSize <= 0)
     {
      Print(InpLogPrefix + "Lot Size must be greater than zero");
      return INIT_PARAMETERS_INCORRECT;
     }
//--- Reject a minimum bar count too small to form a container
   if(InpMinRangeBars < 3)
     {
      Print(InpLogPrefix + "Min Bars To Form A Consolidation must be at least 3");
      return INIT_PARAMETERS_INCORRECT;
     }
//--- Reject a maximum bar count smaller than the minimum
   if(InpMaxRangeBars < InpMinRangeBars)
     {
      Print(InpLogPrefix + "Max Bars Scanned must be at least the minimum bar count");
      return INIT_PARAMETERS_INCORRECT;
     }
//--- Reject a height multiplier that leaves no room for a container
   if(InpMaxHeightMult <= 0)
     {
      Print(InpLogPrefix + "Max Consolidation Height must be greater than zero");
      return INIT_PARAMETERS_INCORRECT;
     }
//--- Start out with an empty setup array
   ArrayResize(g_ranges, 0);
//--- Reset the running setup id counter
   g_rangeSeq = 0;
//--- Seed the bar guard with the time of the forming bar
   g_lastBarTime = iTime(_Symbol, _Period, 0);
//--- Print the ready banner carrying the key settings
   Log("Breakout Retest Reentry EA ready on " + _Symbol + " " + EnumToString((ENUM_TIMEFRAMES)_Period) + " | container " + IntegerToString(InpMinRangeBars) + " to " + IntegerToString(InpMaxRangeBars) + " bars under " + DoubleToString(InpMaxHeightMult, 2) + " candles | zone " + DoubleToString(InpZoneHalfMult, 2) + " candles | attempts " + IntegerToString(InpMaxAttempts));
//--- Report a successful startup
   return INIT_SUCCEEDED;
  }

//+------------------------------------------------------------------+
//| Expert deinitialization function                                 |
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
//--- Clear our objects on a real removal only, sparing tester visuals
   if(reason == REASON_REMOVE || reason == REASON_CHARTCLOSE || reason == REASON_CLOSE)
      ObjectsDeleteAll(0, OBJ_PREFIX);
  }

//+------------------------------------------------------------------+
//| Expert tick function                                             |
//+------------------------------------------------------------------+
void OnTick()
  {
//--- Run the setup logic only once a new bar has opened
   if(IsNewBar())
     {
      //--- Skip the whole bar while the chart scale cannot be measured
      if(MeasureCandleSize())
        {
         //--- Advance every tracked setup through its lifecycle
         for(int i = 0; i < ArraySize(g_ranges); i++)
            ProcessRange(g_ranges[i]);
         //--- Forget the finished setups no scan can collide with any more
         PruneRanges();
         //--- Scan the closed bars for one fresh container
         DetectRanges();
         //--- Extend the live drawings onto the new bar
         if(VisualsAllowed())
           {
            //--- Redraw only the setups that still move, finished ones never do
            for(int i = 0; i < ArraySize(g_ranges); i++)
              {
               //--- Skip a finished setup, since its drawing is frozen
               if(g_ranges[i].state != RNG_DONE)
                  DrawRange(g_ranges[i]);
              }
            //--- Push the updated objects onto the chart
            ChartRedraw(0);
           }
        }
     }
//--- Trail only while trailing is on and a position is there to trail
   if(InpUseTrailing && PositionsTotal() > 0)
      TrailOpenPositions();
  }
//+------------------------------------------------------------------+
