//+------------------------------------------------------------------+
//|                                    Timeframe Visual Analyzer.mq5 |
//|                                  Copyright 2025, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2025, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.00"

#include <ChartObjects/ChartObjectsTxtControls.mqh>

input group "=== Timeframe Settings ==="
input ENUM_TIMEFRAMES HTF1 = PERIOD_H1;
input ENUM_TIMEFRAMES HTF2 = PERIOD_M30;
input int           BarsToDraw = 500;
input bool          DrawOnlyVisible = true;
input int           RefreshSeconds = 1;

input group "=== Wick Settings ==="
input int           WickWidth = 5;
input bool          ExtendWicks = true;

input group "=== HTF1 Visual Style ==="
input color         HTF1_BullishBodyColor = clrLimeGreen;
input color         HTF1_BearishBodyColor = clrRed;
input color         HTF1_BullishWickColor = clrDarkGreen;
input color         HTF1_BearishWickColor = clrDarkRed;
input uint          HTF1_Alpha = 160;

input group "=== HTF2 Visual Style ==="
input color         HTF2_BullishBodyColor = clrDodgerBlue;
input color         HTF2_BearishBodyColor = clrOrangeRed;
input color         HTF2_BullishWickColor = clrBlue;
input color         HTF2_BearishWickColor = clrDarkOrange;
input uint          HTF2_Alpha = 220;

input group "=== Alert Settings ==="
input bool          AlertOnConfirmationInput = true;
input bool          AlertOnOpposite = false;
input int           MinPipsForSignal = 0;

input group "=== Notification Methods ==="
input bool          UseSound = true;
input string        SoundFile = "alert.wav";
input bool          UsePush = true;
input bool          UseMail = false;

input group "=== Debug ==="
input bool          EnableDebug = false;

string PREFIX = "_MTF_EA_";
string BTN_PREFIX = "_MTF_EA_BTN_";
long   lastChartID = 0;

bool   ShowHTF1 = true;
bool   ShowHTF2 = true;
bool   AlertOnConfirmation = true;

