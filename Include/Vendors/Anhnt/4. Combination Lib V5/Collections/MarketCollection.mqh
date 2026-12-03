//+------------------------------------------------------------------+
//|                                             MarketCollection.mqh |
//|                        Copyright 2019, MetaQuotes Software Corp. |
//|Topic link: https://www.mql5.com/en/articles/5724                 |
//|Lib https://www.mql5.com/en/articles/14710                        |
//+------------------------------------------------------------------+
//--- The pending orders and the positions on the account now (V3 m_list_all_orders): Live on RAM only, never in the database (the table Orders keeps only
//--- the history, CHistoryCollection). Change from V4 before: no line of the table Orders is written or deleted here; MQL5 only.
//--- Change from DoEasy / V3: base CObject -> CBaseObjExt (m_type and Type() are the ones of CBaseObj); no events of its own (V1): the trading events are CTradeEvent's
#property copyright "Copyright 2019, MetaQuotes Software Corp."
#property link      "https://mql5.com/en/users/artmedia70"
#property version   "1.00"
#ifndef __MARKETCOLLECTION_MQH__
#define __MARKETCOLLECTION_MQH__
 //+------------------------------------------------------------------+
 //| Include files                                                    |
 //+------------------------------------------------------------------+
 #include <Arrays\ArrayObj.mqh>
 #include "ListObj.mqh"
 #include "..\Entities\Bases\BaseObjExt.mqh"
 #include "..\Entities\Defines\EventDefines.mqh"
 #include "SymbolsCollection.mqh"
 #include "..\Entities\Trading\Orders\MarketOrder.mqh"
 #include "..\Entities\Trading\Orders\MarketPending.mqh"
 #include "..\Entities\Trading\Orders\MarketPosition.mqh"
 #include "..\Entities\Trading\OrderControl.mqh"
 #include "..\Entities\Trading\Account.mqh"
 #include "..\Entities\Defines\RiskManagementDefines.mqh"
 #ifndef CMARKETCOLLECTION_MQH_DECLARATION
 #define CMARKETCOLLECTION_MQH_DECLARATION
  //+------------------------------------------------------------------+
  //| Collection of market orders and positions                        |
  //+------------------------------------------------------------------+
  class CMarketCollection : public CBaseObjExt
   {
    private:
      struct MqlDataMarket
       {
        ulong           hash_sum;               // Hash sum of all orders and positions on the account
        int             total_market;           // Number of market orders on the account
        int             total_pending;          // Number of pending orders on the account
        int             total_positions;        // Number of positions on the account
        double          total_volumes;          // Total volume of orders and positions on the account
       };
      CListObj          m_list_all_orders;     // List of pending orders and positions on the account (V3)
      MqlDataMarket     m_struct_curr_market;   // Current data on market orders and positions on the account
      MqlDataMarket     m_struct_prev_market;   // Previous data on market orders and positions on the account
      CArrayObj         m_list_control;         // List of control orders
      CArrayObj         m_list_changed;         // List of changed orders
      ENUM_CHANGE_TYPE  m_change_type;          // Order change type
      bool              m_is_change_volume;     // Total volume change flag
      double            m_change_volume_value;  // Total volume change value
      ulong             m_k_pow;                // Ratio for converting the price into a hash sum
      int               m_new_market_orders;    // Number of new market orders
      int               m_new_positions;        // Number of new positions
      int               m_new_pendings;         // Number of new pending orders
      //--- Save the current values of the account data status as previous ones
       void              SavePrevValues(void)    { this.m_struct_prev_market=this.m_struct_curr_market; }
      //--- Convert order data into a hash sum value
       ulong             ConvertToHS(COrder* order) const;
      //--- Add an order or a position to the list of orders and positions on the account
       bool              AddToListMarket(COrder* order);
      //--- (1) Create and add a control order to the list of control orders, (2) a control order to the list of changed control orders
       bool              AddToListControl(COrder* order);
       bool              AddToListChanges(COrderControl* order_control);
      //--- Remove an order by a ticket or a position ID from the list of control orders (declared only, as DoEasy / V3: no body, no caller)
       bool              DeleteOrderFromListControl(const ulong ticket,const ulong id);
      //--- Return the control order index in the list by a position ticket and ID
       int               IndexControlOrder(const ulong ticket,const ulong id);
      //--- The order (a pending order or a position) is on the account: its control order the first time, its change the next ones
       void              OnOrder(COrder* order);
      //--- The handler of an existing order/position change event
       void              OnChangeEvent(COrder* order,const int index);
    public:
     //--- Return itself
       CMarketCollection *GetObject(void)          { return &this; }
     //--- Return the list of (1) pending orders and positions on the account, (2) changed orders, (3) control orders and positions
       CArrayObj*        GetList(void)             { return &this.m_list_all_orders;}
       CArrayObj*        GetListChanges(void)      { return &this.m_list_changed;}
       CArrayObj*        GetListControl(void)      { return &this.m_list_control;}
     //--- Return the number of (1) new market orders, (2) new pending orders, (3) new positions,
     //--- (4) occurred trading event flag and (5) changed volume
       int               NewMarketOrders(void)    const { return this.m_new_market_orders;  }
       int               NewPendingOrders(void)   const { return this.m_new_pendings;       }
       int               NewPositions(void)       const { return this.m_new_positions;      }
       double            ChangedVolumeValue(void) const { return this.m_change_volume_value;  }
     //--- Constructor
                     CMarketCollection(void);
      //--- Update the list of the pending orders and positions on the account (as RefreshAccount: not the Refresh of CBaseObjExt); a change sets IsTradeEvent (V1 / V3):
      //--- the EA (as CEngine::TradeEventsControl) gives the lists to CTradeEventsCollection, whose events go to the chart
        void              RefreshMarket(void);
       //--- New in V5: the money of the positions on RAM follows the price (RefreshMarket makes them only at a trade): profit, swap, the price now, of the
       //--- positions of a symbol ("" every symbol). TICK_EVENT_NEW of the symbol asks it (CTradingControl): the Basket reads RAM. Returns how many
        int               RefreshMoney(const string symbol="");
      //--- The clock events of the program (SYSTEM_EVENT_*): the market owns its list, a trade makes it read the terminal again
        void              OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam);
      //--- Sum of live floating profit over a position set - four overloads, same name (Anhnt,
      //--- 2026-09-16): (1) pos.Profit()+pos.Swap() over the live positions matching symbol/dir ("" / WRONG_VALUE = all).
      //--- (2) OrderCalcProfit() per real Position at a hypothetical target_price for (symbol,dir).
      //--- (3) same as (2) but for a HYPOTHETICAL lot/order not yet opened (no real Position to read).
      //--- (4) same as (3) but takes a raw point distance instead of an absolute target_price.
        double            SumFloatingProfit(const string symbol="", const ENUM_POSITION_TYPE dir=WRONG_VALUE);
        double            SumFloatingProfit(const string symbol, const ENUM_POSITION_TYPE dir, const double target_price);
        double            SumFloatingProfit(const string symbol, const ENUM_POSITION_TYPE dir, const double target_price, const double lot);
        double            SumFloatingProfit(const string symbol, const int distance_pts);
     //--- Sum of live Volume() over the positions matching symbol/dir - peer to SumFloatingProfit() above.
       double            SumVolume(const string symbol="", const ENUM_POSITION_TYPE dir=WRONG_VALUE);
       int               PositionsCount(const string symbol="", const ENUM_POSITION_TYPE dir=WRONG_VALUE, const long magic_id=0, const long strategy_id=0);
     //--- (1) True if the order is an open position matching symbol/dir (""/WRONG_VALUE = any) and, New in V5, the MagicID of the EA / the StrategyID of its magic (0 = any), (2) if symbol has an open position on the given side.
       bool              HasPosition(const COrder *order, const string symbol="", const ENUM_POSITION_TYPE dir=WRONG_VALUE, const long magic_id=0, const long strategy_id=0);
       bool              HasPosition(const string symbol, const ENUM_POSITION_TYPE dir);
     //--- New in V5: the positions of a MagicID on a symbol seen as one, the margin of each leg from the account (false: no position).
     //--- Reference: Solomon Anietie Sunday\Risk Management\7. 24477 Consolidating the Risk Framework\Include\BasketRisk.mqh, CBasketRisk::GetState
       bool              BasketState(const string symbol, const ENUM_ORDER_TYPE type, const long magic_id, const CAccount *account, SBasketState &basket_state);
     //--- Distinct (Symbol,Direction) pairs currently holding at least one open Position - moved
     //--- here from CTradingEngine (Anhnt/Claude, 2026-09-13), pure Collection-only data.
       int               GetDistinctSymbolsAndDirections(string &symbols[], ENUM_POSITION_TYPE &dirs[]);
   };
 #endif // CMARKETCOLLECTION_MQH_DECLARATION
 #ifndef CMARKETCOLLECTION_MQH_IMPLEMENTATION
 #define CMARKETCOLLECTION_MQH_IMPLEMENTATION
  //+------------------------------------------------------------------+
  //| Constructor                                                      |
  //+------------------------------------------------------------------+
  CMarketCollection::CMarketCollection(void) : m_is_change_volume(false),m_change_volume_value(0)
   {
     this.m_object_type=COLLECTION_MARKET_ID;
     this.m_list_all_orders.Sort(SORT_BY_ORDER_TIME_OPEN);
     this.m_list_all_orders.Clear();
     this.m_list_all_orders.Type(COLLECTION_MARKET_ID);
     ::ZeroMemory(this.m_struct_prev_market);
     this.m_struct_prev_market.hash_sum=WRONG_VALUE;
     this.m_list_control.Clear();
     this.m_list_control.Sort();
     this.m_list_changed.Clear();
     this.m_list_changed.Sort();
     this.m_k_pow=(ulong)pow(10,6);
   }
  //+------------------------------------------------------------------+
  //| Update the list of orders (V3): made again from the terminal     |
  //+------------------------------------------------------------------+
  //--- Change from V3: Refresh -> RefreshMarket (as RefreshAccount, RefreshSeries)
  void CMarketCollection::RefreshMarket(void)
   {
     ::ZeroMemory(this.m_struct_curr_market);
     this.m_is_event=false;
     this.m_is_change_volume=false;
     this.m_new_pendings=0;
     this.m_new_positions=0;
     this.m_change_volume_value=0;
     this.m_list_all_orders.Clear();
     //--- Positions
      int total_positions=::PositionsTotal();
      for(int i=0; i<total_positions; i++)
       {
        ulong ticket=::PositionGetTicket(i);
        if(ticket==0) continue;
        CMarketPosition *position=new CMarketPosition(ticket);
        if(position==NULL) continue;
        //--- Add a position object to the list of market orders and positions
        if(this.AddToListMarket(position))
          this.OnOrder(position);
       }
     //--- Orders
      int total_orders=::OrdersTotal();
      for(int i=0; i<total_orders; i++)
        {
         ulong ticket=::OrderGetTicket(i);
         if(ticket==0) continue;
         ENUM_ORDER_TYPE type=(ENUM_ORDER_TYPE)::OrderGetInteger(ORDER_TYPE);
         //--- Market order
         if(type<ORDER_TYPE_BUY_LIMIT)
           {
            CMarketOrder *order=new CMarketOrder(ticket);
            if(order==NULL) continue;
            this.AddToListMarket(order);
           }
         //--- Pending order
         else
           {
            CMarketPending *order=new CMarketPending(ticket);
            if(order==NULL) continue;
            //--- Add a pending order object to the list of market orders and positions
            if(this.AddToListMarket(order))
              this.OnOrder(order);
           }
        }
     //--- First launch
     if(this.m_struct_prev_market.hash_sum==WRONG_VALUE)
       {
        this.SavePrevValues();
       }
     //--- If the hash sum of all orders and positions changed
     if(this.m_struct_curr_market.hash_sum!=this.m_struct_prev_market.hash_sum)
      {
       this.m_new_market_orders=this.m_struct_curr_market.total_market-this.m_struct_prev_market.total_market;
       this.m_new_pendings=this.m_struct_curr_market.total_pending-this.m_struct_prev_market.total_pending;
       this.m_new_positions=this.m_struct_curr_market.total_positions-this.m_struct_prev_market.total_positions;
       this.m_change_volume_value=::NormalizeDouble(this.m_struct_curr_market.total_volumes-this.m_struct_prev_market.total_volumes,4);
       this.m_is_change_volume=(this.m_change_volume_value!=0 ? true : false);
       this.m_is_event=true;
       this.SavePrevValues();
      }
   }
  //+------------------------------------------------------------------+
  //| New in V5: the money of the positions on RAM follows the price    |
  //+------------------------------------------------------------------+
  int CMarketCollection::RefreshMoney(const string symbol="")
   {
    int refreshed=0;
    for(int i=0; i<this.m_list_all_orders.Total(); i++)
      {
       COrder *order=this.m_list_all_orders.At(i);
       if(!this.HasPosition(order,symbol) || !::PositionSelectByTicket(order.Ticket()))
          continue;   // a position closed since the last trade: RefreshMarket (OnTrade) takes it away
       order.SetProperty(ORDER_PROP_PROFIT,::PositionGetDouble(POSITION_PROFIT));
       order.SetProperty(ORDER_PROP_SWAP,::PositionGetDouble(POSITION_SWAP));
       order.SetProperty(ORDER_PROP_PRICE_CLOSE,::PositionGetDouble(POSITION_PRICE_CURRENT));
       refreshed++;
      }
    return refreshed;
   }
  //+------------------------------------------------------------------+
  //| The order is on the account: it gets its control order the first |
  //| time, a change of it is looked for the next ones                 |
  //+------------------------------------------------------------------+
  void CMarketCollection::OnOrder(COrder* order)
   {
     //--- Get the control order index by a position ticket and ID
     int index=this.IndexControlOrder(order.Ticket(),order.PositionID());
     //--- If there is no order in the list of control orders, add it
     if(index==WRONG_VALUE)
       {
        if(!this.AddToListControl(order))
          {
           string msg=DFUN_ERR_LINE+CMessage::Text(order.Status()==ORDER_STATUS_MARKET_POSITION ? MSG_LIB_SYS_FAILED_ADD_CTRL_POSITION_TO_LIST : MSG_LIB_SYS_FAILED_ADD_CTRL_ORDER_TO_LIST)+
                      order.TypeDescription()+" #"+(string)order.Ticket();
           ::Print(msg);
          }
       }
     //--- If the order is already present in the list of control orders, check it for changed properties
     else if(index>WRONG_VALUE)
       {
        this.OnChangeEvent(order,index);
       }
   }
  //+------------------------------------------------------------------+
  //| The handler of an existing order/position change event           |
  //+------------------------------------------------------------------+
  void CMarketCollection::OnChangeEvent(COrder* order,const int index)
    {
      COrderControl* order_control=this.m_list_control.At(index);
      if(order_control==NULL)
       return;
      this.m_change_type=order_control.ChangeControl(order);
      ENUM_CHANGE_TYPE change_type=(order.Status()==ORDER_STATUS_MARKET_POSITION ? CHANGE_TYPE_ORDER_TAKE_PROFIT : CHANGE_TYPE_NO_CHANGE);
      if(this.m_change_type>change_type)
      {
        order_control.SetNewState(order);
        if(!this.AddToListChanges(order_control))
          {
          ::Print(DFUN,CMessage::Text(MSG_LIB_SYS_FAILED_ADD_MODIFIED_ORD_TO_LIST));
          }
      }
    }
  //+--------------------------------------------------------------------------------+
  //| Add an order or a position to the list of orders and positions on the account  |
  //+--------------------------------------------------------------------------------+
  bool CMarketCollection::AddToListMarket(COrder *order)
   {
    if(order==NULL)
      return false;
    if(!this.m_list_all_orders.InsertSort(order))
      {
       delete order;
       return false;
      }
    ENUM_ORDER_STATUS status=order.Status();
    if(status==ORDER_STATUS_MARKET_POSITION)
      {
       this.m_struct_curr_market.hash_sum+=order.GetProperty(ORDER_PROP_TIME_UPDATE)+this.ConvertToHS(order);
       this.m_struct_curr_market.total_volumes+=order.Volume();
       this.m_struct_curr_market.total_positions++;
       return true;
      }
    if(status==ORDER_STATUS_MARKET_PENDING)
      {
       this.m_struct_curr_market.hash_sum+=this.ConvertToHS(order);
       this.m_struct_curr_market.total_volumes+=order.Volume();
       this.m_struct_curr_market.total_pending++;
       return true;
      }
    return false;
   }
  //+------------------------------------------------------------------+
  //| Return an order index by a ticket in the list of control orders  |
  //+------------------------------------------------------------------+
  int CMarketCollection::IndexControlOrder(const ulong ticket,const ulong id)
   {
    int total=this.m_list_control.Total();
    for(int i=0;i<total;i++)
     {
      COrderControl* order=this.m_list_control.At(i);
      if(order==NULL)
         continue;
      if(order.PositionID()==id && order.Ticket()==ticket)
         return i;
     }
    return WRONG_VALUE;
   }
  //+------------------------------------------------------------------+
  //| Create and add an order to the list of control orders            |
  //+------------------------------------------------------------------+
  bool CMarketCollection::AddToListControl(COrder *order)
  {
    if(order==NULL)
      return false;
    COrderControl* order_control=new COrderControl(order.PositionID(),order.Ticket(),order.Magic(),order.Symbol());
    if(order_control==NULL)
      return false;
     order_control.SetTime(order.TimeOpen());
     order_control.SetTimePrev(order.TimeOpen());
     order_control.SetVolume(order.Volume());
     order_control.SetTime(order.TimeOpen());
     order_control.SetTypeOrder(order.TypeOrder());
     order_control.SetTypeOrderPrev(order.TypeOrder());
     order_control.SetPrice(order.PriceOpen());
     order_control.SetPricePrev(order.PriceOpen());
     order_control.SetStopLoss(order.StopLoss());
     order_control.SetStopLossPrev(order.StopLoss());
     order_control.SetTakeProfit(order.TakeProfit());
     order_control.SetTakeProfitPrev(order.TakeProfit());
     if(!this.m_list_control.Add(order_control))
      {
         delete order_control;
         return false;
      }
     return true;
  }
  //+------------------------------------------------------------------+
  //|Create and add a control order to the list of changed orders      |
  //+------------------------------------------------------------------+
  bool CMarketCollection::AddToListChanges(COrderControl* order_control)
   {
     if(order_control==NULL)
      return false;
     COrderControl* order_changed=new COrderControl(order_control.PositionID(),order_control.Ticket(),order_control.Magic(),order_control.Symbol());
     if(order_changed==NULL)
      return false;
     order_changed.SetTime(order_control.Time());
     order_changed.SetTimePrev(order_control.TimePrev());
     order_changed.SetVolume(order_control.Volume());
     order_changed.SetTypeOrder(order_control.TypeOrder());
     order_changed.SetTypeOrderPrev(order_control.TypeOrderPrev());
     order_changed.SetPrice(order_control.Price());
     order_changed.SetPricePrev(order_control.PricePrev());
     order_changed.SetStopLoss(order_control.StopLoss());
     order_changed.SetStopLossPrev(order_control.StopLossPrev());
     order_changed.SetTakeProfit(order_control.TakeProfit());
     order_changed.SetTakeProfitPrev(order_control.TakeProfitPrev());
     order_changed.SetChangedType(order_control.GetChangeType());
     if(!this.m_list_changed.Add(order_changed))
      {
         delete order_changed;
         return false;
      }
     return true;
   }
  //+----------------------------------------------------------------------+
  //| Convert the order price and its type into a number for the hash sum  |
  //+----------------------------------------------------------------------+
  ulong CMarketCollection::ConvertToHS(COrder *order) const
   {
   if(order==NULL)
      return 0;
   ulong price=ulong(order.PriceOpen()*this.m_k_pow);
   ulong stop=ulong(order.StopLoss()*this.m_k_pow);
   ulong take=ulong(order.TakeProfit()*this.m_k_pow);
   ulong type=order.TypeOrder();
   ulong ticket=order.Ticket();
   return price+stop+take+type+ticket;
   }
  //+------------------------------------------------------------------+
  //--- V3: the queries on the list in RAM (the positions of the account now)
  //+------------------------------------------------------------------+
  //| Overload: money value if all (symbol,dir) positions closed at target_price - via native |
  //+------------------------------------------------------------------+
  double CMarketCollection::SumFloatingProfit(const string symbol, const ENUM_POSITION_TYPE dir, const double target_price)
   {
    double total = 0;
    for(int i = 0; i < this.m_list_all_orders.Total(); i++)
     {
      COrder *pos = this.m_list_all_orders.At(i);
      if(!this.HasPosition(pos, symbol, dir)) continue;
      double p = 0;
      if(OrderCalcProfit((ENUM_ORDER_TYPE)dir, symbol, pos.Volume(), pos.PriceOpen(), target_price, p))
         total += p;
     }
    return total;
   }
   //+------------------------------------------------------------------+
   //| Overload: money value if a HYPOTHETICAL new (symbol,dir) position |
   //| of the given lot, opened at the current Bid/Ask, closed at        |
   //| target_price - via native OrderCalcProfit(), same as the 3-arg    |
   //| overload above but for a NOT-YET-OPENED order (no real Position   |
   //| to read Volume()/PriceOpen() from), Anhnt/Claude 2026-09-16.       |
   //+------------------------------------------------------------------+
   double CMarketCollection::SumFloatingProfit(const string symbol, const ENUM_POSITION_TYPE dir, const double target_price, const double lot)
    {
     double open_price = (dir == POSITION_TYPE_BUY) ? ::SymbolInfoDouble(symbol, SYMBOL_BID) : ::SymbolInfoDouble(symbol, SYMBOL_ASK);
     double p = 0;
     if(!OrderCalcProfit((ENUM_ORDER_TYPE)dir, symbol, lot, open_price, target_price, p)) return 0;
     return p;
    }
   //+------------------------------------------------------------------+
   //| Overload: money value at SYMBOL_VOLUME_MIN if price moves          |
   //| distance_pts points against a hypothetical BUY - direction is      |
   //| arbitrary here (magnitude-only preview, no real Position/Direction |
   //| context, e.g. StopLost/Trailing Setting popups) - via native       |
   //| OrderCalcProfit(), Anhnt/Claude 2026-09-16.                        |
   //+------------------------------------------------------------------+
   double CMarketCollection::SumFloatingProfit(const string symbol, const int distance_pts)
    {
     if(distance_pts < 0) return EMPTY_VALUE;
     double point = ::SymbolInfoDouble(symbol, SYMBOL_POINT);
     double lot   = ::SymbolInfoDouble(symbol, SYMBOL_VOLUME_MIN);
     if(point <= 0 || lot <= 0) return EMPTY_VALUE;
     double open_price   = ::SymbolInfoDouble(symbol, SYMBOL_BID);
     double target_price = open_price - distance_pts * point;
     double p = 0;
     if(!OrderCalcProfit(ORDER_TYPE_BUY, symbol, lot, open_price, target_price, p)) return EMPTY_VALUE;
     return p;
    }
  //+------------------------------------------------------------------+
  //| Sum of live floating profit over the positions matching symbol/dir|
  //+------------------------------------------------------------------+
  double CMarketCollection::SumFloatingProfit(const string symbol, const ENUM_POSITION_TYPE dir)
   {
    double total = 0;
    for(int i = 0; i < this.m_list_all_orders.Total(); i++)
     {
      COrder *pos = this.m_list_all_orders.At(i);
      if(this.HasPosition(pos, symbol, dir)) total += pos.Profit() + pos.Swap();
     }
    return total;
   }
  //+------------------------------------------------------------------+
  //| Number of open positions matching symbol/dir                     |
  //+------------------------------------------------------------------+
  int CMarketCollection::PositionsCount(const string symbol, const ENUM_POSITION_TYPE dir, const long magic_id, const long strategy_id)
   {
    int total = 0;
    for(int i = 0; i < this.m_list_all_orders.Total(); i++)
       if(this.HasPosition(this.m_list_all_orders.At(i), symbol, dir, magic_id, strategy_id)) total++;
    return total;
   }
  //+------------------------------------------------------------------+
  //| Sum of live Volume() over the positions matching symbol/dir      |
  //+------------------------------------------------------------------+
  double CMarketCollection::SumVolume(const string symbol, const ENUM_POSITION_TYPE dir)
   {
    double total = 0;
    for(int i = 0; i < this.m_list_all_orders.Total(); i++)
     {
      COrder *pos = this.m_list_all_orders.At(i);
      if(this.HasPosition(pos, symbol, dir)) total += pos.Volume();
     }
    return total;
   }

  //+------------------------------------------------------------------+
  //| True if symbol has an open market position on the given side     |
  //+------------------------------------------------------------------+
  bool CMarketCollection::HasPosition(const string symbol, const ENUM_POSITION_TYPE dir)
   {
    for(int i = 0; i < this.m_list_all_orders.Total(); i++)
     {
      COrder *order = this.m_list_all_orders.At(i);
      if(this.HasPosition(order, symbol, dir)) return true;
     }
    return false;
   }
  //+------------------------------------------------------------------+
  //| True if the order is an open position matching symbol/dir        |
  //+------------------------------------------------------------------+
  bool CMarketCollection::HasPosition(const COrder *order, const string symbol, const ENUM_POSITION_TYPE dir, const long magic_id, const long strategy_id)
   {
    if(order == NULL || order.Status() != ORDER_STATUS_MARKET_POSITION) return false;
    if(symbol != "" && order.Symbol() != symbol) return false;
    if(dir != WRONG_VALUE && order.TypeOrder() != (long)dir) return false;
    if(magic_id != 0 && order.MagicID() != magic_id) return false;
    if(strategy_id != 0 && (long)this.GetStrategyID((ulong)order.Magic()) != strategy_id) return false;
    return true;
   }
  //+------------------------------------------------------------------+
  //| New in V5: the positions dealt on a symbol of one side            |
  //| (ORDER_TYPE_BUY / ORDER_TYPE_SELL: a position has the same value  |
  //| in POSITION_TYPE_*), of a MagicID (0: every one), as one view     |
  //+------------------------------------------------------------------+
  bool CMarketCollection::BasketState(const string symbol, const ENUM_ORDER_TYPE type, const long magic_id, const CAccount *account, SBasketState &basket_state)
   {
    ::ZeroMemory(basket_state);
    basket_state.type = type;
    double weighted_entry_sum = 0.0;
    for(int i = 0; i < this.m_list_all_orders.Total(); i++)
     {
      COrder *order = this.m_list_all_orders.At(i);
      if(!this.HasPosition(order, symbol, (ENUM_POSITION_TYPE)type, magic_id))
         continue;
      const double volume = order.Volume();
      basket_state.positionCount++;
      basket_state.totalVolume += volume;
      basket_state.floatingPL += order.Profit() + order.Swap();
      weighted_entry_sum += order.PriceOpen() * volume;
      const double leg_margin = (account != NULL ? account.MarginForAction(type, symbol, volume, order.PriceOpen()) : EMPTY_VALUE);
      if(leg_margin != EMPTY_VALUE)
         basket_state.usedMargin += leg_margin;
      const datetime open_time = (datetime)(order.TimeOpen() / 1000);
      if(basket_state.oldestOpenTime == 0 || open_time < basket_state.oldestOpenTime)
         basket_state.oldestOpenTime = open_time;
     }
    if(basket_state.positionCount == 0)
       return false;
    if(basket_state.totalVolume > 0)
       basket_state.weightedEntryPrice = weighted_entry_sum / basket_state.totalVolume;
    return true;
   }

  //+------------------------------------------------------------------+
  //| Distinct (Symbol,Direction) pairs currently holding at least one |
  //| open Position - moved from CTradingEngine (Anhnt/Claude,         |
  //| 2026-09-13), pure Collection-only data, no Engine state needed.  |
  //+------------------------------------------------------------------+
  int CMarketCollection::GetDistinctSymbolsAndDirections(string &symbols[], ENUM_POSITION_TYPE &dirs[])
   {
    ::ArrayResize(symbols, 0);
    ::ArrayResize(dirs, 0);
    for(int i = 0; i < this.m_list_all_orders.Total(); i++)
     {
      COrder *pos = this.m_list_all_orders.At(i);
      if(!this.HasPosition(pos)) continue;
      string sym = pos.Symbol();
      if(sym == "") continue;
      ENUM_POSITION_TYPE type = (ENUM_POSITION_TYPE)pos.TypeOrder();
      bool already = false;
      for(int j = 0; j < ::ArraySize(symbols); j++)
        if(symbols[j] == sym && dirs[j] == type) { already = true; break; }
      if(already) continue;
      int n = ::ArraySize(symbols);
      ::ArrayResize(symbols, n + 1);
      ::ArrayResize(dirs, n + 1);
      symbols[n] = sym;
      dirs[n]    = type;
     }
    return ::ArraySize(symbols);
   }

 //+------------------------------------------------------------------+
 //| The clock of the program: a trade makes the market read again   |
 //+------------------------------------------------------------------+
 void CMarketCollection::OnChartEvent(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   if(id==CHARTEVENT_CUSTOM+SYSTEM_EVENT_TRADE)
      this.RefreshMarket();   // a trade or a deposit: the positions and the orders are read from the terminal again
  }

#endif // CMARKETCOLLECTION_MQH_IMPLEMENTATION
#endif // __MARKETCOLLECTION_MQH__
