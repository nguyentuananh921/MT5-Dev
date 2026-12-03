
//+------------------------------------------------------------------+
//|                                         tradeAnalyticsBridge.mq5 |
//|          Copyright 2026, MetaQuotes Ltd. Developer is Chacha Ian |
//|                          https://www.mql5.com/en/users/chachaian |
//+------------------------------------------------------------------+

#property copyright "Copyright 2026, MetaQuotes Ltd. Developer is Chacha Ian"
#property link      "https://www.mql5.com/en/users/chachaian"
#property version   "1.00"

//--- API endpoint for backend communication
input string apiEndpointUrl = "http://127.0.0.1:5000/api/v1/trades";

//--- Stores processed deal tickets to prevent duplicates
ulong processedDeals[];

//+------------------------------------------------------------------+
//| Expert initialization function                                   |
//+------------------------------------------------------------------+
int OnInit()
  {
   return(INIT_SUCCEEDED);
  }

//+------------------------------------------------------------------+
//| Expert deinitialization function                                 |
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
//--- Notify why the program stopped running
   Print("Program terminated! Reason code: ", reason);
  }

//+------------------------------------------------------------------+
//| Trade transaction handler                                        |
//+------------------------------------------------------------------+
void OnTradeTransaction(const MqlTradeTransaction& trans,
                        const MqlTradeRequest& request,
                        const MqlTradeResult& result)
  {
//--- Check if this is a closed trade event
   if(IsClosedTradeDeal(trans))
     {
      ulong deal = trans.deal;

      //--- Prevent duplicate processing
      if(IsDealAlreadyProcessed(deal))
         return;

      //--- Mark deal as processed
      ArrayResize(processedDeals, ArraySize(processedDeals) + 1);
      processedDeals[ArraySize(processedDeals) - 1] = deal;

      //--- Process the closed trade
      ProcessClosedTrade(trans);
     }
  }

//+------------------------------------------------------------------+
//| Check if transaction represents a closed trade                   |
//+------------------------------------------------------------------+
bool IsClosedTradeDeal(const MqlTradeTransaction &trans)
  {
//--- Ensure transaction type is deal addition
   if(trans.type != TRADE_TRANSACTION_DEAL_ADD)
      return false;

//--- Ensure deal ticket is valid
   if(trans.deal == 0)
      return false;

//--- Select deal from history
   if(!HistoryDealSelect(trans.deal))
      return false;

//--- Retrieve entry type
   long deal_entry = HistoryDealGetInteger(trans.deal, DEAL_ENTRY);

//--- Accept only closing deals
   return (deal_entry == DEAL_ENTRY_OUT || deal_entry == DEAL_ENTRY_OUT_BY);
  }

//+------------------------------------------------------------------+
//| Convert deal reason to readable string                           |
//+------------------------------------------------------------------+
string DealReasonToString(const ENUM_DEAL_REASON reason)
  {
   switch(reason)
     {
      case DEAL_REASON_CLIENT:
         return "CLIENT";
      case DEAL_REASON_MOBILE:
         return "MOBILE";
      case DEAL_REASON_WEB:
         return "WEB";
      case DEAL_REASON_EXPERT:
         return "EXPERT";
      case DEAL_REASON_SL:
         return "STOP_LOSS";
      case DEAL_REASON_TP:
         return "TAKE_PROFIT";
      case DEAL_REASON_SO:
         return "STOP_OUT";
      case DEAL_REASON_ROLLOVER:
         return "ROLLOVER";
      case DEAL_REASON_VMARGIN:
         return "VMARGIN";
      case DEAL_REASON_SPLIT:
         return "SPLIT";
      default:
         return "UNKNOWN";
     }
  }

//+------------------------------------------------------------------+
//| Convert deal type to BUY or SELL                                 |
//+------------------------------------------------------------------+
string DealTypeToPositionType(const ENUM_DEAL_TYPE deal_type)
  {
   switch(deal_type)
     {
      case DEAL_TYPE_BUY:
         return "BUY";
      case DEAL_TYPE_SELL:
         return "SELL";
      default:
         return "UNKNOWN";
     }
  }

//+------------------------------------------------------------------+
//| Find opening deal ticket for a position                          |
//+------------------------------------------------------------------+
ulong FindOpeningDealTicket(const ulong position_ticket)
  {
//--- Validate input
   if(position_ticket == 0)
      return 0;

//--- Select history by position
   if(!HistorySelectByPosition(position_ticket))
      return 0;

//--- Iterate through deals
   int total_deals = HistoryDealsTotal();

   for(int i = 0; i < total_deals; i++)
     {
      ulong deal_ticket = HistoryDealGetTicket(i);

      if(deal_ticket == 0)
         continue;

      //--- Get entry type
      long entry_type = HistoryDealGetInteger(deal_ticket, DEAL_ENTRY);

      //--- Identify opening deal
      if(entry_type == DEAL_ENTRY_IN || entry_type == DEAL_ENTRY_INOUT)
         return deal_ticket;
     }

   return 0;
  }

