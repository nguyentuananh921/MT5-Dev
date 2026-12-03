//+------------------------------------------------------------------+
//|                                         PatternRecorderPanel.mqh |
//|                                  Copyright 2026, MetaQuotes Ltd. |
//|                          https://www.mql5.com/en/users/lynnchris |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, MetaQuotes Ltd."
#property link      "https://www.mql5.com/en/users/lynnchris"
#property version   "1.02"

#include "PatternLibrary.mqh"
//--- Pattern extraction converts the selection rectangle into candle data
#include "PatternExtractor.mqh"
//--- Validation and rendering support stored-sample chart review
#include "DoubleBottomRenderer.mqh"
//--- Batch validation summarizes the complete stored collection
#include "DoubleBottomBatchValidator.mqh"
//--- Historical scanning discovers structures outside stored samples
#include "DoubleBottomHistoricalScanner.mqh"

#define RECORDER_VISIBLE_LIST_ROWS 5

//--- Identifies the collection currently displayed below the scanner
enum ENUM_RECORDER_LIST_MODE
  {
   RECORDER_LIST_NONE = 0,
   RECORDER_LIST_SAMPLES,
   RECORDER_LIST_DETECTIONS
  };

//+------------------------------------------------------------------+
//| Declares the chart-object recorder panel                         |
//+------------------------------------------------------------------+
class CRecorderPanel
  {
private:
   long              m_chart_id;
   int               m_subwin;
   int               m_x, m_y;
   int               m_width, m_height;
   string            m_prefix;

   //--- Base object names
   string            m_bg_name;
   string            m_title_name;
   string            m_pattern_name;
   string            m_status_name;
   string            m_select_info_name;
   string            m_notes_label_name;
   string            m_notes_edit_name;
   string            m_count_name;
   string            m_validation_info_name;
   string            m_validation_text;
   string            m_btn_select_name;
   string            m_btn_record_name;
   string            m_btn_cancel_name;
   string            m_btn_view_name;
   string            m_btn_validate_name;
   string            m_btn_validate_all_name;
   string            m_btn_delete_name;
   string            m_btn_show_name;
   string            m_btn_clear_markers_name;
   string            m_btn_scan_name;
   string            m_btn_list_up_name;
   string            m_btn_list_down_name;
   string            m_btn_close_name;
   //--- Name reserved for the chart selection rectangle
   string            m_rect_name;

   //--- Dynamic sample buttons (prefix "sample_")
   string            m_sample_prefix;
   string            m_detection_prefix;
   ulong             m_selected_sample_id;
   int               m_selected_detection_index;
   ENUM_RECORDER_LIST_MODE m_list_mode;
   int               m_list_start;

   //--- Library and state
   CPatternLibrary   *m_library;
   bool               m_isSelectionMode;
   bool               m_hasPending;
   SPatternSample     m_pendingSample;
   SDoubleBottomSettings m_validation_settings;
   SDoubleBottomScanSettings m_scan_settings;
   CDoubleBottomRenderer m_renderer;
   bool               m_has_validation;
   bool               m_last_result_is_detection;
   SPatternSample     m_last_validated_sample;
   SDoubleBottomValidation m_last_validation_result;
   SPatternSample     m_scan_history;
   SDoubleBottomDetection m_detections[];
   SDoubleBottomScanSummary m_scan_summary;

public:
                     CRecorderPanel();
                    ~CRecorderPanel();

   bool              Create(CPatternLibrary *lib, long chart_id, int subwin,
                            int x, int y,
                            const SDoubleBottomSettings &settings,
                            const SDoubleBottomScanSettings &scan_settings);
   void              Destroy();
   void              OnChartEvent(const int id, const long &lparam, const double &dparam, const string &sparam);

   void              UpdateUI();
   void              RefreshSampleList();
   void              ShowStatus(string msg, bool is_error = false);

private:
   void              CreateObject(string name, ENUM_OBJECT type, int x, int y, int w, int h, string text = "");
   void              SetObjectText(string name, string text);
   void              SetTextRows(string name, string text, int rows, int y, color text_color);
   string            GetObjectText(string name);
   bool              ObjectExists(string name);
   void              DeleteObject(string name);
   void              DeleteObjectsWithPrefix(string prefix);

   void              OnSelectFormation();
   void              OnRecord();
   void              OnCancel();
   void              OnViewSamples();
   void              OnValidateSample();
   void              OnValidateAllSamples();
   void              OnScanHistory();
   void              OnScrollList(const int direction);
   void              OnShowOnChart();
   void              OnClearMarkers();
   void              OnDeleteSample();
   void              OnClose();
   void              OnSampleClick(string name);
   void              OnDetectionClick(string name);

   void              ClearSelection();
   bool              FindActiveRectangle();
   bool              CaptureCurrentSelection();
   void              ShowPendingInfo();
   void              ShowValidationResult(const string subject,
                                          const SDoubleBottomValidation &result);
   void              ClearValidationInfo();
   void              ShowBatchValidationSummary(const SDoubleBottomBatchSummary &summary);
   void              ShowScanSummary(const SDoubleBottomScanSummary &summary);
   void              RefreshSampleButtonList();
   void              RefreshDetectionList();
   void              ResetValidationState();
   bool              IsMyObject(string name);
  };

//+------------------------------------------------------------------+
//| Initializes recorder-panel state and object names                |
//+------------------------------------------------------------------+
CRecorderPanel::CRecorderPanel()
   : m_chart_id(0), m_subwin(0), m_x(0), m_y(0), m_width(410), m_height(810),
     m_library(NULL), m_isSelectionMode(false), m_hasPending(false),
     m_selected_sample_id(0), m_selected_detection_index(-1),
     m_list_mode(RECORDER_LIST_NONE), m_list_start(0),
     m_has_validation(false), m_last_result_is_detection(false)
  {
   m_prefix = "PatternRecorder_";
   m_bg_name = m_prefix + "bg";
   m_title_name = m_prefix + "title";
   m_pattern_name = m_prefix + "pattern";
   m_status_name = m_prefix + "status";
   m_select_info_name = m_prefix + "info";
   m_notes_label_name = m_prefix + "notes_label";
   m_notes_edit_name = m_prefix + "notes_edit";
   m_count_name = m_prefix + "count";
   m_validation_info_name = m_prefix + "validation_info";
   m_btn_select_name = m_prefix + "btn_select";
   m_btn_record_name = m_prefix + "btn_record";
   m_btn_cancel_name = m_prefix + "btn_cancel";
   m_btn_view_name = m_prefix + "btn_view";
   m_btn_validate_name = m_prefix + "btn_validate";
   m_btn_validate_all_name = m_prefix + "btn_validate_all";
   m_btn_delete_name = m_prefix + "btn_delete";
   m_btn_show_name = m_prefix + "btn_show";
   m_btn_clear_markers_name = m_prefix + "btn_clear_markers";
   m_btn_scan_name = m_prefix + "btn_scan";
   m_btn_list_up_name = m_prefix + "btn_list_up";
   m_btn_list_down_name = m_prefix + "btn_list_down";
   m_btn_close_name = m_prefix + "btn_close";
   m_rect_name = "PatternRect";
   m_sample_prefix = m_prefix + "sample_";
   m_detection_prefix = m_prefix + "detection_";
   InitDoubleBottomSettings(m_validation_settings, 2, 5, 20.0,
                            0.05, 40.0, 0.0, 10.0);
   InitDoubleBottomScanSettings(m_scan_settings, 2000, 80, 40, 200,
                                32, 3, 3, 75.0, true);
   InitDoubleBottomScanSummary(m_scan_summary);
   ArrayResize(m_detections, 0);
  }

