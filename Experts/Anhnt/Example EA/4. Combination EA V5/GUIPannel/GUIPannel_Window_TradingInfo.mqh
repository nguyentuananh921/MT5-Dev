//+------------------------------------------------------------------+
//|                                 GUIPannel_Window_TradingInfo.mqh |
//| New 2026-11-29: Tab + hover on a candle, or the cursor on the    |
//| marker of an entry: the window of the entries and exits of the   |
//| strategies in that candle (Time to the second, Strategy, Role +  |
//| side). A strategy has no tf (Concepts.md, TF của Slot): the rows |
//| are joined to the candle of the chart by CBarMarkerCollection::  |
//| ReadStrategies_RAM (on RAM, what RAM has not is loaded first).   |
//| The popup of a candle (Shift) keeps the signals and the types.   |
//| Nothing is held here; it is filled only when it opens            |
//+------------------------------------------------------------------+
#ifndef CGUIPANNEL_WINDOW_TRADINGINFO_MQH
#define CGUIPANNEL_WINDOW_TRADINGINFO_MQH
#include "GUIPannel.mqh"
 //+------------------------------------------------------------------+
 //| The window: 3 columns Time | Strategy | Role (+ the arrow of side) |
 //+------------------------------------------------------------------+
 bool CGUIPannel::CreateWindow_TradingInfo(void)
  {
   m_window_trading_infomation.FontSize(DEF_FONT_SIZE);
   m_window_trading_infomation.IsMovable(false);
   m_window_trading_infomation.ResizeMode(false);
   m_window_trading_infomation.CloseButtonIsUsed(false);
   m_window_trading_infomation.CollapseButtonIsUsed(false);
   m_window_trading_infomation.TooltipsButtonIsUsed(false);
   m_window_trading_infomation.FullscreenButtonIsUsed(false);
   if(!m_window_trading_infomation.CreateWindow(this.m_chart_id,M_SUBWINDOW_MAIN,"Trading at Bar",0,0,TRADING_INFO_WINDOW_W,TRADING_INFO_WINDOW_H))
      return false;
   m_table_trading_information_atBar.TableSize(COLUMNS_TRADINGINFO_TOTAL,0);
   m_table_trading_information_atBar.View().ShowHeaders(true);
   m_table_trading_information_atBar.View().SelectableRow(true);
   m_table_trading_information_atBar.View().LightsHover(true);
   m_table_trading_information_atBar.View().IsSortMode(false);
   m_window_trading_infomation.AddChild(&m_table_trading_information_atBar);
   if(!m_table_trading_information_atBar.CreateTable(this.m_chart_id,M_SUBWINDOW_MAIN,"TableTradingInfo",1,M_CONTROL_HEIGHT,
                                                     TRADING_INFO_WINDOW_W-2,TRADING_INFO_WINDOW_H-M_CONTROL_HEIGHT-1))
      return false;
   CTableHeaderView *header=m_table_trading_information_atBar.View().GetHeaderViewPointer();
   header.ColumnsWidth(TRADINGINFO_WIDTH);
   header.TextAlign(TRADINGINFO_HEADER_ALIGN);
   header.TextXOffset(TRADINGINFO_TEXT_X_OFFSET);
   header.ImageXOffset(TRADINGINFO_IMAGE_X_OFFSET);
   m_table_trading_information_atBar.SetHeaderText(COL_TI_TIME,"Time");
   m_table_trading_information_atBar.SetHeaderText(COL_TI_STRATEGY,"Strategy");
   m_table_trading_information_atBar.SetHeaderText(COL_TI_ROLE,"Role");
   m_table_trading_information_atBar.SetHeaderText(COL_TI_PRICE,"Price");
   m_table_trading_information_atBar.View().Rebuild(true);
   return true;
  }
 //+------------------------------------------------------------------+
 //| The entries and exits of the candle go into the table, the oldest |
 //| first (by the time of the row: the tick of an entry on bar 0).    |
 //| Returns how many                                                  |
 //+------------------------------------------------------------------+
 int CGUIPannel::PopulateTable_TradingInfo(const datetime bar_time)
  {
   m_table_trading_information_atBar.DeleteAllRows(false);
   if(m_BarMarkerCollection==NULL || m_StrategyManager==NULL)
      return 0;
   SBarMarkerRow rows[];
   const int total=m_BarMarkerCollection.ReadStrategies_RAM(::Symbol(),bar_time,bar_time,rows);
   ::Print("MY DEBUG TradingInfo: ReadStrategies_RAM ",::TimeToString(bar_time)," -> ",total," rows");   // MY DEBUG 2026-11-29
   if(total==0)
      return 0;
   //--- The order of the rows by their time (a few in a candle)
   int order[];
   ::ArrayResize(order,total);
   for(int i=0;i<total;i++)
     {
      int j=i;
      while(j>0 && rows[order[j-1]].at>rows[i].at)
        {
         order[j]=order[j-1];
         j--;
        }
      order[j]=i;
     }
   uint side_img[]={IMAGE_RESOURCE_BMP16_ARROW_UP_PNG,IMAGE_RESOURCE_BMP16_ARROW_DOWN_PNG};
   const int digits=(int)::SymbolInfoInteger(::Symbol(),SYMBOL_DIGITS);
   for(int i=0;i<total;i++)
      m_table_trading_information_atBar.AddRow();
   for(int row=0;row<total;row++)
     {
      SBarMarkerRow item=rows[order[row]];
      CStrategySetting *strategy=m_StrategyManager.Read_RAM(item.type);
      m_table_trading_information_atBar.View().RowView(row).TextAlign(TRADINGINFO_CONTENT_ALIGN);
      m_table_trading_information_atBar.Cell(COL_TI_TIME,row).SetDatetimeFlags(TIME_MINUTES|TIME_SECONDS);
      m_table_trading_information_atBar.SetValue(COL_TI_TIME,row,(datetime)item.at);
      m_table_trading_information_atBar.SetValue(COL_TI_STRATEGY,row,(strategy!=NULL ? strategy.Name() : (string)item.type));
      m_table_trading_information_atBar.CellView(COL_TI_ROLE,row).SetImages(side_img);
      m_table_trading_information_atBar.CellView(COL_TI_ROLE,row).ChangeImage(item.side==SIGNAL_DIRECTION_BUY ? 0 : 1);   // an exit: the side it closes
      m_table_trading_information_atBar.SetValue(COL_TI_ROLE,row,(item.params==STRATEGY_ROLE_EXIT ? "Exit" : "Entry"));
      //--- The price of the next tick after the row (a row is to the second): Ask for a BUY opened or a SELL closed, else Bid
      MqlTick next[];
      const bool ask=((item.params==STRATEGY_ROLE_EXIT)==(item.side==SIGNAL_DIRECTION_SELL));
      if(::CopyTicks(::Symbol(),next,COPY_TICKS_ALL,(ulong)(item.at+1)*1000,1)==1)
         m_table_trading_information_atBar.SetValue(COL_TI_PRICE,row,::DoubleToString(ask ? next[0].ask : next[0].bid,digits));
     }
   m_table_trading_information_atBar.View().Rebuild(true);
   return total;
  }
 //+------------------------------------------------------------------+
 //| The window opens for a candle: nothing to show, it stays closed   |
 //+------------------------------------------------------------------+
 bool CGUIPannel::OpenWindow_TradingInfo(const int cursor_x,const int cursor_y,const datetime bar_time,const bool by_marker)
  {
   if(this.PopulateTable_TradingInfo(bar_time)==0)
      return false;
   m_trading_info_shown_bar=bar_time;
   m_trading_info_by_marker=by_marker;
   this.MoveWindowBesideCandle(m_window_trading_infomation,bar_time,cursor_x,cursor_y);
   m_window_trading_infomation.Show();
   if(!by_marker)
      CBarMarker::HighlightCandle(m_GraphElementsCollection,bar_time);   // the marker route has its box already
   ::ChartRedraw(this.m_chart_id);
   return true;
  }
 void CGUIPannel::HideWindow_TradingInfo(void)
  {
   m_trading_info_shown_bar=0;
   m_trading_info_by_marker=false;
   CBarMarker::ClearHighlight();
   if(!m_window_trading_infomation.IsVisible())
      return;
   m_window_trading_infomation.Hide();
   ::ChartRedraw(this.m_chart_id);
  }
 //+------------------------------------------------------------------+
 //| Opens: Tab on a candle (or the marker of an entry: the popup of a |
 //| candle hands it over). Closes as the popup of a candle            |
 //| (KeepBesideCandle). Follows its candle when the chart moves       |
 //+------------------------------------------------------------------+
 void CGUIPannel::OnEvent_Window_TradingInfo(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   if(id==CHARTEVENT_CUSTOM+BAR_MARKER_EVENT_LEAVE)
     {
      m_trading_info_by_marker=false;
      return;
     }
   if(id==CHARTEVENT_CHART_CHANGE)
     {
      if(m_trading_info_shown_bar!=0)
        {
         this.MoveWindowBesideCandle(m_window_trading_infomation,m_trading_info_shown_bar,m_window_trading_infomation.X(),m_window_trading_infomation.Y()+CANDLE_INFO_CURSOR_INSET);
         ::ChartRedraw(this.m_chart_id);
        }
      return;
     }
   if(id!=CHARTEVENT_MOUSE_MOVE)
      return;
   const int x=(int)lparam;
   const int y=(int)dparam;
   const bool tab=m_keys.KeyTabState();
   if(m_trading_info_shown_bar!=0)
     {
      if(m_trading_info_by_marker || this.KeepBesideCandle(m_window_trading_infomation,m_trading_info_shown_bar,tab,x,y))
         return;
      this.HideWindow_TradingInfo();
      return;
     }
   if(!tab || this.MouseOverAnyWindow(x,y))
     {
      m_trading_info_last_bar=0;
      return;
     }
   const datetime bar_time=this.BarTimeOfCursor_CandleInfo(x,y);
   if(bar_time==0 || bar_time==m_trading_info_last_bar)
      return;
   m_trading_info_last_bar=bar_time;
   const bool debug_open=this.OpenWindow_TradingInfo(x,y,bar_time,false);
   ::Print("MY DEBUG TradingInfo: Tab on the candle ",::TimeToString(bar_time),": ",(debug_open ? "opened" : "no row of a strategy in it"));   // MY DEBUG 2026-11-29: Tab showed nothing on 12:46 M1
  }
#endif // CGUIPANNEL_WINDOW_TRADINGINFO_MQH
