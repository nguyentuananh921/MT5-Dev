//+------------------------------------------------------------------+
//|                                      DoubleBottomRecorderEA.mq5  |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.02"
#property strict

#include <PatternRecorder/PatternLibrary.mqh>
#include <PatternRecorder/PatternRecorderPanel.mqh>

CPatternLibrary *g_library = NULL;
CRecorderPanel  *g_panel = NULL;
SDoubleBottomSettings g_validation_settings;
SDoubleBottomScanSettings g_scan_settings;

//--- Inputs control whether and where the chart panel is created
input bool Input_ShowPanel = true;
input int  Input_PanelX = 20;
input int  Input_PanelY = 20;

//--- Inputs define the structural rules applied to stored samples
input int    Input_PivotStrength = 2;
input int    Input_MinLowSeparation = 5;
input double Input_MaxLowDifferencePct = 20.0;
input double Input_MinPatternDepthPct = 0.05;
input double Input_MinSymmetryPct = 40.0;
input double Input_BreakoutBufferPct = 0.0;
input double Input_FailureTolerancePct = 10.0;

//--- Inputs bound the current-chart historical discovery pass
input int Input_ScanBars = 2000;
input int Input_MaxScanLowSeparation = 80;
input int Input_ScanFollowupBars = 40;
input int Input_MaxScanDetections = 200;
input int Input_ReferenceProfilePoints = 32;
input int Input_MinReferenceSamples = 3;
input int Input_ReferenceNeighbors = 3;
input double Input_MinReferenceSimilarityScore = 75.0;
input bool Input_ExcludeRecordedIntervals = true;

//+------------------------------------------------------------------+
//| Initializes the recorder expert                                  |
//+------------------------------------------------------------------+
int OnInit()
  {
//--- Identify the interface build in the terminal journal
   Print("DoubleBottomRecorderEA Part 87 reference-search build 1.02.");

//--- Build and verify the validation settings before creating objects
   InitDoubleBottomSettings(g_validation_settings,
                            Input_PivotStrength,
                            Input_MinLowSeparation,
                            Input_MaxLowDifferencePct,
                            Input_MinPatternDepthPct,
                            Input_MinSymmetryPct,
                            Input_BreakoutBufferPct,
                            Input_FailureTolerancePct);
   string settings_error;
   if(!CheckDoubleBottomSettings(g_validation_settings, settings_error))
     {
      Print("Invalid validation settings: ", settings_error);
      return(INIT_PARAMETERS_INCORRECT);
     }

//--- Build and verify the limits used by historical discovery
   InitDoubleBottomScanSettings(g_scan_settings,
                                Input_ScanBars,
                                Input_MaxScanLowSeparation,
                                Input_ScanFollowupBars,
                                Input_MaxScanDetections,
                                Input_ReferenceProfilePoints,
                                Input_MinReferenceSamples,
                                Input_ReferenceNeighbors,
                                Input_MinReferenceSimilarityScore,
                                Input_ExcludeRecordedIntervals);
   if(!CheckDoubleBottomScanSettings(g_validation_settings,
                                     g_scan_settings, settings_error))
     {
      Print("Invalid historical scan settings: ", settings_error);
      return(INIT_PARAMETERS_INCORRECT);
     }

//--- Create the in-memory library and load previously saved samples
   g_library = new CPatternLibrary(PATTERN_DOUBLE_BOTTOM_CANDIDATE);
   if(g_library == NULL)
      return(INIT_FAILED);
   if(!g_library.IsReady())
     {
      delete g_library;
      g_library = NULL;
      Print("The pattern library could not be opened exclusively.");
      return(INIT_FAILED);
     }
   Print("Pattern Library loaded. Samples found: ", g_library.GetSampleCount());

//--- Create the optional chart interface
   if(Input_ShowPanel)
     {
      //--- Stop initialization if either allocation or UI creation fails
      g_panel = new CRecorderPanel();
      if(g_panel == NULL ||
         !g_panel.Create(g_library, 0, 0, Input_PanelX, Input_PanelY,
                         g_validation_settings, g_scan_settings))
        {
         if(g_panel != NULL)
           {
            delete g_panel;
            g_panel = NULL;
           }
         delete g_library;
         g_library = NULL;
         return(INIT_FAILED);
        }
     }
   return(INIT_SUCCEEDED);
  }

//+------------------------------------------------------------------+
//| Releases resources owned by the recorder expert                  |
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
//--- Release owned objects when the EA leaves the chart
   if(g_panel != NULL)
     {
      delete g_panel;
      g_panel = NULL;
     }
   if(g_library != NULL)
     {
      delete g_library;
      g_library = NULL;
     }
  }

//+------------------------------------------------------------------+
//| Forwards chart events to the recorder panel                      |
//+------------------------------------------------------------------+
void OnChartEvent(const int id, const long &lparam,
                  const double &dparam, const string &sparam)
  {
//--- Forward mouse and object events to the panel controller
   if(g_panel != NULL)
      g_panel.OnChartEvent(id, lparam, dparam, sparam);
  }

//+------------------------------------------------------------------+
