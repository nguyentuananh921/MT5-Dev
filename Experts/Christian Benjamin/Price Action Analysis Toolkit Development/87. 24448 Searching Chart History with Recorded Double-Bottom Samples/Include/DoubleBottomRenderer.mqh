//+------------------------------------------------------------------+
//|                                       DoubleBottomRenderer.mqh   |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.00"

#ifndef PART85_DOUBLEBOTTOMRENDERER_MQH
#define PART85_DOUBLEBOTTOMRENDERER_MQH

//--- Validation supplies the structural indices rendered on the chart
#include "DoubleBottomValidator.mqh"
#include "PatternStorage.mqh"

//+------------------------------------------------------------------+
//| Draws a validated double-bottom structure on its source chart    |
//+------------------------------------------------------------------+
class CDoubleBottomRenderer
  {
private:
   long              m_chart_id;
   int               m_subwin;
   string            m_prefix;
   bool              m_restore_autoscroll;
   bool              m_previous_autoscroll;

   bool              CheckChartContext(const SPatternSample &sample,
                                       string &error);
   bool              CheckResultIndices(const SPatternSample &sample,
                                        const SDoubleBottomValidation &result,
                                        string &error);
   bool              NavigateToSample(const SPatternSample &sample,
                                      string &error);
   bool              SetInteger(const string name, const ENUM_OBJECT_PROPERTY_INTEGER property, const long value);
   bool              SetString(const string name, const ENUM_OBJECT_PROPERTY_STRING property, const string value);
   bool              StyleObject(const string name, const color object_color,
                                 const int width, const ENUM_LINE_STYLE style,
                                 const bool draw_in_background = false);
   bool              CreateRectangle(const SPatternSample &sample);
   bool              CreateNeckline(const SPatternSample &sample,
                                    const SDoubleBottomValidation &result);
   bool              CreateArrow(const string suffix,
                                 const ENUM_OBJECT arrow_type,
                                 const datetime time,
                                 const double price,
                                 const color arrow_color,
                                 const string tooltip);
   bool              CreateText(const string suffix, const datetime time,
                                const double price, const string text,
                                const color text_color,
                                const ENUM_ANCHOR_POINT anchor,
                                const string tooltip);
   color             StatusColor(const ENUM_DOUBLE_BOTTOM_STATUS status);

public:
                     CDoubleBottomRenderer();
   void              Configure(const long chart_id, const int subwin,
                               const string prefix);
   bool              Clear();
   bool              Draw(const SPatternSample &sample,
                          const SDoubleBottomValidation &result,
                          string &error);
  };

//+------------------------------------------------------------------+
//| Initializes chart-renderer state                                 |
//+------------------------------------------------------------------+
CDoubleBottomRenderer::CDoubleBottomRenderer()
   : m_chart_id(0), m_subwin(0), m_prefix("DoubleBottomReview_"),
     m_restore_autoscroll(false), m_previous_autoscroll(true)
  {
  }

//+------------------------------------------------------------------+
//| Configures the destination chart and object-name prefix          |
//+------------------------------------------------------------------+
void CDoubleBottomRenderer::Configure(const long chart_id,
                                      const int subwin,
                                      const string prefix)
  {
   m_chart_id = chart_id;
   m_subwin = subwin;
   m_prefix = prefix;
  }

//+------------------------------------------------------------------+
//| Removes every chart object created by the renderer               |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::Clear()
  {
   bool ok = true;
   if(m_prefix == "")
      return(false);
//--- Remove only names in the reserved review namespace
   for(int i = ObjectsTotal(m_chart_id, m_subwin) - 1; i >= 0; i--)
     {
      string name = ObjectName(m_chart_id, i, m_subwin);
      if(StringFind(name, m_prefix) == 0)
        {
         bool removed = ObjectDelete(m_chart_id, name);
         if(!removed || ObjectFind(m_chart_id, name) >= 0)
            ok = false;
        }
     }
//--- Restore the saved setting, including any manual change during review
   if(m_restore_autoscroll)
     {
      bool restored = ChartSetInteger(m_chart_id, CHART_AUTOSCROLL,
                                      m_previous_autoscroll);
      long actual = 0;
      restored = restored && ChartGetInteger(m_chart_id, CHART_AUTOSCROLL, 0, actual)
                 && (bool)actual == m_previous_autoscroll;
      if(restored)
        {
         if(m_previous_autoscroll && !ChartNavigate(m_chart_id, CHART_END, 0))
            restored = false;
        }
      if(restored)
         m_restore_autoscroll = false;
      else
         ok = false;
     }
   if(!ok)
      Print("Chart review cleanup or scrolling restoration failed; retry Clear.");
   ChartRedraw(m_chart_id);
   return(ok);
  }