int    lastSignalDir = 0;
datetime lastSignalTime = 0;

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void DebugLog(string message)
  {
   if(EnableDebug)
     {
      Print(TimeToString(TimeCurrent(), TIME_DATE|TIME_SECONDS), " - MTF_EA - ", message);
     }
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
uint ColorARGB(color baseColor, uint alpha)
  {
   return ((alpha & 0xFF) << 24) | (uint(baseColor) & 0x00FFFFFF);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
string GVName(string key)
  {
   return StringFormat("MTF_EA_%s_%d_%s", key, (int)ChartID(), _Symbol);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void SaveToggleState()
  {
   GlobalVariableSet(GVName("HTF1"), ShowHTF1 ? 1.0 : 0.0);
   GlobalVariableSet(GVName("HTF2"), ShowHTF2 ? 1.0 : 0.0);
   GlobalVariableSet(GVName("ALRT"), AlertOnConfirmation ? 1.0 : 0.0);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void LoadToggleState()
  {
   if(GlobalVariableCheck(GVName("HTF1")))
      ShowHTF1 = (GlobalVariableGet(GVName("HTF1")) > 0.5);
   if(GlobalVariableCheck(GVName("HTF2")))
      ShowHTF2 = (GlobalVariableGet(GVName("HTF2")) > 0.5);
   if(GlobalVariableCheck(GVName("ALRT")))
      AlertOnConfirmation = (GlobalVariableGet(GVName("ALRT")) > 0.5);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
string TFToString(ENUM_TIMEFRAMES tf)
  {
   switch(tf)
     {
      case PERIOD_M1:
         return "M1";
      case PERIOD_M2:
         return "M2";
      case PERIOD_M3:
         return "M3";
      case PERIOD_M4:
         return "M4";
      case PERIOD_M5:
         return "M5";
      case PERIOD_M6:
         return "M6";
      case PERIOD_M10:
         return "M10";
      case PERIOD_M12:
         return "M12";
      case PERIOD_M15:
         return "M15";
      case PERIOD_M20:
         return "M20";
      case PERIOD_M30:
         return "M30";
      case PERIOD_H1:
         return "H1";
      case PERIOD_H2:
         return "H2";
      case PERIOD_H3:
         return "H3";
      case PERIOD_H4:
         return "H4";
      case PERIOD_H6:
         return "H6";
      case PERIOD_H8:
         return "H8";
      case PERIOD_H12:
         return "H12";
      case PERIOD_D1:
         return "D1";
      case PERIOD_W1:
         return "W1";
      case PERIOD_MN1:
         return "MN";
      default:
         return IntegerToString((int)tf);
     }
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void CreateOrUpdateCandle(string prefix, ENUM_TIMEFRAMES htf, int idx, datetime tOpen, double openP, double closeP, double highP, double lowP, uint bodyARGB, uint wickARGB)
  {
   string nameUpperWick = prefix + "_UW_" + IntegerToString((int)htf) + "_" + IntegerToString(idx);
   string nameLowerWick = prefix + "_LW_" + IntegerToString((int)htf) + "_" + IntegerToString(idx);
   string nameBody = prefix + "_B_" + IntegerToString((int)htf) + "_" + IntegerToString(idx);

   datetime tClose = tOpen + PeriodSeconds(htf) - 1;
   datetime tMid = tOpen + (PeriodSeconds(htf) / 2);

   double top = MathMax(openP, closeP);
   double bottom = MathMin(openP, closeP);

   double point = _Point;
   double wickExtension = ExtendWicks ? (point * 0.5) : 0;

   if(top == bottom)
     {
      top = bottom + point;
      uint dojiWickARGB = ColorARGB(clrGray, (wickARGB >> 24) & 0xFF);

      if(ObjectFind(0, nameUpperWick) < 0)
         ObjectCreate(0, nameUpperWick, OBJ_TREND, 0, tMid, highP, tMid, top + wickExtension);
      else
        {
         ObjectSetInteger(0, nameUpperWick, OBJPROP_TIME, 0, tMid);
         ObjectSetDouble(0, nameUpperWick, OBJPROP_PRICE, 0, highP);
         ObjectSetInteger(0, nameUpperWick, OBJPROP_TIME, 1, tMid);
         ObjectSetDouble(0, nameUpperWick, OBJPROP_PRICE, 1, top + wickExtension);
        }
      ObjectSetInteger(0, nameUpperWick, OBJPROP_COLOR, (int)(dojiWickARGB & 0x00FFFFFF));
      ObjectSetInteger(0, nameUpperWick, OBJPROP_STYLE, STYLE_SOLID);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_WIDTH, WickWidth);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_HIDDEN, true);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_RAY, false);

      if(ObjectFind(0, nameLowerWick) < 0)
         ObjectCreate(0, nameLowerWick, OBJ_TREND, 0, tMid, bottom - wickExtension, tMid, lowP);
      else
        {
         ObjectSetInteger(0, nameLowerWick, OBJPROP_TIME, 0, tMid);
         ObjectSetDouble(0, nameLowerWick, OBJPROP_PRICE, 0, bottom - wickExtension);
         ObjectSetInteger(0, nameLowerWick, OBJPROP_TIME, 1, tMid);
         ObjectSetDouble(0, nameLowerWick, OBJPROP_PRICE, 1, lowP);
        }
      ObjectSetInteger(0, nameLowerWick, OBJPROP_COLOR, (int)(dojiWickARGB & 0x00FFFFFF));
      ObjectSetInteger(0, nameLowerWick, OBJPROP_STYLE, STYLE_SOLID);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_WIDTH, WickWidth);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_HIDDEN, true);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_RAY, false);
     }
   else
     {
      if(ObjectFind(0, nameUpperWick) < 0)
         ObjectCreate(0, nameUpperWick, OBJ_TREND, 0, tMid, highP, tMid, top + wickExtension);
      else
        {
         ObjectSetInteger(0, nameUpperWick, OBJPROP_TIME, 0, tMid);
         ObjectSetDouble(0, nameUpperWick, OBJPROP_PRICE, 0, highP);
         ObjectSetInteger(0, nameUpperWick, OBJPROP_TIME, 1, tMid);
         ObjectSetDouble(0, nameUpperWick, OBJPROP_PRICE, 1, top + wickExtension);
        }
      ObjectSetInteger(0, nameUpperWick, OBJPROP_COLOR, (int)(wickARGB & 0x00FFFFFF));
      ObjectSetInteger(0, nameUpperWick, OBJPROP_STYLE, STYLE_SOLID);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_WIDTH, WickWidth);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_HIDDEN, true);
      ObjectSetInteger(0, nameUpperWick, OBJPROP_RAY, false);

      if(ObjectFind(0, nameLowerWick) < 0)
         ObjectCreate(0, nameLowerWick, OBJ_TREND, 0, tMid, bottom - wickExtension, tMid, lowP);
      else
        {
         ObjectSetInteger(0, nameLowerWick, OBJPROP_TIME, 0, tMid);
         ObjectSetDouble(0, nameLowerWick, OBJPROP_PRICE, 0, bottom - wickExtension);
         ObjectSetInteger(0, nameLowerWick, OBJPROP_TIME, 1, tMid);
         ObjectSetDouble(0, nameLowerWick, OBJPROP_PRICE, 1, lowP);
        }
      ObjectSetInteger(0, nameLowerWick, OBJPROP_COLOR, (int)(wickARGB & 0x00FFFFFF));
      ObjectSetInteger(0, nameLowerWick, OBJPROP_STYLE, STYLE_SOLID);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_WIDTH, WickWidth);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_HIDDEN, true);
      ObjectSetInteger(0, nameLowerWick, OBJPROP_RAY, false);
     }

   if(ObjectFind(0, nameBody) < 0)
      ObjectCreate(0, nameBody, OBJ_RECTANGLE, 0, tOpen, top, tClose, bottom);
   else
     {
      ObjectSetInteger(0, nameBody, OBJPROP_TIME, 0, tOpen);
      ObjectSetDouble(0, nameBody, OBJPROP_PRICE, 0, top);
      ObjectSetInteger(0, nameBody, OBJPROP_TIME, 1, tClose);
      ObjectSetDouble(0, nameBody, OBJPROP_PRICE, 1, bottom);
     }
   ObjectSetInteger(0, nameBody, OBJPROP_COLOR, (int)(bodyARGB & 0x00FFFFFF));
   ObjectSetInteger(0, nameBody, OBJPROP_BGCOLOR, (int)(bodyARGB & 0x00FFFFFF));
   ObjectSetInteger(0, nameBody, OBJPROP_WIDTH, 1);
   ObjectSetInteger(0, nameBody, OBJPROP_STYLE, STYLE_SOLID);
   ObjectSetInteger(0, nameBody, OBJPROP_BACK, true);
   ObjectSetInteger(0, nameBody, OBJPROP_SELECTABLE, false);
   ObjectSetInteger(0, nameBody, OBJPROP_HIDDEN, true);
   ObjectSetInteger(0, nameBody, OBJPROP_FILL, true);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void ClearMTFObjects()
  {
   int total = ObjectsTotal(0);
   for(int i = total - 1; i >= 0; i--)
     {
      string name = ObjectName(0, i);
      if(StringFind(name, PREFIX) == 0 && StringFind(name, BTN_PREFIX) != 0)
         ObjectDelete(0, name);
     }
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
double GetPriceData(ENUM_TIMEFRAMES timeframe, int price_type, int shift)
  {
   double price[];
   int copied = 0;

   switch(price_type)
     {
      case 0:
         copied = CopyOpen(_Symbol, timeframe, shift, 1, price);
         break;
      case 1:
         copied = CopyHigh(_Symbol, timeframe, shift, 1, price);
         break;
      case 2:
         copied = CopyLow(_Symbol, timeframe, shift, 1, price);
         break;
      case 3:
         copied = CopyClose(_Symbol, timeframe, shift, 1, price);
         break;
     }

   if(copied > 0 && ArraySize(price) > 0)
      return price[0];

   return 0;
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
datetime GetTimeData(ENUM_TIMEFRAMES timeframe, int shift)
  {
   datetime time[];
   int copied = CopyTime(_Symbol, timeframe, shift, 1, time);

   if(copied > 0 && ArraySize(time) > 0)
      return time[0];

   return 0;
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
int GetBarsCount(ENUM_TIMEFRAMES timeframe)
  {
   return Bars(_Symbol, timeframe);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void DrawHTF(string tag, ENUM_TIMEFRAMES htf, color bullishBodyClr, color bearishBodyClr, color bullishWickClr, color bearishWickClr, uint alpha, bool enabled)
  {
   if(!enabled)
      return;

   int totalBars = GetBarsCount(htf);
   if(totalBars == 0)
      return;

   int limit = MathMin(BarsToDraw, totalBars);
   if(limit < 1)
      limit = 1;

   if(DrawOnlyVisible)
     {
      long firstBar_long = ChartGetInteger(0, CHART_FIRST_VISIBLE_BAR);
      long visible_long = ChartGetInteger(0, CHART_VISIBLE_BARS);

      int firstBar = (int)MathMin(firstBar_long, 2147483647);
      int visible = (int)MathMin(visible_long, 2147483647);

      if(firstBar < 0)
         firstBar = 0;
      if(visible > 0)
         limit = MathMin(limit, visible + 50);
     }

   int drawnCount = 0;
   for(int i = 0; i < limit; i++)
     {
      if(i >= totalBars)
         break;

      datetime tOpen = GetTimeData(htf, i);
      if(tOpen == 0)
         break;

      double o = GetPriceData(htf, 0, i);
      double c = GetPriceData(htf, 3, i);
      double h = GetPriceData(htf, 1, i);
      double l = GetPriceData(htf, 2, i);

      if(o == 0 && c == 0 && h == 0 && l == 0)
         continue;

      bool isBullish = (c > o);
      color bodyColor = isBullish ? bullishBodyClr : bearishBodyClr;
      color wickColor = isBullish ? bullishWickClr : bearishWickClr;

      uint bodyARGB = ColorARGB(bodyColor, alpha);
      uint wickARGB = ColorARGB(wickColor, alpha);

      CreateOrUpdateCandle(PREFIX + tag, htf, i, tOpen, o, c, h, l, bodyARGB, wickARGB);
      drawnCount++;
     }
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void CreateToggleButtons()
  {
   string b1 = BTN_PREFIX + "HTF1";
   string b2 = BTN_PREFIX + "HTF2";
   string b3 = BTN_PREFIX + "ALRT";

   if(ObjectFind(0, b1) < 0)
     {
      ObjectCreate(0, b1, OBJ_BUTTON, 0, 0, 0);
      ObjectSetInteger(0, b1, OBJPROP_CORNER, CORNER_LEFT_UPPER);
      ObjectSetInteger(0, b1, OBJPROP_XDISTANCE, 10);
      ObjectSetInteger(0, b1, OBJPROP_YDISTANCE, 30);
      ObjectSetInteger(0, b1, OBJPROP_XSIZE, 84);
      ObjectSetInteger(0, b1, OBJPROP_YSIZE, 20);
      ObjectSetInteger(0, b1, OBJPROP_FONTSIZE, 10);
      ObjectSetInteger(0, b1, OBJPROP_BGCOLOR, ShowHTF1 ? clrLimeGreen : clrRed);
      ObjectSetInteger(0, b1, OBJPROP_COLOR, clrWhite);
      ObjectSetString(0, b1, OBJPROP_TEXT, ShowHTF1 ? "HTF1: ON" : "HTF1: OFF");
      ObjectSetInteger(0, b1, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, b1, OBJPROP_HIDDEN, false);
     }
   else
     {
      ObjectSetString(0, b1, OBJPROP_TEXT, ShowHTF1 ? "HTF1: ON" : "HTF1: OFF");
      ObjectSetInteger(0, b1, OBJPROP_BGCOLOR, ShowHTF1 ? clrLimeGreen : clrRed);
     }

   if(ObjectFind(0, b2) < 0)
     {
      ObjectCreate(0, b2, OBJ_BUTTON, 0, 0, 0);
      ObjectSetInteger(0, b2, OBJPROP_CORNER, CORNER_LEFT_UPPER);
      ObjectSetInteger(0, b2, OBJPROP_XDISTANCE, 10);
      ObjectSetInteger(0, b2, OBJPROP_YDISTANCE, 60);
      ObjectSetInteger(0, b2, OBJPROP_XSIZE, 84);
      ObjectSetInteger(0, b2, OBJPROP_YSIZE, 20);
      ObjectSetInteger(0, b2, OBJPROP_FONTSIZE, 10);
      ObjectSetInteger(0, b2, OBJPROP_BGCOLOR, ShowHTF2 ? clrLimeGreen : clrRed);
      ObjectSetInteger(0, b2, OBJPROP_COLOR, clrWhite);
      ObjectSetString(0, b2, OBJPROP_TEXT, ShowHTF2 ? "HTF2: ON" : "HTF2: OFF");
      ObjectSetInteger(0, b2, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, b2, OBJPROP_HIDDEN, false);
     }
   else
     {
      ObjectSetString(0, b2, OBJPROP_TEXT, ShowHTF2 ? "HTF2: ON" : "HTF2: OFF");
      ObjectSetInteger(0, b2, OBJPROP_BGCOLOR, ShowHTF2 ? clrLimeGreen : clrRed);
     }

   if(ObjectFind(0, b3) < 0)
     {
      ObjectCreate(0, b3, OBJ_BUTTON, 0, 0, 0);
      ObjectSetInteger(0, b3, OBJPROP_CORNER, CORNER_LEFT_UPPER);
      ObjectSetInteger(0, b3, OBJPROP_XDISTANCE, 10);
      ObjectSetInteger(0, b3, OBJPROP_YDISTANCE, 90);
      ObjectSetInteger(0, b3, OBJPROP_XSIZE, 84);
      ObjectSetInteger(0, b3, OBJPROP_YSIZE, 20);
      ObjectSetInteger(0, b3, OBJPROP_FONTSIZE, 10);
      ObjectSetInteger(0, b3, OBJPROP_BGCOLOR, AlertOnConfirmation ? clrLimeGreen : clrRed);
      ObjectSetInteger(0, b3, OBJPROP_COLOR, clrWhite);
      ObjectSetString(0, b3, OBJPROP_TEXT, AlertOnConfirmation ? "ALRT: ON" : "ALRT: OFF");
      ObjectSetInteger(0, b3, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, b3, OBJPROP_HIDDEN, false);
     }
   else
     {
      ObjectSetString(0, b3, OBJPROP_TEXT, AlertOnConfirmation ? "ALRT: ON" : "ALRT: OFF");
      ObjectSetInteger(0, b3, OBJPROP_BGCOLOR, AlertOnConfirmation ? clrLimeGreen : clrRed);
     }
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
int CandleDirection(ENUM_TIMEFRAMES tf, int index)
  {
   int totalBars = GetBarsCount(tf);
   if(totalBars <= index)
      return 0;

   double o = GetPriceData(tf, 0, index);
   double c = GetPriceData(tf, 3, index);

   if(o == 0 && c == 0)
      return 0;

   double diff = c - o;
   double pips = MathAbs(diff) / _Point;

   if(MinPipsForSignal > 0 && pips < MinPipsForSignal)
      return 0;

   if(diff > 0)
      return 1;
   if(diff < 0)
      return -1;

   return 0;
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void ShowConfirmationLabel(int direction)
  {
   string name = PREFIX + "CONF_LABEL";
   string text = direction > 0 ? "MTF CONFIRM: BULL" : "MTF CONFIRM: BEAR";
   datetime nowt = TimeCurrent();

   if(ObjectFind(0, name) < 0)
     {
      ObjectCreate(0, name, OBJ_LABEL, 0, 0, 0);
      ObjectSetInteger(0, name, OBJPROP_CORNER, CORNER_LEFT_UPPER);
      ObjectSetInteger(0, name, OBJPROP_XDISTANCE, 100);
      ObjectSetInteger(0, name, OBJPROP_YDISTANCE, 10);
      ObjectSetInteger(0, name, OBJPROP_FONTSIZE, 11);
      ObjectSetInteger(0, name, OBJPROP_COLOR, direction > 0 ? clrLime : clrRed);
      ObjectSetInteger(0, name, OBJPROP_SELECTABLE, false);
      ObjectSetInteger(0, name, OBJPROP_HIDDEN, false);
     }
   ObjectSetString(0, name, OBJPROP_TEXT, text + "  (" + TimeToString(nowt, TIME_DATE|TIME_SECONDS) + ")");
   ObjectSetInteger(0, name, OBJPROP_COLOR, direction > 0 ? clrLime : clrRed);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void RemoveConfirmationLabel()
  {
   string name = PREFIX + "CONF_LABEL";
   if(ObjectFind(0, name) >= 0)
      ObjectDelete(0, name);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void FireAlerts(int direction)
  {
   if(!AlertOnConfirmation)
      return;

   string dirText = (direction > 0) ? "BULL" : "BEAR";
   string msg = StringFormat("MultiTF confirmation: %s on %s (HTF1=%s, HTF2=%s)", dirText, _Symbol, TFToString(HTF1), TFToString(HTF2));

   datetime nowt = TimeCurrent();
   if(nowt == lastSignalTime)
      return;
   lastSignalTime = nowt;

   if(UseSound)
      PlaySound(SoundFile);

   Alert(msg);

   if(UsePush)
      SendNotification(msg);

   if(UseMail)
      SendMail(StringFormat("MTF Confirm %s", _Symbol), msg);

   ShowConfirmationLabel(direction);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void CheckAndAlert()
  {
   int dirHTF1 = CandleDirection(HTF1, 1);
   int dirHTF2 = CandleDirection(HTF2, 1);
   int dirNow  = CandleDirection(_Period, 1);

   if(dirHTF1 == 0 || dirHTF2 == 0 || dirNow == 0)
     {
      if(lastSignalDir != 0)
        {
         RemoveConfirmationLabel();
         lastSignalDir = 0;
        }
      return;
     }

   if(dirHTF1 == dirHTF2 && dirHTF1 == dirNow)
     {
      int dir = dirNow;
      if(dir != lastSignalDir)
        {
         FireAlerts(dir);
         lastSignalDir = dir;
        }
     }
   else
     {
      if(AlertOnOpposite && lastSignalDir != 0)
        {
         if(dirHTF1 == dirHTF2 && dirHTF1 == -lastSignalDir)
           {
            FireAlerts(-lastSignalDir);
            lastSignalDir = -lastSignalDir;
           }
        }
      else
         if(lastSignalDir != 0)
           {
            RemoveConfirmationLabel();
            lastSignalDir = 0;
           }
     }
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
int OnInit()
  {
   lastChartID = ChartID();
   EventSetTimer(MathMax(1, RefreshSeconds));

   AlertOnConfirmation = AlertOnConfirmationInput;

   LoadToggleState();
   CreateToggleButtons();

   ClearMTFObjects();
   DrawHTF("HTF1", HTF1, HTF1_BullishBodyColor, HTF1_BearishBodyColor, HTF1_BullishWickColor, HTF1_BearishWickColor, HTF1_Alpha, ShowHTF1);
   DrawHTF("HTF2", HTF2, HTF2_BullishBodyColor, HTF2_BearishBodyColor, HTF2_BullishWickColor, HTF2_BearishWickColor, HTF2_Alpha, ShowHTF2);

   return(INIT_SUCCEEDED);
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
   EventKillTimer();

   ClearMTFObjects();
   ObjectDelete(0, BTN_PREFIX + "HTF1");
   ObjectDelete(0, BTN_PREFIX + "HTF2");
   ObjectDelete(0, BTN_PREFIX + "ALRT");

   RemoveConfirmationLabel();

   SaveToggleState();
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void OnTimer()
  {
   long currentChartID = ChartID();
   if(currentChartID != lastChartID)
     {
      lastChartID = currentChartID;
     }

   CreateToggleButtons();

   ClearMTFObjects();
   DrawHTF("HTF1", HTF1, HTF1_BullishBodyColor, HTF1_BearishBodyColor, HTF1_BullishWickColor, HTF1_BearishWickColor, HTF1_Alpha, ShowHTF1);
   DrawHTF("HTF2", HTF2, HTF2_BullishBodyColor, HTF2_BearishBodyColor, HTF2_BullishWickColor, HTF2_BearishWickColor, HTF2_Alpha, ShowHTF2);

   if(AlertOnConfirmation || AlertOnOpposite)
      CheckAndAlert();
  }

//+------------------------------------------------------------------+
//|                                                                  |
//+------------------------------------------------------------------+
void OnChartEvent(const int id, const long &lparam, const double &dparam, const string &sparam)
  {
   if(id == CHARTEVENT_OBJECT_CLICK)
     {
      string name = sparam;
      if(name == BTN_PREFIX + "HTF1")
        {
         ShowHTF1 = !ShowHTF1;
         ObjectSetString(0, name, OBJPROP_TEXT, ShowHTF1 ? "HTF1: ON" : "HTF1: OFF");
         ObjectSetInteger(0, name, OBJPROP_BGCOLOR, ShowHTF1 ? clrLimeGreen : clrRed);
         SaveToggleState();
        }
      else
         if(name == BTN_PREFIX + "HTF2")
           {
            ShowHTF2 = !ShowHTF2;
            ObjectSetString(0, name, OBJPROP_TEXT, ShowHTF2 ? "HTF2: ON" : "HTF2: OFF");
            ObjectSetInteger(0, name, OBJPROP_BGCOLOR, ShowHTF2 ? clrLimeGreen : clrRed);
            SaveToggleState();
           }
         else
            if(name == BTN_PREFIX + "ALRT")
              {
               AlertOnConfirmation = !AlertOnConfirmation;
               ObjectSetString(0, name, OBJPROP_TEXT, AlertOnConfirmation ? "ALRT: ON" : "ALRT: OFF");
               ObjectSetInteger(0, name, OBJPROP_BGCOLOR, AlertOnConfirmation ? clrLimeGreen : clrRed);
               SaveToggleState();
              }

      ClearMTFObjects();
      DrawHTF("HTF1", HTF1, HTF1_BullishBodyColor, HTF1_BearishBodyColor, HTF1_BullishWickColor, HTF1_BearishWickColor, HTF1_Alpha, ShowHTF1);
      DrawHTF("HTF2", HTF2, HTF2_BullishBodyColor, HTF2_BearishBodyColor, HTF2_BullishWickColor, HTF2_BearishWickColor, HTF2_Alpha, ShowHTF2);
     }
  }
//+------------------------------------------------------------------+
//+------------------------------------------------------------------+