//+------------------------------------------------------------------+
//| Build JSON payload from trade data                               |
//+------------------------------------------------------------------+
string BuildTradeJson(
   string symbol,
   long order_ticket,
   long deal_ticket,
   long position_ticket,
   string position_type,
   string position_reason,
   double lot_size,
   double entry_price,
   double stop_loss,
   double take_profit,
   double profit,
   datetime open_time,
   datetime close_time,
   long magic_number
)
  {
   string json = "{";

   json += "\"symbol\":\"" + symbol + "\",";
   json += "\"order_ticket\":" + IntegerToString(order_ticket) + ",";
   json += "\"deal_ticket\":" + IntegerToString(deal_ticket) + ",";
   json += "\"position_ticket\":" + IntegerToString(position_ticket) + ",";
   json += "\"position_type\":\"" + position_type + "\",";
   json += "\"position_reason\":\"" + position_reason + "\",";
   json += "\"lot_size\":" + DoubleToString(lot_size, 2) + ",";
   json += "\"entry_price\":" + DoubleToString(entry_price, _Digits) + ",";
   json += "\"stop_loss\":" + DoubleToString(stop_loss, _Digits) + ",";
   json += "\"take_profit\":" + DoubleToString(take_profit, _Digits) + ",";
   json += "\"profit\":" + DoubleToString(profit, 2) + ",";
   json += "\"open_time\":\"" + TimeToString(open_time, TIME_DATE | TIME_SECONDS) + "\",";
   json += "\"close_time\":\"" + TimeToString(close_time, TIME_DATE | TIME_SECONDS) + "\",";
   json += "\"magic_number\":" + IntegerToString(magic_number);

   json += "}";

   return json;
  }

//+------------------------------------------------------------------+
//| Send trade JSON payload to backend                               |
//+------------------------------------------------------------------+
bool SendTradeToServer(const string json_payload)
  {
//--- Prepare request parameters
   string url = apiEndpointUrl;
   string headers = "Content-Type: application/json\r\n";

   char data[];
   StringToCharArray(json_payload, data, 0, StringLen(json_payload));

   char result[];
   string result_headers;

   ResetLastError();

//--- Send HTTP POST request
   int response = WebRequest(
                     "POST",
                     url,
                     headers,
                     5000,
                     data,
                     result,
                     result_headers
                  );

//--- Handle request failure
   if(response == -1)
     {
      Print("WebRequest failed. Error: ", GetLastError());
      return false;
     }

//--- Print response for debugging
   Print("Server response code: ", response);
   Print("Server response body: ", CharArrayToString(result));

//--- Return success status
   return (response == 200 || response == 201);
  }

//+------------------------------------------------------------------+
//| Extract trade data, build JSON, and send                         |
//+------------------------------------------------------------------+
void ProcessClosedTrade(const MqlTradeTransaction &trans)
  {
   ulong close_deal_ticket = trans.deal;

//--- Validate deal ticket
   if(close_deal_ticket == 0)
      return;

//--- Select deal from history
   if(!HistoryDealSelect(close_deal_ticket))
      return;

//--- Extract close-side data
   string   symbol          = HistoryDealGetString(close_deal_ticket, DEAL_SYMBOL);
   long     order_ticket    = HistoryDealGetInteger(close_deal_ticket, DEAL_ORDER);
   long     deal_ticket     = (long)close_deal_ticket;
   long     position_ticket = HistoryDealGetInteger(close_deal_ticket, DEAL_POSITION_ID);
   long     deal_type       = HistoryDealGetInteger(close_deal_ticket, DEAL_TYPE);
   long     deal_reason     = HistoryDealGetInteger(close_deal_ticket, DEAL_REASON);
   double   lot_size        = HistoryDealGetDouble(close_deal_ticket, DEAL_VOLUME);
   double   close_price     = HistoryDealGetDouble(close_deal_ticket, DEAL_PRICE);
   double   stop_loss       = HistoryDealGetDouble(close_deal_ticket, DEAL_SL);
   double   take_profit     = HistoryDealGetDouble(close_deal_ticket, DEAL_TP);
   double   profit          = HistoryDealGetDouble(close_deal_ticket, DEAL_PROFIT);
   long     magic_number    = HistoryDealGetInteger(close_deal_ticket, DEAL_MAGIC);
   datetime close_time      = (datetime)HistoryDealGetInteger(close_deal_ticket, DEAL_TIME);

//--- Retrieve opening deal
   ulong open_deal_ticket = FindOpeningDealTicket((ulong)position_ticket);

   double entry_price = 0.0;
   datetime open_time = 0;

   if(open_deal_ticket != 0 && HistoryDealSelect(open_deal_ticket))
     {
      entry_price = HistoryDealGetDouble(open_deal_ticket, DEAL_PRICE);
      open_time   = (datetime)HistoryDealGetInteger(open_deal_ticket, DEAL_TIME);
     }

//--- Convert enums to readable values
   string position_type   = DealTypeToPositionType((ENUM_DEAL_TYPE)deal_type);
   string position_reason = DealReasonToString((ENUM_DEAL_REASON)deal_reason);

//--- Build JSON payload
   string json = BuildTradeJson(
                    symbol,
                    order_ticket,
                    deal_ticket,
                    position_ticket,
                    position_type,
                    position_reason,
                    lot_size,
                    entry_price,
                    stop_loss,
                    take_profit,
                    profit,
                    open_time,
                    close_time,
                    magic_number
                 );

//--- Debug output
   Print("JSON Payload: ", json);

//--- Send data to backend
   SendTradeToServer(json);
  }

//+------------------------------------------------------------------+
//| Check if deal has already been processed                         |
//+------------------------------------------------------------------+
bool IsDealAlreadyProcessed(ulong deal)
  {
//--- Iterate through processed deals
   for(int i = 0; i < ArraySize(processedDeals); i++)
     {
      if(processedDeals[i] == deal)
         return true;
     }

   return false;
  }

//+------------------------------------------------------------------+