//+------------------------------------------------------------------+
//| Checks that the open chart matches the recorded sample           |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::CheckChartContext(const SPatternSample &sample,
      string &error)
  {
   string chart_symbol = ChartSymbol(m_chart_id);
   ENUM_TIMEFRAMES chart_timeframe = ChartPeriod(m_chart_id);
   if(chart_symbol != sample.symbol || chart_timeframe != sample.timeframe)
     {
      string timeframe = EnumToString(sample.timeframe);
      StringReplace(timeframe, "PERIOD_", "");
      error = "Open " + sample.symbol + " " + timeframe +
              " before showing this sample.";
      return(false);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Checks the structural indices required for chart drawing         |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::CheckResultIndices(
   const SPatternSample &sample,
   const SDoubleBottomValidation &result,
   string &error)
  {
   if(result.status == DOUBLE_BOTTOM_INVALID)
     {
      error = result.reason;
      return(false);
     }
   if(!ValidatePatternSample(sample))
     {
      error = "The stored sample does not contain complete candle data.";
      return(false);
     }
   if(result.first_low_index < 0 || result.first_low_index >= sample.bars ||
      result.second_low_index < 0 || result.second_low_index >= sample.bars ||
      result.neckline_index < 0 || result.neckline_index >= sample.bars)
     {
      error = "The validation result contains an invalid structure index.";
      return(false);
     }
   if(result.status == DOUBLE_BOTTOM_CONFIRMED &&
      (result.breakout_index < 0 || result.breakout_index >= sample.bars))
     {
      error = "The validation result contains an invalid breakout index.";
      return(false);
     }
   if(result.status == DOUBLE_BOTTOM_FAILED &&
      (result.failure_index < 0 || result.failure_index >= sample.bars))
     {
      error = "The validation result contains an invalid failure index.";
      return(false);
     }
//--- Verify the result refers to the same ordered candle structure
   int first = result.first_low_index;
   int second = result.second_low_index;
   int neck = result.neckline_index;
   if(result.status < DOUBLE_BOTTOM_CANDIDATE || result.status > DOUBLE_BOTTOM_FAILED ||
      first >= neck || neck >= second ||
      result.first_low_price != sample.candles[first].low ||
      result.second_low_price != sample.candles[second].low ||
      result.neckline_price != sample.candles[neck].high ||
      result.separation_bars != second-first ||
      !MathIsValidNumber(result.score) || result.score < 0.0 || result.score > 100.0)
     {
      error = "The result does not match the stored candle structure.";
      return(false);
     }
   if((result.status == DOUBLE_BOTTOM_CONFIRMED &&
       (result.breakout_index <= second || result.failure_index != -1)) ||
      (result.status == DOUBLE_BOTTOM_FAILED &&
       (result.failure_index <= second || result.breakout_index != -1)) ||
      (result.status == DOUBLE_BOTTOM_CANDIDATE &&
       (result.breakout_index != -1 || result.failure_index != -1)))
     {
      error = "The decisive index is inconsistent with the result status.";
      return(false);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Moves the chart to the historical interval of the sample         |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::NavigateToSample(const SPatternSample &sample,
      string &error)
  {
//--- Compare the whole interval before changing chart state
   MqlRates rates[];
   int copied = CopyRates(sample.symbol, sample.timeframe,
                          sample.start_time, sample.end_time, rates);
   if(copied != sample.bars ||
      !SeriesInfoInteger(sample.symbol, sample.timeframe, SERIES_SYNCHRONIZED))
     {
      error = "Load the complete sample history and retry.";
      return(false);
     }
   for(int i = 0; i < copied; i++)
     {
      SCandleData candle = sample.candles[i];
      double tolerance = 1e-12 * MathMax(1.0, MathAbs(candle.close));
      if(rates[i].time != candle.time ||
         MathAbs(rates[i].open-candle.open) > tolerance ||
         MathAbs(rates[i].high-candle.high) > tolerance ||
         MathAbs(rates[i].low-candle.low) > tolerance ||
         MathAbs(rates[i].close-candle.close) > tolerance)
        {
         error = "Chart history differs from the stored sample.";
         return(false);
        }
     }
   int end_shift = iBarShift(sample.symbol, sample.timeframe, sample.end_time, true);
   if(end_shift < 0)
     {
      error = "The final sample candle is absent from chart history.";
      return(false);
     }
//--- Save and verify the scrolling setting before navigation
   long previous = 0;
   if(!ChartGetInteger(m_chart_id, CHART_AUTOSCROLL, 0, previous))
     {
      error = "The chart scrolling setting could not be read.";
      return(false);
     }
   m_previous_autoscroll = (bool)previous;
   m_restore_autoscroll = true;
   bool paused = ChartSetInteger(m_chart_id, CHART_AUTOSCROLL, false);
   long actual = 1;
   paused = paused && ChartGetInteger(m_chart_id, CHART_AUTOSCROLL, 0, actual)
            && actual == 0;
   if(!paused || !ChartNavigate(m_chart_id, CHART_END, -end_shift))
     {
      error = "The chart could not pause scrolling or navigate.";
      if(!Clear())
         error += " Cleanup also failed; retry CLEAR MARKERS.";
      return(false);
     }
   error = "";
   return(true);
  }

//+------------------------------------------------------------------+
//| Applies common non-interactive styling to a chart object         |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::StyleObject(const string name,
                                        const color object_color,
                                        const int width,
                                        const ENUM_LINE_STYLE style,
                                        const bool draw_in_background)
  {
   return(SetInteger(name, OBJPROP_COLOR, object_color) &&
          SetInteger(name, OBJPROP_WIDTH, width) &&
          SetInteger(name, OBJPROP_STYLE, style) &&
          SetInteger(name, OBJPROP_BACK, draw_in_background) &&
          SetInteger(name, OBJPROP_SELECTABLE, false) &&
          SetInteger(name, OBJPROP_SELECTED, false) &&
          SetInteger(name, OBJPROP_HIDDEN, true));
  }

//+------------------------------------------------------------------+
//| Set and read back an integer object property                     |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::SetInteger(const string name,
                                       const ENUM_OBJECT_PROPERTY_INTEGER property,
                                       const long value)
  {
   long actual = 0;
   return(ObjectSetInteger(m_chart_id, name, property, value) &&
          ObjectGetInteger(m_chart_id, name, property, 0, actual) && actual == value);
  }

//+------------------------------------------------------------------+
//| Set and read back a string object property                       |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::SetString(const string name,
                                      const ENUM_OBJECT_PROPERTY_STRING property,
                                      const string value)
  {
   string actual;
   return(ObjectSetString(m_chart_id, name, property, value) &&
          ObjectGetString(m_chart_id, name, property, 0, actual) && actual == value);
  }

//+------------------------------------------------------------------+
//| Draws the recorded sample boundary                               |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::CreateRectangle(const SPatternSample &sample)
  {
   string name = m_prefix + "sample_range";
   datetime display_end = sample.end_time +
                          PeriodSeconds(sample.timeframe);
   if(!ObjectCreate(m_chart_id, name, OBJ_RECTANGLE, m_subwin,
                    sample.start_time, sample.price_high,
                    display_end, sample.price_low))
      return(false);

   if(!StyleObject(name, clrSlateGray, 1, STYLE_DASH, true))
      return(false);
   if(!SetInteger(name, OBJPROP_FILL, false))
      return(false);
   if(!SetString(name, OBJPROP_TOOLTIP,
                 "Recorded sample #" + IntegerToString(sample.id)))
      return(false);
   return(true);
  }

//+------------------------------------------------------------------+
//| Draws the horizontal neckline retained by the validator          |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::CreateNeckline(
   const SPatternSample &sample,
   const SDoubleBottomValidation &result)
  {
   string name = m_prefix + "neckline";
   datetime start_time = sample.candles[result.first_low_index].time;
   datetime display_end = sample.end_time +
                          PeriodSeconds(sample.timeframe);
   if(!ObjectCreate(m_chart_id, name, OBJ_TREND, m_subwin,
                    start_time, result.neckline_price,
                    display_end, result.neckline_price))
      return(false);

   if(!StyleObject(name, clrOrange, 2, STYLE_SOLID, false))
      return(false);
   if(!SetInteger(name, OBJPROP_RAY_LEFT, false))
      return(false);
   if(!SetInteger(name, OBJPROP_RAY_RIGHT, false))
      return(false);
   if(!SetString(name, OBJPROP_TOOLTIP,
                 "Neckline at " + DoubleToString(result.neckline_price,
                       _Digits)))
      return(false);
   return(true);
  }

