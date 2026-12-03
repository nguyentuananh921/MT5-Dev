//+------------------------------------------------------------------+
//|                                          Setting_SignalPulse.mqh |
//|                                     Copyright 2026, Anhnt        |
//| The strategy Signal Pulse: Entry only, as its source EA          |
//| - 07. 16861 Signal_Pulse_EA                                      |
//|  + Author: Christian Benjamin                                    |
//|  + Series: Price Action Analysis Toolkit Development             |
//|  + https://www.mql5.com/en/articles/16861                        |
//|  BUY : close <= lower Bollinger Band (20, 2) and Stochastic      |
//|        (14, 3, 3) %K < 25 on M5, M15 and M30                     |
//|  SELL: close >= upper band and %K > 80 on the three tf           |
//| as the author: bar 0 at each tick (Bar0)                         |
//+------------------------------------------------------------------+
#ifndef __SETTING_SIGNALPULSE_MQH__
#define __SETTING_SIGNALPULSE_MQH__
 #include "StrategySetting.mqh"
#ifndef CSETTING_SIGNALPULSE_MQH_DECLARATION
#define CSETTING_SIGNALPULSE_MQH_DECLARATION
 class CSetting_SignalPulse : public CStrategySetting
  {
    public:
                                CSetting_SignalPulse(void);
                               ~CSetting_SignalPulse(void) {}
  };
#endif // CSETTING_SIGNALPULSE_MQH_DECLARATION
#ifndef CSETTING_SIGNALPULSE_MQH_IMPLEMENTATION
#define CSETTING_SIGNALPULSE_MQH_IMPLEMENTATION
 CSetting_SignalPulse::CSetting_SignalPulse(void) : CStrategySetting(3, "Signal Pulse", "07. 16861 Signal_Pulse_EA (Christian Benjamin, Price Action Analysis Toolkit Development)")
  {
   // as the author, bar 0 at each tick (iClose(Symbol(), tf, 0), CopyBuffer(handle, b, 0, 1, ...))
    this.Bar0(true);   
   //--- iBands(Symbol(), tf, BB_Period 20, 0, BB_Deviation 2.0, PRICE_CLOSE) on Timeframe1..3 (M5, M15, M30)
   this.AddIndicator("BB_M5",  COLLECTION_SIGNALS_ID, (long)IND_BANDS, PERIOD_M5,  "14,0,2.0,CLOSE");
   this.AddIndicator("BB_M15", COLLECTION_SIGNALS_ID, (long)IND_BANDS, PERIOD_M15, "14,0,2.0,CLOSE");
   this.AddIndicator("BB_M30", COLLECTION_SIGNALS_ID, (long)IND_BANDS, PERIOD_M30, "14,0,2.0,CLOSE");
   //--- iStochastic(Symbol(), tf, K_Period 14, D_Period 3, Slowing 3, MODE_SMA, STO_CLOSECLOSE) on the three tf too
   this.AddIndicator("Stoch_M5",  COLLECTION_SIGNALS_ID, (long)IND_STOCHASTIC, PERIOD_M5,  "14,3,3,SMA,CLOSE/CLOSE");
   this.AddIndicator("Stoch_M15", COLLECTION_SIGNALS_ID, (long)IND_STOCHASTIC, PERIOD_M15, "14,3,3,SMA,CLOSE/CLOSE");
   this.AddIndicator("Stoch_M30", COLLECTION_SIGNALS_ID, (long)IND_STOCHASTIC, PERIOD_M30, "14,3,3,SMA,CLOSE/CLOSE");
   // as the author: buySignal = close <= lower && k < 25 on the three tf, sellSignal = close >= upper && k > 80 (the levels: the ones of the type
   //--- until the levels of a slot, Collections AGENTS.md ## Plan). Was: the basic signal of Stochastic on M5 (a cross: an event, not the state of the author)
   const string bands[]={"BB_M5","BB_M15","BB_M30"};
   const string stochs[]={"Stoch_M5","Stoch_M15","Stoch_M30"};
   for(int i=0;i<::ArraySize(bands);i++)
     {
      this.AddCondition("entry", SIGNAL_DIRECTION_BUY,  bands[i],  "band_touch");
      this.AddCondition("entry", SIGNAL_DIRECTION_SELL, bands[i],  "band_touch");
      this.AddCondition("entry", SIGNAL_DIRECTION_BUY,  stochs[i], "level");
      this.AddCondition("entry", SIGNAL_DIRECTION_SELL, stochs[i], "level");
     }
  }
#endif // CSETTING_SIGNALPULSE_MQH_IMPLEMENTATION
#endif // __SETTING_SIGNALPULSE_MQH__
