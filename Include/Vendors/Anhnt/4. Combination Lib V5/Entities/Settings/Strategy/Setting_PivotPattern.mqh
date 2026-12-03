//+------------------------------------------------------------------+
//|                                         Setting_PivotPattern.mqh |
//|                                     Copyright 2026, Anhnt        |
//| The strategy of a pivot pattern (Harmonic: one per article of    |
//| the Reference): strategy_id = the type (ENUM_BAR_INFOR_TYPE),    |
//| one slot of Bar information (COLLECTION_SERIES_ID, the type) and |
//| the Entry of each side by the rule "pivot_pattern" (FOUND or     |
//| CONFIRM of the last pivot D: the same for every type, only       |
//| CBarPattern::RulePivot differs). No exit row: TP / SL close it   |
//| (SL is Risk's: StopLossTemplates). The TP of the pattern (the    |
//| author: TP2 = 2/3 from the Entry to C) is not done yet           |
//| - NN. ID Name: one per article, CStrategyManager::Catalog        |
//|  + Author: Allan Munene Mutiiria                                 |
//|  + Series: Automating Trading Strategies                         |
//|  + https://www.mql5.com/en/articles/<ID>                         |
//| New in V5: CStrategyManager writes it to the tables              |
//+------------------------------------------------------------------+
#ifndef __SETTING_PIVOTPATTERN_MQH__
#define __SETTING_PIVOTPATTERN_MQH__
 #include "StrategySetting.mqh"
 #include "..\..\Defines\BarDefines.mqh"
 #define PIVOT_PATTERN_SLOT  "Pattern"   // the slot of the type
 #define PIVOT_PATTERN_SOURCE " (Allan Munene Mutiiria, Automating Trading Strategies)"   // the author and the series of every article, after "NN. ID Name"
#ifndef CSETTING_PIVOTPATTERN_MQH_DECLARATION
#define CSETTING_PIVOTPATTERN_MQH_DECLARATION
 class CSetting_PivotPattern : public CStrategySetting
  {
    public:
                                CSetting_PivotPattern(const ENUM_BAR_INFOR_TYPE type,const string name,const string reference);
                               ~CSetting_PivotPattern(void) {}
  };
#endif // CSETTING_PIVOTPATTERN_MQH_DECLARATION
#ifndef CSETTING_PIVOTPATTERN_MQH_IMPLEMENTATION
#define CSETTING_PIVOTPATTERN_MQH_IMPLEMENTATION
 CSetting_PivotPattern::CSetting_PivotPattern(const ENUM_BAR_INFOR_TYPE type,const string name,const string reference) : CStrategySetting((long)type,name,reference+PIVOT_PATTERN_SOURCE)
  {
   this.AddIndicator(PIVOT_PATTERN_SLOT,COLLECTION_SERIES_ID,(long)type,PERIOD_CURRENT,"");   // the rows of the type on the pair (CBarControl)
   this.AddCondition("entry",SIGNAL_DIRECTION_BUY, PIVOT_PATTERN_SLOT,"pivot_pattern");       // a Bullish pattern
   this.AddCondition("entry",SIGNAL_DIRECTION_SELL,PIVOT_PATTERN_SLOT,"pivot_pattern");       // a Bearish pattern
  }
#endif // CSETTING_PIVOTPATTERN_MQH_IMPLEMENTATION
#endif // __SETTING_PIVOTPATTERN_MQH__