//+------------------------------------------------------------------+
//| Creates one structural arrow marker                              |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::CreateArrow(const string suffix,
                                        const ENUM_OBJECT arrow_type,
                                        const datetime time,
                                        const double price,
                                        const color arrow_color,
                                        const string tooltip)
  {
   string name = m_prefix + suffix;
   if(!ObjectCreate(m_chart_id, name, arrow_type, m_subwin, time, price))
      return(false);

   if(!StyleObject(name, arrow_color, 2, STYLE_SOLID, false))
      return(false);
   if(!SetString(name, OBJPROP_TOOLTIP, tooltip))
      return(false);
   return(true);
  }

//+------------------------------------------------------------------+
//| Creates one explanatory label beside a structural marker         |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::CreateText(const string suffix,
                                       const datetime time,
                                       const double price,
                                       const string text,
                                       const color text_color,
                                       const ENUM_ANCHOR_POINT anchor,
                                       const string tooltip)
  {
   string name = m_prefix + suffix;
   if(!ObjectCreate(m_chart_id, name, OBJ_TEXT, m_subwin, time, price))
      return(false);

   if(!StyleObject(name, text_color, 1, STYLE_SOLID, false))
      return(false);
   if(!SetString(name, OBJPROP_TEXT, text))
      return(false);
   if(!SetString(name, OBJPROP_FONT, "Arial"))
      return(false);
   if(!SetInteger(name, OBJPROP_FONTSIZE, 9))
      return(false);
   if(!SetInteger(name, OBJPROP_ANCHOR, anchor))
      return(false);
   if(!SetString(name, OBJPROP_TOOLTIP, tooltip))
      return(false);
   return(true);
  }

