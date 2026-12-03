//+------------------------------------------------------------------+
//|                                     GUIPannel_Window_OrderDetail.mqh |
//| The Order detail window (m_window_order_detail): what happened to |
//| a position, one row each, oldest first: its order, each change   |
//| that the terminal has: its orders and its deals (the list of     |
//| CHistoryCollection), with the Bid and the Ask of a deal, and the  |
//| changes of its SL / TP (CTradingControl::Read_RAM). Any table of  |
//| the panel with an order or a position opens it with              |
//| OpenWindow_OrderDetail(position_id). Live: working on RAM          |
//| (TradingOrderDetail before it is written), a trading event of the |
//| position shown fills it again (OnChartEvent of CGUIPannel)        |
//+------------------------------------------------------------------+
#ifndef CGUIPANNEL_WINDOW_ORDERDETAIL_MQH
#define CGUIPANNEL_WINDOW_ORDERDETAIL_MQH
#include "GUIPannel.mqh"
 //--- The window, born hidden, with its table
 bool CGUIPannel::CreateWindow_OrderDetail(const string caption_text,const int x_gap,const int y_gap)
  {
   m_window_order_detail.FontSize(DEF_FONT_SIZE);
   m_window_order_detail.IsMovable(true);
   m_window_order_detail.ResizeMode(true);
   m_window_order_detail.CloseButtonIsUsed(true);
   m_window_order_detail.CollapseButtonIsUsed(true);
   m_window_order_detail.TooltipsButtonIsUsed(false);
   m_window_order_detail.FullscreenButtonIsUsed(false);
   m_window_order_detail.SetObjectType(OBJECT_DE_TYPE_GUICONTROL_WINDOW_DIALOG);
   if(!m_window_order_detail.CreateWindow(this.m_chart_id,M_SUBWINDOW_MAIN,caption_text,x_gap,y_gap,M_WINDOW_ORDERDETAIL_WIDTH,M_WINDOW_ORDERDETAIL_HEIGHT))
      return false;
   if(!CreateTable_Trade(m_table_order_detail,"TableOrderDetail",WRONG_VALUE,COLUMNS_ORDER_DETAIL_TOTAL,ORDER_DETAIL_CAPTION,ORDER_DETAIL_WIDTH,ORDER_DETAIL_NUMBER_COLUMNS,
                         COL_O_DIRECTION,ORDER_DETAIL_SPREAD_COLUMNS,WRONG_VALUE))
      return false;
   this.LoadLayout_Table(m_table_order_detail,this.LayoutFile_OrderDetail());
   //--- New 2026-11-28: the Columns button on the caption, left of its buttons (as m_btn_table_columns of the Trade Manage window, the same window of the columns of CTable)
   m_btn_order_detail_columns.SetText("Columns...");
   m_btn_order_detail_columns.IconFile(IMAGE_RESOURCE_BMP16_ARROWRIGHT_BLUE_BMP);
   m_btn_order_detail_columns.IconFilePressed(IMAGE_RESOURCE_BMP16_ARROWDOWN_BLUE_BMP);
   m_window_order_detail.GetCaptionPointer().AddChild(&m_btn_order_detail_columns);
   return m_btn_order_detail_columns.Create(this.m_chart_id,M_SUBWINDOW_MAIN,"BtnOrderDetailColumns",
                                            m_window_order_detail.Width()-m_window_order_detail.CaptionRightLimit()-M_BUTTON_TRADEMANAGE_WIDTH,0,M_BUTTON_TRADEMANAGE_WIDTH,M_CONTROL_HEIGHT);
  }
 //--- New 2026-11-28: the file of the columns the user chose for the table of the window
 string CGUIPannel::LayoutFile_OrderDetail(void) const
  {
   return EA_LAYOUT_FOLDER+"\\OrderDetail_column.txt";
  }
 //+------------------------------------------------------------------+
 //| New 2026-11-28: the Columns button of the window: ON the window  |
 //| of the columns of its table (CTable::ShowColumns), OFF it closes; |
 //| the choice of the user is kept (SaveLayout_Table)                 |
 //+------------------------------------------------------------------+
 void CGUIPannel::OnEvent_Window_OrderDetail(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   //--- The window changed its width: the button stays left of the buttons of the caption
   if(id==CHARTEVENT_CUSTOM+WINDOW_EVENT_CHANGE_XSIZE && lparam==m_window_order_detail.ObjectID())
     {
      m_btn_order_detail_columns.Move(m_window_order_detail.X()+m_window_order_detail.Width()-m_window_order_detail.CaptionRightLimit()-M_BUTTON_TRADEMANAGE_WIDTH,m_window_order_detail.Y());
      return;
     }
   if(id==CHARTEVENT_CUSTOM+CLICK_EVENT_BUTTON && lparam==m_btn_order_detail_columns.ObjectID())
     {
      if(dparam==0)
        {
         CGElement *columns_off=m_table_order_detail.ColumnsWindow();
         if(columns_off!=NULL)
            columns_off.Hide();
         ::ChartRedraw(this.m_chart_id);
         return;
        }
      m_table_order_detail.ShowColumns();
      CGElement *columns=m_table_order_detail.ColumnsWindow();
      if(columns!=NULL)
         columns.BringToTop();   // its window is made on the first call: on top, or the window of the table covers it
      return;
     }
   //--- The window of the columns was closed (its X button): the arrow of the button goes back to the right
   if(id==CHARTEVENT_CUSTOM+WINDOW_EVENT_CLOSE_DIALOG_BOX && m_btn_order_detail_columns.State())
     {
      CGElement *columns_open=m_table_order_detail.ColumnsWindow();
      if(columns_open==NULL || !columns_open.IsVisible())
         m_btn_order_detail_columns.SetState(false);
      return;
     }
   //--- The user chose the columns: the layout is kept
   if(id==CHARTEVENT_CUSTOM+CHANGE_EVENT_TABLE_COLUMNS && lparam==m_table_order_detail.ObjectID())
      this.SaveLayout_Table(m_table_order_detail,this.LayoutFile_OrderDetail());
  }
 //--- The Detail button of a row: the table is filled, then the window opens
 void CGUIPannel::OpenWindow_OrderDetail(const long position_id)
  {
   m_order_detail_position=position_id;
   this.FillTable_OrderDetail(position_id);
   m_window_order_detail.OpenWindow();
   ::ChartRedraw(this.m_chart_id);
  }
 //--- The orders and the deals of the position (the terminal; the Bid / Ask of a deal put on it by CTradingControl) and the changes of its SL / TP
 //--- (CTradingControl::Read_RAM), oldest first. A zero is left blank
 void CGUIPannel::FillTable_OrderDetail(const long position_id)
  {
   CArrayObj *list=(m_HistoryCollection!=NULL ? m_HistoryCollection.GetList() : NULL);
   if(list==NULL)
      return;
   long change_time[],change_event[];
   double change_sl[],change_tp[];
   string change_source[];   // New 2026-11-28: who changed the SL / TP (TradingOrderDetail.source)
   const int changes=(m_TradingControl!=NULL ? m_TradingControl.Read_RAM(position_id,change_time,change_event,change_sl,change_tp,change_source) : 0);
   long keys[][2];   // the time, the index in the list (a change of the SL / TP: -1 - its index)
   int found=0;
   string symbol="",direction="";
   for(int i=0;i<list.Total();i++)
     {
      COrder *order=list.At(i);
      if(order==NULL || order.GetProperty(ORDER_PROP_POSITION_ID)!=position_id)
         continue;
      const long status=order.GetProperty(ORDER_PROP_STATUS);
      if(status!=ORDER_STATUS_HISTORY_ORDER && status!=ORDER_STATUS_HISTORY_PENDING && status!=ORDER_STATUS_DEAL)
         continue;
      if(status==ORDER_STATUS_DEAL && order.GetProperty(ORDER_PROP_TYPE)>ORDER_TYPE_SELL)
         continue;
      ::ArrayResize(keys,found+1);
      keys[found][0]=order.GetProperty(ORDER_PROP_TIME_OPEN);
      keys[found][1]=i;
      found++;
      if(symbol=="")
        {
         const long type=order.GetProperty(ORDER_PROP_TYPE);
         symbol=order.GetProperty(ORDER_PROP_SYMBOL);
         direction=(type==ORDER_TYPE_BUY || type==ORDER_TYPE_BUY_LIMIT || type==ORDER_TYPE_BUY_STOP || type==ORDER_TYPE_BUY_STOP_LIMIT ? "BUY" : "SELL");
        }
     }
   for(int j=0;j<changes;j++)
     {
      ::ArrayResize(keys,found+1);
      keys[found][0]=change_time[j];
      keys[found][1]=-1-j;
      found++;
     }
   if(found>1)
      ::ArraySort(keys);
   int rows=::MathMin(found,ORDER_DETAIL_ROWS_MAX);
   string cells[];
   ::ArrayResize(cells,rows*COLUMNS_ORDER_DETAIL_TOTAL);
   const int digits=(int)::SymbolInfoInteger(symbol,SYMBOL_DIGITS);
   for(int row=0;row<rows;row++)
     {
      string time=::TimeToString((datetime)(keys[row][0]/1000),TIME_DATE|TIME_SECONDS);
      ::StringReplace(time,".","-");
      int c=row*COLUMNS_ORDER_DETAIL_TOTAL;
      if(keys[row][1]<0)
        {
         //--- A change of the SL / TP: no price, volume, Bid / Ask of its own
         const int j=(int)(-1-keys[row][1]);
         const long event=change_event[j];
         cells[c++]=symbol;
         cells[c++]=direction;
         cells[c++]=time;
         cells[c++]=(event==TRADE_EVENT_MODIFY_POSITION_SL ? "MODIFY SL" : event==TRADE_EVENT_MODIFY_POSITION_TP ? "MODIFY TP" : "MODIFY SL/TP");
         cells[c++]="";
         cells[c++]=(change_sl[j]!=0 ? ::DoubleToString(change_sl[j],digits) : "");
         cells[c++]=(change_tp[j]!=0 ? ::DoubleToString(change_tp[j],digits) : "");
         cells[c++]="";
         cells[c++]="";
         cells[c++]="";
         cells[c++]="";
         cells[c++]=change_source[j];
         cells[c++]="";
         continue;
        }
      COrder *order=list.At((int)keys[row][1]);
      const bool deal=(order.GetProperty(ORDER_PROP_STATUS)==ORDER_STATUS_DEAL);
      const long type=order.GetProperty(ORDER_PROP_TYPE);
      const long entry=order.GetProperty(ORDER_PROP_DEAL_ENTRY);
      const double sl=order.GetProperty(ORDER_PROP_SL),tp=order.GetProperty(ORDER_PROP_TP),bid=order.GetProperty(ORDER_PROP_BID),ask=order.GetProperty(ORDER_PROP_ASK);
      cells[c++]=symbol;
      cells[c++]=(type==ORDER_TYPE_BUY || type==ORDER_TYPE_BUY_LIMIT || type==ORDER_TYPE_BUY_STOP || type==ORDER_TYPE_BUY_STOP_LIMIT ? "BUY" : "SELL");   // a pending order too
      cells[c++]=time;
      cells[c++]=(!deal ? "ORDER" : entry==DEAL_ENTRY_IN ? "DEAL IN" : entry==DEAL_ENTRY_OUT ? "DEAL OUT" : entry==DEAL_ENTRY_INOUT ? "DEAL IN/OUT" : "DEAL OUT BY");
      cells[c++]=::DoubleToString(order.GetProperty(ORDER_PROP_PRICE_OPEN),digits);
      cells[c++]=(sl!=0 ? ::DoubleToString(sl,digits) : "");
      cells[c++]=(tp!=0 ? ::DoubleToString(tp,digits) : "");
      cells[c++]=::DoubleToString(order.GetProperty(ORDER_PROP_VOLUME),2);
      cells[c++]=(deal && bid>0 ? ::DoubleToString(bid,digits) : "");
      cells[c++]=(deal && ask>0 ? ::DoubleToString(ask,digits) : "");
      cells[c++]=(deal && bid>0 && ask>0 ? ::DoubleToString(ask-bid,8) : "");
      cells[c++]=(deal && m_TradingControl!=NULL ? m_TradingControl.ActionSource(order) : "");   // New 2026-11-28: who made the deal
      cells[c++]=order.GetProperty(ORDER_PROP_COMMENT);
     }
   this.FillTable_Trade(m_table_order_detail,cells,rows,COLUMNS_ORDER_DETAIL_TOTAL,COL_O_SYMBOL,ORDER_DETAIL_SPREAD_COLUMNS,WRONG_VALUE,WRONG_VALUE,WRONG_VALUE,WRONG_VALUE);
   this.FormatTradeRows(m_table_order_detail,rows,COL_O_SYMBOL,COL_O_DIRECTION,WRONG_VALUE,WRONG_VALUE);
   m_table_order_detail.View().Rebuild(true,true);
  }
#endif // CGUIPANNEL_WINDOW_ORDERDETAIL_MQH
