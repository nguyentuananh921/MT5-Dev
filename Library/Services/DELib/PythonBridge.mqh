//+------------------------------------------------------------------+
//|                                                 PythonBridge.mqh |
//| TCP-Socket bridge between CPythonBridge and server.py.           |
//| CDatabaseService provides SQLite access for process state and    |
//| bridge settings; the socket carries watched pairs, milestones,   |
//| forecasts, and calculated rows to the EA-owned RAM collections.  |
//| CRUD table Setting_PythonBridge in Common Database               |
//+------------------------------------------------------------------+
#ifndef __PYTHONBRIDGE_MQH__
#define __PYTHONBRIDGE_MQH__
 #define EA_PYTHON_WRITE_ROWS   (5000) 
 //Include library
  #include "..\..\Entities\Bases\BaseObj.mqh" 
  #include "DatabaseService.mqh"
  #include "..\..\Entities\Defines\EventDefines.mqh"
  #include "..\..\Entities\Defines\BarDefines.mqh" 
  #include "..\..\Collections\KronosForecastCollection.mqh"
  #include "..\..\Collections\Settings\SymbolTFManager.mqh"
  #include "..\..\Collections\SignalsCollection.mqh"      // V5: the rows of Python go to it and to CBarTimeSeriesCollection
  #include "..\..\Collections\StrategyCollection.mqh"     // V5: the entries and exits of the strategies  
 #import "kernel32.dll"
  uint WinExec(uchar &command[],int show);
  long OpenProcess(uint access,int inherit,uint pid);
  int  GetExitCodeProcess(long handle,uint &code);
  int  CloseHandle(long handle);
 #import
 #define PYTHON_EXE                 "python"
 #define PYTHON_SCRIPT              "D:\\MT5-Dev\\Library\\Python\\main.py"
 #define PYTHON_WEB_FOLDER          "D:\\MT5-Dev\\EA\\Web\\dist"            // Since V5: the web View built (npm run build), server.py serves it
 #define PYTHON_HOST                "127.0.0.1"   // V5 (as V3): the socket of server.py the EA connects to
 #define PYTHON_PORT                (8765)        // one port for the EA and the web View: server.py tells them apart by the first bytes
 #define PYTHON_CONNECT_TIMEOUT_MS  (100)         // V3
 #define PYTHON_RETRY_MS            (500)         // V3: no connection, tried again this much later (server.py starts with Python, a while after the EA)
 #define PYTHON_STARTUP_RETRY_MS    (5000)        // 2026-12-04: while server.py starts, tried this often (each try blocks the EA up to PYTHON_CONNECT_TIMEOUT_MS)
#define PYTHON_STARTUP_MS          (120000)      // after Launch, server.py may not listen yet (69 s seen): no port is no news until then
 #define SEND_RETRY_MS              (300)         // V3: a message that does not go at once is sent again for this long at most
 enum ENUM_PYTHON_STATE   // V3
  {
   PYTHON_STATE_DISCONNECTED,
   PYTHON_STATE_READY
  };
 #define PYTHON_ALIVE_MS            (10000)   // Python is running when it wrote in the table this long ago at most (Python reads it: alive_ms)
 #define PYTHON_HUNG_MS             (120000)  // a Python whose process runs but wrote nothing for this long is hung (its watchdog ends it at 90 s): before that it is busy, not gone (Python reads it: hung_ms)
 #define PYTHON_PROCESS_QUERY       (0x1000)  // PROCESS_QUERY_LIMITED_INFORMATION
 #define PYTHON_STILL_ACTIVE        (259)     // the exit code of a process that has not ended
 #define PYTHON_RELAUNCH_BLOCK_MS   (30000)   // after a launch the next one waits this long: Python needs time to start and to write
 #define PYTHON_CHECK_MS            (5000)    // how often the EA looks at the table
 #define PYTHON_WINDOW_SHOW         (7)       // SW_SHOWMINNOACTIVE: its console is on the taskbar, minimized, and does not take the focus
 #define PYTHON_HISTORY_YEARS       (3)       // New 2026-11-28: the History workers go back this many years, not to the first bar (32 GB, WorkingOnRamSaveToDB.md). Written once (history_years): the user edits it in the DB
 //--- 2026-11-30 (UpdatePython.md, Bỏ kênh File; were files next to the database): the milestones of Python come as lines milestone|<name> (libdb.MILESTONES), their
 //--- rows milestone_<name> of Setting_PythonBridge (the time, 0: not yet) are read once when the socket connects (an EA loaded again while Python runs). In the order of Current:
 #define PYTHON_MILESTONE_CURRENT_START     "current_start"      // it started
 #define PYTHON_MILESTONE_CURRENT_CHART     "current_chart"      // the first chunk of the chart pair is in the database
 #define PYTHON_MILESTONE_CURRENT_SYMBOLTF  "current_symboltf"   // and the first chunk of every pair of Setting_SymbolTF
 #define PYTHON_MILESTONE_CURRENT_DONE      "current_done"       // the newest bars of every pair are there, it ends
 #define PYTHON_MILESTONE_HISTORY_DONE      "history_done"       // every worker of the history is asleep
 //--- The other way: jobs|<event id> <sparam> on the socket (the parent of Python listens): a template or a pair came or went, a strategy or a slot changed
