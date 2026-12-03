//+------------------------------------------------------------------+
//|                            GUIPannel_TabQuickSetting_Strategy.mqh |
//| Strategy tab: a section for each strategy of CStrategyManager    |
//| (its name). The toggles of its header, three flags of their own: |
//| show on the chart (show_on_chart), enable (strategy_enabled: ON    |
//| also makes the templates of its indicators) and available (every |
//| slot has its source: CStrategyManager writes it, a click does    |
//| not). Its body has a row for each slot: edit, the name with      |
//| params, and TF                                                   |
//+------------------------------------------------------------------+
#ifndef CGUIPANNEL_TABQUICKSETTING_STRATEGY_MQH
#define CGUIPANNEL_TABQUICKSETTING_STRATEGY_MQH
#include "GUIPannel.mqh"
 //--- One section for each strategy, in the order of Setting_Strategy (its index is the place of the strategy in Read_RAM(ids)), opened
 bool CGUIPannel::CreateSections_Strategy(void)
  {
   if(!m_sections_strategy.Create(this.m_chart_id,M_SUBWINDOW_MAIN,&m_tabs_quickSetting,TAB_QUICK_SETTING_STRATEGY,"SectionsStrategy"))
      return false;
   int columns[STRATEGY_COLUMN_TOTAL]={0,M_INDICATOR_COLUMN_LABEL,
                                       M_INDICATOR_COLUMN_LABEL+M_INDICATOR_LABEL_WIDTH+M_CONTROL_BORDER_GAP};
   m_sections_strategy.SetColumns(columns);
   const int toggle_x[3]={M_STRATEGY_TOGGLE_SHOW_X,M_STRATEGY_TOGGLE_ENABLED_X,M_STRATEGY_TOGGLE_AVAILABLE_X};
   m_sections_strategy.SetToggleColumns(toggle_x);
   if(m_StrategyManager==NULL)
      return true;
   long ids[];
   int total=m_StrategyManager.Read_RAM(ids);
   const uint icons[3]={IMAGE_RESOURCE_BMP16_VISIBLE_PNG,IMAGE_RESOURCE_BMP16_TRADE_ON_PNG,IMAGE_RESOURCE_BMP16_CHECK_MARK_GEEN_PNG};
   const bool states[3]={false,false,false};
   for(int s=0;s<total;s++)
     {
      CStrategySetting *strategy=m_StrategyManager.Read_RAM(ids[s]);
      if(strategy==NULL)
         continue;
      if(m_sections_strategy.AddSection(strategy.Name(),icons,states,false)==WRONG_VALUE)   // closed at the start; body built on first header click
         return false;
     }
   this.SyncSections_Strategy();
   return true;
  }
 //--- The body of a single strategy section, built on demand when first opened
 bool CGUIPannel::CreateBody_Strategy(const int section)
  {
   if(m_StrategyManager==NULL || section<0 || section>=m_sections_strategy.SectionsTotal())
      return false;
   long ids[];
   if(section>=m_StrategyManager.Read_RAM(ids))
      return false;
   CStrategySetting *strategy=m_StrategyManager.Read_RAM(ids[section]);
   if(strategy==NULL)
      return false;
   return this.AddRow_Strategy(section,strategy);
  }
 //--- The rows of a section: [edit][slot (params)][tf]
 bool CGUIPannel::AddRow_Strategy(const int section,CStrategySetting *strategy)
  {  
   if(strategy==NULL)
      return false;
   if(m_SymbolTFManager==NULL)
     {
      ::Print(__FUNCTION__," > SymbolTFManager is not set");
      return false;
     }

   ENUM_TIMEFRAMES tfs[];
   const int tf_total=m_SymbolTFManager.Read_RAM(::Symbol(),tfs);

   for(int row=0;row<strategy.IndicatorsTotal();row++)
     {
      CStrategyIndicatorSetting *slot=strategy.Indicator(row);
      if(slot==NULL)
         return false;

      const long value=(long)section*M_STRATEGY_SLOTS_MAX+row;
      const string key="Strategy"+(string)value;

      CButton *edit=new CButton();
      CLabel *name=new CLabel();
      CComboBox *tf=new CComboBox();
      if(edit==NULL || name==NULL || tf==NULL)
         return false;

      edit.IconFile(IMAGE_RESOURCE_BMP16_EDIT_PNG);
      edit.Hide();
      m_tabs_quickSetting.AddToElementsArray(TAB_QUICK_SETTING_STRATEGY,edit);
      if(!edit.Create(this.m_chart_id,M_SUBWINDOW_MAIN,key+"_Edit",0,0,M_CONTROL_HEIGHT,M_CONTROL_HEIGHT))
         return false;
      m_sections_strategy.StyleSwitch(edit);
      if(!m_sections_strategy.AddControl(section,edit,STRATEGY_COLUMN_EDIT,row,value,STRATEGY_SLOT_EDIT))
         return false;

      name.SetText(this.SlotText_Strategy(slot));
      name.LabelXGap(0);
      name.Hide();
      m_tabs_quickSetting.AddToElementsArray(TAB_QUICK_SETTING_STRATEGY,name);
      if(!name.Create(this.m_chart_id,M_SUBWINDOW_MAIN,key+"_Name",0,0,M_INDICATOR_LABEL_WIDTH,M_CONTROL_HEIGHT))
         return false;
      if(!m_sections_strategy.AddControl(section,name,STRATEGY_COLUMN_LABEL,row,value,STRATEGY_SLOT_LABEL))
         return false;

      const int tf_combo_width=INDICATOR_PARAM_FIELD_W;
      tf.ItemsTotal(tf_total+1);
      tf.Hide();
      m_tabs_quickSetting.AddToElementsArray(TAB_QUICK_SETTING_STRATEGY,tf);
      if(!tf.CreateComboBox(this.m_chart_id,M_SUBWINDOW_MAIN,key+"_TF",0,0,
                            tf_combo_width,M_CONTROL_HEIGHT,
                            tf_combo_width,140))
         return false;

      tf.GetListViewPointer().Rebuilding(tf_total+1);
      tf.SetValue(0,"Current");
      int selected=0;
      bool found=(slot.Timeframe()==PERIOD_CURRENT);
      for(int i=0;i<tf_total;i++)
        {
         tf.SetValue(i+1,m_SymbolTFManager.Read_RAM(tfs[i]));
         if(tfs[i]==slot.Timeframe())
           {
            selected=i+1;
            found=true;
           }
        }
      if(!found)
        {
         //--- the TF of the slot is not a pair of the chart's Symbol: shown last and chosen, the value on RAM stays
         ::Print(__FUNCTION__," > ",slot.Slot()," timeframe ",::EnumToString(slot.Timeframe())," is not in SymbolTFManager for ",::Symbol());
         tf.GetListViewPointer().Rebuilding(tf_total+2);
         tf.SetValue(0,"Current");
         for(int i=0;i<tf_total;i++)
            tf.SetValue(i+1,m_SymbolTFManager.Read_RAM(tfs[i]));
         tf.SetValue(tf_total+1,m_SymbolTFManager.Read_RAM(slot.Timeframe()));
         selected=tf_total+1;
        }
      tf.SelectItem(selected);
      tf.GetListViewPointer().Draw(false);

      if(!m_sections_strategy.AddControl(section,tf,STRATEGY_COLUMN_TF,row,value,STRATEGY_SLOT_TF))
         return false;
     }
   return true;
  }
 //--- The rows of every section again: the TFs follow CSymbolTFManager (a pair added / deleted, the chart moved to another Symbol)
 void CGUIPannel::RebuildRows_Strategy(void)
  {
   if(m_first_start || m_StrategyManager==NULL)
      return;   // the panel is not built yet
   long ids[];
   const int total=m_StrategyManager.Read_RAM(ids);
   for(int s=0;s<total && s<m_sections_strategy.SectionsTotal();s++)
     {
      if(m_sections_strategy.RowsTotal(s)==0)
         continue;   // body not built yet: will read current TFs when opened
      CStrategySetting *strategy=m_StrategyManager.Read_RAM(ids[s]);
      m_sections_strategy.ClearBody(s);
      if(strategy!=NULL)
         this.AddRow_Strategy(s,strategy);
     }
   this.SyncSections_Strategy();
   m_sections_strategy.Arrange();
  }
 //--- What the row shows: the slot, then the params it reads (CStrategyManager) as the templates show them ("Alligator  (13, 8, 8, 5, 5, 3, SMMA, MEDIAN)")
 string CGUIPannel::SlotText_Strategy(CStrategyIndicatorSetting *slot)
  {
   string params=m_StrategyManager.Read_RAM(slot);
   if(slot.Collection()!=COLLECTION_SIGNALS_ID || params=="")
      return slot.Slot();
   ::StringReplace(params,",",", ");
   return slot.Slot()+"  ("+params+")";
  }
 //--- Edit of a row (value = section * M_STRATEGY_SLOTS_MAX + slot): the form of the Add Indicator window shows the params of the slot and its tf, Save writes them.
 //--- The row of the tf (M_STRATEGY_ROW_TF): the form shows only the tf of the strategy
 void CGUIPannel::OpenWindow_EditSlot_Strategy(const long value)
  {
   long ids[];
   const int section=(int)(value/M_STRATEGY_SLOTS_MAX);
   if(m_StrategyManager==NULL || section>=m_StrategyManager.Read_RAM(ids))
      return;
   CStrategySetting *strategy=m_StrategyManager.Read_RAM(ids[section]);    
     if(strategy==NULL)
      return;
      CStrategyIndicatorSetting *slot=strategy.Indicator((int)(value%M_STRATEGY_SLOTS_MAX));
      if(slot==NULL || slot.Collection()!=COLLECTION_SIGNALS_ID)
        return;
      if(m_SymbolTFManager==NULL)
        return;     
     if(!this.EnsureAddIndicatorWindow())
        return;
     ENUM_TIMEFRAMES tfs[];   

     const int total=m_SymbolTFManager.Read_RAM(::Symbol(),tfs);
     m_combo_param_tf.GetListViewPointer().Rebuilding(total+1);
     m_combo_param_tf.SetValue(0,"Current");

     int selected=0;
     bool found=(slot.Timeframe()==PERIOD_CURRENT);
     for(int i=0;i<total;i++)
      {
         m_combo_param_tf.SetValue(i+1,m_SymbolTFManager.Read_RAM(tfs[i]));
         if(tfs[i]==slot.Timeframe())
          {
            selected=i+1;
            found=true;
          }
      }
      if(!found)
         return;
     m_window_addIndicator.OpenWindow();
    this.Mode_AddIndicator(strategy.StrategyId(),slot.Slot());
    m_combo_param_tf.SelectItem(selected);
    m_combo_param_tf.GetListViewPointer().Draw(false);
    this.ShowCFrame_IndicatorParameter((ENUM_INDICATOR)slot.SourceId(),m_StrategyManager.Read_RAM(slot));
    ::ChartRedraw(this.m_chart_id);
    //----------------------
   
  }
 //--- Save of the form: the params as the one text of the templates and the tf of the slot go to CStrategyManager (the tab follows its SLOT_CHANGED event).
 //--- A strategy has no tf of its own: only a slot is saved
 void CGUIPannel::SaveSlot_Strategy(void)
  {
   MqlParam params[];
   if(m_StrategyManager==NULL || m_edit_strategy_slot=="")
      return;
   ENUM_TIMEFRAMES tf=PERIOD_CURRENT;
   if(m_SymbolTFManager==NULL)
      return;
   ENUM_TIMEFRAMES tfs[];
   const int total=m_SymbolTFManager.Read_RAM(::Symbol(),tfs);
   const int selected=m_combo_param_tf.GetListViewPointer().SelectedItemIndex();
   if(selected<0 || selected>total)
     {
      ::Print(__FUNCTION__," > timeframe selection index ",selected," is out of range for ",::Symbol());
      return;
     }
   if(selected>0)
      tf=tfs[selected-1];
   if(!this.ReadCFrame_IndicatorParameter(params))
      return;
   if(m_StrategyManager.Update_StrategyIndicator_Setting(m_edit_strategy_id,m_edit_strategy_slot,m_IndicatorTemplateManager.ParamsText(m_current_param_type,params),tf))
      m_window_addIndicator.CloseWindow();
  }
 //--- The toggles follow the strategy on RAM (CStrategySetting): Show, Enabled (strategy_enabled), Available (written by CStrategyManager)
 void CGUIPannel::SyncSections_Strategy(void)
  {
   if(m_StrategyManager==NULL)
      return;
   long ids[];
   int total=m_StrategyManager.Read_RAM(ids);
   for(int s=0;s<total && s<m_sections_strategy.SectionsTotal();s++)
     {
      CStrategySetting *strategy=m_StrategyManager.Read_RAM(ids[s]);
      m_sections_strategy.SetToggle(s,STRATEGY_TOGGLE_SHOW,strategy!=NULL && strategy.ShowOnChart());
      m_sections_strategy.SetToggle(s,STRATEGY_TOGGLE_ENABLED,strategy!=NULL && strategy.StrategyEnabled());   // New in V5
      m_sections_strategy.SetToggle(s,STRATEGY_TOGGLE_AVAILABLE,strategy!=NULL && strategy.StrategyAvailable());   // Change in V5: the flag on RAM, was computed here
     }
  }
 //+------------------------------------------------------------------+
 //| What the user (or a manager) did that the Strategy tab shows     |
 //+------------------------------------------------------------------+
 void CGUIPannel::OnEvent_Tab_Strategy(const int id,const long &lparam,const double &dparam,const string &sparam)
  {
   //--- A section opened for the first time: its body is made before the sections are arranged
   if(id==CHARTEVENT_CUSTOM+CLICK_EVENT_BUTTON)
     {
      int section=m_sections_strategy.SectionOfHeader(lparam);
      if(section!=WRONG_VALUE && m_sections_strategy.RowsTotal(section)==0)
         this.CreateBody_Strategy(section);
     }
   //--- The tab was opened, the scroll moved, a window changed its size, a header was clicked: the sections are arranged again
   m_sections_strategy.OnChartEvent(id,lparam,dparam,sparam);
   //--- A flag of a strategy changed (Change in V5: Available follows its own event, CStrategyManager computes it): its toggle follows
   if(id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_SHOW_CHANGED || id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_ENABLED_CHANGED ||
      id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_AVAILABLE_CHANGED)
     {
      this.SyncSections_Strategy();
      ::ChartRedraw(this.m_chart_id);
      return;
     }
   //--- A pair of the chart's Symbol added / deleted (CSymbolTFManager, sparam = its Symbol): the TFs of the slots follow
   if((id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_ADDED || id==CHARTEVENT_CUSTOM+SYMBOLTF_MANAGER_EVENT_DELETE) && sparam==::Symbol())
     {
      m_pending_symboltf_chart=true;   // 2026-11-30: RebuildRows_Strategy once at the end of the drain (SyncPending)
      return;
     }
   //--- A slot changed (lparam = its strategy_id): the rows of its section are made again (their text), Available follows
   if(id==CHARTEVENT_CUSTOM+STRATEGY_MANAGER_EVENT_SLOT_CHANGED && m_StrategyManager!=NULL)
     {
      long ids[];
      int total=m_StrategyManager.Read_RAM(ids);
      for(int s=0;s<total && s<m_sections_strategy.SectionsTotal();s++)
        {
         if(ids[s]!=lparam || m_sections_strategy.RowsTotal(s)==0)
            continue;
         CStrategySetting *strategy=m_StrategyManager.Read_RAM(ids[s]);
         m_sections_strategy.ClearBody(s);
         if(strategy!=NULL)
            this.AddRow_Strategy(s,strategy);
        }
      this.SyncSections_Strategy();
      m_sections_strategy.Arrange();
      ::ChartRedraw(this.m_chart_id);
      return;
     }
   if(id==CHARTEVENT_CUSTOM+CLICK_EVENT_COMBOBOX_ITEM)
     {
      long value;
      int control_slot;
      string param;
      if(!m_sections_strategy.BodyOf(lparam,value,control_slot,param) || control_slot!=STRATEGY_SLOT_TF)
         return;
      if(m_StrategyManager==NULL || m_SymbolTFManager==NULL)
         return;

      long ids[];
      const int section=(int)(value/M_STRATEGY_SLOTS_MAX);
      const int row=(int)(value%M_STRATEGY_SLOTS_MAX);
      const int strategies=m_StrategyManager.Read_RAM(ids);
      if(section<0 || section>=strategies)
         return;
      CStrategySetting *strategy=m_StrategyManager.Read_RAM(ids[section]);
      CStrategyIndicatorSetting *slot=(strategy!=NULL ? strategy.Indicator(row) : NULL);
      if(slot==NULL)
         return;

      ENUM_TIMEFRAMES tfs[];
      const int total=m_SymbolTFManager.Read_RAM(::Symbol(),tfs);
      const int selected=(int)dparam;
      if(selected<0 || selected>total)
        {
         ::Print(__FUNCTION__," > timeframe selection index ",selected," is out of range for ",::Symbol());
         return;
        }
      ENUM_TIMEFRAMES tf=PERIOD_CURRENT;
      if(selected>0)
         tf=tfs[selected-1];
      if(tf!=slot.Timeframe())
        {
         if(!m_StrategyManager.Update_StrategyIndicator_Setting(strategy.StrategyId(),slot.Slot(),slot.Params(),tf))
           {
            m_sections_strategy.ClearBody(section);
            this.AddRow_Strategy(section,strategy);
            m_sections_strategy.Arrange();
            ::ChartRedraw(this.m_chart_id);
           }
        }
      return;
     }
   if(id!=CHARTEVENT_CUSTOM+CLICK_EVENT_BUTTON)
      return;
   //--- Edit of a row: the form of the slot
   long value;
   int slot;
   string param;
   if(m_sections_strategy.BodyOf(lparam,value,slot,param))
     {
      if(slot==STRATEGY_SLOT_EDIT)
         this.OpenWindow_EditSlot_Strategy(value);
      return;
     }
   int which;
   int section=m_sections_strategy.SectionOfToggle(lparam,which);
   if(section==WRONG_VALUE)
      return;
   long ids[];
   if(m_StrategyManager==NULL || section>=m_StrategyManager.Read_RAM(ids))
      return;
   //--- Show: CStrategyManager writes show_on_chart, the strategy tells it (the markers and this toggle follow); dparam = the new state
   if(which==STRATEGY_TOGGLE_SHOW)
      m_StrategyManager.Update_Strategy_Setting(ids[section],"show_on_chart",dparam!=0);
   //--- Change in V5: Enabled writes strategy_enabled: ON makes the templates of its slots (OFF keeps them); the toggle follows its ENABLED_CHANGED event.
   //--- It does not let the strategy trade: that is the switch of the strategy in Auto of the Trading tab (Setting_Risk.EntryStrategies)
   if(which==STRATEGY_TOGGLE_ENABLED)
      m_StrategyManager.Update_Strategy_Setting(ids[section],"strategy_enabled",dparam!=0);
   //--- Available is what the managers hold, not a click: it goes back to it
   if(which==STRATEGY_TOGGLE_AVAILABLE)
      this.SyncSections_Strategy();
  }
#endif // CGUIPANNEL_TABQUICKSETTING_STRATEGY_MQH