//+------------------------------------------------------------------+
//| Returns the display color assigned to a validation status        |
//+------------------------------------------------------------------+
color CDoubleBottomRenderer::StatusColor(
   const ENUM_DOUBLE_BOTTOM_STATUS status)
  {
   if(status == DOUBLE_BOTTOM_CONFIRMED)
      return(clrLimeGreen);
   if(status == DOUBLE_BOTTOM_FAILED)
      return(clrRed);
   return(clrDodgerBlue);
  }

//+------------------------------------------------------------------+
//| Draws all annotations for one accepted validation result         |
//+------------------------------------------------------------------+
bool CDoubleBottomRenderer::Draw(const SPatternSample &sample,
                                 const SDoubleBottomValidation &result,
                                 string &error)
  {
   if(m_prefix == "" || StringLen(m_prefix) > 40 || m_subwin != 0)
     {
      error = "Use a nonempty review prefix and the main chart window.";
      return(false);
     }
   if(!Clear())
     {
      error = "Previous review cleanup failed; retry CLEAR MARKERS.";
      return(false);
     }
   if(!CheckResultIndices(sample, result, error))
      return(false);
   if(!CheckChartContext(sample, error))
      return(false);
   if(!NavigateToSample(sample, error))
      return(false);

   double price_span = sample.price_high - sample.price_low;
   double padding = price_span * 0.035;
   if(padding <= 0.0)
      padding = SymbolInfoDouble(sample.symbol, SYMBOL_POINT) * 20.0;

   int low1 = result.first_low_index;
   int low2 = result.second_low_index;
   int neckline = result.neckline_index;
   color status_color = StatusColor(result.status);
   string status = DoubleBottomStatusToString(result.status);

//--- Draw the sample boundary, two lows and the measured neckline
   bool created = CreateRectangle(sample);
   created = created && CreateArrow("low1_arrow", OBJ_ARROW_UP,
                                    sample.candles[low1].time,
                                    sample.candles[low1].low,
                                    clrDodgerBlue,
                                    "First low, candle #" +
                                    IntegerToString(low1));
   created = created && CreateText("low1_text",
                                   sample.candles[low1].time,
                                   sample.candles[low1].low - padding,
                                   "L1", clrDodgerBlue, ANCHOR_UPPER,
                                   "First qualifying swing low");
   created = created && CreateArrow("low2_arrow", OBJ_ARROW_UP,
                                    sample.candles[low2].time,
                                    sample.candles[low2].low,
                                    clrDodgerBlue,
                                    "Second low, candle #" +
                                    IntegerToString(low2));
   created = created && CreateText("low2_text",
                                   sample.candles[low2].time,
                                   sample.candles[low2].low - padding,
                                   "L2", clrDodgerBlue, ANCHOR_UPPER,
                                   "Second qualifying swing low");
   created = created && CreateNeckline(sample, result);
   created = created && CreateText("neckline_text",
                                   sample.candles[neckline].time,
                                   result.neckline_price + padding,
                                   "NECKLINE", clrOrange, ANCHOR_LOWER,
                                   "Highest high between L1 and L2");

//--- Mark the first decisive close when the sample has one
   if(result.status == DOUBLE_BOTTOM_CONFIRMED)
     {
      int breakout = result.breakout_index;
      created = created && CreateArrow("breakout_arrow", OBJ_ARROW_UP,
                                       sample.candles[breakout].time,
                                       sample.candles[breakout].close,
                                       clrLimeGreen,
                                       "Breakout close, candle #" +
                                       IntegerToString(breakout));
      created = created && CreateText("breakout_text",
                                      sample.candles[breakout].time,
                                      sample.candles[breakout].high + padding,
                                      "BREAKOUT", clrLimeGreen, ANCHOR_LOWER,
                                      "First close above the configured breakout level");
     }
   else
      if(result.status == DOUBLE_BOTTOM_FAILED)
        {
         int failure = result.failure_index;
         created = created && CreateArrow("failure_arrow", OBJ_ARROW_DOWN,
                                          sample.candles[failure].time,
                                          sample.candles[failure].close,
                                          clrRed,
                                          "Failure close, candle #" +
                                          IntegerToString(failure));
         created = created && CreateText("failure_text",
                                         sample.candles[failure].time,
                                         sample.candles[failure].low - padding,
                                         "FAILURE", clrRed, ANCHOR_UPPER,
                                         "First close below the failure level");
        }

//--- Summarize the classification and structure score above the range
   string summary = status + " | Structure " +
                    DoubleToString(result.score, 1);
   created = created && CreateText("status_text", sample.start_time,
                                   sample.price_high + padding,
                                   summary, status_color, ANCHOR_LEFT_LOWER,
                                   result.reason);
   if(!created)
     {
      bool cleared = Clear();
      error = "An annotation could not be created or styled.";
      if(!cleared)
         error += " Cleanup failed; retry CLEAR MARKERS.";
      return(false);
     }

   ChartRedraw(m_chart_id);
   error = "";
   return(true);
  }
//+------------------------------------------------------------------+
#endif // PART85_DOUBLEBOTTOMRENDERER_MQH
