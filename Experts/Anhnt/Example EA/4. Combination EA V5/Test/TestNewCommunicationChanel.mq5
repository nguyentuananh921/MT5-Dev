//+------------------------------------------------------------------+
//| TestNewCommunicationChanel.mq5                                   |
//| Watches real Python calculation rows and measures their latency.|
//+------------------------------------------------------------------+
#property strict

#import "kernel32.dll"
  uint WinExec(uchar &command[],int show);
#import

#define PYTHON_EXE                  "python"
#define PYTHON_WINDOW_SHOW          (7)
#define CONNECT_TIMEOUT_MS          (100)
#define CONNECT_RETRY_MS            (1000)
#define PYTHON_STARTUP_MS           (120000)
#define PYTHON_RETRY_MS             (30000)
#define REPORT_INTERVAL_MS          (30000)

input int    InpSeconds=0;
input int    InpPort=8765;
input string InpDatabaseRelativePath="EA V5 SQLLite\\Database\\EA V5 SQLLite_Common.sqlite3";

int    m_socket=INVALID_HANDLE;
string m_rx="";
bool   m_watch_sent=false;
ulong  m_started_ms=0;
ulong  m_last_connect_ms=0;
ulong  m_last_connect_log_ms=0;
ulong  m_last_launch_ms=0;
ulong  m_report_since_ms=0;
long   m_received_count=0;
ulong  m_detect_to_receive_total_ms=0;
ulong  m_send_to_receive_total_ms=0;
ulong  m_detect_to_receive_max_ms=0;
ulong  m_period_count=0;
ulong  m_period_detect_to_receive_total_ms=0;
ulong  m_period_send_to_receive_total_ms=0;
ulong  m_period_detect_to_receive_max_ms=0;
long   m_bar_count=0;
ulong  m_bar_calculation_total_ms=0;
ulong  m_bar_calculation_max_ms=0;
ulong  m_bar_finalize_to_send_total_ms=0;
ulong  m_bar_send_to_receive_total_ms=0;
ulong  m_bar_detect_to_receive_total_ms=0;
long   m_period_bar_count=0;
ulong  m_period_bar_calculation_total_ms=0;
ulong  m_period_bar_calculation_max_ms=0;
ulong  m_period_bar_finalize_to_send_total_ms=0;
ulong  m_period_bar_send_to_receive_total_ms=0;
ulong  m_period_bar_detect_to_receive_total_ms=0;
bool   m_last_launch_succeeded=false;

string TFName(const ENUM_TIMEFRAMES tf)
  {
   string name=::EnumToString(tf);
   return ::StringSubstr(name,7);
  }

bool SendText(const string text)
  {
   uchar bytes[];
   int length=::StringToCharArray(text,bytes,0,WHOLE_ARRAY,CP_UTF8)-1;
   if(length<=0)
      return false;
   return(::SocketSend(m_socket,bytes,length)==length);
  }

void CloseConnection()
  {
   if(m_socket!=INVALID_HANDLE)
      ::SocketClose(m_socket);
   m_socket=INVALID_HANDLE;
   m_rx="";
   m_watch_sent=false;
  }

void LaunchPython()
  {
   ulong now=::GetTickCount64();
   ulong retry_ms=m_last_launch_succeeded?PYTHON_STARTUP_MS:PYTHON_RETRY_MS;
   if(m_last_launch_ms!=0 && now-m_last_launch_ms<retry_ms)
      return;

   string terminal_path=::TerminalInfoString(TERMINAL_DATA_PATH);
   string python_script=terminal_path+"\\MQL5\\Include\\Combination Lib V5\\Python\\main.py";
   string database_path=terminal_path+"\\MQL5\\Files\\"+InpDatabaseRelativePath;
   string command=PYTHON_EXE+" \""+python_script+"\" --database \""+database_path+"\" --measure-communication";
   uchar bytes[];
   ::StringToCharArray(command,bytes,0,WHOLE_ARRAY,CP_ACP);
   uint result=::WinExec(bytes,PYTHON_WINDOW_SHOW);
   m_last_launch_ms=now;
   m_last_launch_succeeded=(result>31);
   if(result<=31)
      ::Print("MY DEBUG TestNewCommunicationChanel WinExec failed code=",result," command=",command);
   else
      ::Print("MY DEBUG TestNewCommunicationChanel started Python calculation service, waiting for port ",InpPort);
  }

bool SendWatch()
  {
   string watch="watch_test|";
   watch+=::Symbol();
   watch+="|";
   watch+=TFName((ENUM_TIMEFRAMES)::Period());
   watch+="\n";
   if(!SendText(watch))
     {
      ::Print("MY DEBUG TestNewCommunicationChanel watch send failed error=",::GetLastError());
      CloseConnection();
      return false;
     }
   m_watch_sent=true;
   ::Print("MY DEBUG TestNewCommunicationChanel watching production rows symbol=",::Symbol(),
           " tf=",TFName((ENUM_TIMEFRAMES)::Period()));
   return true;
  }

