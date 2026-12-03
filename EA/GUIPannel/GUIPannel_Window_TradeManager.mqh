//+------------------------------------------------------------------+
//|                                  GUIPannel_Window_TradeManager.mqh |
//| The Trade Manage window (m_window_tradeManage): the tabs         |
//| (ENUM_TAB_TRADE), the Columns button in the header of the tabs,  |
//| the helpers every table of the window uses (CreateTable_Trade,   |
//| FormatTradeRows), and the layout of the columns, kept in a file  |
//| of the layout folder, FillTable_Trade (a query on the table      |
//| Orders). The tables of the tabs: the History, the Open and the   |
//| By Basket tab have their own module, the others come with theirs |
//+------------------------------------------------------------------+
#ifndef CGUIPANNEL_WINDOW_TRADEMANAGER_MQH
#define CGUIPANNEL_WINDOW_TRADEMANAGER_MQH
#include "GUIPannel.mqh"
 //--- The tabs of the window, under its caption: the header on top, the content fills what is left
 bool CGUIPannel::CreateTabs_TradeManage(void)
  {
   string tabs_names[TAB_TRADE_TOTAL]={"By Symbol","Open","By Basket","Pending","History"};   // the order of ENUM_TAB_TRADE
   m_tabs_tradeManage.PositionMode(TABS_TOP);
   m_tabs_tradeManage.AutoXResizeMode(true);
   m_tabs_tradeManage.AutoYResizeMode(true);
   m_tabs_tradeManage.AutoXResizeRightOffset(1);
   m_tabs_tradeManage.AutoYResizeBottomOffset(1);
   for(int i=0;i<TAB_TRADE_TOTAL;i++)
      m_tabs_tradeManage.AddTab(tabs_names[i],100);
   m_window_tradeManage.AddChild(&m_tabs_tradeManage);
   if(!m_tabs_tradeManage.CreateTabs(this.m_chart_id,M_SUBWINDOW_MAIN,"TabsTradeManage",1,2*M_CONTROL_HEIGHT))   // under the caption and the header of the tabs
      return false;
   //--- The Columns button: a child of the tabs, at the right end of their header row
   m_btn_table_columns.SetText("Columns...");
   m_btn_table_columns.IconFile(IMAGE_RESOURCE_BMP16_ARROWRIGHT_BLUE_BMP);
   m_btn_table_columns.IconFilePressed(IMAGE_RESOURCE_BMP16_ARROWDOWN_BLUE_BMP);
   m_tabs_tradeManage.AddChild(&m_btn_table_columns);
   return m_btn_table_columns.Create(this.m_chart_id,M_SUBWINDOW_MAIN,"BtnTableColumns",m_tabs_tradeManage.Width()-M_BUTTON_TRADEMANAGE_WIDTH,-M_CONTROL_HEIGHT+1,M_BUTTON_TRADEMANAGE_WIDTH,M_CONTROL_HEIGHT);
  }
 //--- A table in a tab (tab<0: in the Order detail window): it takes the body of the tab; the columns, their captions, their widths and the ones with numbers (on the right) are given.
 //--- The Direction (direction_column<0: none) has a picture for its header and for each cell, in the middle of its column; a Spread has the picture of the spread for its header, in the middle;
 //--- the Detail (detail_column<0: none) has the picture of the information
 bool CGUIPannel::CreateTable_Trade(CTable &table,const string name,const int tab,const int columns,const string &captions[],const int &widths[],const int &numbers[],
                                    const int direction_column,const int &spread_columns[],const int detail_column)
  {
   table.TableSize(columns,0);
   table.View().ShowHeaders(true);
   table.View().ColumnResizeMode(true);
   table.View().SelectableRow(true);
   table.View().LightsHover(true);
   table.View().IsSortMode(true);
   table.AutoXResizeMode(true);
   table.AutoXResizeRightOffset(tab>=0 ? 0 : 1);
   table.AutoYResizeMode(true);
   table.AutoYResizeBottomOffset(tab>=0 ? 0 : 1);
   int x=0,y=0,w=0,h=0;
   if(tab>=0)
     {
      m_tabs_tradeManage.AddToElementsArray(tab,table);
      w=m_tabs_tradeManage.Width();
      h=m_tabs_tradeManage.Height();
     }
   else
     {
      m_window_order_detail.AddChild(&table);
      x=1;
      y=M_CONTROL_HEIGHT;   // under the caption of the window
      w=m_window_order_detail.Width()-2;
      h=m_window_order_detail.Height()-M_CONTROL_HEIGHT-1;
     }
   if(!table.CreateTable(this.m_chart_id,M_SUBWINDOW_MAIN,name,x,y,w,h))
      return false;
   CTableHeaderView *header=table.View().GetHeaderViewPointer();
   header.ColumnsWidth(widths);
   for(int c=0;c<columns;c++)
      table.SetHeaderText(c,captions[c]);
   for(int i=0;i<::ArraySize(numbers);i++)
      table.ColumnContentAlign(numbers[i],ALIGN_RIGHT);   // the cells of a column on the right, the caption stays centered
   int offsets[];
   ::ArrayResize(offsets,columns);
   ::ArrayInitialize(offsets,3);
   uint spread_img[]={IMAGE_RESOURCE_BMP16_SPREADRED_PNG};
   for(int i=0;i<::ArraySize(spread_columns);i++)
     {
      table.SetHeaderImage(spread_columns[i],spread_img);   // the caption stays for the window of the columns, the header shows the picture
      offsets[spread_columns[i]]=(widths[spread_columns[i]]-16)/2;   // the picture is 16 wide: in the middle
     }
   header.ImageXOffset(offsets);
   if(direction_column>=0)
     {
      uint direction_header_img[]={IMAGE_RESOURCE_BMP16_ORDER_DIR_PNG};
      table.SetHeaderImage(direction_column,direction_header_img);
      table.ColumnContentAlign(direction_column,ALIGN_CENTER);
     }
   if(detail_column>=0)
     {
      uint detail_header_img[]={IMAGE_RESOURCE_BMP16_INFO_BMP};
      table.SetHeaderImage(detail_column,detail_header_img);
      table.ColumnContentAlign(detail_column,ALIGN_CENTER);
     }
   table.View().Rebuild(true);
   return true;
  }
 //--- The window, born hidden: the tabs with the Columns button and the tables of the tabs that have one (TableOfTab_TradeManage)
 bool CGUIPannel::CreateWindow_TradeManage(const string caption_text,const int x_gap,const int y_gap)
  {
   m_window_tradeManage.FontSize(DEF_FONT_SIZE);
   m_window_tradeManage.IsMovable(true);
   m_window_tradeManage.ResizeMode(true);
   m_window_tradeManage.CloseButtonIsUsed(true);
   m_window_tradeManage.CollapseButtonIsUsed(true);
   m_window_tradeManage.TooltipsButtonIsUsed(false);
   m_window_tradeManage.FullscreenButtonIsUsed(false);
   m_window_tradeManage.SetObjectType(OBJECT_DE_TYPE_GUICONTROL_WINDOW_DIALOG);
   if(!m_window_tradeManage.CreateWindow(this.m_chart_id,M_SUBWINDOW_MAIN,caption_text,x_gap,y_gap,M_WINDOW_TRADEMANAGE_WIDTH,M_WINDOW_TRADEMANAGE_HEIGHT))
      return false;
   if(!CreateTabs_TradeManage())
      return false;
   if(!this.CreateTable_TradeManagerTabHistory() || !this.CreateTable_TradeManagerPosition() || !this.CreateTable_TradeManagerOpenPositionByBasket())   // the tabs that have a table: History, Open, By Basket
      return false;
   m_tabs_tradeManage.SelectTab(TAB_TRADE_HISTORY_POSITION);   // the first tab with a table
   m_btn_table_columns.Hide();   // it is there for the tabs that have a table: the window shows it when it opens
   return true;
  }
 //--- The table of a tab: NULL for a tab that has none yet
 CTable *CGUIPannel::TableOfTab_TradeManage(const int tab)
  {
   if(tab==TAB_TRADE_HISTORY_POSITION)
      return GetPointer(m_table_trade_history);
   if(tab==TAB_TRADE_OPEN_POSITION)
      return GetPointer(m_table_open_position);
   if(tab==TAB_TRADE_OPEN_POSITION_BY_BASKET)
      return GetPointer(m_table_open_position_by_basket);
   return NULL;
  }
 //--- The file of the columns the user chose for the table of a tab
 string CGUIPannel::LayoutFile_TradeManage(const int tab) const
  {
   return EA_LAYOUT_FOLDER+"\\TradeManage"+(string)tab+"_column.txt";
  }
 //--- The columns the user chose: a file of the layout folder for each table, a line for each column in the order shown:
 //--- "Time open=1" (shown) or "Time open=0" (hidden); a column is found by its caption, so a column added later does not shift the others
 void CGUIPannel::SaveLayout_Table(CTable &table,const string file)
  {
   ::FolderCreate(EA_LAYOUT_FOLDER);
   int handle=::FileOpen(file,FILE_WRITE|FILE_TXT|FILE_ANSI);
   if(handle==INVALID_HANDLE)
      return;
   for(int p=0;p<table.ColumnsTotal();p++)
     {
      int column=table.ColumnAtPosition(p);
      ::FileWrite(handle,table.ColumnCaption(column)+"="+(table.IsColumnShown(column) ? "1" : "0"));
     }
   ::FileClose(handle);
  }
 void CGUIPannel::LoadLayout_Table(CTable &table,const string file)
  {
   int handle=::FileOpen(file,FILE_READ|FILE_TXT|FILE_ANSI);
   if(handle==INVALID_HANDLE)
      return;
   int total=table.ColumnsTotal();
   int order[],unknown=0;
   bool seen[],shown[];
   ::ArrayResize(seen,total);
   ::ArrayResize(shown,total);
   ::ArrayInitialize(seen,false);
   ::ArrayInitialize(shown,true);
   while(!::FileIsEnding(handle))
     {
      string line=::FileReadString(handle);
      int equal=::StringFind(line,"=");
      if(equal<1)
         continue;
      string caption=::StringSubstr(line,0,equal);
      bool found=false;
      for(int c=0;c<total && !found;c++)
         if(!seen[c] && table.ColumnCaption(c)==caption)
           {
            found=true;
            seen[c]=true;
            shown[c]=(::StringSubstr(line,equal+1)!="0");
            ::ArrayResize(order,::ArraySize(order)+1);
            order[::ArraySize(order)-1]=c;
           }
      if(!found)
         unknown++;
     }
   ::FileClose(handle);
   //--- The columns of the table are not the ones the file was written for (one removed or renamed): the order of the table is the default one,
   //--- and the file is written again by the next choice of the user
   if(unknown>0)
     {
      ::Print(__FUNCTION__,": the columns of the table are not the ones of ",file,", its default order is used");
      return;
     }
   //--- Change 2026-11-28: a column added since (Comment, Source) goes before the first column that comes after it in the default order (the fixed
   //--- columns at the right, Profit and Detail, stay at the right), shown; the choice of the user stays
   for(int c=0;c<total;c++)
     {
      if(seen[c])
         continue;
      const int n=::ArraySize(order);
      int at=n;
      for(int p=0;p<n && at==n;p++)
         if(order[p]>c)
            at=p;
      ::ArrayResize(order,n+1);
      for(int p=n;p>at;p--)
         order[p]=order[p-1];
      order[at]=c;
     }
   string places="",flags="";   // the layout of the table: "the column of each place|shown flag of each column"
   for(int i=0;i<total;i++)
     {
      places+=(i>0 ? "," : "")+(string)order[i];
      flags+=(i>0 ? "," : "")+(shown[i] ? "1" : "0");
     }
   if(!table.ColumnsLayout(places+"|"+flags,false))
      ::Print(__FUNCTION__,": the saved columns of ",file," do not fit the table, the default ones are kept");
  }
 //--- The rows as the user reads them: the symbol of the chart is in colour (as in the other tables), Buy and Sell are pictures instead of words,
 //--- a gain is green and a loss is red, and a button with the information picture opens the detail of the order (a column < 0 is not there)
 void CGUIPannel::FormatTradeRows(CTable &table,const int rows,const int symbol_column,const int direction_column,const int profit_column,const int detail_column)
  {
   uint symbol_img[]={IMAGE_RESOURCE_BMP16_BAR_CHART_BMP,IMAGE_RESOURCE_BMP16_BAR_CHART_COLORLESS_BMP};
   uint side_img[]  ={IMAGE_RESOURCE_BMP16_ORDER_BUY_PNG,IMAGE_RESOURCE_BMP16_ORDER_SELL_PNG};
   uint detail_img[]={IMAGE_RESOURCE_BMP16_INFO_BMP};
   for(int row=0;row<rows;row++)
     {
      if(symbol_column>=0)
        {
         CTableCellView *symbol=table.CellView(symbol_column,row);
         if(symbol!=NULL)
           {
            symbol.SetImages(symbol_img);
            symbol.ChangeImage(table.Cell(symbol_column,row).ValueS()==::Symbol() ? 0 : 1);
           }
        }
      if(direction_column>=0)
        {
         string side=table.Cell(direction_column,row).ValueS();
         CTableCellView *direction=table.CellView(direction_column,row);
         if(direction!=NULL)
           {
            direction.SetImages(side_img);
            direction.ChangeImage(side=="BUY" ? 0 : 1);
           }
         table.SetValue(direction_column,row,"");   // the picture says it
        }
      if(profit_column>=0)
        {
         CTableCellView *profit=table.CellView(profit_column,row);
         if(profit!=NULL)
           {
            string text=table.Cell(profit_column,row).ValueS();
            double amount=::StringToDouble(text);
            profit.TextColor(text=="" || amount==0 ? clrNONE : (amount>0 ? M_COLOR_PROFIT : M_COLOR_LOSS));
           }
        }
      if(detail_column>=0)
        {
         CTableCellView *detail=table.CellView(detail_column,row);
         if(detail!=NULL)
           {
            detail.CellType(CELL_BUTTON);
            detail.SetImages(detail_img);
           }
        }
     }
  }
  //--- The rows, every cell as text, row after row: the rows are made at once (AddRow one by one took 30 ms each); a spread comes as a difference of prices and is shown in points; the fee (fee_column<0: none) is the whole cost of the trade: the half spreads, which come as
 //--- a difference of prices, in money by the volume of its row, plus its commission and its swap (they are costs already: negative); shown with two decimals, blank when the spread is not known.
 //--- Gives back the number of rows; the table is not drawn: the caller puts the pictures of the cells, then draws
 int CGUIPannel::FillTable_Trade(CTable &table,const string &cells[],const int rows,const int columns,const int symbol_column,const int &spread_columns[],
                                const int fee_column,const int volume_column,const int commission_column,const int swap_column)
  {
   table.TableSize(columns,rows);
   for(int row=0;row<rows;row++)
     {
      string symbol=cells[row*columns+symbol_column];
      double point=::SymbolInfoDouble(symbol,SYMBOL_POINT);
      double tick_size=::SymbolInfoDouble(symbol,SYMBOL_TRADE_TICK_SIZE);
      double tick_value=::SymbolInfoDouble(symbol,SYMBOL_TRADE_TICK_VALUE);
      for(int c=0;c<columns;c++)
        {
         string value=cells[row*columns+c];
         if(c==fee_column && volume_column>=0)   // the price difference to money: ticks of it, the value of a tick, the volume; then the commission and the swap
            value=(value=="" || tick_size<=0 ? "" : ::DoubleToString(-::StringToDouble(value)/tick_size*tick_value*::StringToDouble(cells[row*columns+volume_column])
                                                                     +(commission_column>=0 ? ::StringToDouble(cells[row*columns+commission_column]) : 0)
                                                                     +(swap_column>=0 ? ::StringToDouble(cells[row*columns+swap_column]) : 0),2));
         for(int s=0;s<::ArraySize(spread_columns);s++)
            if(c==spread_columns[s])
               value=(value=="" || point<=0 ? "" : ::DoubleToString(::StringToDouble(value)/point,0));
         table.SetValue(c,row,value);
        }
     }
   return rows;
  }
 //--- New 2026-11-26: the table shows the same rows as before (keys[] = shown_keys[]): only the values are set, a cell whose value did not change
 //--- is not drawn (CTableCell::SetValue, CTableView::Update), the profit takes its colour. False: the rows changed, the caller fills and draws the
 //--- whole table (then shown_keys[] = keys[]). Was: the whole table filled, formatted and rebuilt at each change of the profit (25-43 ms an event
 //--- with 11 positions, MY DEBUG 2026-11-26; Avoid Bug of skills\rules\2. CodingRule.md: keep what is there, change only what changed)
 bool CGUIPannel::UpdateTable_TradeCells(CTable &table,const string &cells[],const int rows,const int columns,const string &keys[],string &shown_keys[],
                                         const int direction_column,const int profit_column)
  {
   bool same=(::ArraySize(shown_keys)==rows);
   for(int row=0;row<rows && same;row++)
      same=(shown_keys[row]==keys[row]);
   if(!same)
     {
      ::ArrayResize(shown_keys,rows);
      for(int row=0;row<rows;row++)
         shown_keys[row]=keys[row];
      return false;
     }
   for(int row=0;row<rows;row++)
      for(int c=0;c<columns;c++)
        {
         if(c==direction_column)
            continue;   // a picture (FormatTradeRows), its text is ""
         const string value=cells[row*columns+c];
         if(c==profit_column)
           {
            CTableCellView *profit=table.CellView(profit_column,row);
            CTableCell *cell=table.Cell(profit_column,row);
            if(profit!=NULL && cell!=NULL && cell.ValueS()!=value)
              {
               const double amount=::StringToDouble(value);
               profit.TextColor(value=="" || amount==0 ? clrNONE : (amount>0 ? M_COLOR_PROFIT : M_COLOR_LOSS));   // as FormatTradeRows
              }
           }
         table.SetValue(c,row,value);   // the same value: nothing to draw
        }
   table.Update(true);
   return true;
  }
 //--- Create the Trade Manage window and its tables on first open
 bool CGUIPannel::EnsureTradeManageWindow(void)
  {
   if(m_trade_manage_made)
      return true;
   m_window_tradeManage.Hide();
   this.AddChild(&m_window_tradeManage);
   if(!CreateWindow_TradeManage("Trade Manage",60,60))
     {
      ::Print(__FUNCTION__," > Failed to create the Trade Manage window!");
      return false;
     }
   m_trade_manage_made=true;
   return true;
  }
 //--- The window opens with the rows of the tables as the history of the account has them now; the Columns button is there when the tab has a table
 void CGUIPannel::OpenWindow_TradeManage(void)
  {
   if(!this.EnsureTradeManageWindow())
      return;
   m_window_tradeManage.OpenWindow();
   if(this.TableOfTab_TradeManage(m_tabs_tradeManage.SelectedTab())!=NULL)
      m_btn_table_columns.Show();
   else
      m_btn_table_columns.Hide();
   this.RefreshTables_TradeManage();
  }
 //--- The tables are read again when the window is open (the EA says the history has a new line)
 void CGUIPannel::RefreshTables_TradeManage(void)
  {
   if(!m_trade_manage_made || !m_window_tradeManage.IsVisible())
      return;
   this.FillTable_TradeManagerTabHistory();
   this.FillTable_TradeManagerPosition();
   this.FillTable_TradeManagerOpenPositionByBasket();
   ::ChartRedraw(this.m_chart_id);
  }
 //+------------------------------------------------------------------+
 //| What the user did in the Trade Manage window                     |
 //+------------------------------------------------------------------+
 void CGUIPannel::OnEvent_Window_TradeManage(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   if(!m_trade_manage_made)
      return;
   //--- The window changed its width: the Columns button stays at the right end of the header of the tabs
   if(id==CHARTEVENT_CUSTOM+WINDOW_EVENT_CHANGE_XSIZE && lparam==m_window_tradeManage.ObjectID())
     {
      m_btn_table_columns.Move(m_window_tradeManage.X()+m_window_tradeManage.Width()-1-M_BUTTON_TRADEMANAGE_WIDTH,m_tabs_tradeManage.Y()-M_CONTROL_HEIGHT+1);
      return;
     }
   //--- The window of the columns was closed (its X button): the arrow of the button goes back to the right
   if(id==CHARTEVENT_CUSTOM+WINDOW_EVENT_CLOSE_DIALOG_BOX && m_btn_table_columns.State())
     {
      CTable *table=this.TableOfTab_TradeManage(m_tabs_tradeManage.SelectedTab());
      CGElement *columns_open=(table!=NULL) ? table.ColumnsWindow() : NULL;
      if(columns_open==NULL || !columns_open.IsVisible())
         m_btn_table_columns.SetState(false);
      return;
     }
   //--- A tab was chosen: the Columns button is there only for a tab that has a table, the window of the columns of the other tabs is closed
   if(id==CHARTEVENT_CUSTOM+CLICK_EVENT_TAB && lparam==m_tabs_tradeManage.ObjectID() && m_window_tradeManage.IsVisible())
     {
      for(int tab=0;tab<TAB_TRADE_TOTAL;tab++)
        {
         CTable *other=this.TableOfTab_TradeManage(tab);
         CGElement *columns_other=(other!=NULL) ? other.ColumnsWindow() : NULL;
         if(columns_other!=NULL)
            columns_other.Hide();
        }
      m_btn_table_columns.SetState(false);
      if(this.TableOfTab_TradeManage(m_tabs_tradeManage.SelectedTab())!=NULL)
         m_btn_table_columns.Show();
      else
         m_btn_table_columns.Hide();
      return;
     }
   if(id==CHARTEVENT_CUSTOM+CLICK_EVENT_BUTTON)
     {
      //--- ON: the table of the tab that is open shows its own window to choose the columns, OFF: the window closes
      if(lparam==m_btn_table_columns.ObjectID())
        {
         CTable *table=this.TableOfTab_TradeManage(m_tabs_tradeManage.SelectedTab());
         if(table==NULL)
            return;
         if(dparam==0)
           {
            CGElement *columns_off=table.ColumnsWindow();
            if(columns_off!=NULL)
               columns_off.Hide();
            ::ChartRedraw(this.m_chart_id);
            return;
           }
         table.ShowColumns();
         CGElement *columns=table.ColumnsWindow();
         if(columns!=NULL)
            columns.BringToTop();   // its window is made on the first call: on top, or the window of the table covers it
         return;
        }
      //--- New 2026-11-27: Manage / Close of a row of the By Basket tab: its key (shown rows) is "symbol BUY" / "symbol SELL"
      if(lparam==m_table_open_position_by_basket.ObjectID())
        {
         int column,row;
         if(!m_table_open_position_by_basket.CellIndexes(sparam,column,row) || (column!=COL_B_MANAGE && column!=COL_B_CLOSE) ||
            row<0 || row>=::ArraySize(m_shown_open_position_by_basket))
            return;
         const string key=m_shown_open_position_by_basket[row];
         const int space=::StringFind(key," ");
         if(space<1)
            return;
         const string symbol=::StringSubstr(key,0,space);
         const bool buy=(::StringSubstr(key,space+1)=="BUY");
         if(column==COL_B_MANAGE)
            this.ManageBasket(symbol,buy);
         else
            this.EventSend((ushort)TRADE_SETUP_EVENT_CLOSE_BASKET,(buy ? SIGNAL_DIRECTION_BUY : SIGNAL_DIRECTION_SELL),0,symbol);
         return;
        }
      //--- The Detail button of a row: the window of the order opens with what happened to its position. The table says it is its Detail column
      //--- (the last one) and its Position ID column (found by its caption)
      for(int tab=0;tab<TAB_TRADE_TOTAL;tab++)
        {
         CTable *table=this.TableOfTab_TradeManage(tab);
         if(table==NULL || lparam!=table.ObjectID())
            continue;
         int column,row;
         if(!table.CellIndexes(sparam,column,row) || column!=table.ColumnsTotal()-1)
            return;
         for(int c=0;c<table.ColumnsTotal();c++)
            if(table.ColumnCaption(c)=="Position ID")
              {
               this.OpenWindow_OrderDetail(::StringToInteger(table.Cell(c,row).ValueS()));
               return;
              }
         return;
        }
      return;
     }
   //--- The user chose the columns of a table: the layout is kept
   if(id==CHARTEVENT_CUSTOM+CHANGE_EVENT_TABLE_COLUMNS)
      for(int tab=0;tab<TAB_TRADE_TOTAL;tab++)
        {
         CTable *table=this.TableOfTab_TradeManage(tab);
         if(table!=NULL && lparam==table.ObjectID())
            this.SaveLayout_Table(*table,this.LayoutFile_TradeManage(tab));
        }
  }
#endif // CGUIPANNEL_WINDOW_TRADEMANAGER_MQH
