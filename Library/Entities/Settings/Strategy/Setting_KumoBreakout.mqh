//+------------------------------------------------------------------+
//|                                       Setting_KumoBreakout.mqh   |
//|                                     Copyright 2026, Anhnt        |
//| The strategy Kumo Breakout: Entry and Exit, as its source EA     |
//| - 02. 16657 Kumo_Breakout_EA                                     |
//|  + Author: Allan Munene Mutiiria                                 |
//|  + Series: Automating Trading Strategies                         |
//|  + https://www.mql5.com/en/articles/16657                        |
//| BUY : the AO crosses up zero, the Kumo is bearish (Senkou A < B) |
//|       and the close is above both spans (the bar just closed)    |
//| SELL: the other way; an AO cross the other way closes the trade  |
//| The rule "kumo_breakout" is Python only (Strategy\engine.py):    |
//| the EA has no judge of it, Python sends the rows (CPythonBridge) |
//| New in V5: CStrategyManager writes it to the tables              |
//+------------------------------------------------------------------+
#ifndef __SETTING_KUMOBREAKOUT_MQH__
#define __SETTING_KUMOBREAKOUT_MQH__
 #include "StrategySetting.mqh"
#ifndef CSETTING_KUMOBREAKOUT_MQH_DECLARATION
#define CSETTING_KUMOBREAKOUT_MQH_DECLARATION
 class CSetting_KumoBreakout : public CStrategySetting
  {
    public:
                                CSetting_KumoBreakout(void);
                               ~CSetting_KumoBreakout(void) {}
  };
#endif // CSETTING_KUMOBREAKOUT_MQH_DECLARATION
#ifndef CSETTING_KUMOBREAKOUT_MQH_IMPLEMENTATION
#define CSETTING_KUMOBREAKOUT_MQH_IMPLEMENTATION
 CSetting_KumoBreakout::CSetting_KumoBreakout(void) : CStrategySetting(4, "Kumo Breakout", "02. 16657 Kumo_Breakout_EA (Allan Munene Mutiiria, Automating Trading Strategies)")   // the slots PERIOD_CURRENT: _Period of the source EA
  {
   //--- The slots: iIchimoku(_Symbol,_Period,8,29,34) and iAO(_Symbol,_Period) of OnInit of the source EA
   this.AddIndicator("Ichimoku", COLLECTION_SIGNALS_ID, (long)IND_ICHIMOKU, PERIOD_CURRENT, "8,29,34");
   this.AddIndicator("AO",       COLLECTION_SIGNALS_ID, (long)IND_AO,       PERIOD_CURRENT, "");
   //--- isBuy_Signal / isSell_Signal of OnTick: the Kumo side and the close beyond both spans (rule kumo_breakout), the AO zero cross
   //--- (rule "signal": CSignalZeroCross of AO, as CSetting_Profitunity)
   this.AddCondition("entry", SIGNAL_DIRECTION_BUY,  "Ichimoku", "kumo_breakout");
   this.AddCondition("entry", SIGNAL_DIRECTION_BUY,  "AO",       "signal");
   this.AddCondition("entry", SIGNAL_DIRECTION_SELL, "Ichimoku", "kumo_breakout");
   this.AddCondition("entry", SIGNAL_DIRECTION_SELL, "AO",       "signal");
   this.AddCondition("exit",  SIGNAL_DIRECTION_SELL, "AO",       "signal");   // an AO below closes a BUY
   this.AddCondition("exit",  SIGNAL_DIRECTION_BUY,  "AO",       "signal");   // an AO above closes a SELL
  }
#endif // CSETTING_KUMOBREAKOUT_MQH_IMPLEMENTATION
#endif // __SETTING_KUMOBREAKOUT_MQH__