#ifndef CPYTHONBRIDGE_MQH_DECLARATION
#define CPYTHONBRIDGE_MQH_DECLARATION
 //+------------------------------------------------------------------+
 //| Starts Python when it is not running                             |
 //+------------------------------------------------------------------+
 //--- A line of Setting_PythonBridge, as CDatabaseService::Read binds it (the order of the SELECT)
 struct SPythonBridgeRow
  {
   string name;
   long   value;
  };
 class CPythonBridge : public CBaseObj
  {
   private:
    CDatabaseService *m_CDatabaseService;    // The EA holds it
    ulong             m_launch_ms;           // when Python was launched last (0 = never)
    ulong             m_check_ms;            // when the table was read last
    bool              m_symboltf_told;       // PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE was sent for the run of Current (its file stays while Python runs: an EA loaded again finds it)
   //--- V5 (V3): the socket of server.py, the lines it pushes (the forecasts of Kronos)
    CKronosForecastCollection *m_KronosForecastCollection;   // The EA holds it: the lines of the forecast of the chart pair go to it
    int               m_socket;
    long              m_port;                // socket_port of Setting_PythonBridge, read once in OnInit (0: not read)
    string            m_rx;                 // what was read and is not a whole line yet
    ENUM_PYTHON_STATE m_state;
    ulong             m_last_try_ms;
    int               m_connect_error;
    CSymbolTFManager *m_SymbolTFManager;     // The EA holds it: the pairs of Setting_SymbolTF, told to server.py with the chart pair; the names of the table timeframes
    string            m_chart_pair;          // <symbol>|<tf> of the chart: the forecast drawn is of this pair
    CBarTimeSeriesCollection *m_BarTimeSeriesCollection;   // The EA holds it: the rows BarTimeSeriesCollection|... go to it
    CSignalsCollection *m_SignalsCollection;   // The EA holds it: the rows SignalsCollection|... go to it
    CStrategyCollection *m_StrategyCollection; // The EA holds it: the rows StrategyCollection|... go to it
   //--- 2026-11-30: the test "the EA tells Python each tick" (tick|... -> tick_done|..., the round trip) is gone: Python runs on its own (UpdatePython.md),
   //--- its tick workers ask the terminal (NewTick); the EA only reads what Python pushes
    bool              TryConnect(void);
    bool              Send(const string text);
    void              SendWatch(void);
    void              Poll(void);
    void              Stop(void);
    void              StoreForecast(const string line);
   //--- V5: a row Python calculated (BarTimeSeriesCollection|..., SignalsCollection|...) goes to the collection of its table, which sets it in RAM and tells it
    void              StoreRow(const string line);
   //--- MY DEBUG 2026-11-30 (newCommunication.md, Độ trễ: the three causes together): a new row of StrategyCollection from Python: the server time of the newest tick of
   //--- its symbol minus the close of its bar = the poll of Python + its calculation + the hop to the EA and the read here. Told every 30 s
    ulong             m_received_since_ms;
    int               m_received_count;
    double            m_received_ms,m_received_max_ms;
    void              MeasureReceived(const string symbol,const datetime bar_time,const ENUM_TIMEFRAMES timeframe);
    bool              CreateTable(void);
    void              Launch(void);
   //--- The place of Python in the table (the lines pid and alive_at): the process id of the Python (the parent) and the time of its mark
    bool              Row(long &pid,long &alive_at) const;
   //--- 2026-11-30: one read of the table (was IsAlive, then IsBusy: two reads). Python runs: its mark is fresh (PYTHON_ALIVE_MS), or older but its process still runs and
   //--- is not hung (PYTHON_HUNG_MS): busy (the history is loading), not gone, and a new one is not started. Read only when the socket of server.py is not connected
    bool              IsRunning(void) const;
   //--- 2026-12-04: Python is live when its socket to server.py is connected (PYTHON_STATE_READY): the EA then takes the strategy rows from it
   //--- 2026-11-30 (was a file next to the database): a milestone of Python (milestone|<name> on the socket): told in the journal, its event goes to the Bus
    void              OnMilestone(const string name);
   //--- the rows milestone_<name> of Setting_PythonBridge, read once when the socket connects (WorkingOnRamSaveToDB.md: a read at the start): what Python reached before
    void              ReadMilestones(void);
   //--- the port of server.py: socket_port of Setting_PythonBridge (the Database is the source of truth; Python reads the same row)
                      bool ReadPort(long &port) const;
   public:
   //--- 2026-12-04: Python is live when its socket to server.py is connected: the EA then takes the strategy rows from it
    bool              IsLive(void) const { return this.m_state==PYTHON_STATE_READY; }
                      CPythonBridge(void) : m_CDatabaseService(NULL),m_launch_ms(0),m_check_ms(0),m_symboltf_told(false),m_KronosForecastCollection(NULL),
                                            m_socket(INVALID_HANDLE),m_port(0),m_rx(""),m_state(PYTHON_STATE_DISCONNECTED),m_last_try_ms(0),m_connect_error(0),m_SymbolTFManager(NULL),m_chart_pair(""),
                                            m_BarTimeSeriesCollection(NULL),m_SignalsCollection(NULL),m_StrategyCollection(NULL),
                                            m_received_since_ms(0),m_received_count(0),m_received_ms(0),m_received_max_ms(0) { }
   void              SetDatabaseService(CDatabaseService *databaseService) { this.m_CDatabaseService=databaseService; }
   void              SetKronosForecastCollection(CKronosForecastCollection *collection) { this.m_KronosForecastCollection=collection; }
   void              SetSymbolTFManager(CSymbolTFManager *manager)                     { this.m_SymbolTFManager=manager;          }
   void              SetBarTimeSeriesCollection(CBarTimeSeriesCollection *collection)  { this.m_BarTimeSeriesCollection=collection; }
   void              SetSignalsCollection(CSignalsCollection *collection)              { this.m_SignalsCollection=collection;     }
   void              SetStrategyCollection(CStrategyCollection *collection)            { this.m_StrategyCollection=collection;    }
                     ~CPythonBridge(void) {}
   //--- Lifecycle: opens the database, makes the table Setting_PythonBridge when it is not there, starts Python when it is not running
    bool              OnInitEvent(void);
   //--- The EA is closed (it removes itself, the user removes it, the chart or the terminal closes, another account is activated): the place is cleared, the Python of the
   //--- table sees it gone and stops with its workers. A chart change, a new compile, a change of the parameters or of the template keeps it: the history is loaded once
    void              OnDeinitEvent(const int reason);
   //--- The rhythm of the EA: Python that stopped is started again; the socket of server.py is read (connected first when it is not)
    void              OnTimerEvent(void);
   //--- A template or a pair came or went, a strategy or a slot changed (the events of the managers): Python is told (jobs|... on the socket), the calculation is its job
    void              OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam);
   //--- 2026-11-30 (newCommunication.md, test): the socket of server.py is read at the end of every callback of the EA (DispatchBusEvents): what Python
   //--- pushed goes to RAM, its Object fires its event, taken in the same drain
    void              OnEvent(void);
  };