//+------------------------------------------------------------------+
//| Removes recorder-panel chart objects during destruction          |
//+------------------------------------------------------------------+
CRecorderPanel::~CRecorderPanel()
  {
   Destroy();
  }

//+------------------------------------------------------------------+
//| Creates all recorder-panel chart objects                         |
//+------------------------------------------------------------------+
bool CRecorderPanel::Create(CPatternLibrary *lib, long chart_id, int subwin,
                            int x, int y,
                            const SDoubleBottomSettings &settings,
                            const SDoubleBottomScanSettings &scan_settings)
  {
   m_library = lib;
   m_chart_id = chart_id;
   m_subwin = subwin;
   m_x = x;
   m_y = y;
   m_validation_settings = settings;
   m_scan_settings = scan_settings;
   m_renderer.Configure(m_chart_id, m_subwin, m_prefix + "review_");
   m_has_validation = false;

//--- Create a border-only rectangle as the panel background
   CreateObject(m_bg_name, OBJ_RECTANGLE_LABEL, x, y, m_width, m_height, "");
   ObjectSetInteger(m_chart_id, m_bg_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_bg_name, OBJPROP_WIDTH, 1);

//--- Create the panel title
   CreateObject(m_title_name, OBJ_LABEL, x+10, y+5, m_width-20, 30,
                "  PATTERN RECORDER");
   ObjectSetInteger(m_chart_id, m_title_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_title_name, OBJPROP_FONTSIZE, 12);
   ObjectSetInteger(m_chart_id, m_title_name, OBJPROP_ALIGN, ALIGN_LEFT);

//--- Identify the pattern category recorded by this EA
   CreateObject(m_pattern_name, OBJ_LABEL, x+10, y+40, m_width-20, 25, "Label: DOUBLE BOTTOM CANDIDATE");
   ObjectSetInteger(m_chart_id, m_pattern_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_pattern_name, OBJPROP_FONTSIZE, 10);

//--- Reserve a status line for success and error feedback
   CreateObject(m_status_name, OBJ_LABEL, x+10, y+70, m_width-20, 25, "Ready.");
   ObjectSetInteger(m_chart_id, m_status_name, OBJPROP_COLOR, clrDarkGreen);
   ObjectSetInteger(m_chart_id, m_status_name, OBJPROP_FONTSIZE, 10);

//--- Create the button that starts rectangle selection
   CreateObject(m_btn_select_name, OBJ_BUTTON, x+10, y+100, m_width-20, 28, "SELECT FORMATION");
   ObjectSetInteger(m_chart_id, m_btn_select_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_select_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_select_name, OBJPROP_FONTSIZE, 10);

//--- Create the record and cancel controls on one row
   int bw = (m_width-30)/2;
   CreateObject(m_btn_record_name, OBJ_BUTTON, x+10, y+135, bw, 28, "RECORD");
   ObjectSetInteger(m_chart_id, m_btn_record_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_record_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_record_name, OBJPROP_FONTSIZE, 10);
   CreateObject(m_btn_cancel_name, OBJ_BUTTON, x+20+bw, y+135, bw, 28, "CANCEL");
   ObjectSetInteger(m_chart_id, m_btn_cancel_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_cancel_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_cancel_name, OBJPROP_FONTSIZE, 10);

//--- Display the time range and bar count for the active selection
   CreateObject(m_select_info_name, OBJ_LABEL, x+10, y+170, m_width-20, 50, "No formation selected.");
   ObjectSetInteger(m_chart_id, m_select_info_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_select_info_name, OBJPROP_FONTSIZE, 10);

//--- Provide a free-text field for the trader's observations
   CreateObject(m_notes_label_name, OBJ_LABEL, x+10, y+225, 40, 25, "Notes:");
   ObjectSetInteger(m_chart_id, m_notes_label_name, OBJPROP_COLOR, clrBlack);
   CreateObject(m_notes_edit_name, OBJ_EDIT, x+55, y+225, m_width-65, 25, "");
   ObjectSetInteger(m_chart_id, m_notes_edit_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_notes_edit_name, OBJPROP_BORDER_COLOR, clrBlack);

//--- Display the number of samples currently in the library
   CreateObject(m_count_name, OBJ_LABEL, x+10, y+255, m_width-20, 25, "Recorded Samples: 0");
   ObjectSetInteger(m_chart_id, m_count_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_count_name, OBJPROP_FONTSIZE, 10);

//--- Create sample-list and deletion controls
   CreateObject(m_btn_view_name, OBJ_BUTTON, x+10, y+285, bw, 28, "VIEW SAMPLES");
   ObjectSetInteger(m_chart_id, m_btn_view_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_view_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_view_name, OBJPROP_FONTSIZE, 10);
   CreateObject(m_btn_delete_name, OBJ_BUTTON, x+20+bw, y+285, bw, 28, "DELETE SELECTED");
   ObjectSetInteger(m_chart_id, m_btn_delete_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_delete_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_delete_name, OBJPROP_FONTSIZE, 10);

//--- Create individual and collection-wide validation controls
   CreateObject(m_btn_validate_name, OBJ_BUTTON, x+10, y+320,
                bw, 28, "VALIDATE SELECTED");
   ObjectSetInteger(m_chart_id, m_btn_validate_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_validate_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_validate_name, OBJPROP_FONTSIZE, 10);
   CreateObject(m_btn_validate_all_name, OBJ_BUTTON, x+20+bw, y+320,
                bw, 28, "VALIDATE ALL");
   ObjectSetInteger(m_chart_id, m_btn_validate_all_name,
                    OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_validate_all_name,
                    OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_validate_all_name,
                    OBJPROP_FONTSIZE, 10);

//--- Reserve the shared result area for individual or batch validation
   ClearValidationInfo();
   ObjectSetInteger(m_chart_id, m_validation_info_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_validation_info_name, OBJPROP_FONTSIZE, 9);

//--- Create controls that show or remove the retained validation drawing
   CreateObject(m_btn_show_name, OBJ_BUTTON, x+10, y+545, bw, 28,
                "SHOW ON CHART");
   ObjectSetInteger(m_chart_id, m_btn_show_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_show_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_show_name, OBJPROP_FONTSIZE, 10);
   CreateObject(m_btn_clear_markers_name, OBJ_BUTTON, x+20+bw, y+545, bw, 28,
                "CLEAR MARKERS");
   ObjectSetInteger(m_chart_id, m_btn_clear_markers_name,
                    OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_clear_markers_name,
                    OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_clear_markers_name,
                    OBJPROP_FONTSIZE, 10);

//--- Add historical discovery below the stored-sample review controls
   CreateObject(m_btn_scan_name, OBJ_BUTTON, x+10, y+580,
                m_width-20, 28, "SCAN REFERENCE MATCHES");
   ObjectSetInteger(m_chart_id, m_btn_scan_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_scan_name,
                    OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_scan_name, OBJPROP_FONTSIZE, 10);
   CreateObject(m_btn_list_up_name, OBJ_BUTTON, x+10, y+615,
                bw, 28, "^  SCROLL UP");
   ObjectSetInteger(m_chart_id, m_btn_list_up_name,
                    OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_list_up_name,
                    OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_list_up_name,
                    OBJPROP_FONTSIZE, 10);
   CreateObject(m_btn_list_down_name, OBJ_BUTTON, x+20+bw, y+615,
                bw, 28, "SCROLL DOWN  v");
   ObjectSetInteger(m_chart_id, m_btn_list_down_name,
                    OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_list_down_name,
                    OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_list_down_name,
                    OBJPROP_FONTSIZE, 10);

//--- Create the close button at the bottom of the panel
   CreateObject(m_btn_close_name, OBJ_BUTTON, x+10, y+770,
                m_width-20, 28, "CLOSE");
   ObjectSetInteger(m_chart_id, m_btn_close_name, OBJPROP_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_close_name, OBJPROP_BORDER_COLOR, clrBlack);
   ObjectSetInteger(m_chart_id, m_btn_close_name, OBJPROP_FONTSIZE, 10);

//--- Synchronize all dynamic labels and redraw the chart
   UpdateUI();
   RefreshSampleList();
   ShowStatus("Ready.", false);
   ChartRedraw(m_chart_id);
   return(true);
  }

