//+------------------------------------------------------------------+
//|                                             EA Configuration.mqh |
//| EA decides: Everything here                                      |
//+------------------------------------------------------------------+
#ifndef __EACONFIGURATION_MQH__
#define __EACONFIGURATION_MQH__
 //Indclude Collection
  #include <Working Lib\Collections\AccountsCollection.mqh>   // the equity of the status bar 
  #include <Working Lib\Collections\SymbolsCollection.mqh>  
  #include <Working Lib\Collections\IndicatorsCollection.mqh>
  #include <Working Lib\Collections\BarTimeSeriesCollection.mqh>   // what was found on a candle
  #include <Working Lib\Collections\SignalsCollection.mqh>
  #include <Working Lib\Collections\StrategyCollection.mqh>
  #include <Working Lib\Collections\HistoryCollection.mqh>   // the history of the terminal: the tables of the Trade Manage window
  #include <Working Lib\Collections\MarketCollection.mqh>    // the positions: their numbers on the caption
  #include <Working Lib\Collections\TradeEventsCollection.mqh>
  #include <Working Lib\Collections\GraphElementsCollection.mqh>   // the markers: the popup lights the box of its candle
  #include <Working Lib\Collections\BarMarkerCollection.mqh>   // the rows of a candle on RAM: the popup reads them
 //Include Manager
  #include <Working Lib\Collections\Settings\IndicatorTemplateManager.mqh>
  #include <Working Lib\Collections\Settings\BarInformationManager.mqh>
  #include <Working Lib\Collections\Settings\StrategyManager.mqh>
  #include <Working Lib\Collections\Settings\SyncManager.mqh>
  #include <Working Lib\Collections\Settings\SymbolTFManager.mqh>
  
  #include <Working Lib\Trading\TradingControl.mqh>          // the changes of the SL / TP of a position: the Order detail window
 //Include Lib Service
  #include <Working Lib\Services\Keys.mqh>   // 2026-11-29: Tab held opens the Trading information window (CKeys::KeyTabState)
  #include <Working Lib\Services\DELib\DatabaseService.mqh>
  #include <Working Lib\Services\DELib\PythonBridge.mqh>  
 // For GUI controls
  #include <Working Lib\Entities\Controls\Window.mqh>
  #include <Working Lib\Entities\Controls\StatusBar.mqh>
  #include <Working Lib\Entities\Controls\Menu\MenuBar.mqh>
  #include <Working Lib\Entities\Controls\ComboBox.mqh>
  #include <Working Lib\Entities\Controls\Button.mqh>
  #include <Working Lib\Entities\Controls\Frame.mqh>
  #include <Working Lib\Entities\Controls\Sections.mqh>
  #include <Working Lib\Entities\Controls\TextEdit.mqh>
  #include <Working Lib\Entities\Controls\ButtonsGroup.mqh>
  #include <Working Lib\Entities\Controls\Tabs.mqh>
  #include <Working Lib\Entities\Controls\TreeView.mqh>
  #include <Working Lib\Entities\Controls\Table\Table.mqh>
  #include <Working Lib\Entities\Controls\Menu\ContextMenu.mqh>
  #include <Working Lib\Entities\Controls\Tooltip.mqh>  
  #include <Working Lib\Entities\Graph\Composite\BarMarker.mqh>
  #include <Working Lib\Entities\Graph\Composite\TradeSetupBox.mqh>   // the box of a basket (Manage of the By Basket tab)  
 //Setting folder and file
  #define EA_LAYOUT_FOLDER       (::MQLInfoString(MQL_PROGRAM_NAME)+"\\Layout")   // the columns the user chose for each table of the panel (a file for each)
  #define EA_DEBUG_FOLDER        (::MQLInfoString(MQL_PROGRAM_NAME)+"\\Debug")    // MY DEBUG: where the EA writes the step it is in (Breadcrumb); the same folder Python writes (libdb.debug_path: MQL5\Files\<program>\Debug)
  #define EA_FILE_FOLDER         (::MQLInfoString(MQL_PROGRAM_NAME)+"\\File")     // the File channel (CommunicationNote.md): its only file is EA_Writes.flag, the EA's turn to write; the EA gives this folder to CDatabaseService
 //Seting for timer
  #define EA_TIMER_MS            (16)
  #define EA_SERIES_REFRESH_MS   (250)   // OnTimer: the series of the symbols other than the chart's are read again at this pace (the chart's follow its ticks)
  #define EA_TRADE_REFRESH_MS    (250)   // the history, the orders and the events are looked at and written at this pace: a write that is refused (Python writes) waits for the next beat, the EA never waits for it
 // Setting for calculation  
  #define EA_HISTORY_WATCH_MS    (5000)  // after a trade the history of the terminal is looked at for this long (it lists the new order and deal a moment later)   
 // Color 
  #define BAR_MARKER_BUY_COLOR   (clrDodgerBlue)   // CBarMarker: the badge of a Buy
  #define BAR_MARKER_SELL_COLOR  (clrRed)          // and of a Sell
 //Implementation Risk Management
  input group "General"
  input int                  inpMagicNumber = 12345;  // EA Magic Number
 //+------------------------------------------------------------------+
 //| MY DEBUG: the step the EA is in is written to a file, over the     |
 //| one before: after an abnormal termination it is the last one done  |
 //+------------------------------------------------------------------+
  void Breadcrumb(const string step)
   {
    static string debug_step="";   // MY DEBUG: a step that held the thread of the EA for half a second or more is told
    static ulong  debug_ms=0;
    ulong debug_now=::GetTickCount64();
    if(debug_step!="" && debug_step!="OnTimer: done" && debug_now-debug_ms>=500)
       ::Print("MY DEBUG    Breadcrumb: from \"",debug_step,"\" to \"",step,"\" took ",debug_now-debug_ms," ms");
    debug_step=step;
    debug_ms=debug_now;
    ::FolderCreate(EA_DEBUG_FOLDER);
    int handle=::FileOpen(EA_DEBUG_FOLDER+"\\Breadcrumb.txt",FILE_WRITE|FILE_TXT|FILE_ANSI|FILE_SHARE_READ);
    if(handle==INVALID_HANDLE)
       return;
    ::FileWriteString(handle,::TimeToString(::TimeLocal(),TIME_SECONDS)+" "+step);
    ::FileClose(handle);
   }
#endif // __EACONFIGURATION_MQH__