#endif // CPYTHONBRIDGE_MQH_DECLARATION
#ifndef CPYTHONBRIDGE_MQH_IMPLEMENTATION
#define CPYTHONBRIDGE_MQH_IMPLEMENTATION
 //+------------------------------------------------------------------+
 //| Setting_PythonBridge: three columns, name, value and comment (what |
 //| the value means). 'pid' (the parent Python that holds the place,  |
 //| 0 = nobody) and 'alive_at' (the time of its mark, UTC milliseconds)|
 //| are written by Python, the EA clears them when it is closed. The   |
 //| other lines are what the EA decides (its Configuration): the EA    |
 //| writes them here, in OnInit, and Python reads them; no copy of     |
 //| them is kept in Python and no one is sent on its command line      |
 //+------------------------------------------------------------------+
 bool CPythonBridge::CreateTable(void)
  {
   const string place="('pid', 0, 'Process id of the parent Python that holds the place (0 = nobody). Python writes it, the EA clears it when it is closed'), "
                      "('alive_at', 0, 'Time of the last mark of life of that Python, UTC milliseconds. Python writes it once a second, the EA clears it when it is closed'), "
                      "('current_tick_done', '', 'CurrentPythonTickWorker: how far it calculated (strategy symbol: from .. to of its last step). Python updates it, view only (Setting_Sync keeps the marks)'), "
                      "('history_tick_done', '', 'HistoryPythonTickWorker: how far back it calculated (strategy symbol: from .. to of its last step). Python updates it, view only (Setting_Sync keeps the marks)')";
   //--- New 2026-11-28: the lines the user edits in the DB: written when they are not there, their value never reset here
   const string user="('history_years', '"+(string)PYTHON_HISTORY_YEARS+"', 'The History workers of Python go back this many years (0: to the first bar). Edit it here (PYTHON_HISTORY_YEARS is only the first value)'), "
                     "('history_on', '1', '1: the History workers of Python run. 0: they are stopped (a rule is being fixed: no history judged with it). Edit it here')";
   const string settings="('write_rows', '"+(string)EA_PYTHON_WRITE_ROWS+"', 'Results a worker gathers before it stands in the line to write, and the rows of one turn (EA_PYTHON_WRITE_ROWS)'), "
                      // "('store_bars', '"+(string)(int)EA_STORE_BARS+"', '1: the bars of the terminal are copied into BarSeriesDE. 0: none is kept, they are taken from the terminal when they are judged (EA_STORE_BARS)'), "   // Removed in V5
                         "('alive_ms', '"+(string)PYTHON_ALIVE_MS+"', 'Python is running when its mark of life is not older than this, milliseconds (PYTHON_ALIVE_MS)'), "
                         "('hung_ms', '"+(string)PYTHON_HUNG_MS+"', 'A Python whose process runs but wrote nothing for this long, milliseconds, is hung and is ended; before it is only busy (PYTHON_HUNG_MS)'), "
                         "('write_queue', '"+this.m_CDatabaseService.QuoteSQLText(DATABASE_SERVICE_WRITE_QUEUE)+"', 'Name of the Windows mutex the workers of Python stand in to write (DATABASE_SERVICE_WRITE_QUEUE)'), "
                         "('write_flag', '"+this.m_CDatabaseService.QuoteSQLText(this.m_CDatabaseService.GetWriteFlagFile())+"', 'The file of the File channel that tells the workers of Python that the EA is next, under MQL5\\Files (CDatabaseService::GetWriteFlagFile)'), "
                         "('account_key', '"+this.m_CDatabaseService.QuoteSQLText(this.m_CDatabaseService.GetAccountKey())+"', 'The account of the EA (CDatabaseService::GetAccountKey)'), "
                         "('file_account', '"+this.m_CDatabaseService.QuoteSQLText(this.m_CDatabaseService.GetDatabaseFile("Account"))+"', 'The file of the account, under MQL5\\Files (CDatabaseService::GetDatabaseFile)'), "
                         "('chart_symbol', '"+this.m_CDatabaseService.QuoteSQLText(::Symbol())+"', 'Symbol of the chart the EA is on (the Current Python worker calculates its pair first)'), "
                         "('chart_tf', '"+(string)(int)::Period()+"', 'TF (tf_enum) of the chart the EA is on'), "
                         "('signal_buy', '"+(string)(int)SIGNAL_DIRECTION_BUY+"', 'signal_direction of a BUY row (SIGNAL_DIRECTION_BUY)'), "
                         "('signal_sell', '"+(string)(int)SIGNAL_DIRECTION_SELL+"', 'signal_direction of a SELL row (SIGNAL_DIRECTION_SELL)'), "
                         "('signal_none', '"+(string)(int)SIGNAL_DIRECTION_NONE+"', 'signal_direction of no side (SIGNAL_DIRECTION_NONE)'), "
                         "('object_python', '"+(string)(int)OBJECT_DE_TYPE_PYTHON+"', 'Setting_Sync.sync_by of Python (OBJECT_DE_TYPE_PYTHON)'), "
                         "('collection_series', '"+(string)(int)COLLECTION_SERIES_ID+"', 'Setting_Sync.sync_object of BarTimeSeriesCollection (COLLECTION_SERIES_ID)'), "
                         "('collection_signals', '"+(string)(int)COLLECTION_SIGNALS_ID+"', 'Setting_Sync.sync_object of SignalsCollection (COLLECTION_SIGNALS_ID)'), "
                         "('collection_strategy', '"+(string)(int)COLLECTION_STRATEGY_ID+"', 'Setting_Sync.sync_object of StrategyCollection (COLLECTION_STRATEGY_ID)'), "
                         "('bar_side_shift', '"+(string)BAR_INFORMATION_SIDE_SHIFT+"', 'BarTimeSeriesCollection: the Sell bit of a type is its bit (Setting_BarInformation.bit) + this (BAR_INFORMATION_SIDE_SHIFT)'), "
                         "('swing_price_basis_wick','"+(string)(int)SWING_PRICE_BASIS_WICK+"', 'price_basis of High / Low (SWING_PRICE_BASIS_WICK)'), "
                         "('structure_lookback', '"+(string)STRUCTURE_LOOKBACK+"', 'BOS / CHoCH: bars back the swing before the broken one may be (STRUCTURE_LOOKBACK)'), "
                         "('web_folder', '"+this.m_CDatabaseService.QuoteSQLText(PYTHON_WEB_FOLDER)+"', 'The web View built, served by server.py at / (PYTHON_WEB_FOLDER)'), "
                         "('socket_port', '"+(string)PYTHON_PORT+"', 'The one port of server.py, on PYTHON_HOST: the EA (lines) and the web View (HTTP, WebSocket) (PYTHON_PORT)')";
   // New Since V4 after implemenation CDatabaseService
   if(!this.m_CDatabaseService.Create("Common","CREATE TABLE IF NOT EXISTS Setting_PythonBridge (name TEXT NOT NULL PRIMARY KEY, value NOT NULL, comment TEXT NOT NULL DEFAULT '') WITHOUT ROWID") ||
      !this.m_CDatabaseService.Create("Common","INSERT INTO Setting_PythonBridge (name, value, comment) VALUES "+place+" ON CONFLICT(name) DO UPDATE SET comment = excluded.comment") ||   // the place of Python is never reset here
      !this.m_CDatabaseService.Create("Common","INSERT INTO Setting_PythonBridge (name, value, comment) VALUES "+user+" ON CONFLICT(name) DO UPDATE SET comment = excluded.comment") ||    // nor what the user edits
      !this.m_CDatabaseService.Create("Common","INSERT INTO Setting_PythonBridge (name, value, comment) VALUES "+settings+" ON CONFLICT(name) DO UPDATE SET value = excluded.value, comment = excluded.comment"))
     {
      ::Print(__FUNCTION__," > the table Setting_PythonBridge is not made");
      return false;
     }
   return true;
  }
 bool CPythonBridge::OnInitEvent(void)
  {
   // New In V4 after implemenation CDatabaseService
   if(this.m_CDatabaseService==NULL)
     {
      ::Print(__FUNCTION__," > DatabaseService is not set");
      return false;
     }
   if(this.m_first_start)   // a chart change writes nothing
     {
      if(!this.CreateTable())
         return false;
      this.m_first_start=false;
     }
   this.ReadPort(this.m_port);   // the Database is the source of truth: read at OnInit (Working on RAM Rule), not at each connect
   if(this.m_state!=PYTHON_STATE_READY && !this.IsRunning())   // a chart change keeps the socket: Python runs
      this.Launch();   // what an earlier Python reported (rows milestone_<name>) is cleared by the new one at its start (libdb.history_done_clear)
   if(this.m_state==PYTHON_STATE_READY)
      this.SendWatch();   // a chart change keeps the socket: server.py is told the new pair, its forecast comes at once
   return true;
  }
 void CPythonBridge::OnDeinitEvent(const int reason)
  {
   //--- The EA starts again at once on the same chart: Python keeps running. Every other reason ends it: the EA removes itself (ExpertRemove of the close button of the
   //--- panel: REASON_PROGRAM), the user removes it, the chart or the terminal closes, or another account is activated (the EA starts again and starts the one of the new account)
   if(reason==REASON_RECOMPILE || reason==REASON_CHARTCHANGE || reason==REASON_PARAMETERS || reason==REASON_TEMPLATE || this.m_CDatabaseService==NULL)
      return;
   this.Stop();
   // New In V4 after implemenation CDatabaseService
   for(int attempt=0;attempt<3;attempt++)
     {
      if(this.m_CDatabaseService.Update("Common","UPDATE Setting_PythonBridge SET value = 0 WHERE name IN ('pid', 'alive_at')"))
         return;
      ::Sleep(200);
     }
  }
 bool CPythonBridge::Row(long &pid,long &alive_at) const
  {
   pid=0;
   alive_at=0;
   // New In V4 after implemenation CDatabaseService
   if(this.m_CDatabaseService==NULL)
      return false;
   SPythonBridgeRow rows[];
   if(!this.m_CDatabaseService.Read("Common","SELECT name, value FROM Setting_PythonBridge WHERE name IN ('pid', 'alive_at')",rows))
      return false;
   bool found=false;
   for(int i=0;i<::ArraySize(rows);i++)
     {
      if(rows[i].name=="pid")
        {
         pid=rows[i].value;
         found=true;
        }
      else
         alive_at=rows[i].value;
     }
   return found;
  }
 //+------------------------------------------------------------------+
 //| 2026-11-30 (was IsAlive + IsBusy, two reads): the row read once.  |
 //| Its mark is fresh: runs. Older than PYTHON_HUNG_MS, or no process:|
 //| gone or hung. Between: runs when the process of the row runs      |
 //+------------------------------------------------------------------+
 bool CPythonBridge::IsRunning(void) const
  {
   long pid,alive_at;
   if(!this.Row(pid,alive_at) || alive_at<=0)
      return false;
   const long age=(long)::TimeGMT()*1000-alive_at;
   if(age<PYTHON_ALIVE_MS)
      return true;
   if(pid<=0 || age>=PYTHON_HUNG_MS)
      return false;
   long handle=OpenProcess(PYTHON_PROCESS_QUERY,0,(uint)pid);
   if(handle==0)
      return false;
   uint code=0;
   bool running=(GetExitCodeProcess(handle,code)!=0 && code==PYTHON_STILL_ACTIVE);
   CloseHandle(handle);
   return running;
  }
 //+------------------------------------------------------------------+
 //| Start Python: python "<MQL5 folder>\...\Python\main.py"          |
 //+------------------------------------------------------------------+
 void CPythonBridge::Launch(void)
  {
   if(m_launch_ms!=0 && ::GetTickCount64()-m_launch_ms<PYTHON_RELAUNCH_BLOCK_MS)
      return;
   //--- The terminal has no connection to the server: Python could not connect to it (mt5.initialize), it is started when the connection is back
   if(!::TerminalInfoInteger(TERMINAL_CONNECTED))
     {
      m_launch_ms=::GetTickCount64();   // told once every PYTHON_RELAUNCH_BLOCK_MS
      ::Print(__FUNCTION__," > the terminal is not connected to the server: Python is started when it is");
      return;
     }
   //string command=PYTHON_EXE+" \""+::TerminalInfoString(TERMINAL_DATA_PATH)+PYTHON_SCRIPT+"\" --database \""+this.m_CDatabaseService.GetDatabaseFile("Common")+"\"";   // where the table is: what the EA decides is in Setting_PythonBridge
   string command=PYTHON_EXE+" \""+PYTHON_SCRIPT+"\" --database \""+this.m_CDatabaseService.GetDatabaseFile("Common")+"\"";
   uchar bytes[];
   ::StringToCharArray(command,bytes,0,WHOLE_ARRAY,CP_ACP);
   uint result=WinExec(bytes,PYTHON_WINDOW_SHOW);
   m_launch_ms=::GetTickCount64();
   if(result<=31)
      ::Print(__FUNCTION__," > WinExec failed, code ",result,", command ",command);
   else
      ::Print(__FUNCTION__," > Python launched, ",command);
  }
 void CPythonBridge::OnTimerEvent(void)
  {
   //--- The socket of server.py: connected again when not. 2026-11-29: it is read in OnChartEvent (each event the EA handles), no more here (V3 Poll at every
   //--- timer event: the timer event of the EA calls this every EA_SERIES_REFRESH_MS, 250 ms, a line waited ~125 ms on average)
   //--- 2026-12-04 (lag): a try blocks the EA up to PYTHON_CONNECT_TIMEOUT_MS. While server.py is starting after Launch it is tried
   //--- only every PYTHON_STARTUP_RETRY_MS, so the events behind the timer event wait less; afterwards every PYTHON_RETRY_MS as before
   const ulong retry_ms=(this.m_launch_ms!=0 && ::GetTickCount64()-this.m_launch_ms<PYTHON_STARTUP_MS ? PYTHON_STARTUP_RETRY_MS : PYTHON_RETRY_MS);
   if(this.m_state!=PYTHON_STATE_READY)
      if(::GetTickCount64()-this.m_last_try_ms>=retry_ms)
        {
         this.m_last_try_ms=::GetTickCount64();
         this.TryConnect();
        }
   if(::GetTickCount64()-m_check_ms<PYTHON_CHECK_MS)
      return;
   m_check_ms=::GetTickCount64();
   //--- 2026-11-30: the socket of server.py connected is the proof that Python runs: the table is read only when it is not (IsAlive came before the socket)
   if(this.m_state!=PYTHON_STATE_READY && !this.IsRunning())
      this.Launch();
   //--- 2026-11-30: the milestones of Python come on the socket (OnMilestone), no file is looked for here any more (were 5 FileIsExist every PYTHON_CHECK_MS)
  }
 void CPythonBridge::OnMilestone(const string name)
  {
   if(name==PYTHON_MILESTONE_CURRENT_START)
     {
      ::Print("Python Current Python start");
      m_symboltf_told=false;   // a new run of Current: the library waits for its SYMBOLTF_DONE
      this.EventSend((ushort)PYTHON_BRIDGE_EVENT_CURRENT_START,0,0.0,"");
     }
   else if(name==PYTHON_MILESTONE_CURRENT_CHART)
      ::Print("Python Current Python: the chart pair is in the database");
   else if(name==PYTHON_MILESTONE_CURRENT_SYMBOLTF)
     {
      if(m_symboltf_told)
         return;   // told once by this EA
      m_symboltf_told=true;
      ::Print("Python Current Python: every pair of Setting_SymbolTF is in the database");
      this.EventSend((ushort)PYTHON_BRIDGE_EVENT_SYMBOLTF_DONE,0,0.0,"");   // CSyncManager, then the collections hear it: what Python wrote goes to RAM, the library judges
     }
   else if(name==PYTHON_MILESTONE_CURRENT_DONE)
      ::Print("Python Current Python complete: every Symbol + TF is in the database");
   else if(name==PYTHON_MILESTONE_HISTORY_DONE)
      ::Print("Python history complete: every symbol and timeframe has its history, only the new bars go on");
  }
 void CPythonBridge::ReadMilestones(void)
  {
   //--- An EA loaded again while Python runs (a new compile, the parameters, a chart attached to a Python started by hand): Current told its milestone before this EA
   //--- connected; the row stays while Python runs (0 again when Current starts a new run), the library starts at once
   SPythonBridgeRow rows[];
   if(this.m_CDatabaseService==NULL || !this.m_CDatabaseService.Read("Common","SELECT name, value FROM Setting_PythonBridge WHERE name = 'milestone_"+PYTHON_MILESTONE_CURRENT_SYMBOLTF+"'",rows))
      return;
   if(::ArraySize(rows)>0 && rows[0].value>0)
      this.OnMilestone(PYTHON_MILESTONE_CURRENT_SYMBOLTF);
  }
 void CPythonBridge::OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   //--- A SYSTEM_EVENT_TIMER event: Python that is not connected is tried again (its own PYTHON_RETRY_MS / PYTHON_CHECK_MS gate)
   if(id==CHARTEVENT_CUSTOM+SYSTEM_EVENT_TIMER)
     {
      this.OnTimerEvent();
      return;
     }
   //--- 2026-11-30: the socket of server.py is read in OnEvent (every callback of the EA), no more here. 2026-11-29: was read here at each event (Chủ nhật: 267-502 ms)
   if(id!=CHARTEVENT_CUSTOM+INDICATOR_TEMPLATE_MANAGER_EVENT_ADDED && id!=CHARTEVENT_CUSTOM+INDICATOR_TEMPLATE_MANAGER_EVENT_DELETE &&
      id!=CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_ADDED && id!=CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_DELETE &&
      id!=CHARTEVENT_CUSTOM+BAR_INFORMATION_MANAGER_EVENT_RESET_DONE &&
      id!=CHARTEVENT_CUSTOM+MARKET_WATCH_EVENT_SYMBOL_ADD &&   // a new symbol of this account (its row of symbols is written): Current runs again for it
      id!=CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_AVAILABLE_CHANGED &&   // New in V5: a strategy has all its slots now (Setting_Strategy.available): Python calculates its past
      id!=CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_ENABLED_CHANGED &&     // 2026-11-28: Python calculates what is enabled and available (strategy_enabled)
      id!=CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_SLOT_CHANGED)   // its marks are gone (CSyncManager, before): its past again
      return;
   //--- 2026-11-30 (UpdatePython.md, Bỏ kênh File; was the file Python_Jobs.flag): the parent of Python hears jobs|<event id> <sparam> through server.py. Not connected:
   //--- no Python to tell, or it is starting: it reads the jobs of the database when it starts
   if(this.m_state!=PYTHON_STATE_READY)
      return;
   if(!this.Send("jobs|"+(string)(id-CHARTEVENT_CUSTOM)+" "+sparam+"\n"))
     {
      this.Stop();
      return;
     }
   //--- A pair came or went: server.py is told the pairs the EA shows now
   if(id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_ADDED || id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_DELETE)
      this.SendWatch();
  }
 void CPythonBridge::OnEvent(void)
  {
   if(this.m_state==PYTHON_STATE_READY)
      this.Poll();
  }
 //+------------------------------------------------------------------+
 //| V5 (V3 CPythonBridge::TryConnect): the socket of server.py. It     |
 //| starts with Python, a while after the EA: not there yet is no news|
 //+------------------------------------------------------------------+
 bool CPythonBridge::ReadPort(long &port) const
  {
   port=0;
   SPythonBridgeRow rows[];
   if(this.m_CDatabaseService==NULL || !this.m_CDatabaseService.Read("Common","SELECT name, value FROM Setting_PythonBridge WHERE name = 'socket_port'",rows))
      return false;
   if(::ArraySize(rows)==0 || rows[0].value<=0)
      return false;
   port=rows[0].value;
   return true;
  }
 bool CPythonBridge::TryConnect(void)
  {
   if(this.m_port<=0)   // no socket_port read at OnInit (the table or the row is missing): nothing to connect to
      return false;
   this.m_socket=::SocketCreate();
   if(this.m_socket==INVALID_HANDLE)
      return false;
   if(!::SocketConnect(this.m_socket,PYTHON_HOST,(int)this.m_port,PYTHON_CONNECT_TIMEOUT_MS))
     {
      const int error=::GetLastError();
      const bool starting=(error==ERR_NETSOCKET_CANNOT_CONNECT && this.m_launch_ms!=0 && ::GetTickCount64()-this.m_launch_ms<PYTHON_STARTUP_MS);
      if(!starting)   // still starting: not told and not kept, so it is told once the time is over
        {
         if(error!=this.m_connect_error)   // told once a kind: 4014 = the address is not in Tools > Options > Expert Advisors (allow WebRequest for the listed URL)
            ::Print(__FUNCTION__," > server.py not reachable on ",PYTHON_HOST,":",this.m_port,", error ",error);
         this.m_connect_error=error;
        }
      ::SocketClose(this.m_socket);
      this.m_socket=INVALID_HANDLE;
      return false;
     }
   this.m_connect_error=0;
   this.m_state=PYTHON_STATE_READY;
   ::Print(__FUNCTION__," > connected to server.py on ",PYTHON_HOST,":",this.m_port);
   this.SendWatch();
   this.ReadMilestones();   // 2026-11-30: what Python reached before this EA connected (rows of Setting_PythonBridge, once)
   return true;
  }
 //+------------------------------------------------------------------+
 //| V3: a big message does not go in one call when Python has not     |
 //| read the last one yet: what is left is sent again, a short time   |
 //+------------------------------------------------------------------+
 bool CPythonBridge::Send(const string text)
  {
   uchar data[];
   int len=::StringToCharArray(text,data,0,WHOLE_ARRAY,CP_UTF8)-1;   // drop the terminating zero
   int sent=0;
   ulong start=::GetTickCount64();
   while(sent<len)
     {
      uchar rest[];
      ::ArrayCopy(rest,data,0,sent,len-sent);
      int n=::SocketSend(this.m_socket,rest,len-sent);
      if(n<0)
         return false;
      sent+=n;
      if(sent<len)
        {
         if(::GetTickCount64()-start>SEND_RETRY_MS)
            return false;
         ::Sleep(1);
        }
     }
   return true;
  }
 //+------------------------------------------------------------------+
 //| The pairs the EA shows: watch|<symbol>|<tf>|... the chart pair,    |
 //| then the pairs of Setting_SymbolTF (the TF by the name of the     |
 //| table timeframes). A new chart pair: its forecast comes at once,  |
 //| the bars of the pair before go                                     |
 //+------------------------------------------------------------------+
 void CPythonBridge::SendWatch(void)
  {
   if(this.m_SymbolTFManager==NULL)
      return;
   const string chart_pair=::Symbol()+"|"+this.m_SymbolTFManager.Read_RAM(::Period());
   if(chart_pair!=this.m_chart_pair && this.m_KronosForecastCollection!=NULL)
      this.m_KronosForecastCollection.DeleteBars();
   this.m_chart_pair=chart_pair;
   string watch="watch|"+chart_pair;
   string symbols[];
   ENUM_TIMEFRAMES tfs[];
   const int pairs=this.m_SymbolTFManager.Read_RAM(symbols,tfs);
   for(int i=0;i<pairs;i++)
     {
      const string pair=symbols[i]+"|"+this.m_SymbolTFManager.Read_RAM(tfs[i]);
      if(pair!=chart_pair)
         watch+="|"+pair;
     }
   if(!this.Send(watch+"\n"))
      this.Stop();   // gone: connected again at the next timer events
  }
 //+------------------------------------------------------------------+
 //| V3 Poll: what server.py sent, line by line                         |
 //+------------------------------------------------------------------+
 void CPythonBridge::Poll(void)
  {
   uint n=::SocketIsReadable(this.m_socket);
   if(n==0)
     {
      if(!::SocketIsConnected(this.m_socket))
        {
         ::Print(__FUNCTION__," > the connection to server.py is lost: connected again when it is back");
         this.Stop();
        }
      return;
     }
   uchar buf[];
   int got=::SocketRead(this.m_socket,buf,n,0);
   if(got<0 || (got==0 && !::SocketIsConnected(this.m_socket)))
     {
      ::Print(__FUNCTION__," > the connection to server.py is lost (read ",got,", error ",::GetLastError(),"): connected again when it is back");
      this.Stop();
      return;
     }
   if(got==0)
      return;
   this.m_rx+=::CharArrayToString(buf,0,got,CP_UTF8);
   int eol,pos=0;
   while((eol=::StringFind(this.m_rx,"\n",pos))>=0)
     {
      string line=::StringSubstr(this.m_rx,pos,eol-pos);
      pos=eol+1;
      if(::StringFind(line,"forecast")==0)
         this.StoreForecast(line);
      else if(::StringFind(line,"milestone|")==0)
         this.OnMilestone(::StringSubstr(line,10));   // 2026-11-30: a milestone of Python (was a file next to the database)
      else
         if(::StringFind(line,"BarTimeSeriesCollection|")==0 || ::StringFind(line,"SignalsCollection|")==0 || ::StringFind(line,"StrategyCollection|")==0)
            this.StoreRow(line);
     }
   this.m_rx=::StringSubstr(this.m_rx,pos);   // half a line waits for the rest
  }
 void CPythonBridge::Stop(void)
  {
   if(this.m_socket!=INVALID_HANDLE)
      ::SocketClose(this.m_socket);
   this.m_socket=INVALID_HANDLE;
   this.m_state=PYTHON_STATE_DISCONNECTED;
   this.m_rx="";   // half a line of the old connection is not the start of a new one
  }
 //+------------------------------------------------------------------+
 //| forecast|<symbol>|<tf>|<from_time>|<bar_time>|o|h|l|c|v and        |
 //| forecast_end|<symbol>|<tf>|<from_time>|<bars> (server.py): the     |
 //| lines of the chart pair go straight to the collection (V3)        |
 //+------------------------------------------------------------------+
 void CPythonBridge::StoreForecast(const string line)
  {
   if(this.m_KronosForecastCollection==NULL)
      return;
   string part[];
   const int total=::StringSplit(line,'|',part);
   if(total<5 || part[1]+"|"+part[2]!=this.m_chart_pair)
      return;   // the forecast of a pair of Setting_SymbolTF, or of a pair the chart no longer shows: only the chart pair is drawn
   const long from_time=::StringToInteger(part[3]);
   if(part[0]=="forecast" && total==10)
      this.m_KronosForecastCollection.AddBar(from_time,(datetime)::StringToInteger(part[4]),::StringToDouble(part[5]),::StringToDouble(part[6]),
                                             ::StringToDouble(part[7]),::StringToDouble(part[8]));
   else
      if(part[0]=="forecast_end")
         this.m_KronosForecastCollection.Apply(from_time);
  }
 //+------------------------------------------------------------------+
 //| BarTimeSeriesCollection|<name>|<tf_enum>|<type_infor>|<bar_time>| |
 //| <signal_direction>|<is_new> and SignalsCollection|<name>|<tf_enum>|
 //| <type_enum>|<params>|<bar_time>|<signal_direction>|<is_new>       |
 //| Python server client sends these rows; the collection child       |
 //| (CBarControl of the series, CSignal) stores them and fires Event  |
 //+------------------------------------------------------------------+
 void CPythonBridge::MeasureReceived(const string symbol,const datetime bar_time,const ENUM_TIMEFRAMES timeframe)
  {
   MqlTick tick;
   if(!::SymbolInfoTick(symbol,tick) || tick.time_msc==0)
      return;
   const double delay=(double)(tick.time_msc-((long)bar_time+::PeriodSeconds(timeframe))*1000);   // the newest tick of the server: the clock of the server, ms
   if(this.m_received_since_ms==0)
      this.m_received_since_ms=::GetTickCount64();
   this.m_received_count++;
   this.m_received_ms+=delay;
   this.m_received_max_ms=::MathMax(this.m_received_max_ms,delay);
   if(::GetTickCount64()-this.m_received_since_ms<30000)
      return;
   this.m_received_since_ms=::GetTickCount64();
   this.m_received_count=0;
   this.m_received_ms=0;
   this.m_received_max_ms=0;
  }
 void CPythonBridge::StoreRow(const string line)
  {
   string part[];
   const int total=::StringSplit(line,'|',part);
   const bool signal=(part[0]=="SignalsCollection");
   const bool strategy=(part[0]=="StrategyCollection");   // StrategyCollection|<name>|<tf_enum>|<strategy_id>|<role>|<bar_time>|<signal_direction>|<is_new>
   if(total!=(signal || strategy ? 8 : 7))
      return;
   const int at=(signal || strategy ? 5 : 4);   // bar_time, then signal_direction and is_new
   const string symbol=part[1];
   const ENUM_TIMEFRAMES timeframe=(ENUM_TIMEFRAMES)::StringToInteger(part[2]);
   const datetime time=(datetime)::StringToInteger(part[at]);
   const ENUM_SIGNAL_DIRECTION side=(ENUM_SIGNAL_DIRECTION)::StringToInteger(part[at+1]);
   const bool is_new=(::StringToInteger(part[at+2])!=0);
   //--- The collection finds the child, the child stores the row and tells it. A pair or a template the library does not keep: the table has the row
   if(strategy)
     {
      //--- Change 2026-11-29 (a strategy has no tf, one series a symbol): a row of the tf its rows on RAM are of (JudgedTimeframe: the chart Period for a slot
      //--- on the Default, as Concepts.md TF của Slot); the rows of the other Periods stay in the table
      const long strategy_id=::StringToInteger(part[3]);
      CStrategyBase *series=(this.m_StrategyCollection!=NULL ? this.m_StrategyCollection.GetSeries(strategy_id,symbol) : NULL);
      if(series!=NULL && timeframe==this.m_StrategyCollection.JudgedTimeframe(strategy_id,::Period()))
         series.StoreRow(time,part[4],side,is_new,timeframe);
      return;
     }
   if(signal)
     {
      CSignal *series=(this.m_SignalsCollection!=NULL ? this.m_SignalsCollection.GetSeries((ENUM_INDICATOR)::StringToInteger(part[3]),part[4],symbol,timeframe) : NULL);
      if(series!=NULL)
         series.StoreRow(time,side,is_new);
     }
   else
     {
      CBarSeriesDE *series=(this.m_BarTimeSeriesCollection!=NULL ? this.m_BarTimeSeriesCollection.GetSeries(symbol,timeframe) : NULL);
      if(series==NULL)
         return;
      series.RefreshSeries();   // Python may be first: the series adds the new bar itself (CNewBarObj, SERIES_EVENTS_NEW_BAR), no detection here
      series.GetBarControl().StoreRow(time,(ENUM_BAR_INFOR_TYPE)::StringToInteger(part[3]),side,is_new);
     }
  }
#endif // CPYTHONBRIDGE_MQH_IMPLEMENTATION
#endif // __PYTHONBRIDGE_MQH__