//+------------------------------------------------------------------+
//| Destroys all recorder-panel chart objects                        |
//+------------------------------------------------------------------+
void CRecorderPanel::Destroy()
  {
   m_renderer.Clear();
   DeleteObject(m_bg_name);
   DeleteObject(m_title_name);
   DeleteObject(m_pattern_name);
   DeleteObject(m_status_name);
   DeleteObject(m_select_info_name);
   DeleteObject(m_notes_label_name);
   DeleteObject(m_notes_edit_name);
   DeleteObject(m_count_name);
   DeleteObject(m_validation_info_name);
   DeleteObjectsWithPrefix(m_validation_info_name + "_row_");
   DeleteObjectsWithPrefix(m_status_name + "_row_");
   DeleteObjectsWithPrefix(m_select_info_name + "_row_");
   DeleteObject(m_btn_select_name);
   DeleteObject(m_btn_record_name);
   DeleteObject(m_btn_cancel_name);
   DeleteObject(m_btn_view_name);
   DeleteObject(m_btn_validate_name);
   DeleteObject(m_btn_validate_all_name);
   DeleteObject(m_btn_delete_name);
   DeleteObject(m_btn_show_name);
   DeleteObject(m_btn_clear_markers_name);
   DeleteObject(m_btn_scan_name);
   DeleteObject(m_btn_list_up_name);
   DeleteObject(m_btn_list_down_name);
   DeleteObject(m_btn_close_name);
   DeleteObjectsWithPrefix(m_sample_prefix);
   DeleteObjectsWithPrefix(m_detection_prefix);
   ObjectDelete(m_chart_id, m_rect_name);
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Creates one chart object used by the panel                       |
//+------------------------------------------------------------------+
void CRecorderPanel::CreateObject(string name, ENUM_OBJECT type, int x, int y, int w, int h, string text = "")
  {
   if(!ObjectCreate(m_chart_id, name, type, m_subwin, 0, 0))
      return;
   ObjectSetInteger(m_chart_id, name, OBJPROP_XDISTANCE, x);
   ObjectSetInteger(m_chart_id, name, OBJPROP_YDISTANCE, y);
   ObjectSetInteger(m_chart_id, name, OBJPROP_XSIZE, w);
   ObjectSetInteger(m_chart_id, name, OBJPROP_YSIZE, h);
   if(text != "")
      ObjectSetString(m_chart_id, name, OBJPROP_TEXT, text);
   if(type == OBJ_BUTTON)
     {
      ObjectSetInteger(m_chart_id, name, OBJPROP_STATE, false);
      ObjectSetInteger(m_chart_id, name, OBJPROP_BORDER_TYPE, BORDER_FLAT);
      //--- Style sample buttons as transparent clickable text
      if(StringFind(name, m_sample_prefix) == 0)
        {
         //--- Remove both fill and border from sample-list buttons
         ObjectSetInteger(m_chart_id, name, OBJPROP_BGCOLOR, clrNONE);
         ObjectSetInteger(m_chart_id, name, OBJPROP_BORDER_COLOR, clrNONE);
        }
     }
   if(type == OBJ_EDIT)
      ObjectSetInteger(m_chart_id, name, OBJPROP_READONLY, false);
   if(type == OBJ_LABEL)
      ObjectSetInteger(m_chart_id, name, OBJPROP_HIDDEN, false);
  }

//+------------------------------------------------------------------+
//| Sets the text displayed by one chart object                      |
//+------------------------------------------------------------------+
void CRecorderPanel::SetObjectText(string name, string text)
  {
   if(name == m_select_info_name)
     {
      SetTextRows(name, text, 3, m_y+170, clrBlack);
      return;
     }
   if(ObjectExists(name))
      ObjectSetString(m_chart_id, name, OBJPROP_TEXT, text);
  }

//+------------------------------------------------------------------+
//| Returns the text displayed by one chart object                   |
//+------------------------------------------------------------------+
string CRecorderPanel::GetObjectText(string name)
  {
   if(ObjectExists(name))
      return(ObjectGetString(m_chart_id, name, OBJPROP_TEXT));
   return("");
  }

//+------------------------------------------------------------------+
//| Checks whether one chart object exists                           |
//+------------------------------------------------------------------+
bool CRecorderPanel::ObjectExists(string name)
  {
   return(ObjectFind(m_chart_id, name) >= 0);
  }

//+------------------------------------------------------------------+
//| Deletes one chart object                                         |
//+------------------------------------------------------------------+
void CRecorderPanel::DeleteObject(string name)
  {
   if(ObjectExists(name))
      ObjectDelete(m_chart_id, name);
  }

//+------------------------------------------------------------------+
//| Deletes all chart objects with a given prefix                    |
//+------------------------------------------------------------------+
void CRecorderPanel::DeleteObjectsWithPrefix(string prefix)
  {
   string obj_name;
   for(int i = ObjectsTotal(m_chart_id, m_subwin) - 1; i >= 0; i--)
     {
      obj_name = ObjectName(m_chart_id, i, m_subwin);
      if(StringFind(obj_name, prefix) == 0)
         ObjectDelete(m_chart_id, obj_name);
     }
  }

//+------------------------------------------------------------------+
//| Checks whether an object belongs to this panel                   |
//+------------------------------------------------------------------+
bool CRecorderPanel::IsMyObject(string name)
  {
   return((StringFind(name, m_prefix) == 0) || (name == m_rect_name));
  }

//+------------------------------------------------------------------+
//| Handles recorder-panel chart events                              |
//+------------------------------------------------------------------+
void CRecorderPanel::OnChartEvent(const int id, const long &lparam, const double &dparam, const string &sparam)
  {
   if(id == CHARTEVENT_OBJECT_CLICK)
     {
      string name = sparam;
      if(!IsMyObject(name))
         return;

      if(StringFind(name, m_sample_prefix) == 0)
         OnSampleClick(name);
      else
         if(StringFind(name, m_detection_prefix) == 0)
            OnDetectionClick(name);
         else
            if(name == m_btn_select_name)
               OnSelectFormation();
            else
               if(name == m_btn_record_name)
                  OnRecord();
               else
                  if(name == m_btn_cancel_name)
                     OnCancel();
                  else
                     if(name == m_btn_view_name)
                        OnViewSamples();
                     else
                        if(name == m_btn_validate_name)
                           OnValidateSample();
                        else
                           if(name == m_btn_validate_all_name)
                              OnValidateAllSamples();
                           else
                              if(name == m_btn_scan_name)
                                 OnScanHistory();
                              else
                                 if(name == m_btn_list_up_name)
                                    OnScrollList(-1);
                                 else
                                    if(name == m_btn_list_down_name)
                                       OnScrollList(1);
                                    else
                                       if(name == m_btn_show_name)
                                          OnShowOnChart();
                                       else
                                          if(name == m_btn_clear_markers_name)
                                             OnClearMarkers();
                                          else
                                             if(name == m_btn_delete_name)
                                                OnDeleteSample();
                                             else
                                                if(name == m_btn_close_name)
                                                   OnClose();
     }
  }

//+------------------------------------------------------------------+
//| Handles a click on one sample button                             |
//+------------------------------------------------------------------+
void CRecorderPanel::OnSampleClick(string name)
  {
   string text = ObjectGetString(m_chart_id, name, OBJPROP_TEXT);
   string id_str = text;
   StringReplace(id_str, "#", "");
   int space = StringFind(id_str, " ");
   if(space > 0)
      id_str = StringSubstr(id_str, 0, space);
   ulong id = (ulong)StringToInteger(id_str);
   if(id == 0)
      return;

   m_selected_sample_id = id;
   m_selected_detection_index = -1;
   ResetValidationState();
   ShowStatus("Selected sample #" + IntegerToString(id) +
              ". Validate or delete it.", false);

//--- Highlight the selected sample and reset all other sample colors
   string obj_name;
   for(int i = ObjectsTotal(m_chart_id, m_subwin) - 1; i >= 0; i--)
     {
      obj_name = ObjectName(m_chart_id, i, m_subwin);
      if(StringFind(obj_name, m_sample_prefix) == 0)
        {
         if(obj_name == name)
            ObjectSetInteger(m_chart_id, obj_name, OBJPROP_COLOR, clrYellow);
         else
            ObjectSetInteger(m_chart_id, obj_name, OBJPROP_COLOR, clrBlack);
        }
      if(StringFind(obj_name, m_detection_prefix) == 0)
         ObjectSetInteger(m_chart_id, obj_name, OBJPROP_COLOR, clrBlack);
     }
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Handles a click on one reference-guided historical match         |
//+------------------------------------------------------------------+
void CRecorderPanel::OnDetectionClick(string name)
  {
   string index_text = StringSubstr(name, StringLen(m_detection_prefix));
   int index = (int)StringToInteger(index_text);
   if(index < 0 || index >= ArraySize(m_detections))
      return;

   SPatternSample sample;
   SDoubleBottomValidation result;
   string error;
   if(!BuildDoubleBottomDetectionSample(m_scan_history,
                                        m_detections[index],
                                        sample, result, error))
     {
      ShowStatus("Detection review: " + error, true);
      return;
     }

   m_selected_sample_id = 0;
   m_selected_detection_index = index;
   if(result.execution_error)
     {
      ResetValidationState();
      ShowStatus(result.reason, true);
      return;
     }
   m_last_validated_sample = sample;
   m_last_validation_result = result;
   m_has_validation = true;
   m_last_result_is_detection = true;
   ShowValidationResult("Match #" +
                        IntegerToString(m_detections[index].id), result);
   string validation_text = m_validation_text;
   validation_text += "\nSimilarity score: " +
                      DoubleToString(
                         m_detections[index].reference_similarity_score, 1) +
                      "  Best reference: #" +
                      IntegerToString(
                         m_detections[index].best_reference_id);
   SetTextRows(m_validation_info_name, validation_text, 11, m_y+355, clrBlack);
   ShowStatus("Selected match #" +
              IntegerToString(m_detections[index].id) +
              " at " +
              DoubleToString(m_detections[index].reference_similarity_score,
                             1) + " score. Choose SHOW ON CHART.",
              false);

//--- Highlight the selected detection and clear sample highlights
   string obj_name;
   for(int i = ObjectsTotal(m_chart_id, m_subwin) - 1; i >= 0; i--)
     {
      obj_name = ObjectName(m_chart_id, i, m_subwin);
      if(StringFind(obj_name, m_detection_prefix) == 0)
        {
         if(obj_name == name)
            ObjectSetInteger(m_chart_id, obj_name, OBJPROP_COLOR, clrYellow);
         else
            ObjectSetInteger(m_chart_id, obj_name, OBJPROP_COLOR, clrBlack);
        }
      if(StringFind(obj_name, m_sample_prefix) == 0)
         ObjectSetInteger(m_chart_id, obj_name, OBJPROP_COLOR, clrBlack);
     }
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Starts formation selection with a chart rectangle                |
//+------------------------------------------------------------------+
void CRecorderPanel::OnSelectFormation()
  {
   ResetValidationState();
   ClearSelection();
   if(!ObjectCreate(m_chart_id, m_rect_name, OBJ_RECTANGLE, m_subwin, 0, 0))
     {
      ShowStatus("Failed to create selection rectangle.", true);
      return;
     }
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_COLOR, clrDodgerBlue);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_WIDTH, 2);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_STYLE, STYLE_SOLID);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_FILL, false);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_BACK, false);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_SELECTABLE, true);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_SELECTED, true);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_HIDDEN, false);
   datetime t1 = TimeCurrent() - PeriodSeconds() * 30;
   datetime t2 = TimeCurrent();
   double price_high = ChartGetDouble(m_chart_id, CHART_PRICE_MAX);
   double price_low = ChartGetDouble(m_chart_id, CHART_PRICE_MIN);
   ObjectSetDouble(m_chart_id, m_rect_name, OBJPROP_PRICE, 0, price_high);
   ObjectSetDouble(m_chart_id, m_rect_name, OBJPROP_PRICE, 1, price_low);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_TIME, 0, t1);
   ObjectSetInteger(m_chart_id, m_rect_name, OBJPROP_TIME, 1, t2);
   ChartRedraw(m_chart_id);
   m_isSelectionMode = true;
   m_hasPending = false;
   SetObjectText(m_select_info_name, "Drag the blue rectangle to cover the formation.\nThen click RECORD.");
   ShowStatus("Select formation using the rectangle.", false);
   UpdateUI();
  }