void ConnectServer()
  {
   ulong now=::GetTickCount64();
   if(m_socket!=INVALID_HANDLE && ::SocketIsConnected(m_socket))
      return;
   if(now-m_last_connect_ms<CONNECT_RETRY_MS)
      return;
   m_last_connect_ms=now;
   CloseConnection();
   m_socket=::SocketCreate();
   if(m_socket==INVALID_HANDLE)
     {
      ::Print("MY DEBUG TestNewCommunicationChanel SocketCreate failed error=",::GetLastError());
      return;
     }
   if(!::SocketConnect(m_socket,"127.0.0.1",InpPort,CONNECT_TIMEOUT_MS))
     {
      int error=::GetLastError();
      CloseConnection();
      if(m_last_connect_log_ms==0 || now-m_last_connect_log_ms>=10000)
        {
         m_last_connect_log_ms=now;
         ::Print("MY DEBUG TestNewCommunicationChanel Python server not reachable port=",InpPort," error=",error);
        }
      LaunchPython();
      return;
     }
   m_last_connect_log_ms=0;
   ::Print("MY DEBUG TestNewCommunicationChanel connected to Python server port=",InpPort);
   SendWatch();
  }

void RecordLiveMeasurement(const string &part[])
  {
   if(ArraySize(part)!=7 || part[0]!="live_measurement")
      return;
   ulong detected_ms=(ulong)::StringToInteger(part[4]);
   ulong calculated_ms=(ulong)::StringToInteger(part[5]);
   ulong sent_ms=(ulong)::StringToInteger(part[6]);
   ulong received_ms=::GetTickCount64();
   if(calculated_ms<detected_ms || sent_ms<calculated_ms || received_ms<sent_ms)
     {
      ::Print("MY DEBUG TestNewCommunicationChanel invalid live measurement timestamps");
      return;
     }
   ulong calculation_ms=calculated_ms-detected_ms;
   ulong finalize_to_send_ms=sent_ms-calculated_ms;
   ulong send_to_receive_ms=received_ms-sent_ms;
   ulong detect_to_receive_ms=received_ms-detected_ms;
   m_bar_count++;
   m_bar_calculation_total_ms+=calculation_ms;
   m_bar_finalize_to_send_total_ms+=finalize_to_send_ms;
   m_bar_send_to_receive_total_ms+=send_to_receive_ms;
   m_bar_detect_to_receive_total_ms+=detect_to_receive_ms;
   if(calculation_ms>m_bar_calculation_max_ms)
      m_bar_calculation_max_ms=calculation_ms;
   m_period_bar_count++;
   m_period_bar_calculation_total_ms+=calculation_ms;
   m_period_bar_finalize_to_send_total_ms+=finalize_to_send_ms;
   m_period_bar_send_to_receive_total_ms+=send_to_receive_ms;
   m_period_bar_detect_to_receive_total_ms+=detect_to_receive_ms;
   if(calculation_ms>m_period_bar_calculation_max_ms)
      m_period_bar_calculation_max_ms=calculation_ms;
   ::Print("MY DEBUG TestNewCommunicationChanel live_bar symbol=",part[1],
           " tf=",part[2],
           " bar_time=",part[3],
           " python_calculation_ms=",calculation_ms,
           " finalize_to_send_ms=",finalize_to_send_ms,
           " send_to_receive_ms=",send_to_receive_ms,
           " detect_to_receive_ms=",detect_to_receive_ms);
  }

void RecordMeasuredResult(const string line)
  {
   string part[];
   int fields=::StringSplit(line,'|',part);
   if(fields>0 && part[0]=="live_measurement")
     {
      RecordLiveMeasurement(part);
      return;
     }
   if(fields<5 || part[0]!="measured_result")
      return;
   ulong detected_ms=(ulong)::StringToInteger(part[1]);
   ulong sent_ms=(ulong)::StringToInteger(part[2]);
   ulong received_ms=::GetTickCount64();
   if(sent_ms<detected_ms || received_ms<sent_ms)
     {
      ::Print("MY DEBUG TestNewCommunicationChanel invalid timing envelope");
      return;
     }
   ulong detect_to_receive_ms=received_ms-detected_ms;
   ulong send_to_receive_ms=received_ms-sent_ms;
   m_received_count++;
   m_detect_to_receive_total_ms+=detect_to_receive_ms;
   m_send_to_receive_total_ms+=send_to_receive_ms;
   if(detect_to_receive_ms>m_detect_to_receive_max_ms)
      m_detect_to_receive_max_ms=detect_to_receive_ms;
   m_period_count++;
   m_period_detect_to_receive_total_ms+=detect_to_receive_ms;
   m_period_send_to_receive_total_ms+=send_to_receive_ms;
   if(detect_to_receive_ms>m_period_detect_to_receive_max_ms)
      m_period_detect_to_receive_max_ms=detect_to_receive_ms;
   ::Print("MY DEBUG TestNewCommunicationChanel result table=",part[3],
           " symbol=",part[4],
           " detect_to_receive_ms=",detect_to_receive_ms,
           " send_to_receive_ms=",send_to_receive_ms);
  }

