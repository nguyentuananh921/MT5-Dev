//+------------------------------------------------------------------+
//|                              GUIPannel_SoundAndMessageAlerts.mqh |
//| Update in V4 Working with Event follow Event Rule                |
//+------------------------------------------------------------------+
#ifndef CGUIPANNEL_SOUNDANDMESSAGEALERTS_MQH
#define CGUIPANNEL_SOUNDANDMESSAGEALERTS_MQH
#include "GUIPannel.mqh"
 void CGUIPannel::OnEvent_Alert(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   const bool signal=(id==CHARTEVENT_CUSTOM+SERIES_EVENTS_SIGNAL);
   if(!signal && id!=CHARTEVENT_CUSTOM+SERIES_EVENTS_PATTERN && id!=CHARTEVENT_CUSTOM+SERIES_EVENTS_SWING && id!=CHARTEVENT_CUSTOM+SERIES_EVENTS_BOS && id!=CHARTEVENT_CUSTOM+SERIES_EVENTS_CHOCH)
      return;
   if(this.m_SymbolTFManager==NULL || this.m_BarInformationManager==NULL || this.m_IndicatorTemplateManager==NULL)
      return;
   datetime bar;
   long key;
   ENUM_SIGNAL_DIRECTION side;
   bool is_new;
   this.EventUnpack(lparam,bar,key,side,is_new);
   if(!is_new || side==SIGNAL_DIRECTION_NONE)
      return;
   string symbol,params;
   this.EventUnpackText(sparam,symbol,params);
   const ENUM_TIMEFRAMES timeframe=(ENUM_TIMEFRAMES)(long)dparam;
   const bool pair_sound=this.m_SymbolTFManager.Read_RAM(symbol,timeframe,"sound_alert");
   const bool pair_message=this.m_SymbolTFManager.Read_RAM(symbol,timeframe,"message_alert");
   string side_column="sell_signal";   // the flag of the side of the pair
   if(side==SIGNAL_DIRECTION_BUY)
      side_column="buy_signal";
   const bool pair_side=this.m_SymbolTFManager.Read_RAM(symbol,timeframe,side_column);
   if(!pair_side || (!pair_sound && !pair_message))
      return;
   string name="";
   bool sound=false,message=false;
   if(signal)
     {
      CIndicatorSetting *setting=this.m_IndicatorTemplateManager.Read_RAM((ENUM_INDICATOR)key,params);
      if(setting!=NULL)
        {
         name=setting.Display();
         const bool side_on=(side==SIGNAL_DIRECTION_BUY ? setting.BuySignal() : setting.SellSignal());   // an alert is of a side that is shown
         sound=(side_on && setting.SoundAlert());
         message=(side_on && setting.MessageAlert());
        }
     }
   else
     {
      CBarInformationSetting *setting=this.m_BarInformationManager.Read_RAM((ENUM_BAR_INFOR_TYPE)key);
      if(setting!=NULL)
        {
         name=setting.Name();
         const bool side_on=(side==SIGNAL_DIRECTION_BUY ? setting.ShowBuy() : setting.ShowSell());
         sound=(side_on && setting.SoundAlert());
         message=(side_on && setting.MessageAlert());
        }
     }
   if(message && pair_message)
     {
      string text="Close Bar Alert: "+symbol+" "+this.m_SymbolTFManager.Read_RAM(timeframe)+" "+::TimeToString(bar,TIME_MINUTES)+": "+name+(side==SIGNAL_DIRECTION_BUY ? " BUY" : " SELL");
      ::Print(text);
     }
   if(sound && pair_sound)
      this.m_alert_sound=(side==SIGNAL_DIRECTION_BUY ? "SIGNAL_BUY_EN.wav" : "SIGNAL_SELL_EN.wav");
  }
 //+------------------------------------------------------------------+
 //| New in V5: a Trading Action (a trading event of CTradeEvent*) or  |
 //| a blocked Entry (RISK_EVENT_ENTRY_BLOCKED): the message it        |
 //| carries (sparam = symbol;message, built with CMessage) in the     |
 //| tooltip at the top right of the chart, not in the journal. Drawn  |
 //| only at the event (Avoid Bug: the View does only what changed)    |
 //+------------------------------------------------------------------+
 void CGUIPannel::OnEvent_TradeAction(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   const bool blocked=(id==CHARTEVENT_CUSTOM+RISK_EVENT_ENTRY_BLOCKED);
   if(!blocked && !(id>CHARTEVENT_CUSTOM+TRADE_EVENT_NO_EVENT && id<CHARTEVENT_CUSTOM+TRADE_EVENTS_NEXT_CODE))
      return;
   if(m_first_start)
      return;   // the tooltip is not made yet
   string symbol,message;
   this.EventUnpackText(sparam,symbol,message);
   if(message=="")
      return;   // a balance operation: sparam is the currency only
   //--- The lines of this event: the parts of the message (CMessage: "- header: time -\n" then the text), a blocked Entry starts with its symbol and tier;
   //--- a long part is cut at a ", " before M_TOOLTIP_TRADE_LINE_CHARS
   if(m_tooltip_trade_hide_at==0)
      ::ArrayResize(m_tooltip_trade_lines,0);   // hidden: a new group of lines
   string parts[];
   const int total=::StringSplit(message,'\n',parts);
   for(int i=0;i<total;i++)
     {
      string part=parts[i];
      if(blocked && i==0)
        {
         const string tier=((int)dparam==2 ? "portfolio" : ((int)dparam==1 ? "basket" : "trade"));
         part=symbol+" Entry blocked ("+tier+"): "+part;
        }
      while(part!="")
        {
         string line=part;
         part="";
         if(::StringLen(line)>M_TOOLTIP_TRADE_LINE_CHARS)
           {
            int cut=-1;
            for(int at=::StringFind(line,", ");at>=0 && at<M_TOOLTIP_TRADE_LINE_CHARS;at=::StringFind(line,", ",at+1))
               cut=at;
            if(cut>0)
              {
               part="   "+::StringSubstr(line,cut+2);
               line=::StringSubstr(line,0,cut+1);
              }
           }
         const int n=::ArraySize(m_tooltip_trade_lines);
         ::ArrayResize(m_tooltip_trade_lines,n+1,16);
         m_tooltip_trade_lines[n]=line;
        }
     }
   const int over=::ArraySize(m_tooltip_trade_lines)-M_TOOLTIP_TRADE_LINES;
   if(over>0)
      ::ArrayRemove(m_tooltip_trade_lines,0,over);   // the newest lines stay
   //--- Its text, its size and its place: the width of the chart is the one CChartObj keeps (read at CHARTEVENT_CHART_CHANGE), the chart is not asked.
   //--- Change 2026-11-28: was ChartGetInteger(CHART_WIDTH_IN_PIXELS) at each event, it waits for the chart: 4.4-24.4 s an event (MY DEBUG CGUIPannel::OnChartEvent)
   m_tooltip_trade.HeaderText(blocked ? "Entry blocked" : "Trading Action");
   m_tooltip_trade.HeaderColor(blocked ? clrFireBrick : C'50,50,50');
   m_tooltip_trade.ClearStrings();
   const int lines=::ArraySize(m_tooltip_trade_lines);
   for(int i=0;i<lines;i++)
      m_tooltip_trade.AddString(m_tooltip_trade_lines[i]);
   m_tooltip_trade.Resize(M_TOOLTIP_TRADE_WIDTH,25+15*lines+5);
   const int chart_width=(m_ChartObj!=NULL ? m_ChartObj.WidthInPixels() : 0);
   m_tooltip_trade.Moving(::MathMax(chart_width-M_TOOLTIP_TRADE_WIDTH-M_TOOLTIP_TRADE_GAP,0),M_TOOLTIP_TRADE_GAP);
   m_tooltip_trade.ShowTooltip();
   const uint now=::GetTickCount();
   m_tooltip_trade_fade_at=now+M_TOOLTIP_TRADE_SHOW_MS;
   m_tooltip_trade_hide_at=m_tooltip_trade_fade_at+M_TOOLTIP_TRADE_HIDE_MS;
  }
 //+------------------------------------------------------------------+
 //| New in V5: the tooltip of a Trading Action fades after its time,  |
 //| then is hidden (its fade steps: CTooltip::OnTimerEvent)           |
 //+------------------------------------------------------------------+
 void CGUIPannel::OnTimer_TradeAction(void)
  {
   if(m_tooltip_trade_hide_at==0)
      return;
   const uint now=::GetTickCount();
   if(m_tooltip_trade_fade_at!=0 && now>=m_tooltip_trade_fade_at)
     {
      m_tooltip_trade.FadeOutTooltip();
      m_tooltip_trade_fade_at=0;
     }
   if(now>=m_tooltip_trade_hide_at)
     {
      m_tooltip_trade.Hide();
      m_tooltip_trade_hide_at=0;
     }
  }
#endif // CGUIPANNEL_SOUNDANDMESSAGEALERTS_MQH