//+------------------------------------------------------------------+
//| Captures and stores the selected formation                       |
//+------------------------------------------------------------------+
void CRecorderPanel::OnRecord()
  {
   if(!m_isSelectionMode)
     {
      ShowStatus("Please click SELECT FORMATION first.", true);
      return;
     }
   if(!FindActiveRectangle())
     {
      ShowStatus("Rectangle not found. Please redraw.", true);
      return;
     }
   if(!CaptureCurrentSelection())
     {
      ShowStatus("Failed to capture formation. Check rectangle covers at least 2 candles.", true);
      return;
     }
   m_pendingSample.notes = GetObjectText(m_notes_edit_name);
   ulong new_id = m_library.GetNewID();
   m_pendingSample.id = new_id;
   if(m_library.AddSample(m_pendingSample))
     {
      ShowStatus("Pattern Sample #" + IntegerToString(new_id) +
                 " recorded successfully.", false);
      m_hasPending = false;
      m_isSelectionMode = false;
      ClearSelection();
      UpdateUI();
      RefreshSampleList();
     }
   else
     {
      ShowStatus("Failed to save sample. Check storage folder permissions.", true);
     }
  }

//+------------------------------------------------------------------+
//| Cancels the active formation selection                           |
//+------------------------------------------------------------------+
void CRecorderPanel::OnCancel()
  {
   ClearSelection();
   m_isSelectionMode = false;
   m_hasPending = false;
   SetObjectText(m_select_info_name, "Selection cancelled.");
   ShowStatus("Cancelled.", false);
   UpdateUI();
  }