void PollSocket()
  {
   if(m_socket==INVALID_HANDLE || !::SocketIsConnected(m_socket))
      return;
   uint available=::SocketIsReadable(m_socket);
   if(available==0)
      return;
   uchar bytes[];
   int read=::SocketRead(m_socket,bytes,available,0);
   if(read<=0)
      return;
   m_rx+=::CharArrayToString(bytes,0,read,CP_UTF8);
   while(true)
     {
      int at=::StringFind(m_rx,"\n");
      if(at<0)
         break;
      string line=::StringSubstr(m_rx,0,at);
      m_rx=::StringSubstr(m_rx,at+1);
      RecordMeasuredResult(line);
     }
  }

void ReportPeriod(const ulong now)
  {
   if(now-m_report_since_ms<(ulong)REPORT_INTERVAL_MS)
      return;
   ulong average_detect=m_period_count>0?m_period_detect_to_receive_total_ms/m_period_count:0;
   ulong average_send=m_period_count>0?m_period_send_to_receive_total_ms/m_period_count:0;
   ulong average_calculation=m_period_bar_count>0?m_period_bar_calculation_total_ms/(ulong)m_period_bar_count:0;
   ulong average_finalize=m_period_bar_count>0?m_period_bar_finalize_to_send_total_ms/(ulong)m_period_bar_count:0;
   ulong average_bar_send=m_period_bar_count>0?m_period_bar_send_to_receive_total_ms/(ulong)m_period_bar_count:0;
   ulong average_bar_detect=m_period_bar_count>0?m_period_bar_detect_to_receive_total_ms/(ulong)m_period_bar_count:0;
   ::Print("MY DEBUG TestNewCommunicationChanel period bars=",m_period_bar_count,
           " avg_python_calculation_ms=",average_calculation,
           " max_python_calculation_ms=",m_period_bar_calculation_max_ms,
           " avg_finalize_to_send_ms=",average_finalize,
           " avg_send_to_receive_ms=",average_bar_send,
           " avg_detect_to_receive_ms=",average_bar_detect,
           " result_rows=",m_period_count,
           " total_bars=",m_bar_count,
           " total_rows=",m_received_count);
   m_report_since_ms=now;
   m_period_count=0;
   m_period_detect_to_receive_total_ms=0;
   m_period_send_to_receive_total_ms=0;
   m_period_detect_to_receive_max_ms=0;
   m_period_bar_count=0;
   m_period_bar_calculation_total_ms=0;
   m_period_bar_calculation_max_ms=0;
   m_period_bar_finalize_to_send_total_ms=0;
   m_period_bar_send_to_receive_total_ms=0;
   m_period_bar_detect_to_receive_total_ms=0;
  }

int OnInit()
  {
   if(InpPort<1 || InpPort>65535 || InpSeconds<0 || InpDatabaseRelativePath=="")
     {
      ::Print("MY DEBUG TestNewCommunicationChanel invalid inputs");
      return(INIT_PARAMETERS_INCORRECT);
     }
   m_started_ms=::GetTickCount64();
   m_report_since_ms=m_started_ms;
   if(!::EventSetMillisecondTimer(16))
     {
      ::Print("MY DEBUG TestNewCommunicationChanel timer setup failed error=",::GetLastError());
      return(INIT_FAILED);
     }
   ::Print("MY DEBUG TestNewCommunicationChanel start symbol=",::Symbol(),
           " tf=",TFName((ENUM_TIMEFRAMES)::Period()));
   ConnectServer();
   return(INIT_SUCCEEDED);
  }

void OnDeinit(const int reason)
  {
   ::EventKillTimer();
   CloseConnection();
   ulong average_calculation=m_bar_count>0?m_bar_calculation_total_ms/(ulong)m_bar_count:0;
   ulong average_finalize=m_bar_count>0?m_bar_finalize_to_send_total_ms/(ulong)m_bar_count:0;
   ulong average_bar_send=m_bar_count>0?m_bar_send_to_receive_total_ms/(ulong)m_bar_count:0;
   ulong average_bar_detect=m_bar_count>0?m_bar_detect_to_receive_total_ms/(ulong)m_bar_count:0;
   ::Print("MY DEBUG TestNewCommunicationChanel result bars=",m_bar_count,
           " avg_python_calculation_ms=",average_calculation,
           " max_python_calculation_ms=",m_bar_calculation_max_ms,
           " avg_finalize_to_send_ms=",average_finalize,
           " avg_send_to_receive_ms=",average_bar_send,
           " avg_detect_to_receive_ms=",average_bar_detect,
           " result_rows=",m_received_count);
  }

void OnTimer()
  {
   ConnectServer();
   if(m_socket!=INVALID_HANDLE && ::SocketIsConnected(m_socket) && !m_watch_sent)
      SendWatch();
   PollSocket();
   ulong now=::GetTickCount64();
   ReportPeriod(now);
   if(InpSeconds>0 && (now-m_started_ms)/1000>=(ulong)InpSeconds)
      ::ExpertRemove();
  }