//+------------------------------------------------------------------+
//| Displays recent samples as clickable text buttons                |
//+------------------------------------------------------------------+
void CRecorderPanel::OnViewSamples()
  {
   DeleteObjectsWithPrefix(m_sample_prefix);
   DeleteObjectsWithPrefix(m_detection_prefix);
   m_selected_detection_index = -1;

   if(m_library == NULL)
      return;
   SPatternSample samples[];
   m_library.GetAllSamples(samples);
   int count = ArraySize(samples);
   if(count == 0)
     {
      m_list_mode = RECORDER_LIST_NONE;
      ShowStatus("No samples recorded yet.", false);
      return;
     }

   m_list_mode = RECORDER_LIST_SAMPLES;
   m_list_start = MathMax(0, count - RECORDER_VISIBLE_LIST_ROWS);
   RefreshSampleButtonList();
   ShowStatus("Samples " + IntegerToString(m_list_start + 1) + "-" +
              IntegerToString(MathMin(count, m_list_start +
                                      RECORDER_VISIBLE_LIST_ROWS)) +
              " of " + IntegerToString(count) +
              ". Use the arrows to scroll.", false);
  }

//+------------------------------------------------------------------+
//| Validates the sample selected in the panel                       |
//+------------------------------------------------------------------+
void CRecorderPanel::OnValidateSample()
  {
   if(m_selected_sample_id == 0)
     {
      ShowStatus("No sample selected. Click a sample in the list first.", true);
      return;
     }

//--- Copy the stored sample without altering its original CSV record
   SPatternSample sample;
   if(!m_library.GetSample(m_selected_sample_id, sample))
     {
      ShowStatus("Selected sample could not be loaded from the library.", true);
      return;
     }

//--- Apply the configured structural rules and display every outcome
   m_renderer.Clear();
   SDoubleBottomValidation result;
   bool structurally_valid = ValidateDoubleBottom(sample,
                             m_validation_settings,
                             result);
   if(result.execution_error)
     {
      ResetValidationState();
      ShowStatus(result.reason, true);
      return;
     }
   m_last_validated_sample = sample;
   m_last_validation_result = result;
   m_has_validation = true;
   m_last_result_is_detection = false;
   ShowValidationResult("Sample #" +
                        IntegerToString(m_selected_sample_id), result);
   string status = DoubleBottomStatusToString(result.status);
   if(structurally_valid)
      ShowStatus("Sample #" + IntegerToString(m_selected_sample_id) +
                 " validation: " + status + ".", false);
   else
      ShowStatus("Sample #" + IntegerToString(m_selected_sample_id) +
                 " validation: INVALID.", true);
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Validates the complete library and exports one summary CSV       |
//+------------------------------------------------------------------+
void CRecorderPanel::OnValidateAllSamples()
  {
//--- Discard the retained subject and require successful chart cleanup
   m_has_validation = false;
   m_last_result_is_detection = false;
   ClearValidationInfo();
   if(!m_renderer.Clear())
     {
      ShowStatus("Review cleanup failed. Retry CLEAR MARKERS.", true);
      return;
     }
   SDoubleBottomBatchSummary summary;
   string error;
   bool saved = ValidateDoubleBottomLibrary(m_library, m_validation_settings,
                summary, error);
   if(summary.validation_complete)
      ShowBatchValidationSummary(summary);
   if(!saved)
     {
      ShowStatus("Batch validation: " + error, true);
      Print("Batch validation: ", error);
      return;
     }
   ShowStatus("Validated " + IntegerToString(summary.total) +
              " samples. Summary CSV saved.", false);
   Print("Batch report: MQL5\\Files\\", summary.report_file);
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Scans completed chart history and exports all accepted pairs     |
//+------------------------------------------------------------------+
void CRecorderPanel::OnScanHistory()
  {
   ResetValidationState();
   if(!m_renderer.Clear())
     {
      ShowStatus("Review cleanup failed. Retry CLEAR MARKERS.", true);
      return;
     }
   m_selected_sample_id = 0;
   m_selected_detection_index = -1;
   m_list_mode = RECORDER_LIST_NONE;
   m_list_start = 0;
   DeleteObjectsWithPrefix(m_sample_prefix);
   DeleteObjectsWithPrefix(m_detection_prefix);

   string error;
   bool saved = ScanDoubleBottomHistory(m_library,
                                        ChartSymbol(m_chart_id),
                                        ChartPeriod(m_chart_id),
                                        m_validation_settings,
                                        m_scan_settings,
                                        m_scan_history,
                                        m_detections,
                                        m_scan_summary, error);
   if(m_scan_summary.bars_scanned > 0)
      ShowScanSummary(m_scan_summary);
   if(!saved)
     {
      m_list_mode = RECORDER_LIST_NONE;
      ShowStatus("Historical scan: " + error, true);
      return;
     }

   m_list_mode = RECORDER_LIST_DETECTIONS;
   m_list_start = MathMax(0, m_scan_summary.detections -
                          RECORDER_VISIBLE_LIST_ROWS);
   RefreshDetectionList();
   ShowStatus("Compared " +
              IntegerToString(m_scan_summary.structural_candidates) +
              " structural candidates with " +
              IntegerToString(m_scan_summary.reference_samples_used) +
              " references. Found " +
              IntegerToString(m_scan_summary.detections) + " match(es).",
              false);
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Scrolls the currently displayed sample or detection list         |
//+------------------------------------------------------------------+
void CRecorderPanel::OnScrollList(const int direction)
  {
   int total = 0;
   if(m_list_mode == RECORDER_LIST_SAMPLES && m_library != NULL)
      total = m_library.GetSampleCount();
   else
      if(m_list_mode == RECORDER_LIST_DETECTIONS)
         total = ArraySize(m_detections);
   if(total == 0)
     {
      ShowStatus("Open the sample list or run a historical scan first.", true);
      return;
     }

   int maximum_start = MathMax(0, total - RECORDER_VISIBLE_LIST_ROWS);
   if(direction < 0 && m_list_start > 0)
      m_list_start--;
   else
      if(direction > 0 && m_list_start < maximum_start)
         m_list_start++;

   if(m_list_mode == RECORDER_LIST_SAMPLES)
      RefreshSampleButtonList();
   else
      RefreshDetectionList();

   string collection = "Samples ";
   if(m_list_mode == RECORDER_LIST_DETECTIONS)
      collection = "Matches ";
   int last_visible = MathMin(total, m_list_start +
                              RECORDER_VISIBLE_LIST_ROWS);
   ShowStatus(collection + IntegerToString(m_list_start + 1) + "-" +
              IntegerToString(last_visible) + " of " +
              IntegerToString(total) + ".", false);
  }

//+------------------------------------------------------------------+
//| Shows the retained validation structure on the source chart      |
//+------------------------------------------------------------------+
void CRecorderPanel::OnShowOnChart()
  {
   if(!m_has_validation)
     {
      ShowStatus("Validate a sample or select a detection first.", true);
      return;
     }
   if(m_last_validation_result.status == DOUBLE_BOTTOM_INVALID)
     {
      m_renderer.Clear();
      ShowStatus("Invalid samples have no structure to draw.", true);
      return;
     }

   string error;
   if(!m_renderer.Draw(m_last_validated_sample,
                       m_last_validation_result, error))
     {
      ShowStatus("Chart review: " + error, true);
      return;
     }
   string subject = "Sample #";
   if(m_last_result_is_detection)
      subject = "Match #";
   ShowStatus(subject + IntegerToString(m_last_validated_sample.id) +
              " displayed on the chart.", false);
  }

//+------------------------------------------------------------------+
//| Removes the current validation annotations from the chart        |
//+------------------------------------------------------------------+
void CRecorderPanel::OnClearMarkers()
  {
   if(m_renderer.Clear())
      ShowStatus("Validation markers cleared.", false);
   else
      ShowStatus("Review cleanup failed. Retry CLEAR MARKERS.", true);
  }

//+------------------------------------------------------------------+
//| Displays validation measurements in the panel                    |
//+------------------------------------------------------------------+
void CRecorderPanel::ShowValidationResult(const string subject,
      const SDoubleBottomValidation &result)
  {
   string status = DoubleBottomStatusToString(result.status);
   string text = subject + "  Status: " + status;
   color text_color = clrRed;

   if(result.status != DOUBLE_BOTTOM_INVALID)
     {
      if(result.status == DOUBLE_BOTTOM_CONFIRMED)
         text += " at #" + IntegerToString(result.breakout_index);
      else
         if(result.status == DOUBLE_BOTTOM_FAILED)
            text += " at #" + IntegerToString(result.failure_index);
      text += "  Structure: " + DoubleToString(result.score, 1);
      text += "\nLows: #" + IntegerToString(result.first_low_index) +
              " and #" + IntegerToString(result.second_low_index) +
              "  Separation: " + IntegerToString(result.separation_bars);
      text += "\nNeckline: #" + IntegerToString(result.neckline_index) +
              " at " + DoubleToString(result.neckline_price, _Digits);
      text += "\nDepth: " + DoubleToString(result.depth_pct, 3) +
              "%  Low difference: " +
              DoubleToString(result.low_difference_pct, 1) + "%";
      text += "\nSymmetry: " + DoubleToString(result.symmetry_pct, 1) +
              "%  Recovery: " + DoubleToString(result.recovery_pct, 1) + "%";
      if(result.status == DOUBLE_BOTTOM_CONFIRMED)
         text_color = clrDarkGreen;
      else
         if(result.status == DOUBLE_BOTTOM_CANDIDATE)
            text_color = clrBlue;
     }
   else
      text += "\n" + result.reason;

   m_validation_text = text;
   SetTextRows(m_validation_info_name, text, 11, m_y+355, text_color);
   ObjectSetInteger(m_chart_id, m_validation_info_name,
                    OBJPROP_COLOR, text_color);
  }

//+------------------------------------------------------------------+
//| Clears the previous validation result                            |
//+------------------------------------------------------------------+
void CRecorderPanel::ClearValidationInfo()
  {
   m_validation_text = "Validation: select a stored sample.";
   SetTextRows(m_validation_info_name, m_validation_text, 11, m_y+355, clrBlack);
  }

//+------------------------------------------------------------------+
//| Displays the collection-wide validation totals                   |
//+------------------------------------------------------------------+
void CRecorderPanel::ShowBatchValidationSummary(
   const SDoubleBottomBatchSummary &summary)
  {
   string text = "Batch: " + IntegerToString(summary.total) +
                 "\nInvalid: " + IntegerToString(summary.invalid_count) +
                 "\nCandidate: " + IntegerToString(summary.candidate_count) +
                 "\nConfirmed: " + IntegerToString(summary.confirmed_count) +
                 "\nFailed: " + IntegerToString(summary.failed_count);
   SetTextRows(m_validation_info_name, text, 11, m_y+355, clrBlack);
  }

//+------------------------------------------------------------------+
//| Displays the totals produced by one historical chart scan        |
//+------------------------------------------------------------------+
void CRecorderPanel::ShowScanSummary(const SDoubleBottomScanSummary &summary)
  {
   string text = "Refs " +
                 IntegerToString(summary.reference_samples_used) + "/" +
                 IntegerToString(summary.reference_samples_total) +
                 "\nS " +
                 IntegerToString(summary.structural_candidates) +
                 "\nM " + IntegerToString(summary.detections) +
                 "\nCand " + IntegerToString(summary.candidate_count) +
                 "\nConf " + IntegerToString(summary.confirmed_count) +
                 "\nFail " + IntegerToString(summary.failed_count);
   if(summary.truncated)
      text += "\nLimited";
   SetTextRows(m_validation_info_name, text, 11, m_y+355, clrBlack);
   ObjectSetInteger(m_chart_id, m_validation_info_name,
                    OBJPROP_COLOR, clrBlack);
  }

//+------------------------------------------------------------------+
//| Displays the current window of stored sample buttons             |
//+------------------------------------------------------------------+
void CRecorderPanel::RefreshSampleButtonList()
  {
   DeleteObjectsWithPrefix(m_sample_prefix);
   DeleteObjectsWithPrefix(m_detection_prefix);
   if(m_library == NULL)
      return;

   SPatternSample samples[];
   m_library.GetAllSamples(samples);
   int count = ArraySize(samples);
   int maximum_start = MathMax(0, count - RECORDER_VISIBLE_LIST_ROWS);
   m_list_start = MathMax(0, MathMin(m_list_start, maximum_start));
   int last = MathMin(count, m_list_start + RECORDER_VISIBLE_LIST_ROWS);
   int x = m_x + 10;
   int y = m_y + 650;
   int w = m_width - 20;
   int h = 20;
   for(int i = m_list_start; i < last; i++)
     {
      string name = m_sample_prefix + IntegerToString(i);
      string timeframe = EnumToString(samples[i].timeframe);
      StringReplace(timeframe, "PERIOD_", "");
      string text = "#" + IntegerToString(samples[i].id) + "  " +
                    samples[i].symbol + " " + timeframe + "  " +
                    IntegerToString(samples[i].bars) + " bars  " +
                    TimeToString(samples[i].start_time, TIME_DATE);
      CreateObject(name, OBJ_BUTTON, x, y, w, h, text);
      ObjectSetInteger(m_chart_id, name, OBJPROP_BGCOLOR, clrNONE);
      ObjectSetInteger(m_chart_id, name, OBJPROP_BORDER_COLOR, clrNONE);
      color text_color = clrBlack;
      if(samples[i].id == m_selected_sample_id)
         text_color = clrYellow;
      ObjectSetInteger(m_chart_id, name, OBJPROP_COLOR, text_color);
      ObjectSetInteger(m_chart_id, name, OBJPROP_FONTSIZE, 9);
      ObjectSetInteger(m_chart_id, name, OBJPROP_BORDER_TYPE, BORDER_FLAT);
      ObjectSetInteger(m_chart_id, name, OBJPROP_STATE, false);
      y += h + 2;
     }
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Displays the current window of reference-guided matches          |
//+------------------------------------------------------------------+
void CRecorderPanel::RefreshDetectionList()
  {
   DeleteObjectsWithPrefix(m_sample_prefix);
   DeleteObjectsWithPrefix(m_detection_prefix);
   int count = ArraySize(m_detections);
   if(count == 0)
     {
      ShowStatus("No structural candidates passed reference similarity.",
                 false);
      return;
     }

   int maximum_start = MathMax(0, count - RECORDER_VISIBLE_LIST_ROWS);
   m_list_start = MathMax(0, MathMin(m_list_start, maximum_start));
   int last = MathMin(count, m_list_start + RECORDER_VISIBLE_LIST_ROWS);
   int x = m_x + 10;
   int y = m_y + 650;
   int w = m_width - 20;
   int h = 20;
   for(int i = m_list_start; i < last; i++)
     {
      SDoubleBottomDetection detection = m_detections[i];
      string name = m_detection_prefix + IntegerToString(i);
      datetime second_low_time =
         m_scan_history.candles[detection.result.second_low_index].time;
      string text = "M#" + IntegerToString(detection.id) + "  " +
                    DoubleToString(detection.reference_similarity_score, 1) +
                    "  Ref#" +
                    IntegerToString(detection.best_reference_id) + "  " +
                    DoubleBottomStatusToString(detection.result.status) + "  " +
                    TimeToString(second_low_time,
                                 TIME_DATE|TIME_MINUTES);
      CreateObject(name, OBJ_BUTTON, x, y, w, h, text);
      ObjectSetInteger(m_chart_id, name, OBJPROP_BGCOLOR, clrNONE);
      ObjectSetInteger(m_chart_id, name, OBJPROP_BORDER_COLOR, clrNONE);
      color text_color = clrBlack;
      if(i == m_selected_detection_index)
         text_color = clrYellow;
      ObjectSetInteger(m_chart_id, name, OBJPROP_COLOR, text_color);
      ObjectSetInteger(m_chart_id, name, OBJPROP_FONTSIZE, 9);
      ObjectSetInteger(m_chart_id, name, OBJPROP_BORDER_TYPE, BORDER_FLAT);
      ObjectSetInteger(m_chart_id, name, OBJPROP_STATE, false);
      y += h + 2;
     }
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Clears retained validation data and its chart annotations        |
//+------------------------------------------------------------------+
void CRecorderPanel::ResetValidationState()
  {
   m_has_validation = false;
   m_last_result_is_detection = false;
   ClearValidationInfo();
   m_renderer.Clear();
  }

//+------------------------------------------------------------------+
//| Deletes the sample selected in the panel                         |
//+------------------------------------------------------------------+
void CRecorderPanel::OnDeleteSample()
  {
   if(m_selected_sample_id == 0)
     {
      ShowStatus("No sample selected. Click a sample in the list first.", true);
      return;
     }
   if(m_library.RemoveSample(m_selected_sample_id))
     {
      ShowStatus("Sample #" + IntegerToString(m_selected_sample_id) + " deleted.", false);
      m_selected_sample_id = 0;
      ClearValidationInfo();
      RefreshSampleList();
      //--- Refresh the visible list after deletion
      OnViewSamples();
     }
   else
     {
      ShowStatus("Failed to delete sample #" + IntegerToString(m_selected_sample_id), true);
     }
  }

//+------------------------------------------------------------------+
//| Closes the recorder panel and clears its selection               |
//+------------------------------------------------------------------+
void CRecorderPanel::OnClose()
  {
   ClearSelection();
   Destroy();
  }

//+------------------------------------------------------------------+
//| Clears the selection rectangle                                   |
//+------------------------------------------------------------------+
void CRecorderPanel::ClearSelection()
  {
   ObjectDelete(m_chart_id, m_rect_name);
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Finds the active selection rectangle                             |
//+------------------------------------------------------------------+
bool CRecorderPanel::FindActiveRectangle()
  {
   return(ObjectFind(m_chart_id, m_rect_name) >= 0);
  }

//+------------------------------------------------------------------+
//| Captures the current rectangle selection                         |
//+------------------------------------------------------------------+
bool CRecorderPanel::CaptureCurrentSelection()
  {
   string error;
   bool result = ExtractFromRectangle(Symbol(), Period(), m_rect_name, m_pendingSample, error);
   if(!result)
     {
      ShowStatus("Extraction error: " + error, true);
      return(false);
     }
   m_hasPending = true;
   ShowPendingInfo();
   return(true);
  }

//+------------------------------------------------------------------+
//| Shows information about the pending selection                    |
//+------------------------------------------------------------------+
void CRecorderPanel::ShowPendingInfo()
  {
   if(!m_hasPending)
      return;
   string info = "Selected Formation\n";
   info += "Start: " + TimeToString(m_pendingSample.start_time) + "\n";
   info += "End:   " + TimeToString(m_pendingSample.end_time) + "\n";
   info += "Bars:  " + IntegerToString(m_pendingSample.bars);
   SetObjectText(m_select_info_name, info);
  }

//+------------------------------------------------------------------+
//| Updates controls for the current selection state                 |
//+------------------------------------------------------------------+
void CRecorderPanel::UpdateUI()
  {
   if(m_isSelectionMode)
     {
      SetObjectText(m_btn_record_name, "RECORD");
      SetObjectText(m_btn_cancel_name, "CANCEL");
     }
   else
     {
      SetObjectText(m_btn_record_name, "RECORD (inactive)");
      SetObjectText(m_btn_cancel_name, "CANCEL");
     }
  }

//+------------------------------------------------------------------+
//| Refreshes the sample count and resets derived panel state        |
//+------------------------------------------------------------------+
void CRecorderPanel::RefreshSampleList()
  {
   if(m_library == NULL)
      return;
   SPatternSample samples[];
   m_library.GetAllSamples(samples);
   int count = ArraySize(samples);
   SetObjectText(m_count_name, "Recorded Samples: " + IntegerToString(count));
   m_selected_sample_id = 0;
   m_selected_detection_index = -1;
   m_list_mode = RECORDER_LIST_NONE;
   m_list_start = 0;
   ResetValidationState();
   DeleteObjectsWithPrefix(m_sample_prefix);
   DeleteObjectsWithPrefix(m_detection_prefix);
   ChartRedraw(m_chart_id);
  }

//+------------------------------------------------------------------+
//| Shows a recorder-panel status message                            |
//+------------------------------------------------------------------+
void CRecorderPanel::ShowStatus(string msg, bool is_error)
  {
   SetTextRows(m_status_name, msg, 2, m_y+65,
               is_error ? clrRed : clrDarkGreen);
   ChartRedraw(m_chart_id);
  }
//+------------------------------------------------------------------+
//+------------------------------------------------------------------+
//| Displays wrapped text with one chart label per row               |
//+------------------------------------------------------------------+
void CRecorderPanel::SetTextRows(string name, string text, int rows,
                                 int y, color text_color)
  {
//--- Hide any former single-label text
   DeleteObject(name);
   string remaining = text;
   StringReplace(remaining, "\r", "");
   for(int row = 0; row < rows; row++)
     {
      //--- Honour explicit newlines and wrap long lines at spaces
      int cut = StringFind(remaining, "\n");
      if(cut < 0)
         cut = StringLen(remaining);
      bool newline = (cut < StringLen(remaining));
      if(cut > 44)
        {
         cut = 44;
         newline = false;
         for(int j = 44; j > 0; j--)
           {
            if(StringSubstr(remaining, j, 1) == " ")
              {
               cut = j;
               break;
              }
           }
        }
      string line = StringSubstr(remaining, 0, cut);
      remaining = StringSubstr(remaining, cut + (newline ? 1 : 0));
      StringTrimLeft(remaining);
      string object_name = name + "_row_" + IntegerToString(row);
      if(line == "")
        {
         DeleteObject(object_name);
         continue;
        }
      CreateObject(object_name, OBJ_LABEL, m_x+10, y+row*17,
                   m_width-20, 17, line);
      ObjectSetString(m_chart_id, object_name, OBJPROP_TEXT, line);
      ObjectSetInteger(m_chart_id, object_name, OBJPROP_FONTSIZE, 9);
      ObjectSetInteger(m_chart_id, object_name, OBJPROP_COLOR, text_color);
     }
  }
//+------------------------------------------------------------------+