const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/WidgetSettings-9clgY3_1-D0iBtJm1.js","assets/index-Da7OYHMV.js","assets/WidgetIndicatorSettings-BmIFp19I-Czxy5u9A.js","assets/indicatorSettingsTabs-XcgMdbLp-C6uRgl8H.js","assets/WidgetDrawingSettings-CSB88SvC-BwfD6b4L.js","assets/WidgetGoToDate-hcDtezRm-DIXHZLoN.js","assets/WidgetHotkeySheet-1lRFSdvt-UkXfPQEg.js","assets/WidgetIndicatorPicker-a4rpptDc-BvXhhNKN.js","assets/WidgetCommandPalette-DHGvEl9n-DcaXPJ13.js","assets/WidgetSymbolSearch-DToOqJoG-CLk4moUS.js"])))=>i.map(i=>d[i]);
var rs=Object.defineProperty;var ss=(t,e,n)=>e in t?rs(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var c=(t,e,n)=>ss(t,typeof e!="symbol"?e+"":e,n);import{x as jt,W as he,s as $t,t as Ln,o as Mt,a as Me,c as De,f as ve,b as ye,d as Ui,e as Ki,g as En,r as de,h as os,_ as Z,j as pa,A as Ie,m as Gi,k as wa,i as ls,l as cs,L as hs,n as dt,K as _i,w as A,O as ds,p as us,J as ke,q as ps,y as ie,u as An,v as sn,C as ga,z as G,B as Zi,P as Pn,D as Mn,E as Ji,$ as mt,F as Xi,H as ws,G as re,I as ma,M as rt,N as gs,Q as ms,R as bs,Y as ze,S as fs,T as vs,U as ys,V as ks,X as xs,Z as ba,a0 as fa,a1 as va,a2 as Ss,a3 as Dn,a4 as Cs,a5 as on,a6 as Ts,a7 as Ls,a8 as Wt,a9 as Es,aa as As,ab as Ps,ac as Qi,ad as Ms,ae as Ds,af as Is,ag as zs,ah as Bs,ai as Yi,aj as V,ak as Os,al as Ns}from"./index-Da7OYHMV.js";var Fs=[{zone:"Pacific/Honolulu",city:"Honolulu"},{zone:"America/Los_Angeles",city:"Los Angeles"},{zone:"America/Denver",city:"Denver"},{zone:"America/Chicago",city:"Chicago"},{zone:"America/New_York",city:"New York"},{zone:"America/Toronto",city:"Toronto"},{zone:"America/Sao_Paulo",city:"São Paulo"},{zone:"UTC",city:"UTC"},{zone:"Europe/London",city:"London"},{zone:"Europe/Berlin",city:"Frankfurt"},{zone:"Europe/Paris",city:"Paris"},{zone:"Europe/Zurich",city:"Zurich"},{zone:"Africa/Johannesburg",city:"Johannesburg"},{zone:"Europe/Istanbul",city:"Istanbul"},{zone:"Europe/Moscow",city:"Moscow"},{zone:"Asia/Dubai",city:"Dubai"},{zone:"Asia/Kolkata",city:"Mumbai"},{zone:"Asia/Bangkok",city:"Bangkok"},{zone:"Asia/Ho_Chi_Minh",city:"Ho Chi Minh City"},{zone:"Asia/Jakarta",city:"Jakarta"},{zone:"Asia/Singapore",city:"Singapore"},{zone:"Asia/Hong_Kong",city:"Hong Kong"},{zone:"Asia/Shanghai",city:"Shanghai"},{zone:"Asia/Taipei",city:"Taipei"},{zone:"Asia/Seoul",city:"Seoul"},{zone:"Asia/Tokyo",city:"Tokyo"},{zone:"Australia/Sydney",city:"Sydney"},{zone:"Pacific/Auckland",city:"Auckland"}],tr=/^-?\d+$/,$s=840;function Rs(t){if(!tr.test(t))return null;let e=Number(t);return Math.abs(e)<=$s?e:null}function xe(t){return!t||t==="local"?null:t==="exchange"?"exchange":tr.test(t)?Rs(t):he(t)?t:null}function er(t){return t===null?"local":String(t)}function nr(t,e,n,a){let i=jt(null,e),r=Fs.filter(({zone:l})=>he(l)).map(({zone:l,city:h})=>{let d=jt(l,e);return{value:l,label:l==="UTC"?"UTC":`(${$t(d)}) ${h}`,offset:d}}),s=xe(t);typeof s=="number"&&r.push({value:t,label:$t(s),offset:s}),r.sort((l,h)=>l.offset-h.offset);let o=[{value:"local",label:`${n} (${$t(i)})`,offset:i}];if(a){let l=jt(a.zone&&he(a.zone)?a.zone:"UTC",e);o.push({value:"exchange",label:`${a.label} (${$t(l)})`,offset:l})}return[...o,...r]}var ln=[{label:"Candlestick",value:"candlestick"},{label:"Line",value:"line"},{label:"Area",value:"area"},{label:"Bar",value:"bar"},{label:"Heikin-Ashi",value:"heikinAshi"},{label:"Hollow Candle",value:"hollowCandle"},{label:"Baseline",value:"baseline"},{label:"Volume Candles",value:"volumeCandles"},{label:"Equivolume",value:"equivolume"},{label:"HLC Area",value:"hlcArea"},{label:"Step Line",value:"stepLine"},{label:"Line + Markers",value:"lineWithMarkers"},{label:"High-Low",value:"hiLo"},{label:"Renko",value:"renko"},{label:"Line Break",value:"lineBreak"},{label:"Kagi",value:"kagi"},{label:"Point & Figure",value:"pointAndFigure"},{label:"Range Bars",value:"rangeBars"}],ar=[{label:"Lines",section:"lines",tools:[{label:"Trend Line",value:"trendLine",heading:"Lines"},{label:"Ray",value:"ray"},{label:"Extended Line",value:"extendedLine"},{label:"Info Line",value:"infoLine"},{label:"Trend Angle",value:"trendAngle"},{label:"Horizontal Line",value:"horizontalLine",heading:"Horizontal/Vertical"},{label:"Horizontal Ray",value:"horizontalRay"},{label:"Vertical Line",value:"verticalLine"},{label:"Cross Line",value:"crossLine"},{label:"Parallel Channel",value:"parallelChannel",heading:"Channels"},{label:"Regression Channel",value:"regressionChannel"}]},{label:"Fibonacci",section:"fibonacci",tools:[{label:"Fib Retracement",value:"fibRetracement",heading:"Fibonacci"},{label:"Fib Extension",value:"fibExtension"},{label:"Fib Channel",value:"fibChannel"},{label:"Fib Time Zones",value:"fibTimeZones"},{label:"Fib Speed Resistance Fan",value:"fibSpeedResistanceFan"},{label:"Fib Speed Resistance Arcs",value:"fibArcs"},{label:"Fib Circles",value:"fibCircles"},{label:"Fib Spiral",value:"fibSpiral"},{label:"Fib Wedge",value:"fibWedge"},{label:"Pitchfork",value:"pitchfork",heading:"Gann & Pitchforks"},{label:"Schiff Pitchfork",value:"schiffPitchfork"},{label:"Modified Schiff Pitchfork",value:"modifiedSchiffPitchfork"},{label:"Gann Fan",value:"gannFan"},{label:"Gann Box",value:"gannBox"},{label:"Gann Square",value:"gannSquare"},{label:"Pitchfan",value:"pitchfan"},{label:"Cyclic Lines",value:"cyclicLines",heading:"Cycles"},{label:"Time Cycles",value:"timeCycles"},{label:"Sine Line",value:"sineLine"}]},{label:"Patterns",section:"patterns",tools:[{label:"XABCD Pattern",value:"xabcdPattern",heading:"Patterns"},{label:"ABCD Pattern",value:"abcdPattern"},{label:"Head and Shoulders",value:"headAndShoulders"},{label:"Cypher Pattern",value:"cypherPattern"},{label:"Three Drives Pattern",value:"threeDrives"},{label:"Elliott Wave",value:"elliottWave",heading:"Elliott Waves"},{label:"Elliott Impulse Wave",value:"elliottImpulse"},{label:"Elliott Correction Wave",value:"elliottCorrection"},{label:"Elliott Triangle Wave",value:"elliottTriangle"},{label:"Elliott Double Combo Wave",value:"elliottDoubleCombo"},{label:"Elliott Triple Combo Wave",value:"elliottTripleCombo"}]},{label:"Forecasting",section:"forecasting",tools:[{label:"Long/Short Position",value:"riskReward",heading:"Forecasting"},{label:"Anchored VWAP",value:"anchoredVWAP"},{label:"Fixed Range Volume Profile",value:"volumeProfileRange"},{label:"Forecast",value:"forecast"},{label:"Projection",value:"projection"},{label:"Bars Pattern",value:"barsPattern"},{label:"Price Range",value:"priceRange",heading:"Measure"},{label:"Date Range",value:"dateRange"},{label:"Date and Price Range",value:"dateAndPriceRange"},{label:"Measure",value:"measure"}]},{label:"Shapes",section:"annotation",tools:[{label:"Rectangle",value:"rectangle",heading:"Shapes"},{label:"Circle",value:"circle"},{label:"Ellipse",value:"ellipse"},{label:"Triangle",value:"triangle"},{label:"Polyline",value:"polyline"},{label:"Curve",value:"curve"},{label:"Arc",value:"arc"},{label:"Brush",value:"brush",heading:"Brushes"},{label:"Highlighter",value:"highlighter"},{label:"Path",value:"path"}]},{label:"Annotation",section:"annotation",tools:[{label:"Text",value:"text"},{label:"Price Label",value:"priceLabel"},{label:"Arrow",value:"arrow"},{label:"Note",value:"note"},{label:"Callout",value:"callout"},{label:"Flag Mark",value:"flag"},{label:"Arrow Mark",value:"arrowMark"},{label:"Icon",value:"icon"},{label:"Signpost",value:"signpost"},{label:"Balloon",value:"balloon"},{label:"Anchored Text",value:"anchoredText"},{label:"Anchored Note",value:"anchoredNote"}]}],Hs=["BTCUSDT","ETHUSDT","SOLUSDT","BNBUSDT"],Ut={gridVisible:!0,volumeVisible:!0,volumeProfileVisible:!1,marketProfileVisible:!1,marketProfileSplit:!1,marketProfileLetters:!1,marketProfileBuckets:48,marketProfileOpacity:.32,depthHeatmapVisible:!1,depthHeatmapOpacity:.7,sessionShadingVisible:!1,pivotMarkersVisible:!1,pivotStrength:5,pivotStructureLabels:!1,periodLevelsVisible:!1,periodLevelsPeriod:"day",legendVisible:!0,barCountdown:!0,indicatorValueLabels:!1,alignAxisLabels:!0,logScale:!1,scaleMode:"regular",autoScale:!0,invertScale:!1,leftPriceScale:!1,crosshairMode:"magnet",crosshairCursor:"cross",numberLocale:"en-US",timezone:"local",highLowLines:!1,mainSeriesVisible:!0,extendedHours:!0,chartTypeOptions:{}},C=(t,...e)=>({label:t,keys:e}),E=(t,e,n={})=>({label:t,keys:[e],auto:n}),z=t=>({hint:t}),ir={from:"panes.titleColor"},js={title:"settings.section.lastPrice",rows:[C("settings.priceLine","lastPrice.visible"),C("settings.up","lastPrice.upColor"),C("settings.down","lastPrice.downColor"),C("drawingSettings.lineStyle","lastPrice.style"),C("drawingSettings.lineWidth","lastPrice.width")]},Ws={title:"settings.volume",rows:[C("settings.up","volume.upColor"),C("settings.down","volume.downColor")]},Vs={title:"settings.highLowLines",rows:[E("drawingSettings.color","highLow.color",ir)]},qs=[js,Ws,Vs],Us=[C("settings.legendText","legend.textColor"),C("settings.legendLabels","legend.labelColor")],Ks=[...Us,C("settings.paneTitles","panes.titleColor")],Gs=[C("drawingSettings.text","axis.price.textColor","axis.time.textColor"),C("settings.scaleLines","axis.price.lineColor","axis.time.lineColor")],_s=[{title:"settings.section.background",rows:[C("settings.background","background.color"),C("settings.paneBackground","panes.background"),C("settings.paneSeparator","panes.separatorColor"),E("settings.watermark","watermark.color",ir)]},{title:"settings.gridLines",rows:[C("settings.horizontal","grid.horizontal.visible"),C("settings.vertical","grid.vertical.visible"),C("drawingSettings.color","grid.horizontal.color","grid.vertical.color"),C("drawingSettings.lineStyle","grid.horizontal.style","grid.vertical.style"),C("drawingSettings.lineWidth","grid.horizontal.width","grid.vertical.width")]},{title:"settings.crosshairMode",rows:[C("settings.horizontal","crosshair.horizontal.visible"),C("settings.vertical","crosshair.vertical.visible"),C("drawingSettings.color","crosshair.horizontal.color","crosshair.vertical.color"),C("drawingSettings.lineStyle","crosshair.horizontal.style","crosshair.vertical.style"),C("drawingSettings.lineWidth","crosshair.horizontal.width","crosshair.vertical.width"),C("settings.labelBackground","crosshair.labelBackground"),C("settings.labelText","crosshair.labelTextColor")]},{title:"settings.sessionBreaks",rows:[E("drawingSettings.color","sessionBreaks.color",{from:"axis.price.lineColor"}),E("drawingSettings.lineStyle","sessionBreaks.style"),E("drawingSettings.lineWidth","sessionBreaks.width")]},{title:"objects.drawings",rows:[E("settings.handles","drawings.handleColor",z("#ffffff"))]}],Hi,ji,Wi,Vi,qi,Zs=[{title:"settings.section.orders",trading:!0,rows:[E("ticket.buy","trading.buyColor",z((Hi=Mt.orderColors)==null?void 0:Hi.buy)),E("ticket.sell","trading.sellColor",z((ji=Mt.orderColors)==null?void 0:ji.sell)),E("settings.profit","trading.profitColor",z((Wi=Mt.positionColors)==null?void 0:Wi.profit)),E("settings.loss","trading.lossColor",z((Vi=Mt.positionColors)==null?void 0:Vi.loss)),E("account.entry","trading.entryColor",z((qi=Mt.positionColors)==null?void 0:qi.entry))]},{title:"settings.section.signals",rows:[E("account.long","markers.longColor",z(Me.longColor)),E("account.short","markers.shortColor",z(Me.shortColor)),E("markers.neutral","markers.neutralColor",z(Me.neutralColor))]},{title:"settings.section.tradeZones",rows:[E("settings.profit","tradeZones.profitColor",z(De.profitColor)),E("settings.loss","tradeZones.lossColor",z(De.lossColor)),E("settings.openTrade","tradeZones.activeColor",z(De.activeColor))]}],Js={upColor:"settings.up",downColor:"settings.down",wickUpColor:"settings.upWick",wickDownColor:"settings.downWick",color:"drawingSettings.color",lineColor:"drawingSettings.color",lineWidth:"drawingSettings.lineWidth",topColor:"settings.areaTop",bottomColor:"settings.areaBottom"},ya=new Set(["candlestick","heikinAshi","volumeCandles","equivolume"]);function Gu(t){let e=`series.${t}.`;return Object.keys(Ln).filter(n=>n.startsWith(e)).map(n=>{let a=n.slice(e.length),i=Js[a]??"drawingSettings.color";return ya.has(t)&&a==="upColor"&&(i="settings.upBody"),ya.has(t)&&a==="downColor"&&(i="settings.downBody"),t==="baseline"&&a==="upColor"&&(i="settings.aboveBase"),t==="baseline"&&a==="downColor"&&(i="settings.belowBase"),C(i,n)})}var et=[...new Set([...Object.keys(Ln).filter(t=>t.startsWith("series.")),...[...qs,..._s,...Zs].flatMap(t=>t.rows.flatMap(e=>e.keys)),...[...Ks,...Gs].flatMap(t=>t.keys)])],Be=["en-US","en-GB","en-IN","de-DE","fr-FR","es-ES","it-IT","pt-BR","ru-RU","tr-TR","vi-VN","id-ID","th-TH","zh-CN","zh-TW","ja-JP","ko-KR"],Xs=65234;function _u(t){return(t&&!Be.includes(t)?[t,...Be]:Be).map(e=>{let n;try{n=new Intl.NumberFormat(e,{minimumFractionDigits:2,maximumFractionDigits:2}).format(Xs)}catch{n=""}return{value:e,label:n?`${e} (${n})`:e}})}var Gt={Lines:"toolGroup.lines","Horizontal/Vertical":"toolGroup.horizontalVertical",Channels:"toolGroup.channels",Fibonacci:"toolGroup.fibonacci",Shapes:"toolGroup.shapes","Gann & Pitchforks":"toolGroup.gannPitchforks",Patterns:"toolGroup.patterns",Measure:"toolGroup.measure",Annotation:"toolGroup.annotation",Forecasting:"toolGroup.forecasting",Brushes:"toolGroup.brushes",Cycles:"toolGroup.cycles","Elliott Waves":"toolGroup.elliott"};function rr(t,e){let n=`chartType.${t.value}`,a=e(n);return a===n?t.label:a}function sr(t,e){return t.map(n=>({...n,label:Gt[n.label]?e(Gt[n.label]):n.label,tools:n.tools.map(a=>{let i=`tool.${a.value}`,r=e(i),s=a.heading!==void 0&&Gt[a.heading]?e(Gt[a.heading]):a.heading;return{...a,label:r===i?a.label:r,...s===void 0?{}:{heading:s}}})}))}var Qs=42,nt=7,Ys=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","AU","TH","SA","PE","CO"]);function ka(t){var e;try{let n=new Intl.Locale(t),a=((e=n.getWeekInfo)==null?void 0:e.call(n))??n.weekInfo;return a?a.firstDay===7?0:1:+!Ys.has(n.maximize().region??"")}catch{return 1}}function to(t,e,n){let a=(new Date(Date.UTC(t,e,1)).getUTCDay()-n+nt)%nt,i=[];for(let r=0;r<Qs;r++){let s=new Date(Date.UTC(t,e,1-a+r));i.push({year:s.getUTCFullYear(),month:s.getUTCMonth(),day:s.getUTCDate()})}return i}var xa=t=>String(t).padStart(2,"0"),q=t=>`${String(t.year).padStart(4,"0")}-${xa(t.month+1)}-${xa(t.day)}`;function Dt(t){let e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t??"");return e?{year:Number(e[1]),month:Number(e[2])-1,day:Number(e[3])}:null}function Oe(){let t=new Date;return{year:t.getFullYear(),month:t.getMonth(),day:t.getDate()}}function eo(t,e){let n=new Date(Date.UTC(t.year,t.month,t.day+e));return{year:n.getUTCFullYear(),month:n.getUTCMonth(),day:n.getUTCDate()}}var no=class{constructor(e,n,a){c(this,"element");c(this,"grid");c(this,"titleEl");c(this,"chosen","");c(this,"limits",{});c(this,"today",q(Oe()));c(this,"view",{year:0,month:0});c(this,"focusDay",Oe());this.locale=n,this.onPick=a;let i=document.createElement("div");i.className="tcw-calendar";let r=document.createElement("div");r.className="tcw-calendar-head";let s=document.createElement("div");s.className="tcw-calendar-title",s.setAttribute("aria-live","polite"),r.append(this.navButton(e.prevMonth,-1),s,this.navButton(e.nextMonth,1));let o=document.createElement("div");o.className="tcw-calendar-weekdays",o.setAttribute("aria-hidden","true");let l=ka(n),h=new Intl.DateTimeFormat(n,{weekday:"narrow",timeZone:"UTC"});for(let w=0;w<nt;w++){let g=document.createElement("span");g.className="tcw-calendar-weekday",g.textContent=h.format(new Date(Date.UTC(2023,0,1+(l+w)%nt))),o.appendChild(g)}let d=document.createElement("div");d.className="tcw-calendar-grid",d.setAttribute("role","grid"),d.addEventListener("keydown",w=>this.onKey(w)),d.addEventListener("click",w=>{let g=w.target.closest(".tcw-calendar-day");g&&!g.disabled&&g.dataset.date&&this.pick(g.dataset.date)});let u=document.createElement("div");u.className="tcw-calendar-foot";let p=document.createElement("button");p.type="button",p.className="tcw-calendar-today",p.textContent=e.today,p.addEventListener("click",()=>this.pick(this.today)),u.appendChild(p),i.append(r,o,d,u),this.element=i,this.grid=d,this.titleEl=s}show(e,n={}){this.chosen=e,this.limits=n,this.today=Dt(n.today)?n.today:q(Oe());let a=this.clamp(Dt(e)??Dt(this.today));this.focusDay=a,this.view={year:a.year,month:a.month},this.render()}focusGrid(){var e;(e=this.grid.querySelector('[tabindex="0"]'))==null||e.focus()}navButton(e,n){let a=document.createElement("button");return a.type="button",a.className="tcw-calendar-nav",a.setAttribute("aria-label",e),a.innerHTML=n<0?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5L5.5 8l4.5 4.5"/></svg>':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>',a.addEventListener("click",()=>this.turn(n)),a}turn(e){let n=new Date(Date.UTC(this.view.year,this.view.month+e,1));this.view={year:n.getUTCFullYear(),month:n.getUTCMonth()};let a=new Date(Date.UTC(this.view.year,this.view.month+1,0)).getUTCDate();this.focusDay=this.clamp({...this.view,day:Math.min(this.focusDay.day,a)}),this.view={year:this.focusDay.year,month:this.focusDay.month},this.render()}clamp(e){let n=q(e),a=Dt(this.limits.min),i=Dt(this.limits.max);return a&&n<q(a)?a:i&&n>q(i)?i:e}allowed(e){let{min:n,max:a}=this.limits;return!(n&&e<n)&&!(a&&e>a)}render(){let e=this.locale;this.titleEl.textContent=new Intl.DateTimeFormat(e,{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(this.view.year,this.view.month,1)));let n=this.today,a=q(this.focusDay),i=new Intl.DateTimeFormat(e,{dateStyle:"full",timeZone:"UTC"});this.grid.textContent="";let r=null;for(let[s,o]of to(this.view.year,this.view.month,ka(e)).entries()){s%nt===0&&(r=document.createElement("div"),r.className="tcw-calendar-week",r.setAttribute("role","row"),this.grid.appendChild(r));let l=q(o),h=document.createElement("button");h.type="button",h.className="tcw-calendar-day",h.dataset.date=l,h.setAttribute("role","gridcell"),h.textContent=String(o.day),h.setAttribute("aria-label",i.format(new Date(Date.UTC(o.year,o.month,o.day)))),h.setAttribute("aria-selected",String(l===this.chosen)),h.tabIndex=l===a?0:-1,o.month!==this.view.month&&h.classList.add("tcw-outside"),l===n&&h.classList.add("tcw-today"),this.allowed(l)||(h.disabled=!0),r==null||r.appendChild(h)}}onKey(e){let n={ArrowLeft:-1,ArrowRight:1,ArrowUp:-nt,ArrowDown:nt},a=this.element.isConnected&&getComputedStyle(this.element).direction==="rtl";if(e.key in n){let i=a&&(e.key==="ArrowLeft"||e.key==="ArrowRight")?-n[e.key]:n[e.key];this.moveFocus(eo(this.focusDay,i))}else if(e.key==="PageUp"||e.key==="PageDown")this.turn(e.key==="PageUp"?-1:1),this.focusGrid();else if(e.key==="Home"||e.key==="End"){let i=new Date(Date.UTC(this.view.year,this.view.month+1,0)).getUTCDate();this.moveFocus({...this.view,day:e.key==="Home"?1:i})}else if(e.key==="Enter"||e.key===" ")this.pick(q(this.focusDay));else return;e.preventDefault()}moveFocus(e){let n=this.clamp(e);this.focusDay=n,(n.year!==this.view.year||n.month!==this.view.month)&&(this.view={year:n.year,month:n.month}),this.render(),this.focusGrid()}pick(e){this.allowed(e)&&this.onPick(e)}},bt="toolbar,sidebar,statusBar,dock,alerts,objectTree,symbolInfo,symbolSearch,settings,indicatorSettings,drawingSettings,dataWindow,commandPalette,hotkeySheet,goToDate,replay,screenshot,copyImage,shareView,autoFib,themeToggle,fullscreen,accountPanel,orderTicket,bracketOrders,depthLadder,layouts,indicatorTemplates,compare,indicatorLegend,navigation,customTimeframes,intervalTyping,symbolTyping,dragDropImport,hotkeys,toasts,toolbar.symbol,toolbar.symbolInfo,toolbar.timeframes,toolbar.timeframeMenu,toolbar.chartType,toolbar.indicators,toolbar.layouts,toolbar.replay,toolbar.bracketOrders,toolbar.depthLadder,toolbar.accountPanel,toolbar.objectTree,toolbar.alerts,toolbar.screenshot,toolbar.settings,toolbar.themeToggle,toolbar.fullscreen,toolbar.compare,toolbar.undo,toolbar.redo,toolbar.trade,sidebar.cursor,sidebar.favorites,sidebar.lines,sidebar.fibonacci,sidebar.patterns,sidebar.forecasting,sidebar.annotation,sidebar.style,sidebar.magnet,sidebar.eraser,sidebar.zoomArea,sidebar.stayInDrawing,sidebar.undo,sidebar.redo,sidebar.clear,sidebar.lockAll,sidebar.hideAll,dock.watchlist,dock.alerts,dock.objectTree,dock.dataWindow,dock.symbolInfo,dock.depthLadder,statusBar.range,statusBar.goToDate,statusBar.market,statusBar.connection,statusBar.symbol,statusBar.clock,statusBar.scale,statusBar.rangeTimeframe,indicatorLegend.values,indicatorLegend.visibility,indicatorLegend.settings,indicatorLegend.remove,indicatorLegend.more,pane.move,pane.collapse,pane.maximize,navigation.zoom,navigation.scroll,navigation.reset,menu.chart,menu.chart.alert,menu.chart.order,menu.chart.orderTicket,menu.chart.horizontalLine,menu.chart.resetView,menu.chart.drawings,menu.chart.exportData,menu.chart.settings,menu.chart.scale,menu.chart.goToDate,menu.chart.paneScale,menu.priceAxisAdd,menu.chart.indicators,menu.chart.timezone,menu.drawing,menu.drawing.settings,menu.drawing.alert,menu.drawing.order,menu.drawing.group,menu.drawing.lock,menu.drawing.hide,menu.drawing.duplicate,menu.drawing.delete,selectionToolbar,hotkeys.commandPalette,hotkeys.symbolSearch,hotkeys.save,hotkeys.tools,hotkeys.invertScale,hotkeys.goToDate,hotkeys.help,hotkeys.resetView".split(","),ao=new Set(bt),io={toolbar:["toolbar"],drawingTools:["sidebar","drawingSettings","hotkeys.tools","menu.chart.horizontalLine"],settings:["settings"],statusBar:["statusBar","goToDate"],rangeBar:["statusBar.range","statusBar.rangeTimeframe","goToDate"],indicatorLegend:["indicatorLegend"],fullscreen:["fullscreen"],alerts:["alerts"],objectTree:["objectTree"],accountPanel:["accountPanel","orderTicket"],indicatorTemplates:["indicatorTemplates"],intervalTyping:["intervalTyping"],symbolInfo:["symbolInfo"],navigation:["navigation"],dragDropImport:["dragDropImport"],customTimeframes:["customTimeframes"]},Sa={alert:["alerts","menu.chart.alert"],buyLimit:["menu.chart.order"],buyStop:["menu.chart.order"],sellLimit:["menu.chart.order"],sellStop:["menu.chart.order"],orderTicket:["orderTicket","menu.chart.orderTicket"],horizontalLine:["menu.chart.horizontalLine"],resetView:["menu.chart.resetView"],paste:["menu.chart.drawings"],hideDrawings:["menu.chart.drawings"],showDrawings:["menu.chart.drawings"],removeDrawings:["menu.chart.drawings"],removeIndicators:["menu.chart.indicators"],settings:["settings","menu.chart.settings"],exportData:["menu.chart.exportData"],resetPriceScale:["menu.chart.scale"],autoScale:["menu.chart.scale"],invertScale:["menu.chart.scale"],leftScale:["menu.chart.scale"],regularScale:["menu.chart.scale"],logScale:["menu.chart.scale"],percentScale:["menu.chart.scale"],indexedScale:["menu.chart.scale"],labels:["menu.chart.scale"],indicatorValueLabels:["menu.chart.scale"],alignAxisLabels:["menu.chart.scale"],barCountdown:["menu.chart.scale"],lines:["menu.chart.scale"],highLowLines:["menu.chart.scale"],lastPriceLine:["menu.chart.scale"],goToDate:["goToDate","menu.chart.goToDate"],timezone:["menu.chart.timezone"],paneLog:["menu.chart.paneScale"],paneInvert:["menu.chart.paneScale"],panePercent:["menu.chart.paneScale"]},ro={settings:["drawingSettings","menu.drawing.settings"],alert:["alerts","menu.drawing.alert"],front:["menu.drawing.order"],forward:["menu.drawing.order"],backward:["menu.drawing.order"],back:["menu.drawing.order"],group:["menu.drawing.group"],ungroup:["menu.drawing.group"],lock:["menu.drawing.lock"],unlock:["menu.drawing.lock"],hide:["menu.drawing.hide"],duplicate:["menu.drawing.duplicate"],delete:["menu.drawing.delete"]},Ca={symbolSearch:"symbolSearch",compare:"compare",goToDate:"goToDate",saveLayout:"layouts",alerts:"alerts",objectTree:"objectTree",hotkeys:"hotkeySheet",screenshot:"screenshot",copyImage:"copyImage",toggleTheme:"themeToggle",settings:"settings",shareView:"shareView",autoFib:"autoFib",dataWindow:"dataWindow",symbolInfo:"symbolInfo"};function In(t){if(typeof t!="object"||!t||Array.isArray(t))return{};let e={},n=[];for(let[a,i]of Object.entries(t))ao.has(a)&&typeof i=="boolean"?e[a]=i:n.push(a);return n.length>0&&console.warn(`[ChartWidget] Unknown or non-boolean feature switches left out: ${n.join(", ")}.`),e}function so(t){let e=Object.fromEntries(bt.map(n=>[n,!0]));for(let[n,a]of Object.entries(io))if(t[n]===!1)for(let i of a)e[i]=!1;return{...e,...In(t.features)}}function oo(t){return bt.filter(e=>!t[e]).join(" ")}var Rt="tcw-divider-off",lo=[{names:["navigation.zoom","navigation.scroll","navigation.reset"],selector:".tcw-nav"},{names:["pane.move","pane.collapse","pane.maximize"],selector:".tcw-pane-controls"},{names:["indicatorLegend.visibility","indicatorLegend.settings","indicatorLegend.more","indicatorLegend.remove"],selector:".tcw-ind-legend-actions"}];function co(){return[...bt.map(t=>`.tcw-root[data-tcw-off~="${t}"] [data-tcw-part~="${t}"]{display:none!important}`),...lo.map(({names:t,selector:e})=>`.tcw-root${t.map(n=>`[data-tcw-off~="${n}"]`).join("")} ${e}{display:none!important}`),`.${Rt}{display:none!important}`].join(`
`)}function f(t,...e){t.dataset.tcwPart=e.join(" ")}function ho(...t){return`data-tcw-part="${t.join(" ")}"`}function uo(t){return Object.prototype.hasOwnProperty.call(Ca,t)?Ca[t]:void 0}function or(t,e,n){let a=[...t.children],i=h=>h.classList.contains(e);for(let h of a)i(h)&&h.classList.remove(Rt);let r=h=>!h.hidden&&getComputedStyle(h).display!=="none",s=h=>r(h)&&(h instanceof HTMLButtonElement||h.childElementCount>0||h.textContent!==""),o=!1,l=null;for(let h of a)if(n!==void 0&&h.classList.contains(n))l==null||l.classList.add(Rt),l=null,o=!1;else if(i(h)){if(!r(h))continue;o?(l=h,o=!1):h.classList.add(Rt)}else s(h)&&(o=!0,l=null);l==null||l.classList.add(Rt)}function ue(t,e,n){let a=t.flatMap(i=>{if(i==="separator")return[i];if(!(e[i.id]??[]).every(s=>n[s]))return[];if(!i.submenu)return[i];let r=ue(i.submenu,e,n);return r.length>0?[{...i,submenu:r}]:[]});return a.filter((i,r)=>{if(i!=="separator")return!0;let s=a.slice(0,r).some(l=>l!=="separator"),o=a[r+1];return s&&o!==void 0&&o!=="separator"})}var zn=(t,e)=>Object.prototype.hasOwnProperty.call(t,e)?t[e]:void 0;function m(t,e=14){let n=zn(ye,t);return n?ve(n,e):""}function ht(t,e=16){return ve(zn(Ui,t)??ye.penLine,e)}function cn(t,e=14){return ve(zn(Ki,t)??ye.barChart,e)}var po='button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Bn(t,e){if(t.key!=="Tab")return;let n=document.activeElement,a=[...e.querySelectorAll(po)].filter(l=>l.tabIndex>=0&&(l.getClientRects().length>0||l===n));if(a.length===0)return;let i=a[0],r=a[a.length-1],s=n instanceof Node&&e.contains(n),o=(l,h)=>(l.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_PRECEDING)!==0;t.shiftKey&&(!s||n===i||o(i,n))?(t.preventDefault(),r.focus()):!t.shiftKey&&(!s||n===r||o(n,r))&&(t.preventDefault(),i.focus())}function x(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}var wo=2048,Ta=65536,go=/^data:image\/(png|jpeg|gif|webp|avif|svg\+xml)[;,]/i,mo=new Set(["https:","http:","blob:"]),bo=new Set(["description","exchange","type","logo"]);function On(t){if(typeof t!="string")return null;let e=t.trim();return e&&e.length<=En?e:null}function La(t){let e=[],n=new Map;if(!Array.isArray(t))return{names:e,info:n};let a=new Set;for(let i of t){let r=typeof i=="object"&&!!i,s=On(r?i.symbol:i);!s||a.has(s)||(a.add(s),e.push(s),r&&n.set(s,Nn(i,s)))}return{names:e,info:n}}function Nn(t,e){return{...Object.fromEntries(Object.entries(t).filter(([n,a])=>n!=="__proto__"&&(!bo.has(n)||typeof a=="string"&&a.trim()!==""))),symbol:e}}function Ju(t){return Array.isArray(t)?t.filter(e=>typeof e=="object"&&!!e&&typeof e.symbol=="string"&&e.symbol!=="").map(e=>Nn(e,e.symbol)):[]}function fo(t,e){if(!e)return t;if(!t)return e;let n=Object.entries(e).filter(([,a])=>a!=null);return Object.fromEntries([...Object.entries(t),...n])}function Se(t){let e=t.lastIndexOf(":");return e<=0||e===t.length-1?{venue:"",ticker:t}:{venue:t.slice(0,e+1),ticker:t.slice(e+1)}}var Ea=t=>Se(t).ticker.toUpperCase();function vo(t,e){return!e||typeof e.symbol!="string"?null:e.symbol.toUpperCase()===t.toUpperCase()||e.symbol.includes(":")!==t.includes(":")&&Ea(e.symbol)===Ea(t)?e:null}function yo(t){return[t==null?void 0:t.description,t==null?void 0:t.exchange].filter(Boolean).join(" · ")||null}var ko=()=>typeof document>"u"?void 0:document.baseURI;function xo(t,e=ko()){if(typeof t!="string")return null;let n=t.trim();if(!n||n.length>Ta)return null;let a;try{a=new URL(n,e)}catch{return null}return a.protocol==="data:"?go.test(a.href)&&a.href.length<=Ta?a.href:null:mo.has(a.protocol)&&a.href.length<=wo?a.href:null}var Aa=4,Ne=2,So=150,Co="[role=menuitem], [role=menuitemcheckbox], [role=menuitemradio]",To="(max-width: 640px)",Fe="tcw:back",_t=new Set;function Pa(t,e,n,a=t,i=!1){let r=i?a-e>=0?a-e:t:t+e>n?a-e:t;return Math.max(0,Math.min(r,n-e))}function Lo(t){return t.radio?"menuitemradio":t.checked===void 0?"menuitem":"menuitemcheckbox"}function Eo(t){let e='<span class="tcw-context-icon"></span>';return t.radio?t.checked?'<span class="tcw-context-icon tcw-context-dot"></span>':e:t.checked?m("check",14):t.icon&&m(t.icon,14)||e}var P=class lr{constructor(e,n,a=""){c(this,"el");c(this,"onPick",null);c(this,"onRemove",null);c(this,"returnFocus",null);c(this,"anchor",null);c(this,"child",null);c(this,"parent",null);c(this,"hoverTimer",null);c(this,"hoverItem",null);c(this,"onDocPointer",e=>{var a;let n=e.target;this.holds(n)||(a=this.anchor)!=null&&a.contains(n)||this.close()});c(this,"onWheel",e=>{this.holds(e.target)||this.close()});c(this,"onAway",()=>this.close());this.host=e,this.backLabel=a,this.el=document.createElement("div"),this.el.className="tcw-context-menu",this.el.setAttribute("role","menu"),this.el.setAttribute("aria-label",n),this.el.hidden=!0,this.el.addEventListener("keydown",i=>this.onKeyDown(i)),e.appendChild(this.el)}open(e,n,a,i,r,s,o=n,l=!1){this.show(e,{x:n,y:a,xBack:o,yBack:a,before:l},i,r,s,!0)}openUnder(e,n,a,i="start",r=Ne){let s=n.getBoundingClientRect(),o=this.host.getBoundingClientRect(),l=i==="end"!==this.rtl();this.open(e,s.left-o.left,s.bottom-o.top+r,a,n,void 0,s.right-o.left,l)}openBeside(e,n,a){let i=n.getBoundingClientRect(),r=this.host.getBoundingClientRect(),s=i.right-r.left+Ne,o=i.left-r.left-Ne;this.show(e,{x:s,y:i.top-r.top,xBack:o,yBack:i.bottom-r.top,before:this.rtl()},a,n,void 0,!0),this.returnFocus=n}static closeAnchoredTo(e){let n=[..._t].filter(a=>a.anchor===e);for(let a of n)a.close();return n.length>0}static focusedAnchor(){var e;return((e=[..._t].find(n=>n.anchor!==null&&n.hasFocus()))==null?void 0:e.anchor)??null}close(){var n,a,i;if(this.clearHover(),(n=this.child)==null||n.close(),this.el.hidden)return;_t.delete(this);let e=!this.parent||this.el.contains(document.activeElement);this.el.hidden=!0,this.onPick=null,this.onRemove=null,(a=this.anchor)==null||a.setAttribute("aria-expanded","false"),this.anchor=null,document.removeEventListener("pointerdown",this.onDocPointer,!0),document.removeEventListener("wheel",this.onWheel,{capture:!0}),window.removeEventListener("resize",this.onAway),window.removeEventListener("blur",this.onAway),e&&((i=this.returnFocus)!=null&&i.isConnected)&&this.returnFocus.focus({preventScroll:!0}),this.returnFocus=null}isOpen(){return!this.el.hidden}hasFocus(){return document.activeElement!==null&&this.holds(document.activeElement)}destroy(){var e;this.close(),(e=this.child)==null||e.destroy(),this.el.remove()}show(e,n,a,i,r,s){var u,p,w;this.clearHover(),(u=this.child)==null||u.close(),this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.onPick=a,this.onRemove=r??null,this.anchor=i??null,(p=this.anchor)==null||p.setAttribute("aria-expanded","true"),this.el.replaceChildren(...e.map(g=>this.entry(g))),this.el.hidden=!1,_t.add(this);let o=this.host.getBoundingClientRect(),l=Math.min(this.host.clientWidth,window.innerWidth-o.left)-Aa,h=Math.min(this.host.clientHeight,window.innerHeight-o.top)-Aa;this.el.style.maxHeight=`${Math.max(0,h-this.frameHeight())}px`,this.el.style.left=`${Pa(n.x,this.el.offsetWidth,l,n.xBack,n.before)}px`,this.el.style.top=`${Pa(n.y,this.el.offsetHeight,h,n.yBack)}px`,document.addEventListener("pointerdown",this.onDocPointer,!0),document.addEventListener("wheel",this.onWheel,{capture:!0,passive:!0}),window.addEventListener("resize",this.onAway),window.addEventListener("blur",this.onAway);let d=this.revealChoice();s&&((w=d??this.items()[0])==null||w.focus({preventScroll:!0}))}frameHeight(){let e=getComputedStyle(this.el);if(e.boxSizing==="border-box")return 0;let n=a=>parseFloat(a)||0;return n(e.paddingTop)+n(e.paddingBottom)+n(e.borderTopWidth)+n(e.borderBottomWidth)}revealChoice(){let e=this.el.querySelector("[role=menuitemradio][aria-checked=true]");return!e||e.offsetTop+e.offsetHeight<=this.el.clientHeight?null:(this.el.scrollTop=e.offsetTop-(this.el.clientHeight-e.offsetHeight)/2,e)}rtl(){var e;return((e=this.host.closest("[dir]"))==null?void 0:e.getAttribute("dir"))==="rtl"}holds(e){var n;return this.el.contains(e)||(((n=this.child)==null?void 0:n.holds(e))??!1)}entry(e){if(e==="separator"){let r=document.createElement("div");return r.className="tcw-context-sep",r.setAttribute("role","separator"),r}let n=document.createElement("button");n.type="button",n.className=`tcw-context-item${e.danger?" tcw-context-danger":""}`,n.setAttribute("role",Lo(e)),(e.radio||e.checked!==void 0)&&n.setAttribute("aria-checked",String(e.checked??!1)),n.tabIndex=-1,n.dataset.id=e.id,n.innerHTML=Eo(e);let a=document.createElement("span");a.className="tcw-context-label",a.textContent=e.label,n.appendChild(a),this.appendEnd(n,e);let i=e.submenu;return n.addEventListener("pointermove",r=>{r.pointerType!=="touch"&&this.hover(n,e.label,i)}),n.addEventListener("click",()=>{i?this.openSubmenu(n,e.label,i,!0):this.pick(e.id)}),e.remove?this.removableRow(n,e.remove):n}appendEnd(e,n){var a;if(n.count!==void 0){let i=document.createElement("span");i.className="tcw-context-count",i.textContent=String(n.count),e.appendChild(i)}if(n.shortcut){e.setAttribute("aria-keyshortcuts",n.shortcut);let i=document.createElement("kbd");i.className="tcw-context-key",i.setAttribute("aria-hidden","true"),i.textContent=n.shortcut,e.appendChild(i)}n.submenu&&(e.setAttribute("aria-haspopup","menu"),e.setAttribute("aria-expanded","false"),e.insertAdjacentHTML("beforeend",m("chevronRight",12)),(a=e.lastElementChild)==null||a.classList.add("tcw-context-more"))}removableRow(e,n){e.setAttribute("aria-keyshortcuts","Delete");let a=document.createElement("button");a.type="button",a.className="tcw-context-remove",a.tabIndex=-1,a.setAttribute("aria-hidden","true"),a.title=n,a.innerHTML=m("x",12),a.addEventListener("click",()=>this.remove(e));let i=document.createElement("div");return i.className="tcw-context-row",i.setAttribute("role","none"),i.append(e,a),i}openSubmenu(e,n,a,i){var p,w;this.clearHover();let r=this.child??this.makeChild();if(r.isOpen()&&r.anchor===e){i&&((p=r.items()[0])==null||p.focus({preventScroll:!0}));return}r.close(),r.el.setAttribute("aria-label",n);let s=this.host.getBoundingClientRect(),o=e.getBoundingClientRect(),l={x:o.right-s.left,y:o.top-s.top,xBack:o.left-s.left,yBack:o.bottom-s.top,before:this.rtl()},h=((w=window.matchMedia)==null?void 0:w.call(window,To).matches)??!1,d=h?[{id:Fe,label:n,icon:"chevronLeft"},"separator",...a]:a;r.show(d,l,g=>{g!==Fe&&this.pick(g)},e,g=>{var b;return(b=this.onRemove)==null?void 0:b.call(this,g)},i);let u=h?r.el.querySelector(`[data-id="${Fe}"]`):null;u==null||u.classList.add("tcw-context-back"),u&&this.backLabel&&u.setAttribute("aria-label",`${this.backLabel}: ${n}`),r.returnFocus=e}makeChild(){let e=new lr(this.host,"",this.backLabel);return e.parent=this,e.el.addEventListener("pointerenter",()=>this.clearHover()),this.child=e,e}hover(e,n,a){var r;if(this.hoverTimer!==null&&this.hoverItem===e)return;this.clearHover();let i=(r=this.child)!=null&&r.isOpen()?this.child.anchor:null;(a?i===e:i===null)||(this.hoverItem=e,this.hoverTimer=setTimeout(()=>{var s;this.hoverTimer=null,this.hoverItem=null,a?this.openSubmenu(e,n,a,!1):(s=this.child)==null||s.close()},So))}clearHover(){this.hoverItem=null,this.hoverTimer!==null&&(clearTimeout(this.hoverTimer),this.hoverTimer=null)}remove(e){var o;let n=e.dataset.id,a=e.closest(".tcw-context-row");if(!n||!a)return;let i=this.items().indexOf(e);(o=this.onRemove)==null||o.call(this,n),a.remove();let r=[...this.el.children].filter((l,h,d)=>l.classList.contains("tcw-context-sep")&&(h===0||h===d.length-1||d[h-1].classList.contains("tcw-context-sep")));for(let l of r)l.remove();let s=this.items();if(s.length===0){this.close();return}s[Math.min(i,s.length-1)].focus({preventScroll:!0})}pick(e){let n=this.onPick;this.close(),n==null||n(e)}items(){return[...this.el.querySelectorAll(Co)]}onKeyDown(e){var o,l,h;let n=this.items(),a=n.indexOf(document.activeElement),[i,r]=this.rtl()?["ArrowLeft","ArrowRight"]:["ArrowRight","ArrowLeft"],s=-1;if(e.key==="ArrowDown")s=(a+1)%n.length;else if(e.key==="ArrowUp")s=(a-1+n.length)%n.length;else if(e.key==="Home")s=0;else if(e.key==="End")s=n.length-1;else if(e.key===i&&((o=n[a])!=null&&o.hasAttribute("aria-haspopup"))){e.preventDefault(),n[a].click();return}else if(e.key===r&&this.parent){e.preventDefault(),this.close();return}else if(e.key==="Delete"&&a>=0){e.preventDefault(),this.remove(n[a]);return}else if(e.key==="Escape"||e.key==="Tab"){e.preventDefault(),e.stopPropagation();let d=this;for(;e.key==="Tab"&&d.parent;)d=d.parent;d.close();return}else return;e.preventDefault(),(l=this.child)==null||l.close(),(h=n[s])==null||h.focus({preventScroll:!0})}};function Xu(t,e){let n=document.createElement("label");n.className="tcw-settings-row";let a=document.createElement("span");return a.className="tcw-settings-label",a.textContent=t,n.append(a,e),n}function Qu(t,e,n){let a=document.createElement("label");a.className="tcw-settings-row tcw-check-row";let i=document.createElement("input");i.type="checkbox",i.checked=e,i.addEventListener("change",()=>n(i.checked));let r=document.createElement("span");return r.className="tcw-settings-label",r.textContent=t,a.append(i,r),a}function Ao(t,e){let n=document.createElement("button");return n.type="button",n.className=`tcw-toggle${t?" tcw-on":""}`,n.setAttribute("role","switch"),n.setAttribute("aria-checked",String(t)),n.addEventListener("click",()=>{let a=!n.classList.contains("tcw-on");n.classList.toggle("tcw-on",a),n.setAttribute("aria-checked",String(a)),e(a)}),n}function Yu(t,e,n){let a=document.createElement("input");return a.type="number",a.className="tcw-indi-input",a.value=String(t),a.step=String(e.step??(Number.isInteger(t)?1:.001)),e.min!==void 0&&(a.min=String(e.min)),e.max!==void 0&&(a.max=String(e.max)),a.addEventListener("change",()=>{if(a.value.trim()==="")return;let i=Number(a.value);Number.isFinite(i)&&(e.whole&&(i=Math.round(i)),e.min!==void 0&&(i=Math.max(e.min,i)),e.max!==void 0&&(i=Math.min(e.max,i)),a.value=String(i),n(i))}),a}function tp(t,e){let n=document.createElement("input");return n.type="color",n.className="tcw-indi-color",n.value=Fn(t),n.addEventListener("input",()=>e(n.value)),n}function ep(t,e,n){let a=document.createElement("select");a.className="tcw-indi-input tcw-indi-select";for(let i of t){let r=document.createElement("option");r.value=i.value,r.textContent=i.label,a.appendChild(r)}return a.value=e,a.addEventListener("change",()=>n(a.value)),a}function Fn(t){if(typeof t!="string")return"#000000";let e=t.trim();if(/^#[0-9a-f]{6}$/i.test(e))return e.toLowerCase();if(/^#[0-9a-f]{8}$/i.test(e))return e.slice(0,7).toLowerCase();if(/^#[0-9a-f]{3,4}$/i.test(e))return`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`.toLowerCase();let n=/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(e);if(n)return`#${[n[1],n[2],n[3]].map(i=>Math.min(255,Number(i)).toString(16).padStart(2,"0")).join("")}`;let a=Po(e);return a!==null&&a!==e?Fn(a):"#000000"}var X;function Po(t){if(X===void 0)try{X=typeof document<"u"?document.createElement("canvas").getContext("2d"):null}catch{X=null}if(!X)return null;X.fillStyle="#010203",X.fillStyle=t;let e=String(X.fillStyle);return e==="#010203"?null:e}function np(t){if(typeof t!="string")return 1;let e=/^rgba\([^)]*,\s*([\d.]+)\s*\)$/i.exec(t.trim());return e?Math.max(0,Math.min(1,Number(e[1]))):1}function ap(t,e){let n=Fn(t),[a,i,r]=[1,3,5].map(s=>parseInt(n.slice(s,s+2),16));return`rgba(${a}, ${i}, ${r}, ${Math.round(e*100)/100})`}var $e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Mo(t,e,n,a){let i=document.createElement("div");i.className="tcw-segmented",i.setAttribute("role","radiogroup"),i.setAttribute("aria-label",a);let r=t.map(l=>{let h=document.createElement("button");return h.type="button",h.className="tcw-segment",h.setAttribute("role","radio"),h.dataset.value=l.value,h.textContent=l.label,h.addEventListener("click",()=>o(l.value)),h}),s=l=>{let h=Math.max(0,r.findIndex(d=>d.dataset.value===l));r.forEach((d,u)=>{d.setAttribute("aria-checked",String(d.dataset.value===l)),d.tabIndex=u===h?0:-1})},o=l=>{s(l),n(l)};return i.addEventListener("keydown",l=>{var p;let h=r.findIndex(w=>w===l.target);if(h<0||l.altKey||l.ctrlKey||l.metaKey)return;let d=r.length-1,u;if(l.key==="Home")u=0;else if(l.key==="End")u=d;else if(l.key in $e){let w=((p=i.closest("[dir]"))==null?void 0:p.getAttribute("dir"))==="rtl",g=l.key==="ArrowLeft"||l.key==="ArrowRight";u=(h+(w&&g?-$e[l.key]:$e[l.key])+r.length)%r.length}else return;l.preventDefault(),r[u].focus(),o(t[u].value)}),s(e),i.append(...r),i}function Do(t,e,n){if(!(n>0)||!Number.isFinite(t))return t;let a=t/n,i=Math.round(a),r=Math.abs(a-i)<1e-9*Math.max(1,Math.abs(a)),s=e>0?r?i+1:Math.ceil(a):r?i-1:Math.floor(a);return s<1?t:Number((s*n).toFixed(de(n)))}function Io(t,e){let n=document.createElement("div");n.className="tcw-stepper",n.dir="ltr";let a=o=>{var u;let l=Number(t.value),h=t.value.trim()!==""&&Number.isFinite(l)?l:((u=e.fallback)==null?void 0:u.call(e))??0,d=Do(h,o,e.step(h,o));t.value=e.format?e.format(d):String(d),t.dispatchEvent(new Event("input"))},i=(o,l)=>{let h=document.createElement("button");return h.type="button",h.className="tcw-stepper-btn",h.tabIndex=-1,h.setAttribute("aria-label",l),h.innerHTML=m(o>0?"plus":"minus",14),h.addEventListener("click",()=>a(o)),h};t.addEventListener("keydown",o=>{o.key!=="ArrowUp"&&o.key!=="ArrowDown"||(o.preventDefault(),a(o.key==="ArrowUp"?1:-1))});let r=i(-1,e.labels.down),s=i(1,e.labels.up);return n.append(r,t,s),{element:n,down:r,up:s}}var ft={"toolbar.indicators":"Indicators","toolbar.more":"More","toolbar.indicators.all":"All","indicatorType.overlay":"overlay","indicatorType.panel":"panel","indicatorPicker.search":"Search","indicatorPicker.groups":"Groups","indicatorPicker.favorites":"Favourites","indicatorPicker.favorite":"Favourite","indicatorPicker.noFavorites":"Star an indicator to keep it here.","indicatorPicker.noMatch":"No indicator matches “{query}”.","indicatorPicker.noTemplates":"Save the indicators on the chart as a template to add them all at once.","indicatorPicker.added":"{name} added","indicatorPicker.onChart":"On the chart: {count}","indicatorCategory.movingAverages":"Moving averages","indicatorCategory.trend":"Trend","indicatorCategory.oscillators":"Oscillators","indicatorCategory.volatility":"Volatility","indicatorCategory.volume":"Volume","indicatorCategory.bands":"Bands & channels","indicatorCategory.patterns":"Price & patterns","indicatorCategory.other":"Other","toolbar.replay":"Bar replay","replay.selectHint":"Click a bar to start the replay","replay.random":"Random bar","replay.realtime":"Back to realtime","replay.barsPerSecond":"bars/s","replay.play":"Play","replay.pause":"Pause","replay.stepBack":"Step back (Shift+←)","replay.stepForward":"Step forward (Shift+→)","toolbar.longBracket":"Long bracket","toolbar.shortBracket":"Short bracket","toolbar.depthLadder":"Depth ladder","toolbar.objects":"Objects","toolbar.priceAlerts":"Price alerts","toolbar.screenshot":"Screenshot","toolbar.settings":"Chart Settings","toolbar.toggleTheme":"Toggle theme","toolbar.timeframes":"Timeframes","toolbar.timeframes.pin":"Pin to toolbar","toolbar.timeframes.custom":"Custom interval, e.g. 7m, 90m, 2h, 3D","toolbar.timeframes.add":"Add interval","toolbar.timeframes.remove":"Remove interval","toolbar.timeframes.invalid":"Type a number and a unit: 7m, 2h, 3D, 1W, 2M","toolbar.timeframes.ticks":"Ticks","toolbar.timeframes.seconds":"Seconds","toolbar.timeframes.minutes":"Minutes","toolbar.timeframes.hours":"Hours","toolbar.timeframes.days":"Days","toolbar.timeframes.weeks":"Weeks","toolbar.timeframes.months":"Months","toolbar.trade":"Trade","statusBar.label":"Status bar","statusBar.log":"log","statusBar.auto":"auto","statusBar.marketOpen":"Open","statusBar.marketClosed":"Closed","toolbar.fullscreen":"Fullscreen","legend.show":"Show","legend.hide":"Hide","legend.settings":"Settings","legend.remove":"Remove","legend.collapse":"Collapse indicators","legend.expand":"Show indicators","legend.offChartType":"Not drawn on this chart type","indicatorSettings.title":"{name} settings","indicatorSettings.tab.inputs":"Inputs","indicatorSettings.tab.style":"Style","indicatorSettings.tab.levels":"Levels","indicatorSettings.tab.visibility":"Visibility","indicatorSettings.defaults":"Defaults","indicatorSettings.resetSettings":"Reset settings","indicatorSettings.saveAsDefault":"Save as default","indicatorSettings.defaultSaved":"New {name} indicators start like this now.","indicatorSettings.defaultSaveFailed":"Couldn't save the default","indicatorSettings.rangeFrom":"from","indicatorSettings.rangeTo":"to","indicatorSettings.offInterval":"Not shown on this interval","indicatorSettings.noInputs":"This indicator has no adjustable parameters.","indicatorInput.anchor":"Anchor","indicatorInput.anchor.session":"Session","indicatorInput.anchor.week":"Week","indicatorInput.anchor.month":"Month","indicatorInput.anchor.all":"All bars","indicatorSettings.source.prices":"Price","indicatorSettings.source.indicators":"Indicators","indicatorSettings.lineWidth":"Line width","indicatorSettings.scale":"Price scale","indicatorSettings.scale.right":"Right (price)","indicatorSettings.scale.left":"Left (own range)","indicatorSettings.up":"up","indicatorSettings.down":"down","indicatorSettings.addLevel":"Add level","indicatorSettings.removeLevel":"Remove level","indicatorSettings.noLevels":"No levels.","indicatorSettings.level":"Level","indicatorSettings.close":"Close","toolbar.exitFullscreen":"Exit fullscreen","range.presets":"Visible range","range.all":"All","range.goTo":"Go to date","range.goToSubmit":"Go to","range.date":"Date","range.time":"Time","range.cancel":"Cancel","calendar.prevMonth":"Previous month","calendar.nextMonth":"Next month","calendar.today":"Today","range.beforeData":"Showing the earliest loaded bar","goTo.title":"Go to","goTo.range":"Custom range","goTo.from":"From","goTo.to":"To","chartType.candlestick":"Candlestick","chartType.line":"Line","chartType.area":"Area","chartType.bar":"Bar","chartType.heikinAshi":"Heikin-Ashi","chartType.hollowCandle":"Hollow Candle","chartType.baseline":"Baseline","chartType.volumeCandles":"Volume Candles","chartType.equivolume":"Equivolume","chartType.hlcArea":"HLC Area","chartType.stepLine":"Step Line","chartType.lineWithMarkers":"Line + Markers","chartType.hiLo":"High-Low","chartType.renko":"Renko","chartType.lineBreak":"Line Break","chartType.kagi":"Kagi","chartType.pointAndFigure":"Point & Figure","chartType.rangeBars":"Range Bars","watchlist.title":"Watchlist","watchlist.lists":"Lists","watchlist.newList":"New list…","watchlist.rename":"Rename list…","watchlist.deleteList":"Delete list","watchlist.confirmDelete":"Delete “{name}”? Click again","watchlist.add":"Add symbol","watchlist.remove":"Remove {symbol}","watchlist.empty":"No symbols yet. Add one with +.","watchlist.listName":"List name","watchlist.columnSymbol":"Symbol","watchlist.columnPrice":"Last","watchlist.columnMove":"Chg","watchlist.columnChange":"Chg%","symbolInfo.title":"Symbol info","symbolInfo.open":"Market open","symbolInfo.closed":"Market closed","symbolInfo.always":"Trades around the clock","symbolInfo.closesIn":"closes {when}","symbolInfo.opensIn":"opens {when}","symbolInfo.prevClose":"Prev. close","symbolInfo.bid":"Bid","symbolInfo.ask":"Ask","symbolInfo.tick":"Tick size","symbolInfo.currency":"Currency","symbolInfo.timezone":"Time zone","symbolInfo.hours":"Trading hours","symbolInfo.news":"News","symbolInfo.noNews":"No news for this symbol.","symbolInfo.newsFailed":"News could not be loaded.","symbolInfo.loading":"Loading…","action.symbolInfo":"Symbol info","nav.label":"Chart navigation","nav.zoomIn":"Zoom in","nav.zoomOut":"Zoom out","nav.scrollLeft":"Scroll left","nav.scrollRight":"Scroll right","nav.reset":"Reset chart view","a11y.role":"chart","a11y.summary":"{what}. Last price {close}.","a11y.empty":"Chart, no data.","a11y.view":"Showing {count} bars, {from} to {to}. High {high}, low {low}.","a11y.bar":"{time}: open {open}, high {high}, low {low}, close {close}, volume {volume}.","a11y.keys":"Arrow keys scroll and zoom, Home and End go to the start and the end. Comma and period read the bars one at a time.","status.connecting":"Connecting...","status.live":"Live","status.connectionFailed":"Connection failed","status.loading":"Loading chart...","history.loading":"Loading history…","history.failed":"Could not load older bars","settings.title":"Chart Settings","settings.tab.symbol":"Symbol","settings.tab.statusLine":"Status line","settings.tab.scales":"Scales","settings.tab.appearance":"Appearance","settings.tab.layers":"Layers","settings.template":"Template","settings.section.axes":"Axes","settings.saveTemplate":"Save as template…","settings.saveTemplateTitle":"Save chart template","settings.templatePlaceholder":"My chart","settings.resetToDefaults":"Reset to defaults","settings.section.candleColors":"Candle Colors","settings.section.background":"Background","hotkeys.title":"Keyboard shortcuts","hotkeys.footer":"Press ? anytime to show this sheet","hotkeys.close":"Close","hotkeys.search":"Search shortcuts","hotkeys.noMatch":"No shortcuts match","hotkeys.group.searchNavigation":"Search & navigation","hotkeys.group.chartManipulation":"Chart manipulation","hotkeys.group.touch":"Touch (mobile / tablet)","hotkeys.group.keyboard":"Keyboard","hotkeys.group.drawing":"Drawing","hotkeys.group.more":"More","common.close":"Close","common.partFailed":"Couldn't open it: check the connection and try again","common.cancel":"Cancel","common.save":"Save","common.show":"Show","common.hide":"Hide","common.lock":"Lock","common.unlock":"Unlock","common.open":"Open","common.back":"Back","settings.upBody":"Up body","settings.downBody":"Down body","settings.upWick":"Up wick","settings.downWick":"Down wick","settings.background":"Background","settings.grid":"Grid","settings.section.lastPrice":"Last price","settings.horizontal":"Horizontal","settings.vertical":"Vertical","settings.scaleLines":"Lines","settings.priceLine":"Price line","settings.paneSeparator":"Pane separator","settings.legendText":"Legend text","settings.tab.trading":"Trading","settings.up":"Up","settings.down":"Down","settings.aboveBase":"Above the base","settings.belowBase":"Below the base","settings.areaTop":"Fill top","settings.areaBottom":"Fill bottom","settings.paneBackground":"Pane background","settings.paneTitles":"Pane titles","settings.legendLabels":"Legend labels","settings.watermark":"Watermark","settings.labelBackground":"Label background","settings.labelText":"Label text","settings.sessionBreaks":"Session breaks","settings.section.orders":"Orders and positions","settings.profit":"Profit","settings.loss":"Loss","settings.section.signals":"Signal markers","settings.section.tradeZones":"Trade zones","settings.openTrade":"Open","settings.handles":"Selection handles","settings.gridLines":"Grid lines","settings.volume":"Volume","settings.volumeProfile":"Volume profile","settings.marketProfile":"Market profile (TPO)","settings.marketProfileSplit":"Market profile per session","settings.marketProfileLetters":"Market profile letters","settings.marketProfileBuckets":"Market profile rows","settings.marketProfileOpacity":"Market profile opacity","settings.depthHeatmap":"Liquidity heatmap","settings.depthHeatmapOpacity":"Heatmap opacity","settings.swingMarkers":"Swing markers","settings.swingStrength":"Swing strength","settings.swingStructure":"Swing structure (HH/HL)","settings.sessionShading":"Session shading","settings.periodLevels":"Prior-period levels","settings.periodLevelsBasis":"Prior period","settings.priorDay":"Prior day (PDH/PDL)","settings.priorWeek":"Prior week (PWH/PWL)","settings.ohlcLegend":"OHLC legend","settings.indicatorValues":"Indicator values on scale","settings.alignAxisLabels":"No overlapping labels","settings.barCountdown":"Bar countdown","settings.crosshairMode":"Crosshair","settings.crosshairCursor":"Cursor","settings.crosshair.magnet":"Magnet","settings.crosshair.normal":"Normal","settings.crosshair.hidden":"Hidden","settings.timezone":"Timezone","settings.timezone.local":"Local","settings.timezone.exchange":"Exchange","settings.numberLocale":"Number format","settings.autoScale":"Auto scale","settings.invertScale":"Invert scale (Alt+I)","settings.leftScale":"Left price scale","settings.priceScale":"Price scale","settings.mainSeries":"Main series","settings.highLowLines":"High and low lines","settings.extendedHours":"Extended hours","settings.boxSize":"Box size","settings.atrPeriod":"ATR length","settings.lineBreakLines":"Lines to break","settings.reversal":"Reversal","settings.reversalType":"Reversal in","settings.reversalType.percent":"Percent","settings.reversalType.price":"Price","settings.reversalBoxes":"Reversal boxes","settings.barRange":"Range","settings.auto":"Auto","settings.numberAtLeast":"{min} or more","settings.numberWhole":"A whole number from {min} to {max}","settings.scale.regular":"Regular","settings.scale.logarithmic":"Logarithmic","settings.scale.percentage":"Percentage","settings.scale.indexedTo100":"Indexed to 100","alerts.title":"Price alerts","alerts.close":"Close alerts","alerts.value":"Value","alerts.note":"Note (optional)","alerts.add":"Add alert","alerts.empty":"No alerts yet. Add one above, or right-click the chart.","alerts.delete":"Delete alert","alerts.triggered":"triggered","alerts.source.price":"Price","alerts.condition.crossing":"Crossing","alerts.condition.crossingUp":"Crossing up","alerts.condition.crossingDown":"Crossing down","alerts.condition.greaterThan":"Greater than","alerts.condition.lessThan":"Less than","alerts.fired":"Alert: {text}","objects.title":"Objects","objects.close":"Close objects","objects.indicators":"Indicators","objects.drawings":"Drawings","objects.compare":"Compare","objects.addCompare":"Add a symbol to compare","objects.noIndicators":"No indicators","objects.noDrawings":"No drawings","objects.noComparisons":"No comparisons","objects.indicatorSettings":"Indicator settings","objects.removeIndicator":"Remove indicator","objects.removeDrawing":"Remove drawing","objects.removeComparison":"Remove comparison","drawing.cursor":"Cursor","drawing.cursors":"Cursors","drawing.cursorCross":"Cross","drawing.cursorDot":"Dot","drawing.cursorArrow":"Arrow","drawing.tools":"Drawing tools","drawing.style":"Drawing style & templates","drawing.magnet":"Magnet","drawing.magnetOn":"Magnet on","drawing.magnetOff":"Magnet off","drawing.eraser":"Eraser: click a drawing to remove it","drawing.zoomArea":"Zoom: drag a box to zoom into it","drawing.magnetStrong":"Magnet: strong (always snaps)","drawing.stay":"Stay in drawing mode","drawing.undo":"Undo","drawing.redo":"Redo","drawing.clearAll":"Clear all","clear.drawings":"Remove drawings","clear.indicators":"Remove indicators","clear.all":"Remove drawings and indicators","drawing.pinFavorite":"Pin to favourites","drawing.lockAll":"Lock all drawings","drawing.hideAll":"Hide all drawings","drawingStyle.title":"Drawing style","drawingStyle.templates":"Templates","drawingStyle.templateName":"Template name","drawingStyle.noTemplates":"No saved templates","drawingStyle.deleteTemplate":"Delete template","drawingSettings.tab.style":"Style","drawingSettings.tab.text":"Text","drawingSettings.tab.coordinates":"Coordinates","drawingSettings.tab.visibility":"Visibility","drawingSettings.ok":"OK","drawingSettings.color":"Color","drawingSettings.lineWidth":"Line width","drawingSettings.lineStyle":"Line style","drawingSettings.lineStyle.solid":"Solid","drawingSettings.lineStyle.dashed":"Dashed","drawingSettings.lineStyle.dotted":"Dotted","drawingSettings.line":"Line","drawingSettings.lineEnds":"Line ends","drawingSettings.lineEnd.normal":"Normal","drawingSettings.lineEnd.arrow":"Arrow","drawingSettings.fill":"Fill","drawingSettings.opacity":"Opacity (%)","drawingSettings.text":"Text","drawingSettings.fontSize":"Font size","drawingSettings.bold":"Bold","drawingSettings.italic":"Italic","drawingSettings.textColor":"Text color","drawingSettings.align":"Align","drawingSettings.align.left":"Left","drawingSettings.align.center":"Center","drawingSettings.align.right":"Right","drawingSettings.vAlign":"Vertical align","drawingSettings.vAlign.top":"Top","drawingSettings.vAlign.middle":"Middle","drawingSettings.vAlign.bottom":"Bottom","drawingSettings.background":"Background","drawingSettings.backgroundColor":"Background color","drawingSettings.border":"Border","drawingSettings.borderColor":"Border color","drawingSettings.wrap":"Wrap","drawingSettings.wrapWidth":"Wrap width","drawingSettings.saveDefault":"Save as default","drawingSettings.defaultSaved":"Saved as the default for {name}","drawingSettings.saveTemplateTitle":"Save drawing template","drawingSettings.levelVisible":"Show this level","drawingSettings.levelValue":"Level","drawingSettings.levelColor":"Level color","drawingSettings.removeLevel":"Remove level","drawingSettings.addLevel":"Add level","drawingSettings.point":"Point {n}","drawingSettings.date":"Date","drawingSettings.time":"Time","drawingSettings.price":"Price","drawingOption.extendLeft":"Extend left","drawingOption.extendRight":"Extend right","drawingOption.middleLine":"Middle line","drawingOption.levels":"Levels","drawingOption.reverse":"Reverse","drawingOption.showLevels":"Show levels","drawingOption.showPrices":"Show prices","drawingOption.labelPosition":"Labels","drawingOption.labelPosition.left":"Left","drawingOption.labelPosition.right":"Right","drawingOption.background":"Background","drawingOption.leftEnd":"Left end","drawingOption.rightEnd":"Right end","drawingOption.showMiddlePoint":"Show middle point","drawingOption.showPriceRange":"Show price range","drawingOption.showBarsRange":"Show bars range","drawingOption.showDateRange":"Show date and time range","drawingOption.showAngle":"Show angle","drawingOption.alwaysShowStats":"Always show stats","drawingOption.statsPosition":"Stats position","drawingOption.statsPosition.left":"Left","drawingOption.statsPosition.center":"Center","drawingOption.statsPosition.right":"Right","drawingOption.showPrice":"Show price","drawingOption.showTime":"Show time","drawingOption.trendLine":"Trend line","drawingOption.oneColor":"Use one color","objects.drawingSettings":"Drawing settings","objects.renameGroup":"Rename group","objects.renameDrawing":"Rename drawing","objects.cloneDrawing":"Clone","objects.dragToReorder":"Drag to reorder","drawingMenu.label":"Drawing","drawingMenu.settings":"Settings…","drawingMenu.front":"Bring to front","drawingMenu.forward":"Bring forward","drawingMenu.backward":"Send backward","drawingMenu.back":"Send to back","drawingMenu.group":"Group","drawingMenu.ungroup":"Ungroup","drawingMenu.duplicate":"Duplicate","drawingMenu.delete":"Delete","selectionToolbar.label":"Drawing toolbar","chartMenu.label":"Chart","chartMenu.addAlert":"Add alert at {price}","chartMenu.alertAdded":"Alert added at {price}","chartMenu.buyLimit":"Buy limit at {price}","chartMenu.buyStop":"Buy stop at {price}","chartMenu.sellLimit":"Sell limit at {price}","chartMenu.sellStop":"Sell stop at {price}","chartMenu.horizontalLine":"Horizontal line at {price}","chartMenu.resetView":"Reset chart view","chartMenu.resetTimeScale":"Reset time scale","chartMenu.hideDrawings":"Hide drawings","chartMenu.showDrawings":"Show drawings","chartMenu.removeDrawings":"Remove drawings","chartMenu.settings":"Settings…","chartMenu.invertScale":"Invert scale","chartMenu.goToDate":"Go to date…","toolbar.account":"Account: positions, orders, history","chartMenu.orderTicket":"New order…","account.title":"Account","account.positions":"Positions","account.orders":"Orders","account.history":"History","account.newOrder":"New order","account.close":"Close the account panel","account.side":"Side","account.long":"Long","account.short":"Short","account.quantity":"Qty","account.entry":"Entry","account.price":"Price","account.pnl":"P&L","account.stopLoss":"SL","account.takeProfit":"TP","account.actions":"Actions","account.time":"Time","account.reason":"Reason","account.reason.order":"Order","account.reason.close":"Closed","account.reason.reverse":"Reversed","account.reason.stopLoss":"Stop-loss","account.reason.takeProfit":"Take-profit","account.reverse":"Reverse position","account.closePosition":"Close position","account.cancelOrder":"Cancel order","account.noPositions":"No open positions","account.noOrders":"No working orders","account.noFills":"No trades yet","account.realised":"Realised P&L: {pnl}","account.openPnl":"Open P&L: {pnl}","ticket.title":"New order","ticket.buy":"Buy","ticket.sell":"Sell","ticket.type":"Type","ticket.type.market":"Market","ticket.type.limit":"Limit","ticket.type.stop":"Stop","ticket.quantity":"Quantity","ticket.price":"Price","ticket.stopLoss":"Stop-loss","ticket.takeProfit":"Take-profit","ticket.timeInForce":"Time in force","ticket.tif.gtc":"Good till cancelled","ticket.tif.day":"Day","ticket.value":"Value","ticket.risk":"Risk","ticket.reward":"Reward","ticket.rewardRisk":"Reward to risk","ticket.stepDown":"{field} down","ticket.stepUp":"{field} up","ticket.placeBuy":"Place buy order","ticket.placeSell":"Place sell order","ticket.sent":"Order sent: {side} {quantity} @ {price}","ticket.problem.quantity":"Enter a quantity above 0.","ticket.problem.price":"Enter a price above 0.","ticket.problem.market":"There is no market price yet.","ticket.problem.stopLoss":"Enter a stop-loss price above 0.","ticket.problem.takeProfit":"Enter a take-profit price above 0.","ticket.problem.stopLossSide":"The stop-loss goes below the entry for a buy, above it for a sell.","ticket.problem.takeProfitSide":"The take-profit goes above the entry for a buy, below it for a sell.","ticket.problem.limitSide":"A buy limit goes below the market and a sell limit above it.","ticket.problem.stopSide":"A buy stop goes above the market and a sell stop below it.","ticket.problem.priceStep":"Prices go in the market’s price steps.","ticket.problem.priceLimits":"Today’s prices run from {floor} to {ceiling}.","ticket.problem.lot":"Above one lot, order whole lots of {lot}; odd shares go in an order of their own.","toolbar.layouts":"Layout","layouts.unnamed":"Unnamed","layouts.unsavedChanges":"unsaved changes","layouts.save":"Save layout","layouts.saveAs":"Save as…","layouts.rename":"Rename…","layouts.autoSave":"Auto-save","layouts.open":"Open layout…","layouts.saved":"Layout saved: {name}","layouts.saveFailed":"Couldn't save the layout","layouts.openFailed":"Couldn't open the layout","layouts.deleteFailed":"Couldn't delete the layout","layouts.saveAsTitle":"Save layout as","layouts.renameTitle":"Rename layout","layouts.renameSubmit":"Rename","layouts.copyName":"{name} (copy)","layouts.name":"Name","layouts.namePlaceholder":"My layout","layouts.dialogTitle":"Layouts","layouts.search":"Search layouts","layouts.empty":"No saved layouts yet","layouts.noMatch":"No layouts match","layouts.current":"Open","layouts.updated":"saved {time}","layouts.renameNamed":"Rename {name}","layouts.deleteNamed":"Delete {name}","layouts.deleteConfirm":"Delete","grid.bar":"Charts","grid.layout":"Chart layout","grid.single":"One chart","grid.layoutOption":"{count} charts, {cols} across and {rows} down","grid.layoutCount":"{count} charts","grid.layoutBigLeft":"{count} charts, one large on the left","grid.layoutBigRight":"{count} charts, one large on the right","grid.layoutBigTop":"{count} charts, one large on top","grid.layoutBigBottom":"{count} charts, one large at the bottom","grid.chart":"Chart {n}","grid.charts":"Charts","grid.sync":"Sync","grid.sync.symbol":"Symbol","grid.sync.interval":"Interval","grid.sync.crosshair":"Crosshair","grid.sync.time":"Time","grid.sync.drawings":"Drawings","grid.sync.replay":"Replay","grid.sync.symbol.hint":"Change the symbol on every chart together","grid.sync.interval.hint":"Change the interval on every chart together","grid.sync.crosshair.hint":"Show the crosshair’s time on every chart","grid.sync.time.hint":"Scroll and zoom every chart to the same time","grid.sync.drawings.hint":"Copy drawings to the charts of the same symbol","grid.sync.replay.hint":"Replay every chart to the same time","legend.more":"More","legend.moveUp":"Move to pane above","legend.moveDown":"Move to pane below","legend.moveNew":"Move to new pane","legend.movePrice":"Move to price pane","pane.moveUp":"Move pane up","pane.moveDown":"Move pane down","pane.collapse":"Collapse pane","pane.expand":"Expand pane","pane.maximize":"Maximize pane","pane.restore":"Restore panes","toolbar.indicators.templates":"Templates","templates.save":"Save indicators as template…","templates.saveTitle":"Save indicator template","templates.namePlaceholder":"My indicators","templates.saved":"Template saved: {name}","templates.applied":"Template applied: {name}","templates.delete":"Delete template {name}","templates.nothing":"There are no indicators to save","templates.saveFailed":"Couldn't save the template","interval.title":"Change interval","interval.hint":"5, 15m, 1h, 1D — Enter to apply","interval.invalid":"Not an interval this chart can show","alerts.condition.movesUp":"Moves up","alerts.condition.movesDown":"Moves down","alerts.source":"Watch","alerts.conditionLabel":"Condition","alerts.compareWith":"Compared with","alerts.compare.value":"A value","alerts.percent":"Percent","alerts.bars":"Bars","alerts.moveSummary":"{percent}% within {bars} bars","alerts.onBarClose":"Only on bar close","alerts.onClose":"on bar close","alerts.expires":"Expires","alerts.expires.never":"Never expires","alerts.expires.hour":"Expires in 1 hour","alerts.expires.day":"Expires in 1 day","alerts.expires.week":"Expires in 1 week","alerts.expires.month":"Expires in 30 days","alerts.until":"until {time}","alerts.expired":"Expired","alerts.expiredToast":"Alert expired: {text}","alerts.invalid":"These alert settings don’t fit together","replay.step":"Step","replay.step.bar":"Bar","replay.step.auto":"Auto","replay.stepsFailed":"Couldn't load the finer bars: replaying bar by bar","replay.selectBar":"Select bar","replay.rate":"{rate}×","replay.rateHint":"1× plays one bar a second","replay.playingAt":"Playing at {rate}","replay.pausedAt":"Paused at {time}","replay.endedAt":"Replay ended at {time}","hotkeys.replayStep":"Step the replay back / forward","hotkeys.replayPlay":"Play or pause the replay","hotkeys.replayCancel":"Stop picking the replay's start bar","markers.neutral":"Neutral","markers.confidence":"confidence {pct}%","chartMenu.paneLog":"Logarithmic scale","chartMenu.paneInvert":"Invert scale","chartMenu.panePercent":"Percent scale","chartMenu.exportData":"Export data (CSV)","chartMenu.paste":"Paste","chartMenu.removeIndicators":"Remove indicators","chartMenu.resetPriceScale":"Reset price scale","chartMenu.labels":"Labels","chartMenu.lines":"Lines","chartMenu.lastPriceLine":"Last price line","compare.percent":"Percent change, on this scale","compare.ownScale":"Price, on its own scale","compare.ownPane":"Price, in a pane of its own","compare.title":"Compare symbol","compare.addAs":"Add as","compare.onChart":"On the chart","compare.symbols":"Symbols","compare.remove":"Remove {symbol}","compare.empty":"Nothing compared yet. Search for a symbol to add it.","compare.way.spread":"Spread","compare.way.ratio":"Ratio","compare.way.correlation":"Correlation","compare.way.correlationLog":"Correlation of returns","drawingSettings.addAlert":"Add alert","drawingSettings.alertAdded":"Alert added: price crossing {name}","drawingOption.rewardRatio":"Reward:risk","drawingOption.accountSize":"Account size","drawingOption.riskMode":"Risk as","drawingOption.riskMode.percent":"Percent of account","drawingOption.riskMode.amount":"Amount","drawingOption.risk":"Risk","drawingOption.qtyDecimals":"Quantity decimals","drawingOption.showLabels":"Show labels","drawingOption.showText":"Show text","drawingOption.direction":"Direction","drawingOption.direction.up":"Up","drawingOption.direction.down":"Down","drawingOption.direction.left":"Left","drawingOption.direction.right":"Right","drawingOption.size":"Size","drawingOption.glyph":"Icon","drawingOption.glyph.star":"Star","drawingOption.glyph.heart":"Heart","drawingOption.glyph.check":"Check","drawingOption.glyph.cross":"Cross","drawingOption.glyph.circle":"Circle","drawingOption.glyph.triangleUp":"Triangle up","drawingOption.glyph.triangleDown":"Triangle down","drawingOption.glyph.bolt":"Bolt","drawingOption.arrowEnd":"Arrow at the end","drawingOption.fullCircles":"Full circles","drawingOption.clockwise":"Clockwise","drawingOption.arcs":"Arcs","drawingOption.degree":"Degree","drawingOption.degree.primary":"Primary","drawingOption.degree.intermediate":"Intermediate","drawingOption.degree.minor":"Minor","drawingOption.degree.minute":"Minute","drawingOption.mode":"Show as","drawingOption.mode.bars":"Bars","drawingOption.mode.line":"Line","drawingOption.mode.highLow":"High-low","drawingOption.mirrored":"Mirrored","drawingOption.flipped":"Flipped","toolGroup.lines":"Lines","toolGroup.horizontalVertical":"Horizontal/Vertical","toolGroup.channels":"Channels","toolGroup.fibonacci":"Fibonacci","toolGroup.shapes":"Shapes","toolGroup.gannPitchforks":"Gann & Pitchforks","toolGroup.patterns":"Patterns","toolGroup.measure":"Measure","toolGroup.annotation":"Annotation","toolGroup.forecasting":"Forecasting","toolGroup.brushes":"Brushes","toolGroup.cycles":"Cycles","toolGroup.elliott":"Elliott Waves","tool.trendLine":"Trend Line","tool.ray":"Ray","tool.extendedLine":"Extended Line","tool.infoLine":"Info Line","tool.trendAngle":"Trend Angle","tool.horizontalLine":"Horizontal Line","tool.horizontalRay":"Horizontal Ray","tool.verticalLine":"Vertical Line","tool.crossLine":"Cross Line","tool.parallelChannel":"Parallel Channel","tool.regressionChannel":"Regression Channel","tool.fibRetracement":"Fib Retracement","tool.fibExtension":"Fib Extension","tool.fibChannel":"Fib Channel","tool.fibTimeZones":"Fib Time Zones","tool.fibSpeedResistanceFan":"Fib Speed Resistance Fan","tool.rectangle":"Rectangle","tool.circle":"Circle","tool.ellipse":"Ellipse","tool.triangle":"Triangle","tool.pitchfork":"Pitchfork","tool.schiffPitchfork":"Schiff Pitchfork","tool.modifiedSchiffPitchfork":"Modified Schiff Pitchfork","tool.gannFan":"Gann Fan","tool.gannBox":"Gann Box","tool.cyclicLines":"Cyclic Lines","tool.xabcdPattern":"XABCD Pattern","tool.abcdPattern":"ABCD Pattern","tool.headAndShoulders":"Head and Shoulders","tool.elliottWave":"Elliott Wave","tool.priceRange":"Price Range","tool.dateRange":"Date Range","tool.dateAndPriceRange":"Date and Price Range","tool.measure":"Measure","tool.text":"Text","tool.priceLabel":"Price Label","tool.arrow":"Arrow","tool.riskReward":"Long/Short Position","tool.anchoredVWAP":"Anchored VWAP","tool.volumeProfileRange":"Fixed Range Volume Profile","tool.note":"Note","tool.callout":"Callout","tool.flag":"Flag Mark","tool.arrowMark":"Arrow Mark","tool.icon":"Icon","tool.signpost":"Signpost","tool.balloon":"Balloon","tool.anchoredText":"Anchored Text","tool.anchoredNote":"Anchored Note","tool.brush":"Brush","tool.highlighter":"Highlighter","tool.path":"Path","tool.polyline":"Polyline","tool.curve":"Curve","tool.arc":"Arc","tool.fibCircles":"Fib Circles","tool.fibSpiral":"Fib Spiral","tool.fibArcs":"Fib Speed Resistance Arcs","tool.fibWedge":"Fib Wedge","tool.pitchfan":"Pitchfan","tool.gannSquare":"Gann Square","tool.elliottImpulse":"Elliott Impulse Wave","tool.elliottCorrection":"Elliott Correction Wave","tool.elliottTriangle":"Elliott Triangle Wave","tool.elliottDoubleCombo":"Elliott Double Combo Wave","tool.elliottTripleCombo":"Elliott Triple Combo Wave","tool.threeDrives":"Three Drives Pattern","tool.cypherPattern":"Cypher Pattern","tool.timeCycles":"Time Cycles","tool.sineLine":"Sine Line","tool.forecast":"Forecast","tool.projection":"Projection","tool.barsPattern":"Bars Pattern","replay.label":"Replay","replay.position":"Replay position","replay.speed":"Speed","symbolSearch.placeholder":"Search symbol… (e.g. BTC, ETH, AAPL)","symbolSearch.empty":"No symbols match","symbolSearch.searching":"Searching…","symbolSearch.failed":"Search failed","symbolSearch.title":"Symbol search","symbolSearch.symbol":"Symbol","symbolSearch.description":"Description","symbolSearch.kinds":"Kinds of symbol","symbolSearch.allKinds":"All","symbolSearch.type":"Type","symbolSearch.exchange":"Exchange","symbolSearch.allExchanges":"All exchanges","symbolSearch.more":"More symbols: {count}. Type to narrow the list.","symbolSearch.typeHint":"Type a letter on the chart to open this search","palette.placeholder":"Search indicators, chart types, tools…","palette.empty":"No results found","palette.group.indicator":"Indicators","palette.group.chartType":"Chart types","palette.group.drawing":"Drawing tools","palette.group.timeframe":"Timeframes","palette.group.action":"Actions","palette.group.recent":"Recent","action.screenshot":"Screenshot","action.copyImage":"Copy chart image","action.toggleTheme":"Toggle theme","action.settings":"Settings","action.shareView":"Share view (copy link)","action.autoFib":"Auto Fibonacci (visible swing)","action.dataWindow":"Toggle data window","action.clearDrawings":"Clear all drawings","ladder.title":"Depth ladder","ladder.bid":"Bid","ladder.price":"Price","ladder.ask":"Ask","ladder.empty":"No order-book data","ladder.sellAt":"Sell @ {price}","ladder.buyAt":"Buy @ {price}","ladder.spread":"Spread {spread}","dataWindow.title":"Data window","dock.rail":"Panels","dock.resize":"Resize the panel","dataWindow.hover":"Hover the chart","dataWindow.touch":"Touch the chart","dataWindow.open":"Open","dataWindow.high":"High","dataWindow.low":"Low","dataWindow.close":"Close","dataWindow.change":"Change","dataWindow.volume":"Volume","bracket.place":"Place","bracket.hint":"drag lines to adjust","bracket.longPlaced":"Long bracket placed · {rr}R","bracket.shortPlaced":"Short bracket placed · {rr}R","order.buyLimit":"Buy limit @ {price}","order.sellLimit":"Sell limit @ {price}","order.buyStop":"Buy stop @ {price}","order.sellStop":"Sell stop @ {price}","toast.pinned":"Pinned to favorites","toast.unpinned":"Unpinned","sidebar.unpinHint":"{tool} (right-click to unpin)","toast.imageCopied":"Chart image copied","toast.imageCopyFailed":"Copy failed — image clipboard unavailable","toast.linkCopied":"Share link copied","toast.copyFailed":"Copy failed — clipboard unavailable","toast.compareNeedsAdapter":"Comparison needs a live data adapter","toast.comparing":"Comparing {symbol}","toast.loadFailed":"failed to load","toast.compareNoBars":"{symbol}: no bars at {interval}","toast.autoFibAdded":"Auto Fibonacci added","toast.noSwing":"No clear swing in view","toast.fullscreenUnavailable":"Fullscreen is not available","toast.fileLoaded":"Loaded {count} bars from {file}","toast.fileSkipped":"{count} skipped","hotkeys.commandPalette":"Command palette","hotkeys.symbolSearch":"Symbol search","hotkeys.goToDate":"Go to date","hotkeys.invertScale":"Invert price scale","hotkeys.showSheet":"Show this sheet","hotkeys.saveLayout":"Save the layout","hotkeys.typeInterval":"Type a number to change the interval","hotkeys.typeSymbol":"Type a letter to search for a symbol","hotkeys.pan":"Pan — past the last bar into empty future space","hotkeys.boxSelect":"Select drawings in a box","hotkeys.toggleSelect":"Add / remove a drawing from the selection","hotkeys.measure":"Measure tool (bars × price Δ)","hotkeys.scalePrice":"Compress / expand vertical scale","hotkeys.zoomTime":"Zoom time axis","hotkeys.autoScale":"Re-enable auto-scale","hotkeys.fit":"Fit content","hotkeys.zoomCursor":"Zoom around cursor","hotkeys.touchPan":"Pan / move crosshair","hotkeys.pinch":"Zoom around midpoint","hotkeys.longPress":"Pin OHLC tooltip at bar","hotkeys.touchAxis":"Scale price / time axis","hotkeys.panBar":"Pan one bar","hotkeys.zoomInOut":"Zoom in / out","hotkeys.toStart":"Scroll to start","hotkeys.toEnd":"Scroll to end (live edge)","hotkeys.undo":"Undo","hotkeys.redo":"Redo","hotkeys.cancelDrawing":"Cancel active drawing","hotkeys.copy":"Copy selected drawings","hotkeys.paste":"Paste drawings (into any chart on the page)","key.drag":"Drag","key.click":"Click","key.doubleClick":"Double-click","key.scroll":"Scroll","key.priceAxis":"Price axis","key.timeAxis":"Time axis","key.oneFinger":"1 finger","key.twoFingers":"2 fingers","key.pinch":"Pinch","key.longPress":"Long-press","key.axisStrip":"Axis strip","hotkeys.drawingMenu":"A drawing's menu (on the drawing)","hotkeys.drawingSettings":"A drawing's settings (on the drawing)","hotkeys.group":"Group the selected drawings","hotkeys.ungroup":"Ungroup the selected drawings","hotkeys.orderStep":"Bring forward / send backward","hotkeys.orderEnd":"Bring to front / send to back","hotkeys.finishPath":"Finish a path or polyline","hotkeys.copyDrag":"Drag a copy of a drawing (on the drawing)","hotkeys.keepAngle":"Keep a line flat, upright or at 45° (drawing it, or by a handle)","hotkeys.flipMagnet":"Hold while drawing: turn the magnet on or off","hotkeys.nudge":"Move the selected drawings (Shift: 10 steps)","key.rightClick":"Right-click"},cr={"toolbar.indicators":"Chỉ báo","toolbar.more":"Thêm","toolbar.indicators.all":"Tất cả","indicatorType.overlay":"phủ lên","indicatorType.panel":"bảng riêng","indicatorPicker.search":"Tìm kiếm","indicatorPicker.groups":"Nhóm","indicatorPicker.favorites":"Yêu thích","indicatorPicker.favorite":"Yêu thích","indicatorPicker.noFavorites":"Gắn sao cho chỉ báo để giữ nó ở đây.","indicatorPicker.noMatch":"Không có chỉ báo nào khớp với “{query}”.","indicatorPicker.noTemplates":"Lưu các chỉ báo trên biểu đồ thành mẫu để thêm tất cả cùng lúc.","indicatorPicker.added":"Đã thêm {name}","indicatorPicker.onChart":"Trên biểu đồ: {count}","indicatorCategory.movingAverages":"Đường trung bình động","indicatorCategory.trend":"Xu hướng","indicatorCategory.oscillators":"Dao động","indicatorCategory.volatility":"Biến động","indicatorCategory.volume":"Khối lượng","indicatorCategory.bands":"Dải & kênh","indicatorCategory.patterns":"Giá & mô hình","indicatorCategory.other":"Khác","toolbar.replay":"Phát lại","replay.selectHint":"Bấm vào một nến để bắt đầu phát lại","replay.random":"Nến ngẫu nhiên","replay.realtime":"Về thời gian thực","replay.barsPerSecond":"nến/giây","replay.play":"Phát","replay.pause":"Tạm dừng","replay.stepBack":"Lùi một nến (Shift+←)","replay.stepForward":"Tiến một nến (Shift+→)","toolbar.longBracket":"Lệnh Long","toolbar.shortBracket":"Lệnh Short","toolbar.depthLadder":"Sổ lệnh","toolbar.objects":"Đối tượng","toolbar.priceAlerts":"Cảnh báo giá","toolbar.screenshot":"Chụp màn hình","toolbar.settings":"Cài đặt biểu đồ","toolbar.toggleTheme":"Đổi giao diện","toolbar.timeframes":"Khung thời gian","toolbar.timeframes.pin":"Ghim lên thanh công cụ","toolbar.timeframes.custom":"Khung tuỳ chỉnh, ví dụ 7m, 90m, 2h, 3D","toolbar.timeframes.add":"Thêm khung","toolbar.timeframes.remove":"Xoá khung","toolbar.timeframes.invalid":"Nhập số và đơn vị: 7m, 2h, 3D, 1W, 2M","toolbar.timeframes.ticks":"Tick","toolbar.timeframes.seconds":"Giây","toolbar.timeframes.minutes":"Phút","toolbar.timeframes.hours":"Giờ","toolbar.timeframes.days":"Ngày","toolbar.timeframes.weeks":"Tuần","toolbar.timeframes.months":"Tháng","toolbar.trade":"Giao dịch","statusBar.label":"Thanh trạng thái","statusBar.log":"log","statusBar.auto":"tự động","statusBar.marketOpen":"Mở cửa","statusBar.marketClosed":"Đóng cửa","toolbar.fullscreen":"Toàn màn hình","legend.show":"Hiện","legend.hide":"Ẩn","legend.settings":"Cài đặt","legend.remove":"Xoá","legend.collapse":"Thu gọn chỉ báo","legend.expand":"Hiện chỉ báo","legend.offChartType":"Không vẽ ở loại biểu đồ này","indicatorSettings.title":"Cài đặt {name}","indicatorSettings.tab.inputs":"Thông số","indicatorSettings.tab.style":"Kiểu","indicatorSettings.tab.levels":"Mức","indicatorSettings.tab.visibility":"Hiển thị","indicatorSettings.defaults":"Mặc định","indicatorSettings.resetSettings":"Đặt lại cài đặt","indicatorSettings.saveAsDefault":"Lưu làm mặc định","indicatorSettings.defaultSaved":"Từ giờ, chỉ báo {name} mới sẽ bắt đầu như thế này.","indicatorSettings.defaultSaveFailed":"Không lưu được mặc định","indicatorSettings.rangeFrom":"từ","indicatorSettings.rangeTo":"đến","indicatorSettings.offInterval":"Không hiển thị ở khung thời gian này","indicatorSettings.noInputs":"Chỉ báo này không có thông số để chỉnh.","indicatorInput.anchor":"Mốc","indicatorInput.anchor.session":"Phiên","indicatorInput.anchor.week":"Tuần","indicatorInput.anchor.month":"Tháng","indicatorInput.anchor.all":"Tất cả nến","indicatorSettings.source.prices":"Giá","indicatorSettings.source.indicators":"Chỉ báo","indicatorSettings.lineWidth":"Độ dày nét","indicatorSettings.scale":"Thang giá","indicatorSettings.scale.right":"Phải (thang giá)","indicatorSettings.scale.left":"Trái (dải riêng)","indicatorSettings.up":"tăng","indicatorSettings.down":"giảm","indicatorSettings.addLevel":"Thêm mức","indicatorSettings.removeLevel":"Xoá mức","indicatorSettings.noLevels":"Chưa có mức nào.","indicatorSettings.level":"Mức","indicatorSettings.close":"Đóng","toolbar.exitFullscreen":"Thoát toàn màn hình","range.presets":"Khoảng hiển thị","range.all":"Tất cả","range.goTo":"Đi tới ngày","range.goToSubmit":"Đi tới","range.date":"Ngày","range.time":"Giờ","range.cancel":"Huỷ","calendar.prevMonth":"Tháng trước","calendar.nextMonth":"Tháng sau","calendar.today":"Hôm nay","range.beforeData":"Đang hiện nến sớm nhất đã tải","goTo.title":"Đi tới","goTo.range":"Khoảng tự chọn","goTo.from":"Từ","goTo.to":"Đến","chartType.candlestick":"Nến","chartType.line":"Đường","chartType.area":"Vùng","chartType.bar":"Thanh","chartType.heikinAshi":"Heikin-Ashi","chartType.hollowCandle":"Nến rỗng","chartType.baseline":"Đường cơ sở","chartType.volumeCandles":"Nến khối lượng","chartType.equivolume":"Equivolume","chartType.hlcArea":"Vùng HLC","chartType.stepLine":"Đường bậc thang","chartType.lineWithMarkers":"Đường + điểm đánh dấu","chartType.hiLo":"Cao-Thấp","chartType.renko":"Renko","chartType.lineBreak":"Line Break","chartType.kagi":"Kagi","chartType.pointAndFigure":"Point & Figure","chartType.rangeBars":"Nến theo biên độ","watchlist.title":"Danh mục theo dõi","watchlist.lists":"Danh sách","watchlist.newList":"Danh sách mới…","watchlist.rename":"Đổi tên danh sách…","watchlist.deleteList":"Xoá danh sách","watchlist.confirmDelete":"Xoá “{name}”? Bấm lần nữa","watchlist.add":"Thêm mã","watchlist.remove":"Bỏ {symbol}","watchlist.empty":"Chưa có mã nào. Thêm bằng nút +.","watchlist.listName":"Tên danh sách","watchlist.columnSymbol":"Mã","watchlist.columnPrice":"Giá","watchlist.columnMove":"+/-","watchlist.columnChange":"%","symbolInfo.title":"Thông tin mã","symbolInfo.open":"Thị trường mở cửa","symbolInfo.closed":"Thị trường đóng cửa","symbolInfo.always":"Giao dịch suốt ngày đêm","symbolInfo.closesIn":"đóng cửa {when}","symbolInfo.opensIn":"mở cửa {when}","symbolInfo.prevClose":"Đóng cửa phiên trước","symbolInfo.bid":"Giá mua","symbolInfo.ask":"Giá bán","symbolInfo.tick":"Bước giá","symbolInfo.currency":"Tiền tệ","symbolInfo.timezone":"Múi giờ","symbolInfo.hours":"Giờ giao dịch","symbolInfo.news":"Tin tức","symbolInfo.noNews":"Chưa có tin về mã này.","symbolInfo.newsFailed":"Không tải được tin tức.","symbolInfo.loading":"Đang tải…","action.symbolInfo":"Thông tin mã","nav.label":"Điều hướng biểu đồ","nav.zoomIn":"Phóng to","nav.zoomOut":"Thu nhỏ","nav.scrollLeft":"Cuộn sang trái","nav.scrollRight":"Cuộn sang phải","nav.reset":"Đặt lại khung nhìn","a11y.role":"biểu đồ","a11y.summary":"{what}. Giá cuối {close}.","a11y.empty":"Biểu đồ, chưa có dữ liệu.","a11y.view":"Đang hiện {count} nến, từ {from} đến {to}. Cao nhất {high}, thấp nhất {low}.","a11y.bar":"{time}: mở {open}, cao {high}, thấp {low}, đóng {close}, khối lượng {volume}.","a11y.keys":"Phím mũi tên để cuộn và phóng to thu nhỏ, Home và End để về đầu và cuối. Dấu phẩy và dấu chấm đọc từng nến một.","status.connecting":"Đang kết nối...","status.live":"Trực tiếp","status.connectionFailed":"Kết nối thất bại","status.loading":"Đang tải biểu đồ...","history.loading":"Đang tải dữ liệu cũ…","history.failed":"Không tải được dữ liệu cũ","settings.title":"Cài đặt biểu đồ","settings.tab.symbol":"Mã","settings.tab.statusLine":"Dòng trạng thái","settings.tab.scales":"Thang đo","settings.tab.appearance":"Giao diện","settings.tab.layers":"Lớp","settings.template":"Mẫu","settings.section.axes":"Trục","settings.saveTemplate":"Lưu thành mẫu…","settings.saveTemplateTitle":"Lưu mẫu biểu đồ","settings.templatePlaceholder":"Biểu đồ của tôi","settings.resetToDefaults":"Khôi phục mặc định","settings.section.candleColors":"Màu nến","settings.section.background":"Nền","hotkeys.title":"Phím tắt","hotkeys.footer":"Nhấn ? bất cứ lúc nào để mở bảng này","hotkeys.close":"Đóng","hotkeys.search":"Tìm phím tắt","hotkeys.noMatch":"Không có phím tắt nào khớp","hotkeys.group.searchNavigation":"Tìm kiếm & điều hướng","hotkeys.group.chartManipulation":"Thao tác biểu đồ","hotkeys.group.touch":"Cảm ứng (di động / máy tính bảng)","hotkeys.group.keyboard":"Bàn phím","hotkeys.group.drawing":"Vẽ","hotkeys.group.more":"Khác","common.close":"Đóng","common.partFailed":"Không mở được: hãy kiểm tra kết nối rồi thử lại","common.cancel":"Huỷ","common.save":"Lưu","common.show":"Hiện","common.hide":"Ẩn","common.lock":"Khoá","common.unlock":"Mở khoá","common.open":"Mở","common.back":"Quay lại","settings.upBody":"Thân nến tăng","settings.downBody":"Thân nến giảm","settings.upWick":"Râu nến tăng","settings.downWick":"Râu nến giảm","settings.background":"Nền","settings.grid":"Lưới","settings.section.lastPrice":"Giá cuối","settings.horizontal":"Ngang","settings.vertical":"Dọc","settings.scaleLines":"Đường kẻ","settings.priceLine":"Đường giá","settings.paneSeparator":"Vạch ngăn pane","settings.legendText":"Chữ chú thích","settings.tab.trading":"Giao dịch","settings.up":"Tăng","settings.down":"Giảm","settings.aboveBase":"Trên đường nền","settings.belowBase":"Dưới đường nền","settings.areaTop":"Tô phía trên","settings.areaBottom":"Tô phía dưới","settings.paneBackground":"Nền pane","settings.paneTitles":"Tiêu đề pane","settings.legendLabels":"Nhãn chú thích","settings.watermark":"Hình mờ","settings.labelBackground":"Nền nhãn","settings.labelText":"Chữ nhãn","settings.sessionBreaks":"Vạch phiên","settings.section.orders":"Lệnh và vị thế","settings.profit":"Lãi","settings.loss":"Lỗ","settings.section.signals":"Điểm tín hiệu","settings.section.tradeZones":"Vùng lệnh","settings.openTrade":"Đang mở","settings.handles":"Tay nắm khi chọn","settings.gridLines":"Đường lưới","settings.volume":"Khối lượng","settings.volumeProfile":"Hồ sơ khối lượng","settings.marketProfile":"Hồ sơ thị trường (TPO)","settings.marketProfileSplit":"Hồ sơ thị trường theo phiên","settings.marketProfileLetters":"Chữ cái hồ sơ thị trường","settings.marketProfileBuckets":"Số hàng hồ sơ thị trường","settings.marketProfileOpacity":"Độ mờ hồ sơ thị trường","settings.depthHeatmap":"Bản đồ nhiệt thanh khoản","settings.depthHeatmapOpacity":"Độ mờ bản đồ nhiệt","settings.swingMarkers":"Điểm đảo chiều","settings.swingStrength":"Độ mạnh điểm đảo chiều","settings.swingStructure":"Cấu trúc đỉnh đáy (HH/HL)","settings.sessionShading":"Tô màu phiên","settings.periodLevels":"Mức của kỳ trước","settings.periodLevelsBasis":"Kỳ trước","settings.priorDay":"Ngày trước (PDH/PDL)","settings.priorWeek":"Tuần trước (PWH/PWL)","settings.ohlcLegend":"Chú thích OHLC","settings.indicatorValues":"Giá trị chỉ báo trên trục","settings.alignAxisLabels":"Nhãn không chồng nhau","settings.barCountdown":"Đếm ngược nến","settings.crosshairMode":"Con trỏ chữ thập","settings.crosshairCursor":"Con trỏ","settings.crosshair.magnet":"Hút vào giá","settings.crosshair.normal":"Thường","settings.crosshair.hidden":"Ẩn","settings.timezone":"Múi giờ","settings.timezone.local":"Giờ máy","settings.timezone.exchange":"Theo sàn","settings.numberLocale":"Định dạng số","settings.autoScale":"Tự co giãn thang","settings.invertScale":"Đảo ngược thang (Alt+I)","settings.leftScale":"Thang giá bên trái","settings.priceScale":"Thang giá","settings.mainSeries":"Chuỗi giá chính","settings.highLowLines":"Đường cao nhất và thấp nhất","settings.extendedHours":"Giờ giao dịch mở rộng","settings.boxSize":"Kích thước ô","settings.atrPeriod":"Độ dài ATR","settings.lineBreakLines":"Số đường cần phá","settings.reversal":"Mức đảo chiều","settings.reversalType":"Đảo chiều theo","settings.reversalType.percent":"Phần trăm","settings.reversalType.price":"Giá","settings.reversalBoxes":"Số ô đảo chiều","settings.barRange":"Biên độ","settings.auto":"Tự động","settings.numberAtLeast":"Từ {min} trở lên","settings.numberWhole":"Số nguyên từ {min} đến {max}","settings.scale.regular":"Thường","settings.scale.logarithmic":"Logarit","settings.scale.percentage":"Phần trăm","settings.scale.indexedTo100":"Quy về 100","alerts.title":"Cảnh báo giá","alerts.close":"Đóng cảnh báo","alerts.value":"Giá trị","alerts.note":"Ghi chú (không bắt buộc)","alerts.add":"Thêm cảnh báo","alerts.empty":"Chưa có cảnh báo nào. Thêm ở trên, hoặc bấm chuột phải vào biểu đồ.","alerts.delete":"Xoá cảnh báo","alerts.triggered":"đã kích hoạt","alerts.source.price":"Giá","alerts.condition.crossing":"Cắt qua","alerts.condition.crossingUp":"Cắt lên","alerts.condition.crossingDown":"Cắt xuống","alerts.condition.greaterThan":"Lớn hơn","alerts.condition.lessThan":"Nhỏ hơn","alerts.fired":"Cảnh báo: {text}","objects.title":"Đối tượng","objects.close":"Đóng danh sách đối tượng","objects.indicators":"Chỉ báo","objects.drawings":"Hình vẽ","objects.compare":"So sánh","objects.addCompare":"Thêm mã để so sánh","objects.noIndicators":"Chưa có chỉ báo","objects.noDrawings":"Chưa có hình vẽ","objects.noComparisons":"Chưa so sánh mã nào","objects.indicatorSettings":"Cài đặt chỉ báo","objects.removeIndicator":"Xoá chỉ báo","objects.removeDrawing":"Xoá hình vẽ","objects.removeComparison":"Bỏ so sánh","drawing.cursor":"Con trỏ","drawing.cursors":"Con trỏ","drawing.cursorCross":"Chữ thập","drawing.cursorDot":"Chấm","drawing.cursorArrow":"Mũi tên","drawing.tools":"Công cụ vẽ","drawing.style":"Kiểu vẽ & mẫu","drawing.magnet":"Hút vào giá","drawing.magnetOn":"Đang hút vào giá","drawing.magnetOff":"Tắt hút vào giá","drawing.eraser":"Tẩy: nhấp vào hình vẽ để xoá","drawing.zoomArea":"Phóng to: kéo một khung để phóng to vùng đó","drawing.magnetStrong":"Nam châm: mạnh (luôn bắt điểm)","drawing.stay":"Giữ công cụ vẽ","drawing.undo":"Hoàn tác","drawing.redo":"Làm lại","drawing.clearAll":"Xoá tất cả","clear.drawings":"Xoá các hình vẽ","clear.indicators":"Xoá các chỉ báo","clear.all":"Xoá hình vẽ và chỉ báo","drawing.pinFavorite":"Ghim vào mục yêu thích","drawing.lockAll":"Khoá mọi hình vẽ","drawing.hideAll":"Ẩn mọi hình vẽ","drawingStyle.title":"Kiểu vẽ","drawingStyle.templates":"Mẫu","drawingStyle.templateName":"Tên mẫu","drawingStyle.noTemplates":"Chưa lưu mẫu nào","drawingStyle.deleteTemplate":"Xoá mẫu","drawingSettings.tab.style":"Kiểu","drawingSettings.tab.text":"Chữ","drawingSettings.tab.coordinates":"Toạ độ","drawingSettings.tab.visibility":"Hiển thị","drawingSettings.ok":"OK","drawingSettings.color":"Màu","drawingSettings.lineWidth":"Độ dày nét","drawingSettings.lineStyle":"Kiểu nét","drawingSettings.lineStyle.solid":"Liền","drawingSettings.lineStyle.dashed":"Gạch","drawingSettings.lineStyle.dotted":"Chấm","drawingSettings.line":"Đường","drawingSettings.lineEnds":"Hai đầu đường","drawingSettings.lineEnd.normal":"Thường","drawingSettings.lineEnd.arrow":"Mũi tên","drawingSettings.fill":"Màu nền","drawingSettings.opacity":"Độ đậm (%)","drawingSettings.text":"Chữ","drawingSettings.fontSize":"Cỡ chữ","drawingSettings.bold":"Đậm","drawingSettings.italic":"Nghiêng","drawingSettings.textColor":"Màu chữ","drawingSettings.align":"Căn lề","drawingSettings.align.left":"Trái","drawingSettings.align.center":"Giữa","drawingSettings.align.right":"Phải","drawingSettings.vAlign":"Căn dọc","drawingSettings.vAlign.top":"Trên","drawingSettings.vAlign.middle":"Giữa","drawingSettings.vAlign.bottom":"Dưới","drawingSettings.background":"Nền","drawingSettings.backgroundColor":"Màu nền","drawingSettings.border":"Viền","drawingSettings.borderColor":"Màu viền","drawingSettings.wrap":"Xuống dòng","drawingSettings.wrapWidth":"Độ rộng xuống dòng","drawingSettings.saveDefault":"Lưu làm mặc định","drawingSettings.defaultSaved":"Đã lưu làm mặc định cho {name}","drawingSettings.saveTemplateTitle":"Lưu mẫu hình vẽ","drawingSettings.levelVisible":"Hiện mức này","drawingSettings.levelValue":"Mức","drawingSettings.levelColor":"Màu của mức","drawingSettings.removeLevel":"Xoá mức","drawingSettings.addLevel":"Thêm mức","drawingSettings.point":"Điểm {n}","drawingSettings.date":"Ngày","drawingSettings.time":"Giờ","drawingSettings.price":"Giá","drawingOption.extendLeft":"Kéo dài sang trái","drawingOption.extendRight":"Kéo dài sang phải","drawingOption.middleLine":"Đường giữa","drawingOption.levels":"Các mức","drawingOption.reverse":"Đảo chiều","drawingOption.showLevels":"Hiện mức","drawingOption.showPrices":"Hiện giá","drawingOption.labelPosition":"Vị trí nhãn","drawingOption.labelPosition.left":"Trái","drawingOption.labelPosition.right":"Phải","drawingOption.background":"Tô nền","drawingOption.leftEnd":"Đầu trái","drawingOption.rightEnd":"Đầu phải","drawingOption.showMiddlePoint":"Hiện điểm giữa","drawingOption.showPriceRange":"Hiện khoảng giá","drawingOption.showBarsRange":"Hiện số nến","drawingOption.showDateRange":"Hiện khoảng ngày giờ","drawingOption.showAngle":"Hiện góc","drawingOption.alwaysShowStats":"Luôn hiện thống kê","drawingOption.statsPosition":"Vị trí thống kê","drawingOption.statsPosition.left":"Trái","drawingOption.statsPosition.center":"Giữa","drawingOption.statsPosition.right":"Phải","drawingOption.showPrice":"Hiện giá","drawingOption.showTime":"Hiện thời gian","drawingOption.trendLine":"Đường xu hướng","drawingOption.oneColor":"Dùng một màu","objects.drawingSettings":"Cài đặt hình vẽ","objects.renameGroup":"Đổi tên nhóm","objects.renameDrawing":"Đổi tên hình vẽ","objects.cloneDrawing":"Nhân bản","objects.dragToReorder":"Kéo để sắp xếp","drawingMenu.label":"Hình vẽ","drawingMenu.settings":"Cài đặt…","drawingMenu.front":"Đưa lên trên cùng","drawingMenu.forward":"Đưa lên một lớp","drawingMenu.backward":"Đưa xuống một lớp","drawingMenu.back":"Đưa xuống dưới cùng","drawingMenu.group":"Nhóm lại","drawingMenu.ungroup":"Bỏ nhóm","drawingMenu.duplicate":"Nhân bản","drawingMenu.delete":"Xoá","selectionToolbar.label":"Thanh công cụ hình vẽ","chartMenu.label":"Biểu đồ","chartMenu.addAlert":"Thêm cảnh báo tại {price}","chartMenu.alertAdded":"Đã thêm cảnh báo tại {price}","chartMenu.buyLimit":"Mua giới hạn tại {price}","chartMenu.buyStop":"Mua dừng tại {price}","chartMenu.sellLimit":"Bán giới hạn tại {price}","chartMenu.sellStop":"Bán dừng tại {price}","chartMenu.horizontalLine":"Đường ngang tại {price}","chartMenu.resetView":"Đặt lại khung nhìn","chartMenu.resetTimeScale":"Đặt lại trục thời gian","chartMenu.hideDrawings":"Ẩn hình vẽ","chartMenu.showDrawings":"Hiện hình vẽ","chartMenu.removeDrawings":"Xoá hình vẽ","chartMenu.settings":"Cài đặt…","chartMenu.invertScale":"Đảo ngược thang","chartMenu.goToDate":"Đi tới ngày…","toolbar.account":"Tài khoản: vị thế, lệnh, lịch sử","chartMenu.orderTicket":"Lệnh mới…","account.title":"Tài khoản","account.positions":"Vị thế","account.orders":"Lệnh","account.history":"Lịch sử","account.newOrder":"Lệnh mới","account.close":"Đóng bảng tài khoản","account.side":"Chiều","account.long":"Mua","account.short":"Bán","account.quantity":"KL","account.entry":"Giá vào","account.price":"Giá","account.pnl":"Lãi/lỗ","account.stopLoss":"SL","account.takeProfit":"TP","account.actions":"Thao tác","account.time":"Thời gian","account.reason":"Lý do","account.reason.order":"Lệnh","account.reason.close":"Đóng","account.reason.reverse":"Đảo chiều","account.reason.stopLoss":"Cắt lỗ","account.reason.takeProfit":"Chốt lời","account.reverse":"Đảo chiều vị thế","account.closePosition":"Đóng vị thế","account.cancelOrder":"Huỷ lệnh","account.noPositions":"Không có vị thế mở","account.noOrders":"Không có lệnh chờ","account.noFills":"Chưa có giao dịch","account.realised":"Lãi/lỗ đã chốt: {pnl}","account.openPnl":"Lãi/lỗ đang mở: {pnl}","ticket.title":"Lệnh mới","ticket.buy":"Mua","ticket.sell":"Bán","ticket.type":"Loại lệnh","ticket.type.market":"Thị trường","ticket.type.limit":"Giới hạn","ticket.type.stop":"Dừng","ticket.quantity":"Khối lượng","ticket.price":"Giá","ticket.stopLoss":"Cắt lỗ","ticket.takeProfit":"Chốt lời","ticket.timeInForce":"Hiệu lực","ticket.tif.gtc":"Đến khi huỷ","ticket.tif.day":"Trong ngày","ticket.value":"Giá trị","ticket.risk":"Rủi ro","ticket.reward":"Lợi nhuận","ticket.rewardRisk":"Lời trên lỗ","ticket.stepDown":"Giảm {field}","ticket.stepUp":"Tăng {field}","ticket.placeBuy":"Đặt lệnh mua","ticket.placeSell":"Đặt lệnh bán","ticket.sent":"Đã gửi lệnh: {side} {quantity} @ {price}","ticket.problem.quantity":"Nhập khối lượng lớn hơn 0.","ticket.problem.price":"Nhập giá lớn hơn 0.","ticket.problem.market":"Chưa có giá thị trường.","ticket.problem.stopLoss":"Nhập giá cắt lỗ lớn hơn 0.","ticket.problem.takeProfit":"Nhập giá chốt lời lớn hơn 0.","ticket.problem.stopLossSide":"Cắt lỗ phải dưới giá vào với lệnh mua, trên giá vào với lệnh bán.","ticket.problem.takeProfitSide":"Chốt lời phải trên giá vào với lệnh mua, dưới giá vào với lệnh bán.","ticket.problem.limitSide":"Lệnh mua giới hạn đặt dưới giá thị trường, lệnh bán giới hạn đặt trên.","ticket.problem.stopSide":"Lệnh mua dừng đặt trên giá thị trường, lệnh bán dừng đặt dưới.","ticket.problem.priceStep":"Giá phải đúng bước giá của thị trường.","ticket.problem.priceLimits":"Giá hôm nay nằm trong khoảng từ giá sàn {floor} đến giá trần {ceiling}.","ticket.problem.lot":"Khối lượng trên một lô phải là bội số của {lot} (lô chẵn); phần lô lẻ đặt thành lệnh riêng.","toolbar.layouts":"Bố cục","layouts.unnamed":"Chưa đặt tên","layouts.unsavedChanges":"có thay đổi chưa lưu","layouts.save":"Lưu bố cục","layouts.saveAs":"Lưu thành…","layouts.rename":"Đổi tên…","layouts.autoSave":"Tự động lưu","layouts.open":"Mở bố cục…","layouts.saved":"Đã lưu bố cục: {name}","layouts.saveFailed":"Không lưu được bố cục","layouts.openFailed":"Không mở được bố cục","layouts.deleteFailed":"Không xoá được bố cục","layouts.saveAsTitle":"Lưu bố cục thành","layouts.renameTitle":"Đổi tên bố cục","layouts.renameSubmit":"Đổi tên","layouts.copyName":"{name} (bản sao)","layouts.name":"Tên","layouts.namePlaceholder":"Bố cục của tôi","layouts.dialogTitle":"Các bố cục","layouts.search":"Tìm bố cục","layouts.empty":"Chưa có bố cục nào được lưu","layouts.noMatch":"Không có bố cục nào khớp","layouts.current":"Đang mở","layouts.updated":"lưu lúc {time}","layouts.renameNamed":"Đổi tên {name}","layouts.deleteNamed":"Xoá {name}","layouts.deleteConfirm":"Xoá","grid.bar":"Các biểu đồ","grid.layout":"Cách chia biểu đồ","grid.single":"Một biểu đồ","grid.layoutOption":"{count} biểu đồ, {cols} cột và {rows} hàng","grid.layoutCount":"{count} biểu đồ","grid.layoutBigLeft":"{count} biểu đồ, một biểu đồ lớn bên trái","grid.layoutBigRight":"{count} biểu đồ, một biểu đồ lớn bên phải","grid.layoutBigTop":"{count} biểu đồ, một biểu đồ lớn ở trên","grid.layoutBigBottom":"{count} biểu đồ, một biểu đồ lớn ở dưới","grid.chart":"Biểu đồ {n}","grid.charts":"Biểu đồ","grid.sync":"Đồng bộ","grid.sync.symbol":"Mã","grid.sync.interval":"Khung","grid.sync.crosshair":"Con trỏ","grid.sync.time":"Thời gian","grid.sync.drawings":"Hình vẽ","grid.sync.replay":"Phát lại","grid.sync.symbol.hint":"Đổi mã trên mọi biểu đồ cùng lúc","grid.sync.interval.hint":"Đổi khung thời gian trên mọi biểu đồ cùng lúc","grid.sync.crosshair.hint":"Hiện thời điểm của con trỏ trên mọi biểu đồ","grid.sync.time.hint":"Cuộn và phóng mọi biểu đồ tới cùng khoảng thời gian","grid.sync.drawings.hint":"Chép hình vẽ sang các biểu đồ cùng mã","grid.sync.replay.hint":"Phát lại mọi biểu đồ đến cùng một thời điểm","legend.more":"Thêm","legend.moveUp":"Chuyển lên pane trên","legend.moveDown":"Chuyển xuống pane dưới","legend.moveNew":"Chuyển sang pane mới","legend.movePrice":"Chuyển về pane giá","pane.moveUp":"Đưa pane lên","pane.moveDown":"Đưa pane xuống","pane.collapse":"Thu gọn pane","pane.expand":"Mở rộng pane","pane.maximize":"Phóng to pane","pane.restore":"Trả lại các pane","toolbar.indicators.templates":"Mẫu","templates.save":"Lưu các chỉ báo thành mẫu…","templates.saveTitle":"Lưu mẫu chỉ báo","templates.namePlaceholder":"Bộ chỉ báo của tôi","templates.saved":"Đã lưu mẫu: {name}","templates.applied":"Đã áp dụng mẫu: {name}","templates.delete":"Xoá mẫu {name}","templates.nothing":"Chưa có chỉ báo nào để lưu","templates.saveFailed":"Không lưu được mẫu","interval.title":"Đổi khung thời gian","interval.hint":"5, 15m, 1h, 1D — Enter để áp dụng","interval.invalid":"Không phải khung thời gian biểu đồ này hiển thị được","alerts.condition.movesUp":"Tăng","alerts.condition.movesDown":"Giảm","alerts.source":"Theo dõi","alerts.conditionLabel":"Điều kiện","alerts.compareWith":"So với","alerts.compare.value":"Một giá trị","alerts.percent":"Phần trăm","alerts.bars":"Số nến","alerts.moveSummary":"{percent}% trong {bars} nến","alerts.onBarClose":"Chỉ khi đóng nến","alerts.onClose":"khi đóng nến","alerts.expires":"Hết hạn","alerts.expires.never":"Không hết hạn","alerts.expires.hour":"Hết hạn sau 1 giờ","alerts.expires.day":"Hết hạn sau 1 ngày","alerts.expires.week":"Hết hạn sau 1 tuần","alerts.expires.month":"Hết hạn sau 30 ngày","alerts.until":"đến {time}","alerts.expired":"Đã hết hạn","alerts.expiredToast":"Cảnh báo đã hết hạn: {text}","alerts.invalid":"Các thiết lập cảnh báo này không dùng chung được","replay.step":"Bước","replay.step.bar":"Nến","replay.step.auto":"Tự động","replay.stepsFailed":"Không tải được nến khung nhỏ: replay theo từng nến","replay.selectBar":"Chọn nến","replay.rate":"{rate}×","replay.rateHint":"1× phát một nến mỗi giây","replay.playingAt":"Đang phát ở {rate}","replay.pausedAt":"Tạm dừng tại {time}","replay.endedAt":"Phát lại kết thúc tại {time}","hotkeys.replayStep":"Lùi / tiến phát lại một bước","hotkeys.replayPlay":"Phát hoặc tạm dừng phát lại","hotkeys.replayCancel":"Thôi chọn nến bắt đầu phát lại","markers.neutral":"Trung lập","markers.confidence":"độ tin cậy {pct}%","chartMenu.paneLog":"Thang logarit","chartMenu.paneInvert":"Đảo ngược thang","chartMenu.panePercent":"Thang phần trăm","chartMenu.exportData":"Xuất dữ liệu (CSV)","chartMenu.paste":"Dán","chartMenu.removeIndicators":"Xoá chỉ báo","chartMenu.resetPriceScale":"Đặt lại thang giá","chartMenu.labels":"Nhãn","chartMenu.lines":"Đường","chartMenu.lastPriceLine":"Đường giá cuối","compare.percent":"Thay đổi phần trăm, trên thang này","compare.ownScale":"Giá, trên thang riêng","compare.ownPane":"Giá, trong pane riêng","compare.title":"So sánh mã","compare.addAs":"Thêm theo kiểu","compare.onChart":"Trên biểu đồ","compare.symbols":"Các mã","compare.remove":"Bỏ {symbol}","compare.empty":"Chưa so sánh mã nào. Tìm một mã để thêm vào.","compare.way.spread":"Chênh lệch","compare.way.ratio":"Tỷ lệ","compare.way.correlation":"Tương quan","compare.way.correlationLog":"Tương quan lợi suất","drawingSettings.addAlert":"Thêm cảnh báo","drawingSettings.alertAdded":"Đã thêm cảnh báo: giá cắt {name}","drawingOption.rewardRatio":"Tỷ lệ lời:lỗ","drawingOption.accountSize":"Vốn tài khoản","drawingOption.riskMode":"Tính rủi ro theo","drawingOption.riskMode.percent":"Phần trăm vốn","drawingOption.riskMode.amount":"Số tiền","drawingOption.risk":"Rủi ro","drawingOption.qtyDecimals":"Số lẻ của khối lượng","drawingOption.showLabels":"Hiện nhãn","drawingOption.showText":"Hiện chữ","drawingOption.direction":"Hướng","drawingOption.direction.up":"Lên","drawingOption.direction.down":"Xuống","drawingOption.direction.left":"Trái","drawingOption.direction.right":"Phải","drawingOption.size":"Kích thước","drawingOption.glyph":"Biểu tượng","drawingOption.glyph.star":"Ngôi sao","drawingOption.glyph.heart":"Trái tim","drawingOption.glyph.check":"Dấu tích","drawingOption.glyph.cross":"Dấu chéo","drawingOption.glyph.circle":"Hình tròn","drawingOption.glyph.triangleUp":"Tam giác lên","drawingOption.glyph.triangleDown":"Tam giác xuống","drawingOption.glyph.bolt":"Tia sét","drawingOption.arrowEnd":"Mũi tên ở cuối","drawingOption.fullCircles":"Vẽ cả vòng tròn","drawingOption.clockwise":"Theo chiều kim đồng hồ","drawingOption.arcs":"Cung","drawingOption.degree":"Cấp sóng","drawingOption.degree.primary":"Primary","drawingOption.degree.intermediate":"Intermediate","drawingOption.degree.minor":"Minor","drawingOption.degree.minute":"Minute","drawingOption.mode":"Hiển thị dạng","drawingOption.mode.bars":"Nến","drawingOption.mode.line":"Đường","drawingOption.mode.highLow":"Cao-thấp","drawingOption.mirrored":"Đảo chiều thời gian","drawingOption.flipped":"Lật ngược","toolGroup.lines":"Đường","toolGroup.horizontalVertical":"Ngang/Dọc","toolGroup.channels":"Kênh","toolGroup.fibonacci":"Fibonacci","toolGroup.shapes":"Hình","toolGroup.gannPitchforks":"Gann & Pitchfork","toolGroup.patterns":"Mô hình","toolGroup.measure":"Đo","toolGroup.annotation":"Chú thích","toolGroup.forecasting":"Dự báo","toolGroup.brushes":"Bút vẽ","toolGroup.cycles":"Chu kỳ","toolGroup.elliott":"Sóng Elliott","tool.trendLine":"Đường xu hướng","tool.ray":"Tia","tool.extendedLine":"Đường kéo dài","tool.infoLine":"Đường thông tin","tool.trendAngle":"Góc xu hướng","tool.horizontalLine":"Đường ngang","tool.horizontalRay":"Tia ngang","tool.verticalLine":"Đường dọc","tool.crossLine":"Đường chữ thập","tool.parallelChannel":"Kênh song song","tool.regressionChannel":"Kênh hồi quy","tool.fibRetracement":"Fibonacci thoái lui","tool.fibExtension":"Fibonacci mở rộng","tool.fibChannel":"Kênh Fibonacci","tool.fibTimeZones":"Vùng thời gian Fibonacci","tool.fibSpeedResistanceFan":"Quạt tốc độ Fibonacci","tool.rectangle":"Hình chữ nhật","tool.circle":"Hình tròn","tool.ellipse":"Hình elip","tool.triangle":"Tam giác","tool.pitchfork":"Pitchfork","tool.schiffPitchfork":"Pitchfork Schiff","tool.modifiedSchiffPitchfork":"Pitchfork Schiff cải tiến","tool.gannFan":"Quạt Gann","tool.gannBox":"Hộp Gann","tool.cyclicLines":"Đường chu kỳ","tool.xabcdPattern":"Mô hình XABCD","tool.abcdPattern":"Mô hình ABCD","tool.headAndShoulders":"Vai đầu vai","tool.elliottWave":"Sóng Elliott","tool.priceRange":"Khoảng giá","tool.dateRange":"Khoảng thời gian","tool.dateAndPriceRange":"Khoảng giá và thời gian","tool.measure":"Đo","tool.text":"Chữ","tool.priceLabel":"Nhãn giá","tool.arrow":"Mũi tên","tool.riskReward":"Vị thế Long/Short","tool.anchoredVWAP":"VWAP neo","tool.volumeProfileRange":"Hồ sơ khối lượng theo khoảng","tool.note":"Ghi chú","tool.callout":"Chú thích","tool.flag":"Cờ đánh dấu","tool.arrowMark":"Mũi tên đánh dấu","tool.icon":"Biểu tượng","tool.signpost":"Biển chỉ dẫn","tool.balloon":"Bóng chú thích","tool.anchoredText":"Chữ cố định","tool.anchoredNote":"Ghi chú cố định","tool.brush":"Bút vẽ","tool.highlighter":"Bút dạ quang","tool.path":"Đường nhiều điểm","tool.polyline":"Đa giác","tool.curve":"Đường cong","tool.arc":"Cung tròn","tool.fibCircles":"Vòng tròn Fib","tool.fibSpiral":"Xoắn ốc Fib","tool.fibArcs":"Cung kháng cự tốc độ Fib","tool.fibWedge":"Nêm Fib","tool.pitchfan":"Quạt Pitchfork","tool.gannSquare":"Hình vuông Gann","tool.elliottImpulse":"Sóng đẩy Elliott","tool.elliottCorrection":"Sóng điều chỉnh Elliott","tool.elliottTriangle":"Sóng tam giác Elliott","tool.elliottDoubleCombo":"Sóng kết hợp kép Elliott","tool.elliottTripleCombo":"Sóng kết hợp ba Elliott","tool.threeDrives":"Mô hình ba nhịp","tool.cypherPattern":"Mô hình Cypher","tool.timeCycles":"Chu kỳ thời gian","tool.sineLine":"Đường hình sin","tool.forecast":"Dự báo","tool.projection":"Phóng chiếu","tool.barsPattern":"Mẫu nến","replay.label":"Phát lại","replay.position":"Vị trí phát lại","replay.speed":"Tốc độ","symbolSearch.placeholder":"Tìm mã… (ví dụ BTC, ETH, AAPL)","symbolSearch.empty":"Không có mã nào khớp","symbolSearch.searching":"Đang tìm…","symbolSearch.failed":"Không tìm được","symbolSearch.title":"Tìm mã","symbolSearch.symbol":"Mã","symbolSearch.description":"Mô tả","symbolSearch.kinds":"Loại mã","symbolSearch.allKinds":"Tất cả","symbolSearch.type":"Loại","symbolSearch.exchange":"Sàn","symbolSearch.allExchanges":"Tất cả các sàn","symbolSearch.more":"Mã khác: {count}. Gõ thêm để thu hẹp danh sách.","symbolSearch.typeHint":"Gõ một chữ cái trên biểu đồ để mở ô tìm này","palette.placeholder":"Tìm chỉ báo, loại biểu đồ, công cụ…","palette.empty":"Không tìm thấy kết quả","palette.group.indicator":"Chỉ báo","palette.group.chartType":"Loại biểu đồ","palette.group.drawing":"Công cụ vẽ","palette.group.timeframe":"Khung thời gian","palette.group.action":"Thao tác","palette.group.recent":"Gần đây","action.screenshot":"Chụp màn hình","action.copyImage":"Sao chép ảnh biểu đồ","action.toggleTheme":"Đổi giao diện","action.settings":"Cài đặt","action.shareView":"Chia sẻ góc nhìn (sao chép liên kết)","action.autoFib":"Fibonacci tự động (sóng đang hiện)","action.dataWindow":"Bật/tắt cửa sổ dữ liệu","action.clearDrawings":"Xoá mọi hình vẽ","ladder.title":"Sổ lệnh","ladder.bid":"Mua","ladder.price":"Giá","ladder.ask":"Bán","ladder.empty":"Chưa có dữ liệu sổ lệnh","ladder.sellAt":"Bán @ {price}","ladder.buyAt":"Mua @ {price}","ladder.spread":"Chênh lệch {spread}","dataWindow.title":"Cửa sổ dữ liệu","dock.rail":"Các bảng","dock.resize":"Đổi độ rộng của bảng","dataWindow.hover":"Rê chuột lên biểu đồ","dataWindow.touch":"Chạm vào biểu đồ","dataWindow.open":"Mở cửa","dataWindow.high":"Cao","dataWindow.low":"Thấp","dataWindow.close":"Đóng cửa","dataWindow.change":"Thay đổi","dataWindow.volume":"Khối lượng","bracket.place":"Đặt lệnh","bracket.hint":"kéo các đường để chỉnh","bracket.longPlaced":"Đã đặt lệnh Long kèm SL/TP · {rr}R","bracket.shortPlaced":"Đã đặt lệnh Short kèm SL/TP · {rr}R","order.buyLimit":"Mua giới hạn @ {price}","order.sellLimit":"Bán giới hạn @ {price}","order.buyStop":"Mua dừng @ {price}","order.sellStop":"Bán dừng @ {price}","toast.pinned":"Đã ghim vào mục yêu thích","toast.unpinned":"Đã bỏ ghim","sidebar.unpinHint":"{tool} (chuột phải để bỏ ghim)","toast.imageCopied":"Đã sao chép ảnh biểu đồ","toast.imageCopyFailed":"Không sao chép được — trình duyệt không cho chép ảnh","toast.linkCopied":"Đã sao chép liên kết","toast.copyFailed":"Không sao chép được — trình duyệt không cho dùng clipboard","toast.compareNeedsAdapter":"So sánh cần một nguồn dữ liệu trực tiếp","toast.comparing":"Đang so sánh với {symbol}","toast.loadFailed":"không tải được","toast.compareNoBars":"{symbol}: không có nến ở khung {interval}","toast.autoFibAdded":"Đã thêm Fibonacci tự động","toast.noSwing":"Không thấy sóng rõ ràng trong khung nhìn","toast.fullscreenUnavailable":"Không mở được chế độ toàn màn hình","toast.fileLoaded":"Đã nạp {count} nến từ {file}","toast.fileSkipped":"bỏ qua {count}","hotkeys.commandPalette":"Bảng lệnh","hotkeys.symbolSearch":"Tìm mã","hotkeys.goToDate":"Đi tới ngày","hotkeys.invertScale":"Đảo ngược thang giá","hotkeys.showSheet":"Hiện bảng này","hotkeys.saveLayout":"Lưu bố cục","hotkeys.typeInterval":"Gõ số để đổi khung thời gian","hotkeys.typeSymbol":"Gõ chữ cái để tìm mã","hotkeys.pan":"Kéo — qua cả nến cuối, vào vùng tương lai trống","hotkeys.boxSelect":"Chọn các hình vẽ trong một khung","hotkeys.toggleSelect":"Thêm / bỏ một hình vẽ khỏi vùng chọn","hotkeys.measure":"Công cụ đo (số nến × chênh lệch giá)","hotkeys.scalePrice":"Co / giãn thang dọc","hotkeys.zoomTime":"Phóng to trục thời gian","hotkeys.autoScale":"Bật lại tự co giãn thang","hotkeys.fit":"Vừa khít dữ liệu","hotkeys.zoomCursor":"Phóng to quanh con trỏ","hotkeys.touchPan":"Kéo / di chuyển con trỏ","hotkeys.pinch":"Phóng to quanh điểm giữa","hotkeys.longPress":"Ghim chú thích OHLC tại nến","hotkeys.touchAxis":"Co giãn trục giá / thời gian","hotkeys.panBar":"Dời một nến","hotkeys.zoomInOut":"Phóng to / thu nhỏ","hotkeys.toStart":"Về đầu dữ liệu","hotkeys.toEnd":"Về cuối (nến mới nhất)","hotkeys.undo":"Hoàn tác","hotkeys.redo":"Làm lại","hotkeys.cancelDrawing":"Huỷ hình đang vẽ","hotkeys.copy":"Sao chép hình vẽ đang chọn","hotkeys.paste":"Dán hình vẽ (vào bất kỳ biểu đồ nào trên trang)","key.drag":"Kéo","key.click":"Bấm","key.doubleClick":"Bấm đúp","key.scroll":"Cuộn","key.priceAxis":"Trục giá","key.timeAxis":"Trục thời gian","key.oneFinger":"1 ngón","key.twoFingers":"2 ngón","key.pinch":"Chụm","key.longPress":"Nhấn giữ","key.axisStrip":"Dải trục","hotkeys.drawingMenu":"Menu của hình vẽ (trên hình)","hotkeys.drawingSettings":"Cài đặt hình vẽ (trên hình)","hotkeys.group":"Nhóm các hình đang chọn","hotkeys.ungroup":"Bỏ nhóm các hình đang chọn","hotkeys.orderStep":"Đưa lên / xuống một lớp","hotkeys.orderEnd":"Đưa lên trên cùng / xuống dưới cùng","hotkeys.finishPath":"Kết thúc đường nhiều điểm hoặc đa giác","hotkeys.copyDrag":"Kéo ra một bản sao của hình vẽ (trên hình vẽ)","hotkeys.keepAngle":"Giữ đường nằm ngang, thẳng đứng hoặc 45° (khi vẽ, hoặc kéo tay nắm)","hotkeys.flipMagnet":"Giữ khi vẽ: bật hoặc tắt nam châm","hotkeys.nudge":"Di chuyển các hình vẽ đang chọn (Shift: 10 bước)","key.rightClick":"Chuột phải"},at=new Map([["en",ft],["vi",cr]]);new Proxy({},{get:(t,e)=>typeof e=="string"?at.get(e.toLowerCase()):void 0,has:(t,e)=>typeof e=="string"&&at.has(e.toLowerCase()),ownKeys:()=>[...at.keys()],getOwnPropertyDescriptor:(t,e)=>typeof e=="string"&&at.has(e.toLowerCase())?{enumerable:!0,configurable:!0,value:at.get(e.toLowerCase())}:void 0});function zo(t,e){at.set(t.toLowerCase(),e)}function Bo(t){let e=t.toLowerCase().replace("_","-"),n=[e];/^zh-(tw|hk|mo|hant)/.test(e)&&n.push("zh-hant");let a=e.split("-")[0];return a!==e&&n.push(a),(a==="no"||a==="nn")&&n.push("nb"),n}function hr(t){for(let e of Bo(t)){let n=at.get(e);if(n)return n}}var Ma=new Set;function dr(t,e){let n={...ft},a=t?hr(t):void 0;return a?Object.assign(n,a):t&&!e&&!Ma.has(t)&&(Ma.add(t),console.warn(`[ChartWidget] No strings for locale "${t}"; showing English. Import the language from '@tradecanvas/chart/widget/locales' and pass it as \`messages\`.`)),e&&Object.assign(n,e),n}function $n(t){return e=>t[e]??ft[e]??e}var D=$n(ft);function y(t,e){return t.replace(/\{(\w+)\}/g,(n,a)=>a in e?String(e[a]):n)}function ur(t){return Object.prototype.hasOwnProperty.call(ft,t)}function ip(t,e){let n=`indicatorInput.${t}`;return ur(n)?e(n):null}function Oo(t,e,n){let a=`indicatorInput.${t}.${e}`;return ur(a)?n(a):null}function Ce(t,e){let{defaultConfig:n,shortName:a,inputs:i}=t.descriptor,r=Object.entries(i??{}).flatMap(([s,o])=>{let l=t.params[s];return!o.options||typeof l!="string"&&typeof l!="number"||l===n[s]?[]:Oo(s,l,e)??[]});return[os(t.id,t.params,n,a),...r].join(" ")}var hn=typeof navigator<"u"&&/mac|iphone|ipad|ipod/i.test(navigator.platform||navigator.userAgent)?"⌘":"Ctrl",rp=t=>t.toLowerCase().replace(/[\s+]+/g,"").replace(/[\u2010-\u2015\u2212]/g,"-");function pr(t,e,n={}){return Ts(t,e,{weekStartsOn:n.weekStartsOn??1,timeZone:n.timeZone})}function dn(t){if(t.length<2)return 0;let e=[];for(let n=1;n<t.length;n++){let a=t[n].time-t[n-1].time;a>0&&e.push(a)}return e.length===0?0:(e.sort((n,a)=>n-a),e[Math.floor(e.length/2)])}var Zt=6,Jt=8,Da=120;function Rn(t,e,n="left"){let a=t.style,i=e.getBoundingClientRect();a.position="fixed",a.margin="0",a.top=a.bottom=a.left=a.right="";let r=window.innerHeight-i.bottom-Zt-Jt,s=i.top-Zt-Jt;t.scrollHeight<=r||r>=s?(a.top=`${i.bottom+Zt}px`,a.bottom="auto",a.maxHeight=`${Math.max(Da,r)}px`):(a.top="auto",a.bottom=`${window.innerHeight-i.top+Zt}px`,a.maxHeight=`${Math.max(Da,s)}px`);let o=getComputedStyle(e).direction==="rtl",l=n==="right"!==o,h=t.offsetWidth,d=l?i.right-h:i.left;a.left=`${Math.max(Jt,Math.min(d,window.innerWidth-h-Jt))}px`}var Ia=700,No=class{constructor(t){c(this,"select",null);c(this,"panel",null);c(this,"rows",[]);c(this,"active",-1);c(this,"typed","");c(this,"typedAt",0);c(this,"onOutside",t=>{var n,a;let e=t.target;(n=this.panel)!=null&&n.contains(e)||(a=this.select)!=null&&a.contains(e)||this.close(!1)});c(this,"onAway",()=>this.close(!1));c(this,"onScroll",t=>{var e;t.target instanceof Node&&((e=this.panel)!=null&&e.contains(t.target))||this.close(!1)});c(this,"watch",new MutationObserver(()=>{this.select&&!this.select.isConnected&&this.close(!1)}));this.layer=t}isOpenFor(t){return this.select===t}owns(t){var e;return t!==null&&(t===this.select||((e=this.panel)==null?void 0:e.contains(t))===!0)}open(t){var i,r;this.close(!1),this.select=t;let e=document.createElement("div");e.className="tcw-dropdown tcw-select-menu",e.setAttribute("role","listbox"),e.id=`tcw-select-menu-${Math.random().toString(36).slice(2,9)}`;let n=t.getAttribute("aria-label")??((r=(i=t.labels)==null?void 0:i[0])==null?void 0:r.textContent)??"";n&&e.setAttribute("aria-label",n.trim()),e.style.minWidth=`${t.getBoundingClientRect().width}px`,this.rows=[];for(let s of t.children)if(s instanceof HTMLOptGroupElement){let o=document.createElement("div");o.className="tcw-select-group",o.textContent=s.label,e.appendChild(o);for(let l of s.querySelectorAll("option"))this.addRow(e,l,s.disabled)}else s instanceof HTMLOptionElement&&this.addRow(e,s,!1);e.addEventListener("mousedown",s=>s.preventDefault());let a=s=>this.rows.findIndex(o=>o.el.contains(s.target));e.addEventListener("click",s=>{let o=a(s);o>=0&&this.pick(o)}),e.addEventListener("mousemove",s=>{let o=a(s);o>=0&&o!==this.active&&this.enabled(o)&&this.setActive(o,!1)}),this.layer().appendChild(e),this.panel=e,Rn(e,t),t.setAttribute("aria-expanded","true"),t.setAttribute("aria-controls",e.id),this.setActive(this.rows.findIndex(s=>s.option.selected)),document.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onAway),document.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0}),this.watch.observe(document.documentElement,{childList:!0,subtree:!0})}close(t){var n;let e=this.select;e&&(document.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onAway),document.removeEventListener("scroll",this.onScroll,{capture:!0}),this.watch.disconnect(),(n=this.panel)==null||n.remove(),this.panel=null,this.rows=[],this.select=null,e.setAttribute("aria-expanded","false"),e.removeAttribute("aria-controls"),e.removeAttribute("aria-activedescendant"),t&&e.isConnected&&e.focus())}key(t){if(!this.select)return!1;switch(t.key){case"ArrowDown":return this.step(1),!0;case"ArrowUp":return this.step(-1),!0;case"Home":return this.setActive(this.nextEnabled(-1,1)),!0;case"End":return this.setActive(this.nextEnabled(this.rows.length,-1)),!0;case"PageDown":return this.step(8),!0;case"PageUp":return this.step(-8),!0;case" ":return this.typed&&Date.now()-this.typedAt<=Ia?(this.typeahead(" "),!0):(this.active>=0?this.pick(this.active):this.close(!0),!0);case"Enter":return this.active>=0?this.pick(this.active):this.close(!0),!0;case"Escape":return this.close(!0),!0;case"Tab":return this.close(!1),!1;default:return t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey?(this.typeahead(t.key),!0):!1}}destroy(){this.close(!1)}addRow(t,e,n){let a=document.createElement("div");a.className="tcw-select-option",a.id=`${t.id}-${this.rows.length}`,a.setAttribute("role","option"),a.setAttribute("aria-selected",String(e.selected)),(e.disabled||n)&&a.setAttribute("aria-disabled","true");let i=document.createElement("span");i.className="tcw-select-option-text",i.textContent=e.label||e.textContent||"",e.dir&&(i.dir=e.dir);let r=document.createElement("span");r.className="tcw-select-check",r.setAttribute("aria-hidden","true"),a.append(r,i),t.appendChild(a),this.rows.push({option:e,el:a})}enabled(t){var e;return((e=this.rows[t])==null?void 0:e.el.getAttribute("aria-disabled"))!=="true"}nextEnabled(t,e){for(let n=t+e;n>=0&&n<this.rows.length;n+=e)if(this.enabled(n))return n;return-1}step(t){let e=t>0?1:-1,n=this.active;for(let a=0;a<Math.abs(t);a++){let i=this.nextEnabled(n,e);if(i<0)break;n=i}n>=0&&this.setActive(n)}setActive(t,e=!0){var a,i,r,s;(a=this.rows[this.active])==null||a.el.classList.remove("tcw-active"),this.active=t;let n=this.rows[t];n&&(n.el.classList.add("tcw-active"),(i=this.select)==null||i.setAttribute("aria-activedescendant",n.el.id),e&&((s=(r=n.el).scrollIntoView)==null||s.call(r,{block:"nearest"})))}typeahead(t){let e=Date.now();this.typed=e-this.typedAt>Ia?t.toLowerCase():this.typed+t.toLowerCase(),this.typedAt=e;let n=i=>this.enabled(i)&&(this.rows[i].el.textContent??"").trim().toLowerCase().startsWith(this.typed),a=this.typed.length===1?this.active+1:Math.max(0,this.active);for(let i=0;i<this.rows.length;i++){let r=(a+i)%this.rows.length;if(n(r)){this.setActive(r);return}}}pick(t){let e=this.select,n=this.rows[t];if(!e||!n||!this.enabled(t))return;let a=!n.option.selected;n.option.selected=!0,this.close(!0),a&&(e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))}},Fo=class{constructor(t,e,n){c(this,"input",null);c(this,"view",null);c(this,"onOutside",t=>{var n,a;let e=t.target;(n=this.view)!=null&&n.element.contains(e)||(a=this.input)!=null&&a.contains(e)||this.close(!1)});c(this,"onAway",()=>this.close(!1));c(this,"onScroll",t=>{var e;t.target instanceof Node&&((e=this.view)!=null&&e.element.contains(t.target))||this.close(!1)});c(this,"watch",new MutationObserver(()=>{this.input&&!this.input.isConnected&&this.close(!1)}));this.layer=t,this.labels=e,this.locale=n}isOpenFor(t){return this.input===t}owns(t){var e;return t!==null&&(t===this.input||((e=this.view)==null?void 0:e.element.contains(t))===!0)}open(t){var i,r;this.close(!1),this.input=t;let e=new no(this.labels(),this.locale(),s=>this.pick(s));e.show(t.value,{min:t.min||void 0,max:t.max||void 0});let n=e.element;n.setAttribute("role","dialog");let a=t.getAttribute("aria-label")??((r=(i=t.labels)==null?void 0:i[0])==null?void 0:r.textContent)??"";a&&n.setAttribute("aria-label",a.trim()),n.addEventListener("mousedown",s=>{s.target.closest("button")||s.preventDefault()}),n.addEventListener("keydown",s=>{s.stopPropagation(),s.key==="Escape"&&(s.preventDefault(),this.close(!0))}),this.view=e,this.layer().appendChild(n),Rn(n,t),document.addEventListener("pointerdown",this.onOutside,!0),window.addEventListener("resize",this.onAway),document.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0}),this.watch.observe(document.documentElement,{childList:!0,subtree:!0})}close(t){var n;let e=this.input;e&&(document.removeEventListener("pointerdown",this.onOutside,!0),window.removeEventListener("resize",this.onAway),document.removeEventListener("scroll",this.onScroll,{capture:!0}),this.watch.disconnect(),(n=this.view)==null||n.element.remove(),this.view=null,this.input=null,t&&e.isConnected&&e.focus())}focusGrid(){var t;(t=this.view)==null||t.focusGrid()}destroy(){this.close(!1)}pick(t){let e=this.input;if(!e)return;let n=e.value!==t;e.value=t,this.close(!0),n&&(e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))}},wr=()=>typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,$o=()=>typeof CSS>"u"||typeof CSS.supports!="function"||CSS.supports("selector(::-webkit-calendar-picker-indicator)");function za(t){if(!(t instanceof Element))return null;let e=t.closest("select");return!e||e.matches(":disabled")||e.multiple||e.size>1?null:e}function Ba(t){return!(t instanceof HTMLInputElement)||t.type!=="date"||t.dataset.tcwCalendar==="inline"||t.matches(":disabled")||t.readOnly?null:t}function Ro(t,e){let n=new No(e.layer),a=new Fo(e.layer,e.labels,e.locale),i=e.native??wr,r=e.calendar??$o,s=new WeakSet,o=p=>s.has(p)?!1:(s.add(p),!0),l=p=>{if(p.button!==0||i()||!o(p))return;let w=za(p.target);if(w){if(p.preventDefault(),n.isOpenFor(w)){n.close(!0);return}w.focus(),n.open(w)}},h=p=>{if(i()||!r()||!o(p))return;let w=Ba(p.target);w&&(p.preventDefault(),a.isOpenFor(w)||a.open(w))},d=p=>{if(i()||!o(p))return;let w=za(p.target);if(w){if(n.isOpenFor(w)){n.key(p)&&(p.preventDefault(),p.stopPropagation());return}(p.key==="Enter"||p.key===" "||p.altKey&&(p.key==="ArrowDown"||p.key==="ArrowUp")||p.key==="F4")&&(p.preventDefault(),p.stopPropagation(),n.open(w));return}let g=Ba(p.target);!g||!r()||(p.key==="Escape"&&a.isOpenFor(g)?(p.preventDefault(),p.stopPropagation(),a.close(!0)):(p.altKey&&p.key==="ArrowDown"||p.key==="F4")&&(p.preventDefault(),a.isOpenFor(g)||a.open(g),a.focusGrid()))},u=p=>{if(!o(p))return;let w=p.target instanceof Node?p.target:null,g=p.relatedTarget instanceof Node?p.relatedTarget:null;n.owns(w)&&!n.owns(g)&&n.close(!1),a.owns(w)&&!a.owns(g)&&a.close(!1)};for(let p of t)p.addEventListener("mousedown",l,!0),p.addEventListener("click",h,!0),p.addEventListener("keydown",d,!0),p.addEventListener("focusout",u,!0);return()=>{for(let p of t)p.removeEventListener("mousedown",l,!0),p.removeEventListener("click",h,!0),p.removeEventListener("keydown",d,!0),p.removeEventListener("focusout",u,!0);n.destroy(),a.destroy()}}var Ho=`/* === TradeCanvas Widget — Premium Styles === */

/*
 * The HTML \`hidden\` attribute only sets \`display: none\` via the UA stylesheet,
 * which any author \`display\` rule (e.g. \`.tcw-alerts-panel { display: flex }\`)
 * silently overrides — leaving panels stuck open when JS sets \`el.hidden = true\`.
 * Force \`hidden\` to win for every namespaced widget element. Scoped to \`tcw-\`
 * so it never touches the host page.
 */
[class^="tcw-"][hidden],
[class*=" tcw-"][hidden] {
  display: none !important;
}

/* Control tooltips (WidgetTooltip): quick to appear, slide in from the control. */
.tcw-tooltip {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 60;
  max-width: 240px;
  padding: var(--tcw-space-3) var(--tcw-space-4);
  border-radius: var(--tcw-tooltip-radius);
  background: var(--tcw-tooltip-bg);
  color: var(--tcw-tooltip-fg);
  box-shadow: var(--tcw-tooltip-shadow);
  width: max-content;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight);
  line-height: 1.35;
  overflow-wrap: anywhere;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transform: translate(var(--tcw-tip-dx, 0), var(--tcw-tip-dy, 0));
  transition:
    opacity 110ms var(--tcw-ease-out),
    transform 110ms var(--tcw-ease-out),
    visibility 0s linear 110ms;
}

.tcw-tooltip--visible {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 110ms var(--tcw-ease-out),
    transform 110ms var(--tcw-ease-out),
    visibility 0s;
}

/* The modal portal: carries the tokens and fonts, but no box of its own. */
.tcw-root.tcw-portal {
  display: contents;
}

/* Fullscreen: the root fills the screen; the chart resizes with it. */
.tcw-root:fullscreen {
  width: 100vw;
  height: 100vh;
  height: 100dvh;
}

.tcw-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  font-family: var(--tcw-font);
  font-feature-settings: var(--tcw-font-features);
  font-size: var(--tcw-font-size);
  line-height: 1.4;
  color: #e6e3dc;
  background: #131416;
  font-variant-numeric: tabular-nums;
  position: relative;
  /* Clipped, not hidden: a box that hides its overflow still scrolls to what the keyboard lands on
     past its edge, and the whole widget slid aside until the next resize. Hidden where clip is unknown. */
  overflow: hidden;
  overflow: clip;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  /* --- Dark theme tokens (default) ---
   * Print at night: warm ink on an off-black, never pure white on black, so
   * text doesn't glare. Grey for everything that is normal; colour only where
   * it means something. */
  --tcw-bg: #131416;
  --tcw-bg-surface: #131416;
  --tcw-bg-elevated: #1b1c1f;
  --tcw-bg-overlay: rgba(19, 20, 22, 0.6);
  --tcw-border: #2a2b2f;
  --tcw-border-strong: #3a3b40;
  /* Tooltips are the ink turned over: light on the dark ground. */
  --tcw-tooltip-bg: #e6e3dc;
  --tcw-tooltip-fg: #131416;
  --tcw-text: #e6e3dc;
  --tcw-text-dim: #a9a6a0;
  --tcw-text-muted: #918f8a;

  /* Ink blue: links, focus and what you picked. --tcw-accent-ink is the text colour on an accent fill. */
  --tcw-accent: #7d9bff;
  --tcw-accent-hover: #98b0ff;
  --tcw-accent-ink: #131416;
  --tcw-accent-soft: rgba(125, 155, 255, 0.14);
  --tcw-accent-glow: rgba(125, 155, 255, 0.22);
  --tcw-accent-line: rgba(125, 155, 255, 0.55);

  --tcw-red: #e2706b;
  --tcw-red-soft: rgba(226, 112, 107, 0.12);
  --tcw-green: #4fae8a;
  --tcw-green-soft: rgba(79, 174, 138, 0.12);

  /* The kinds of symbol in the symbol search (stock, futures, index, crypto, forex): hues as far
   * from the accent's blue and the up and down green and red as from each other (0.11 in OKLab at
   * the least, where 0.02 is a step the eye just sees), so a badge is never taken for the chart's
   * symbol, a match or a move; each readable on a tint of itself, on the selected row too. */
  --tcw-kind-1: #4cbedf;
  --tcw-kind-2: #e8a144;
  --tcw-kind-3: #ca8cff;
  --tcw-kind-4: #f387c1;
  --tcw-kind-5: #a5c45d;

  --tcw-hover-bg: rgba(230, 227, 220, 0.06);
  --tcw-active-bg: rgba(230, 227, 220, 0.1);
  --tcw-divider: rgba(230, 227, 220, 0.07);

  /* Motion */
  --tcw-ease: cubic-bezier(0.2, 0, 0, 1);
  --tcw-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --tcw-dur-fast: 120ms;
  --tcw-dur-normal: 180ms;
  --tcw-dur-slow: 260ms;

  /* Spacing: Fibonacci numbers, so each step is near φ times the one before. */
  --tcw-space-1: 2px;
  --tcw-space-2: 3px;
  --tcw-space-3: 5px;
  --tcw-space-4: 8px;
  --tcw-space-5: 13px;
  --tcw-space-6: 21px;
  --tcw-space-7: 34px;

  /* The look (UI system): Print's values. The \`ui\` option sets them inline. */
  --tcw-radius-xs: 1px;
  --tcw-radius-sm: 2px;
  --tcw-radius: 3px;
  --tcw-radius-lg: 5px;
  --tcw-radius-xl: 8px;
  --tcw-control-radius: var(--tcw-radius);
  --tcw-input-radius: var(--tcw-radius);
  --tcw-menu-radius: var(--tcw-radius-lg);
  --tcw-dialog-radius: var(--tcw-radius-xl);
  --tcw-panel-radius: var(--tcw-radius-lg);
  --tcw-tooltip-radius: var(--tcw-radius-sm);
  --tcw-tag-radius: var(--tcw-radius-sm);
  --tcw-toast-radius: var(--tcw-radius-lg);
  --tcw-toolbar-radius: 0px;
  --tcw-sidebar-radius: 0px;
  --tcw-toolbar-h: 42px;
  --tcw-control-h: 33px;
  --tcw-control-h-sm: 26px;
  --tcw-icon: 20px;
  --tcw-sidebar-w: 42px;
  --tcw-tool-h: 36px;
  --tcw-tool-icon: 26px;
  --tcw-menu-item-h: 33px;
  --tcw-icon-stroke: 1px;
  --tcw-font: -apple-system, BlinkMacSystemFont, 'Segoe UI Variable Text', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --tcw-font-size: 13px;
  --tcw-font-size-sm: 11px;
  --tcw-font-size-xs: 10px;
  --tcw-font-size-lg: 15px;
  --tcw-font-size-xl: 18px;
  --tcw-font-size-display: 21px;
  --tcw-weight: 400;
  --tcw-weight-strong: 500;
  --tcw-label-case: none;
  --tcw-label-tracking: 0em;
  --tcw-label-size: 11px;
  --tcw-border-w: 1px;
  --tcw-sep-w: 1px;
  --tcw-menu-shadow: 0 0 0 1px var(--tcw-divider), var(--tcw-shadow-lg);
  --tcw-dialog-shadow: 0 0 0 1px var(--tcw-divider), var(--tcw-shadow-lg);
  --tcw-tooltip-shadow: var(--tcw-shadow-sm);
  --tcw-blur: 0px;
  --tcw-surface-opacity: 100%;

  /* Elevation */
  --tcw-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --tcw-shadow-md: 0 4px 12px rgba(0, 0, 0, 0.35), 0 1px 3px rgba(0, 0, 0, 0.2);
  --tcw-shadow-lg: 0 12px 36px rgba(0, 0, 0, 0.5), 0 4px 12px rgba(0, 0, 0, 0.3);
  --tcw-shadow-xl: 0 24px 64px rgba(0, 0, 0, 0.55), 0 12px 24px rgba(0, 0, 0, 0.35);
  --tcw-ring: 0 0 0 2px rgba(125, 155, 255, 0.5);

  /* Type */
  --tcw-font-mono: 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  /* The faces as drawn: a tag means something else in each face (in IBM Plex, ss01 is a one-storey a).
   * The \`ui\` option never sets it, so a rule of yours on .tcw-root turns on your face's own. */
  --tcw-font-features: normal;
}

/* Print by day: ink on paper. */
.tcw-root[data-tcw-theme='light'] {
  color: #1b1d21;
  background: #fbfaf6;

  --tcw-bg: #fbfaf6;
  --tcw-bg-surface: #fbfaf6;
  --tcw-bg-elevated: #ffffff;
  --tcw-bg-overlay: rgba(251, 250, 246, 0.8);
  --tcw-border: #dcd8cf;
  --tcw-border-strong: #c7c2b7;
  --tcw-tooltip-bg: #1b1d21;
  --tcw-tooltip-fg: #fbfaf6;
  --tcw-text: #1b1d21;
  --tcw-text-dim: #4a4e57;
  --tcw-text-muted: #6a6e75;

  /* A deeper ink blue: readable as text on paper, white text readable on it. */
  --tcw-accent: #2348c4;
  --tcw-accent-hover: #1b3a9f;
  --tcw-accent-ink: #ffffff;
  --tcw-accent-soft: rgba(35, 72, 196, 0.1);
  --tcw-accent-glow: rgba(35, 72, 196, 0.16);
  --tcw-accent-line: rgba(35, 72, 196, 0.45);
  --tcw-ring: 0 0 0 2px rgba(35, 72, 196, 0.4);

  /* Darker semantic colours: used as text on paper. */
  --tcw-red: #b8423f;
  --tcw-red-soft: rgba(184, 66, 63, 0.1);
  --tcw-green: #1f7a5c;
  --tcw-green-soft: rgba(31, 122, 92, 0.1);

  /* The same hues, deep enough to read on paper. */
  --tcw-kind-1: #06596e;
  --tcw-kind-2: #855402;
  --tcw-kind-3: #8238b2;
  --tcw-kind-4: #a12673;
  --tcw-kind-5: #415500;

  --tcw-hover-bg: rgba(27, 29, 33, 0.05);
  --tcw-active-bg: rgba(27, 29, 33, 0.08);
  --tcw-divider: #e7e3da;

  /* Warm shadows, as paper casts. */
  --tcw-shadow-sm: 0 1px 2px rgba(40, 34, 22, 0.06);
  --tcw-shadow-md: 0 4px 12px rgba(40, 34, 22, 0.08), 0 1px 3px rgba(40, 34, 22, 0.05);
  --tcw-shadow-lg: 0 12px 36px rgba(40, 34, 22, 0.13), 0 4px 12px rgba(40, 34, 22, 0.07);
  --tcw-shadow-xl: 0 24px 64px rgba(40, 34, 22, 0.17), 0 12px 24px rgba(40, 34, 22, 0.09);
}

/* === Toolbar === */

.tcw-toolbar {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0 var(--tcw-space-4);
  height: var(--tcw-toolbar-h);
  border-bottom: var(--tcw-border-w) solid var(--tcw-border);
  background: var(--tcw-bg-surface);
  flex-shrink: 0;
  position: relative;
  z-index: 20;
}

.tcw-toolbar-symbol {
  font-size: var(--tcw-font-size-lg);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
  display: inline-flex;
  align-items: center;
  height: var(--tcw-control-h);
  padding: 0 var(--tcw-space-4);
  white-space: nowrap;
  letter-spacing: -0.015em;
  cursor: pointer;
  border: none;
  background: transparent;
  font-family: inherit;
  border-radius: var(--tcw-control-radius);
  transition: background var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-toolbar-symbol:hover {
  background: var(--tcw-hover-bg);
}

/* With the symbol search switched off, the button only names the symbol. */
.tcw-toolbar-symbol[aria-disabled="true"] {
  cursor: default;
}

.tcw-toolbar-symbol[aria-disabled="true"]:hover {
  background: transparent;
}

/* With everything folded and still no room (a long ticker on a phone), the ticker is cut short so
   "more" stays on the bar (\`data-tcw-squeeze\`). The button shows the ticker alone: a venue before it
   ("HYPERLIQUID:xyz:") is the legend's and the tooltip's to name. */
.tcw-toolbar[data-tcw-squeeze='cut'] > .tcw-toolbar-symbol {
  min-width: 0;
}

.tcw-toolbar[data-tcw-squeeze='cut'] .tcw-toolbar-ticker {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tcw-toolbar-sep {
  width: var(--tcw-sep-w);
  /* A button's height over phi: the rule stands as tall as the icons beside it. */
  height: calc(var(--tcw-control-h) / 1.618);
  background: var(--tcw-border);
  flex-shrink: 0;
  margin: 0 var(--tcw-space-3);
}

.tcw-toolbar-group {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-1);
  padding: 0 var(--tcw-space-2);
}

.tcw-toolbar-spacer {
  flex: 1;
}

.tcw-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--tcw-control-h);
  padding: 0 var(--tcw-space-4);
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight);
  font-family: inherit;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  cursor: pointer;
  transition:
    background var(--tcw-dur-fast) var(--tcw-ease),
    color var(--tcw-dur-fast) var(--tcw-ease),
    transform var(--tcw-dur-fast) var(--tcw-ease);
  white-space: nowrap;
  line-height: 1;
  letter-spacing: -0.005em;
}

.tcw-btn:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-btn:active {
  transform: translateY(0.5px);
}

.tcw-btn.tcw-active {
  background: var(--tcw-on-bg);
  color: var(--tcw-on-fg);
  font-weight: var(--tcw-weight-strong);
  box-shadow: var(--tcw-on-ring);
}

.tcw-btn:focus-visible,
.tcw-btn-icon:focus-visible,
.tcw-sidebar-btn:focus-visible,
.tcw-dropdown-trigger:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

.tcw-btn-icon {
  width: var(--tcw-control-h);
  height: var(--tcw-control-h);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: inherit;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  transition:
    background var(--tcw-dur-fast) var(--tcw-ease),
    color var(--tcw-dur-fast) var(--tcw-ease);
  line-height: 1;
  position: relative;
}

.tcw-btn-icon:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-btn-icon svg {
  display: block;
  width: var(--tcw-icon);
  height: var(--tcw-icon);
}

.tcw-badge-count {
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-accent);
  background: var(--tcw-accent-soft);
  padding: 1px var(--tcw-space-3);
  border-radius: var(--tcw-tag-radius);
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
}

/* === Dropdown === */

.tcw-dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-3);
  height: var(--tcw-control-h);
  padding: 0 var(--tcw-space-4);
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight);
  font-family: inherit;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
  white-space: nowrap;
  line-height: 1;
}

.tcw-dropdown-trigger:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-dropdown {
  position: absolute;
  top: 100%;
  margin-top: var(--tcw-space-3);
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-menu-radius);
  box-shadow: var(--tcw-menu-shadow);
  z-index: 50;
  width: max-content;
  max-width: min(340px, calc(100vw - 16px));
  padding: var(--tcw-menu-pad);
  max-height: 420px;
  overflow-y: auto;
  backdrop-filter: blur(var(--tcw-blur));
  -webkit-backdrop-filter: blur(var(--tcw-blur));
  animation: tcw-pop-in var(--tcw-dur-normal) var(--tcw-ease-out);
}

@keyframes tcw-pop-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.tcw-dropdown-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--tcw-menu-item-h);
  padding: var(--tcw-space-1) var(--tcw-space-4);
  font-size: var(--tcw-font-size);
  color: var(--tcw-text-dim);
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
  width: 100%;
  border: none;
  background: transparent;
  font-family: inherit;
  text-align: start;
  border-radius: var(--tcw-menu-item-radius);
  gap: var(--tcw-space-5);
}

.tcw-dropdown-item:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

/* A menu row led by an icon (chart types): icon then label, not spread apart. */
.tcw-dropdown-item--icon {
  justify-content: flex-start;
  gap: var(--tcw-space-4);
}

.tcw-dropdown-item svg,
.tcw-flyout-item svg {
  flex-shrink: 0;
}

/* The drawing-group button's icon holder: a plain box for the swapped SVG. */
.tcw-sidebar-icon {
  display: inline-flex;
}

.tcw-dropdown-item.tcw-active {
  color: var(--tcw-accent);
  background: var(--tcw-accent-soft);
  font-weight: var(--tcw-weight-strong);
}

/* Timeframe menu: pick on the left, pin (star) on the right. */
.tcw-tf-more {
  padding: 0 5px;
}

.tcw-tf-more svg {
  display: block;
}

.tcw-tf-row {
  display: flex;
  align-items: center;
  gap: 2px;
}

.tcw-tf-row .tcw-dropdown-item {
  flex: 1;
  min-width: 0;
}

.tcw-tf-star {
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  flex-shrink: 0;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  transition: color var(--tcw-dur-fast) var(--tcw-ease), background var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-tf-star:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-tf-star.tcw-active {
  color: var(--tcw-accent);
}

.tcw-tf-star.tcw-active svg {
  fill: currentColor;
}

.tcw-tf-star:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: -2px;
}

.tcw-tf-remove {
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  flex-shrink: 0;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-tf-row:hover .tcw-tf-remove,
.tcw-tf-remove:focus-visible {
  opacity: 1;
}

/* No hover on touch screens: keep it visible rather than a hidden tap target. */
@media (hover: none) {
  .tcw-tf-remove { opacity: 1; }
}

.tcw-tf-remove:hover {
  color: var(--tcw-red);
  background: var(--tcw-hover-bg);
}

.tcw-tf-remove:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: -2px;
}

/* Typed interval, under the list: stays in view while the list scrolls. Out to the menu's edges over
   its padding, and no further: past them, the menu scrolled a few px both ways. */
.tcw-tf-custom {
  position: sticky;
  bottom: calc(-1 * var(--tcw-menu-pad));
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin: 4px calc(-1 * var(--tcw-menu-pad)) calc(-1 * var(--tcw-menu-pad));
  padding: 6px calc(var(--tcw-menu-pad) + 4px) 8px;
  border-top: 1px solid var(--tcw-divider);
  background: var(--tcw-bg-elevated);
}

.tcw-tf-custom-hint:empty {
  display: none;
}

.tcw-tf-custom-hint {
  flex-basis: 100%;
  width: 0;
  min-width: 100%;
  color: var(--tcw-red);
  font-size: var(--tcw-font-size-xs);
  line-height: 1.35;
}

.tcw-tf-custom-input {
  flex: 1;
  /* Fills the row: its own width would follow the font (16px on touch). */
  width: 0;
  min-width: 0;
  height: 26px;
  padding: 0 8px;
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-input-radius);
  background: var(--tcw-bg);
  color: var(--tcw-text);
  font: inherit;
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--tcw-font-size-sm);
}

.tcw-tf-custom-input::placeholder {
  color: var(--tcw-text-dim);
}

.tcw-tf-custom-input:focus {
  outline: none;
  border-color: var(--tcw-accent);
  box-shadow: 0 0 0 2px var(--tcw-accent-soft);
}

.tcw-tf-custom-input[aria-invalid='true'] {
  border-color: var(--tcw-red);
  box-shadow: 0 0 0 2px var(--tcw-red-soft);
}

.tcw-tf-custom-add {
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  flex-shrink: 0;
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-control-radius);
  background: var(--tcw-bg-surface);
  color: var(--tcw-text);
  cursor: pointer;
}

.tcw-tf-custom-add:hover {
  border-color: var(--tcw-accent);
  color: var(--tcw-accent);
}

.tcw-tf-custom-add:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: 1px;
}

.tcw-dropdown-label {
  text-transform: var(--tcw-label-case);
  font-size: var(--tcw-label-size);
  color: var(--tcw-text-muted);
  letter-spacing: var(--tcw-label-tracking);
  padding: var(--tcw-space-4) var(--tcw-space-4) var(--tcw-space-2);
  font-weight: var(--tcw-weight-strong);
}

.tcw-dropdown-divider {
  border-top: 1px solid var(--tcw-divider);
  margin: 6px 4px;
}

.tcw-tag {
  font-size: var(--tcw-font-size-xs);
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
  color: var(--tcw-text-muted);
  padding: 2px 6px;
  border-radius: var(--tcw-tag-radius);
  background: var(--tcw-hover-bg);
  letter-spacing: 0.02em;
}

/* === Body === */

.tcw-body {
  position: relative;
  display: flex;
  flex: 1;
  min-height: 0;
  background: var(--tcw-bg);
}

.tcw-chart-container {
  flex: 1;
  min-width: 0;
  min-height: 0;
  width: 100%;
  height: 100%;
  position: relative;
}

/* === History pill (older bars loading at the left edge) === */

.tcw-history-pill {
  position: absolute;
  top: 50%;
  left: 10px;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 10px 5px 8px;
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-tag-radius);
  background: var(--tcw-bg-elevated);
  box-shadow: var(--tcw-shadow-sm);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  line-height: 1;
  white-space: nowrap;
  transform: translateY(-50%);
  opacity: 1;
  transition: opacity var(--tcw-dur-normal) var(--tcw-ease-out);
  pointer-events: none;
}

.tcw-history-pill--hidden {
  opacity: 0;
}

.tcw-history-pill--error {
  border-color: color-mix(in srgb, var(--tcw-red) 45%, var(--tcw-border));
  color: var(--tcw-red);
}

.tcw-history-spinner {
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--tcw-accent-soft);
  border-top-color: var(--tcw-accent);
  border-radius: 50%;
  animation: tcw-history-spin 0.8s linear infinite;
}

.tcw-history-pill--error .tcw-history-spinner {
  border-color: currentColor;
  animation: none;
}

@keyframes tcw-history-spin {
  to { transform: rotate(360deg); }
}

/* === Loading overlay (candle skeleton) === */

.tcw-loading-overlay {
  /* Uses a modifier class rather than the \`hidden\` attribute — the global
     \`[hidden] { display: none !important }\` rule above would cut the
     opacity transition off before it can play. */
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--tcw-bg);
  opacity: 1;
  transition: opacity var(--tcw-dur-slow) var(--tcw-ease-out);
  pointer-events: none;
}

.tcw-loading-overlay--hidden {
  opacity: 0;
}

/* A slow switch: the previous chart stays underneath, lightly dimmed and blurred, so the click
   visibly registered without blanking the screen; the candles stand on it with no panel. */
.tcw-loading-overlay--veil {
  background: color-mix(in srgb, var(--tcw-bg) 45%, transparent);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
}

.tcw-loading-candles {
  position: relative;
  display: flex;
  gap: 7px;
  height: 64px;
}

/* One candle: the element is the wick's column, ::before the wick, ::after the body. */
.tcw-loading-candle {
  position: relative;
  width: 8px;
  height: 100%;
  color: var(--tcw-red);
  opacity: 0.28;
  animation: tcw-candle-light 1.6s var(--tcw-ease) infinite;
  animation-delay: var(--tcw-delay, 0ms);
}

.tcw-loading-candle--up { color: var(--tcw-green); }

.tcw-loading-candle::before,
.tcw-loading-candle::after {
  content: '';
  position: absolute;
  left: 50%;
  background: currentColor;
  transform: translateX(-50%);
}

.tcw-loading-candle::before {
  top: var(--tcw-wick-top);
  width: 1.5px;
  height: var(--tcw-wick-h);
}

.tcw-loading-candle::after {
  top: var(--tcw-body-top);
  width: 8px;
  height: var(--tcw-body-h);
  border-radius: 1.5px;
}

/* Each candle brightens and lifts slightly in turn, left to right. */
@keyframes tcw-candle-light {
  0%, 55%, 100% { opacity: 0.28; transform: translateY(0); }
  20% { opacity: 1; transform: translateY(-2px); }
}

/* The status text is announced, not shown — the candles say "loading". */
.tcw-loading-label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.tcw-loading-overlay--error .tcw-loading-candles {
  display: none;
}

/* A failure is shown: why the chart is empty and that a retry is running. */
.tcw-loading-overlay--error .tcw-loading-label {
  position: static;
  width: auto;
  height: auto;
  overflow: visible;
  clip-path: none;
  white-space: normal;
  max-width: 320px;
  text-align: center;
  color: var(--tcw-red);
  font-size: var(--tcw-font-size);
}

/* Over a veiled chart the message gets a plate of its own: red text straight on candles and
   gridlines that are only dimmed would be hard to read. */
.tcw-loading-overlay--veil.tcw-loading-overlay--error .tcw-loading-label {
  padding: var(--tcw-space-3) var(--tcw-space-4);
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-radius);
  box-shadow: var(--tcw-shadow-md);
}

/* Reduced motion: nothing slides or lifts, but the candles still glow in
   turn, so the wait never looks frozen. */
@media (prefers-reduced-motion: reduce) {
  .tcw-loading-candle {
    animation: tcw-candle-glow 2.4s ease-in-out infinite;
    animation-delay: var(--tcw-delay, 0ms);
  }
}

@keyframes tcw-candle-glow {
  0%, 60%, 100% { opacity: 0.28; }
  25% { opacity: 0.9; }
}

/* === On-chart indicator legend (WidgetIndicatorLegend) === */

.tcw-ind-legend {
  position: absolute;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  max-width: calc(100% - 140px);
  pointer-events: none;
}

.tcw-ind-legend--collapsed > .tcw-ind-legend-row {
  display: none;
}

.tcw-ind-legend-row {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  max-width: 100%;
  padding: 0 var(--tcw-space-2);
  border-radius: var(--tcw-radius-sm);
  /* The figures face at the size of the price legend above: one block, columns that line up. */
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-sm);
  line-height: 19px;
  white-space: nowrap;
  color: var(--tcw-text-dim);
  /* A see-through ground, as under the price legend's rows: lines across the plot run
     behind the text. A host sets --tcw-legend-ground (transparent: none). */
  background: var(--tcw-legend-ground, color-mix(in srgb, var(--tcw-bg) 72%, transparent));
  pointer-events: auto;
  cursor: default;
  /* A narrow pane: the values shrink first, then the row is clipped. */
  overflow: hidden;
}

/* A pane's indicator: at the top of its pane, where the canvas title was,
   short enough to sit in the pane's header below the divider's grab zone. */
.tcw-ind-legend-row--pane {
  position: absolute;
  z-index: 3;
  line-height: 15px;
}

.tcw-ind-legend-row:hover,
.tcw-ind-legend-row:focus-within {
  background: color-mix(in srgb, var(--tcw-bg-elevated) 90%, transparent);
  box-shadow: 0 0 0 1px var(--tcw-border);
}

.tcw-ind-legend-name {
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
  cursor: pointer;
}

.tcw-ind-legend-name:hover {
  color: var(--tcw-accent);
}

/* A compared symbol's name opens nothing. */
.tcw-ind-legend-row--compare .tcw-ind-legend-name,
.tcw-ind-legend-row--compare .tcw-ind-legend-name:hover {
  color: var(--tcw-text);
  cursor: default;
}

/* The values are one line of text: a narrow chart cuts the line, so the values
   before the cut stay whole and the one it falls in ends in an ellipsis. Values
   shrinking each on its own cut them all at once. */
.tcw-ind-legend-values {
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tcw-ind-legend-values > * + * {
  margin-inline-start: var(--tcw-space-4);
}

/* Too narrow for a digit and an ellipsis (Bollinger's on a 320 phone, 6 px beside the buttons), the
   values would show a sliver: they hide, keeping their room so they come back with it, and the name
   reads alone. */
.tcw-ind-legend-values--no-room {
  visibility: hidden;
}

/* A compare's line colour, as a short stroke of it before the name. */
.tcw-ind-legend-swatch {
  flex: none;
  align-self: center;
  width: 10px;
  height: 3px;
  margin-inline-end: var(--tcw-space-2);
  border-radius: 1px;
}

.tcw-ind-legend-row--hidden .tcw-ind-legend-swatch,
.tcw-ind-legend-row--hidden .tcw-ind-legend-name,
.tcw-ind-legend-row--hidden .tcw-ind-legend-values {
  opacity: 0.45;
}

/* Show / settings / remove: on hover or keyboard focus (always on touch). Out of sight, not out of the
   page, so Tab reaches them in a row with nothing else to focus (a compare's) and a screen reader finds
   them; a button focused shows them all. */
.tcw-ind-legend-actions {
  display: inline-flex;
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  gap: 1px;
  margin-left: -2px;
}

.tcw-ind-legend-row:hover .tcw-ind-legend-actions,
.tcw-ind-legend-row:focus-within .tcw-ind-legend-actions {
  position: static;
  width: auto;
  height: auto;
  overflow: visible;
  clip-path: none;
}

@media (hover: none) {
  .tcw-ind-legend-actions {
    position: static;
    width: auto;
    height: auto;
    overflow: visible;
    clip-path: none;
  }

  /* Finger-sized targets. */
  .tcw-ind-legend-act,
  .tcw-ind-legend-toggle {
    min-width: 28px;
    min-height: 24px;
  }
}

.tcw-ind-legend-act {
  display: inline-grid;
  place-items: center;
  width: 20px;
  height: 18px;
  padding: 0;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
}

.tcw-ind-legend-act:hover {
  color: var(--tcw-text);
  background: var(--tcw-hover-bg);
}

.tcw-ind-legend-act[data-act='remove']:hover {
  color: var(--tcw-red);
}

.tcw-ind-legend-toggle {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-top: 1px;
  padding: 1px 5px;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  font: inherit;
  font-size: var(--tcw-font-size-xs);
  cursor: pointer;
  pointer-events: auto;
}

.tcw-ind-legend-toggle[hidden] {
  display: none;
}

.tcw-ind-legend-toggle:hover {
  color: var(--tcw-text);
  background: var(--tcw-hover-bg);
}

.tcw-ind-legend-name:focus-visible,
.tcw-ind-legend-act:focus-visible,
.tcw-ind-legend-toggle:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: -2px;
}

/* === Sidebar === */

/* The drawing tools' button and icon as drawn (the dock's rail has the same): never wider than
   their column less 3 px a side (a narrow \`sizes.sidebar\` of yours shrinks them), nor taller
   than a short column leaves room for (\`--tcw-tool-fit\`, set by toolFit.ts on the column); the
   icon at most four fifths of its button, as a compact look's 16 in 20. */
.tcw-root, .tcw-sidebar {
  --tcw-tool-size: min(var(--tcw-tool-h), calc(var(--tcw-sidebar-w) - 6px), var(--tcw-tool-fit, 999px));
  --tcw-tool-icon-size: min(var(--tcw-tool-icon), calc(var(--tcw-tool-size) * 0.8));
}

.tcw-sidebar {
  width: var(--tcw-sidebar-w);
  flex-shrink: 0;
  background: var(--tcw-bg-surface);
  border-inline-end: var(--tcw-border-w) solid var(--tcw-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  /* The buttons' own 1px margins at its ends make up the rest of the gap: as tall as its tools,
     768 px high in the Print look, it doesn't scroll by those 2 px. */
  padding: calc(var(--tcw-space-3) - 1px) 0;
  /* On a short screen the tools scroll; the menus sit outside it. */
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
}
.tcw-sidebar::-webkit-scrollbar {
  display: none;
}
.tcw-sidebar > * {
  flex-shrink: 0;
}

.tcw-tool-group-wrap {
  position: relative;
  /* The column's width, its button centred: the pointer on its way to the menu, which opens at
     the column's edge, stays over the group the whole way. */
  align-self: stretch;
  display: flex;
  justify-content: center;
}

/* The cursor button and its menu, as a drawing group's. */
.tcw-cursor-wrap {
  position: relative;
  align-self: stretch;
  display: flex;
  justify-content: center;
}

.tcw-sidebar-btn {
  width: var(--tcw-tool-size);
  height: var(--tcw-tool-size);
  margin: 1px 0;
  /* The browser's button padding squeezed a glyph set straight in it (the cursor's) under its size. */
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  font-family: inherit;
  transition:
    background var(--tcw-dur-fast) var(--tcw-ease),
    color var(--tcw-dur-fast) var(--tcw-ease);
  position: relative;
  flex-shrink: 0;
  line-height: 1;
  border-radius: var(--tcw-control-radius);
}

.tcw-sidebar-btn svg {
  flex: none;
  width: var(--tcw-tool-icon-size);
  height: var(--tcw-tool-icon-size);
}

.tcw-sidebar-btn:hover {
  color: var(--tcw-text);
  background: var(--tcw-hover-bg);
}

.tcw-sidebar-btn.tcw-active {
  color: var(--tcw-on-icon-fg);
  background: var(--tcw-on-icon-bg);
  box-shadow: var(--tcw-on-icon-ring);
}

.tcw-sidebar-btn.tcw-danger:hover {
  color: var(--tcw-red);
  background: var(--tcw-red-soft);
}

/* A group with more tools: a small triangle in the very corner of its button, pointing out. Not a
   dot, which the drawing tools' icons use for their anchors, and away from the icon, so it doesn't
   read as part of the tool. Right to left it sits in the other corner. */
.tcw-multi-dot {
  position: absolute;
  inset-block-end: 1px;
  inset-inline-end: 1px;
  width: 5px;
  height: 5px;
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
  background: var(--tcw-text-muted);
  opacity: 0.8;
}
[dir='rtl'] .tcw-multi-dot {
  clip-path: polygon(0 0, 100% 100%, 0 100%);
}

/* The drawing tools' sections: always a hairline (it groups the tools), even in
   looks that drop the rules between toolbar groups. */
.tcw-sidebar-divider {
  width: calc(var(--tcw-tool-size) * 0.618);
  height: max(1px, var(--tcw-sep-w));
  background: var(--tcw-divider);
  margin: 5px 0;
  flex-shrink: 0;
}

.tcw-sidebar-spacer {
  flex: 1;
}

/* === Flyout === */

.tcw-flyout {
  position: absolute;
  overflow-y: auto;
  overscroll-behavior: contain;
  min-width: 180px;
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-menu-radius);
  box-shadow: var(--tcw-menu-shadow);
  z-index: 30;
  padding: var(--tcw-menu-pad);
  backdrop-filter: blur(var(--tcw-blur));
  -webkit-backdrop-filter: blur(var(--tcw-blur));
  animation: tcw-slide-right var(--tcw-dur-normal) var(--tcw-ease-out);
}

/* Spans the gap to the toolbar button: crossing it stays inside the menu. */
.tcw-flyout::before {
  content: '';
  position: absolute;
  top: -1px;
  bottom: -1px;
  right: 100%;
  width: 8px;
}

@keyframes tcw-slide-right {
  from { opacity: 0; transform: translateX(-4px); }
  to { opacity: 1; transform: translateX(0); }
}

.tcw-flyout-header {
  text-transform: var(--tcw-label-case);
  font-size: var(--tcw-label-size);
  color: var(--tcw-text-muted);
  letter-spacing: var(--tcw-label-tracking);
  padding: var(--tcw-space-3) var(--tcw-space-4) var(--tcw-space-2);
  font-weight: var(--tcw-weight-strong);
}

/* A kind's name in a menu of several, set as a menu's own name is. */
.tcw-flyout-heading {
  text-transform: var(--tcw-label-case);
  font-size: var(--tcw-label-size);
  color: var(--tcw-text-muted);
  letter-spacing: var(--tcw-label-tracking);
  padding: var(--tcw-space-3) var(--tcw-space-4) var(--tcw-space-2);
  font-weight: var(--tcw-weight-strong);
}

/* A hairline over each kind but the first sets them apart. */
.tcw-flyout-row + .tcw-flyout-heading {
  border-top: 1px solid var(--tcw-border);
  margin-top: var(--tcw-space-2);
}

.tcw-flyout-hint {
  padding: var(--tcw-space-3) var(--tcw-space-4) var(--tcw-space-1);
  border-top: 1px solid var(--tcw-border);
  margin-top: var(--tcw-space-2);
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
}

.tcw-flyout-item {
  min-height: var(--tcw-menu-item-h);
  padding: var(--tcw-space-1) var(--tcw-space-4);
  font-size: var(--tcw-font-size);
  color: var(--tcw-text-dim);
  cursor: pointer;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: transparent;
  text-align: start;
  font-family: inherit;
  border-radius: var(--tcw-menu-item-radius);
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-flyout-item:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}
.tcw-flyout-item:focus-visible {
  outline: none;
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
  box-shadow: inset 0 0 0 1px var(--tcw-accent);
}

.tcw-flyout-item.tcw-active {
  color: var(--tcw-accent);
  background: var(--tcw-accent-soft);
  font-weight: var(--tcw-weight-strong);
}


/* Favorites strip — pinned drawing tools above the tool groups. */
.tcw-sidebar-favorites {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tcw-sidebar-favorites .tcw-sidebar-btn {
  position: relative;
}
.tcw-sidebar-favorites .tcw-sidebar-btn::before {
  content: '';
  position: absolute;
  top: 3px;
  right: 3px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--tcw-accent);
  opacity: 0.7;
}

/* === Modal === */

.tcw-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(12, 12, 10, 0.42);
  backdrop-filter: blur(var(--tcw-blur));
  -webkit-backdrop-filter: blur(var(--tcw-blur));
  z-index: 100;
  animation: tcw-fade-in var(--tcw-dur-normal) var(--tcw-ease-out);
}

@keyframes tcw-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* A text drawing's words typed in place, over its box on the chart; under any dialog. */
.tcw-inline-text {
  position: fixed;
  inset: 0;
  z-index: 90;
  pointer-events: none;
}
.tcw-inline-text-input {
  position: absolute;
  box-sizing: border-box;
  margin: 0;
  border: 1px solid var(--tcw-accent);
  border-radius: var(--tcw-radius-xs);
  background: var(--tcw-bg-elevated);
  box-shadow: var(--tcw-menu-shadow);
  outline: none;
  overflow: hidden;
  resize: none;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  pointer-events: auto;
}

.tcw-modal {
  position: fixed;
  z-index: 101;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-dialog-radius);
  width: 520px;
  max-width: 92vw;
  max-height: 82vh;
  max-height: 82dvh;
  display: flex;
  flex-direction: column;
  box-shadow: var(--tcw-dialog-shadow);
  animation: tcw-modal-in var(--tcw-dur-slow) var(--tcw-ease-out);
}

@keyframes tcw-modal-in {
  from { opacity: 0; transform: translate(-50%, -48%) scale(0.96); }
  to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

.tcw-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--tcw-space-5) var(--tcw-space-6);
  border-bottom: 1px solid var(--tcw-divider);
}

/* A dialog's title is phi times its text (21 to 13). */
.tcw-modal-header h3 {
  font-size: var(--tcw-font-size-display);
  font-weight: var(--tcw-weight-strong);
  margin: 0;
  color: var(--tcw-text);
  letter-spacing: -0.015em;
}

/* The close sized from the title, so it holds its own beside it in every look: its target phi times
   the title (34 at 21), its icon root phi of it (27), whose cross, half the icon's grid, is about the
   title's capitals, its stroke near 2 px. At 16 the cross was 8 px of 1.2 px lines under a 21 px title.
   The negative margins keep the header as tall as before and the cross's edge at the text's edge. */
.tcw-modal-close {
  --tcw-close-box: calc(var(--tcw-font-size-display) * 1.618);
  --tcw-close-icon: calc(var(--tcw-font-size-display) * 1.272);
  flex: none;
  width: var(--tcw-close-box);
  height: var(--tcw-close-box);
  margin-block: calc((var(--tcw-close-box) - var(--tcw-font-size-display) * 1.2) / -2);
  margin-inline-end: calc((var(--tcw-close-box) - var(--tcw-close-icon) / 2) / -2);
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  border-radius: var(--tcw-control-radius);
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-modal-close:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-modal-close:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

.tcw-modal-close svg {
  width: var(--tcw-close-icon);
  height: var(--tcw-close-icon);
}

.tcw-modal-tabs {
  display: flex;
  /* Four tabs in a long language on a phone: they wrap rather than clip. No overflow here: in the
     dialog's column it would let a long body squash the tabs, and clip the underline of the active one. */
  flex-wrap: wrap;
  flex-shrink: 0;
  gap: var(--tcw-space-2);
  padding: var(--tcw-tabs-pad-block) var(--tcw-space-6);
  border-bottom: 1px solid var(--tcw-divider);
}

.tcw-modal-tab {
  flex-shrink: 0;
  white-space: nowrap;
  height: var(--tcw-tab-h);
  padding: var(--tcw-tab-pad);
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight);
  color: var(--tcw-text-muted);
  border: none;
  background: transparent;
  cursor: pointer;
  border-bottom: var(--tcw-tab-line) solid transparent;
  border-radius: var(--tcw-tab-radius);
  margin-bottom: calc(var(--tcw-tab-line) / -2);
  transition: color var(--tcw-dur-fast) var(--tcw-ease), border-color var(--tcw-dur-fast) var(--tcw-ease);
  font-family: inherit;
  letter-spacing: -0.005em;
}

.tcw-modal-tab:hover {
  color: var(--tcw-text-dim);
  background: var(--tcw-tab-hover);
}

.tcw-modal-tab.tcw-active {
  color: var(--tcw-tab-on-fg);
  background: var(--tcw-tab-on-bg);
  border-bottom-color: var(--tcw-accent);
  font-weight: var(--tcw-weight-strong);
}

.tcw-modal-body {
  padding: var(--tcw-space-6);
  overflow-y: auto;
  flex: 1;
}

.tcw-settings-section {
  margin-bottom: var(--tcw-space-6);
}

.tcw-settings-section:last-child {
  margin-bottom: 0;
}

.tcw-settings-section-title {
  font-size: var(--tcw-label-size);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  color: var(--tcw-text-muted);
  margin-bottom: var(--tcw-space-4);
}

.tcw-settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--tcw-space-4) 0;
}

.tcw-settings-row + .tcw-settings-row {
  border-top: 1px solid var(--tcw-divider);
}

/* A number field's hint goes on a line of its own, under the field. */
.tcw-settings-row--number {
  flex-wrap: wrap;
}

.tcw-settings-hint {
  flex-basis: 100%;
  padding-top: var(--tcw-space-2);
  color: var(--tcw-red);
  font-size: var(--tcw-font-size-xs);
  line-height: 1.35;
  text-align: end;
}

/* Empty, it takes no room but stays rendered: a live region that appears with its text is often not read out. */
.tcw-settings-hint:empty {
  padding-top: 0;
}

.tcw-settings-label {
  font-size: var(--tcw-font-size);
  color: var(--tcw-text-dim);
  letter-spacing: -0.005em;
}

.tcw-color-picker-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tcw-color-picker-wrap input[type='color'] {
  width: 28px;
  height: 28px;
  border: 1px solid var(--tcw-border-strong);
  border-radius: var(--tcw-radius-sm);
  background: transparent;
  cursor: pointer;
  padding: 2px;
}

.tcw-color-picker-wrap input[type='color']::-webkit-color-swatch-wrapper {
  padding: 0;
}

.tcw-color-picker-wrap input[type='color']::-webkit-color-swatch {
  border: none;
  border-radius: var(--tcw-radius-xs);
}

.tcw-color-hex {
  font-size: var(--tcw-font-size-xs);
  /* Hex letters vary in width in a sans face: a monospaced one keeps the codes one width. */
  font-family: ui-monospace, 'Cascadia Mono', 'SF Mono', Menlo, Consolas, monospace;
  font-variant-numeric: tabular-nums;
  color: var(--tcw-text-muted);
  min-width: 64px;
  letter-spacing: 0.01em;
}

/* A colour left to the part itself: the swatch shows where the picker starts, faded. */
.tcw-color-auto input[type='color'] {
  opacity: 0.45;
  border-style: dashed;
}

.tcw-color-auto .tcw-color-hex {
  font-family: inherit;
  font-style: italic;
}

.tcw-color-auto-btn {
  height: 24px;
  padding: 0 8px;
  font: inherit;
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
  background: transparent;
  border: 1px solid var(--tcw-border-strong);
  border-radius: var(--tcw-radius-sm);
  cursor: pointer;
  transition: color var(--tcw-dur-fast) var(--tcw-ease), border-color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-color-auto-btn:hover,
.tcw-color-auto-btn:focus-visible {
  color: var(--tcw-text);
  border-color: var(--tcw-accent);
}

.tcw-toggle {
  width: 36px;
  height: 20px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  position: relative;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease);
  border: none;
  padding: 0;
  flex-shrink: 0;
}

.tcw-toggle::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--tcw-text-muted);
  transition:
    left var(--tcw-dur-normal) var(--tcw-ease-out),
    background var(--tcw-dur-fast) var(--tcw-ease);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}

.tcw-toggle.tcw-on {
  background: var(--tcw-accent);
  box-shadow: 0 0 0 2px var(--tcw-accent-glow);
}

.tcw-toggle.tcw-on::after {
  left: 18px;
  background: #fff;
}

.tcw-root[data-tcw-theme='light'] .tcw-toggle {
  background: rgba(0, 0, 0, 0.12);
}

.tcw-root[data-tcw-theme='light'] .tcw-toggle::after {
  background: #999;
}

.tcw-root[data-tcw-theme='light'] .tcw-toggle.tcw-on {
  background: var(--tcw-accent);
}

.tcw-root[data-tcw-theme='light'] .tcw-toggle.tcw-on::after {
  background: #fff;
}

.tcw-settings-select {
  padding: 6px 10px;
  font-size: var(--tcw-font-size-sm);
  font-family: inherit;
  background: var(--tcw-bg-surface);
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-input-radius);
  color: var(--tcw-text);
  cursor: pointer;
  transition: border-color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-settings-select:hover {
  border-color: var(--tcw-border-strong);
}

.tcw-settings-select:focus-visible {
  outline: none;
  border-color: var(--tcw-accent);
  box-shadow: var(--tcw-ring);
}

.tcw-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--tcw-space-5) var(--tcw-space-6);
  border-top: 1px solid var(--tcw-divider);
  background: var(--tcw-bg-surface);
  border-radius: 0 0 var(--tcw-dialog-radius) var(--tcw-dialog-radius);
}

.tcw-reset-link {
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text-muted);
  cursor: pointer;
  border: none;
  background: transparent;
  font-family: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-color: var(--tcw-border-strong);
  transition: color var(--tcw-dur-fast) var(--tcw-ease), text-decoration-color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-reset-link:hover {
  color: var(--tcw-text-dim);
  text-decoration-color: currentColor;
}

.tcw-done-btn {
  padding: var(--tcw-space-4) var(--tcw-space-6);
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight-strong);
  background: var(--tcw-accent);
  color: var(--tcw-accent-ink);
  border: none;
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
  font-family: inherit;
  transition:
    background var(--tcw-dur-fast) var(--tcw-ease),
    transform var(--tcw-dur-fast) var(--tcw-ease),
    box-shadow var(--tcw-dur-fast) var(--tcw-ease);
  letter-spacing: -0.005em;
}

.tcw-done-btn:hover {
  background: var(--tcw-accent-hover);
}

.tcw-done-btn:disabled { opacity: 0.45; cursor: not-allowed; }

.tcw-done-btn:active {
  transform: translateY(0.5px);
}

/* === Status Bar === */

.tcw-statusbar {
  /* Above sidebar buttons that overflow a short chart; menus (z 30+) stay on top. */
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 16px;
  border-top: 1px solid var(--tcw-border);
  background: var(--tcw-bg-surface);
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
  flex-shrink: 0;
}

/* The bar holds the keyboard when a refit hides every button it could go to. */
.tcw-statusbar:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: -2px;
}

.tcw-status-right {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-inline-start: auto;
  /* Never narrower than what it holds, so the clock at its end stays whole: the range presets give way instead. */
  flex: none;
  white-space: nowrap;
}

/* Range presets + go to date, bottom left. The bar takes the room the rest leaves and
   clips what's past it; WidgetStatusBar.fit folds that under "more". Logical margins,
   so right to left it keeps its gap before the right group. */
.tcw-range-bar {
  display: flex;
  align-items: center;
  gap: 1px;
  margin-block: -4px;
  margin-inline: -8px 12px;
  min-width: 0;
  overflow: hidden;
}

/* A narrow widget (a phone, a narrow column, a grid's cell): the range presets close up. */
.tcw-root[data-tcw-narrow] .tcw-range-btn[data-range] {
  padding: 4px 5px;
}

/* What the bar has folded, and "more" while nothing is. */
.tcw-statusbar [data-tcw-folded],
.tcw-statusbar:not(.tcw-statusbar--folded) .tcw-range-more {
  display: none;
}

.tcw-range-btn {
  flex-shrink: 0;
  padding: 4px 7px;
  font: inherit;
  font-weight: var(--tcw-weight-strong);
  letter-spacing: 0.02em;
  color: var(--tcw-text-muted);
  background: transparent;
  border: none;
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
  transition: color var(--tcw-dur-fast) var(--tcw-ease), background var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-range-btn:hover {
  color: var(--tcw-text);
  background: var(--tcw-hover-bg);
}

.tcw-range-btn:active {
  color: var(--tcw-accent);
}

.tcw-range-btn:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: -2px;
}

.tcw-range-goto,
.tcw-range-more {
  display: inline-grid;
  place-items: center;
  padding: 4px 6px;
}

.tcw-range-goto {
  margin-inline-start: 6px;
}

.tcw-range-goto svg,
.tcw-range-more svg {
  display: block;
}

.tcw-status-indicator {
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: var(--tcw-weight);
}

.tcw-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tcw-text-muted);
  transition: background var(--tcw-dur-normal) var(--tcw-ease), box-shadow var(--tcw-dur-normal) var(--tcw-ease);
  position: relative;
}

.tcw-status-dot.tcw-connected {
  background: var(--tcw-green);
  box-shadow: 0 0 0 3px rgba(31, 168, 116, 0.18);
}

.tcw-status-dot.tcw-connected::after {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  border: 2px solid var(--tcw-green);
  opacity: 0;
  animation: tcw-pulse 2.2s ease-out 3;
}

@keyframes tcw-pulse {
  0% { opacity: 0.6; transform: scale(0.6); }
  100% { opacity: 0; transform: scale(2.2); }
}

.tcw-status-dot.tcw-error {
  background: var(--tcw-red);
  box-shadow: 0 0 0 3px rgba(232, 80, 91, 0.2);
}

/* === Watchlist === */

.tcw-watchlist {
  /* The dock's width to start (a panel of the dock takes the panel's): four figures fit. */
  width: 262px;
  flex-shrink: 0;
  /* Its rows read its width: a narrow panel drops a column (see the move, below). */
  container: tcw-watchlist / inline-size;
  background: var(--tcw-bg-surface);
  border-inline-start: 1px solid var(--tcw-border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: var(--tcw-shadow-sm);
}

.tcw-watchlist-header {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 8px 6px 8px;
  border-bottom: 1px solid var(--tcw-divider);
}

/* The shown list's name: opens the lists menu. */
.tcw-watchlist-name {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: var(--tcw-control-h-sm);
  padding: 0 6px;
  border: 0;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  text-align: start;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}
.tcw-watchlist-name::after {
  content: '';
  flex: none;
  width: 0;
  height: 0;
  margin-inline-start: auto;
  border: 4px solid transparent;
  border-top-color: currentColor;
  border-bottom-width: 0;
  opacity: 0.7;
}

.tcw-watchlist-add {
  flex: none;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: 0;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  font: inherit;
  font-size: var(--tcw-font-size-lg);
  line-height: 1;
  cursor: pointer;
}

.tcw-watchlist-name:hover,
.tcw-watchlist-add:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}
.tcw-watchlist-name:focus-visible,
.tcw-watchlist-add:focus-visible,
.tcw-watchlist-input:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* The lists menu, under the header. */
.tcw-watchlist-menu {
  top: calc(100% - 2px);
  left: 6px;
  right: 6px;
  margin-top: 0;
}
.tcw-watchlist-count {
  color: var(--tcw-text-muted);
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--tcw-font-size-xs);
}
.tcw-watchlist-menu .tcw-danger {
  color: var(--tcw-red);
}

/* Naming a list in place. */
.tcw-watchlist-input {
  flex: 1;
  min-width: 0;
  height: var(--tcw-control-h-sm);
  padding: 0 8px;
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: var(--tcw-input-radius);
  background: var(--tcw-bg);
  color: var(--tcw-text);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
}

.tcw-watchlist-empty {
  /* Across the list's grid: on its own it would land in the 2px gutter. */
  grid-column: 1 / -1;
  padding: 16px 14px;
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
  line-height: 1.5;
}

/*
 * A row's remove button shows on hover or focus, in a column of its own after
 * the numbers: over them, it hid the price and the change of the row the
 * keyboard was on.
 */
.tcw-watchlist-remove {
  display: grid;
  place-items: center;
  width: var(--tcw-watchlist-remove);
  height: var(--tcw-watchlist-remove);
  border: 0;
  border-radius: var(--tcw-radius-sm);
  background: var(--tcw-bg-elevated);
  color: var(--tcw-text-muted);
  font: inherit;
  font-size: var(--tcw-font-size);
  line-height: 1;
  opacity: 0;
  cursor: pointer;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-watchlist-row:hover .tcw-watchlist-remove,
.tcw-watchlist-row:focus-within .tcw-watchlist-remove {
  opacity: 1;
}
.tcw-watchlist-remove:hover {
  color: var(--tcw-red);
}
.tcw-watchlist-row.tcw-watchlist-dragging {
  opacity: 0.45;
}

/*
 * One grid for the head and the rows (each a subgrid of it), so the price,
 * the move and the change line up in columns from row to row. The columns
 * come from the script (\`--tcw-watchlist-columns\`): a sparkline and the
 * remove button each add one. The edges are columns too, a gutter each: a
 * subgrid's own padding would push its last cell past the panel.
 */
.tcw-watchlist-list {
  --tcw-watchlist-remove: 20px;
  /* With the gap beside it, 10px from the panel's edge to the first and last cell. */
  --tcw-watchlist-gutter: 2px;
  flex: 1;
  overflow-y: auto;
  padding: 0 0 4px;
  display: grid;
  grid-template-columns: var(--tcw-watchlist-columns, var(--tcw-watchlist-gutter) minmax(0, 1fr) auto auto auto var(--tcw-watchlist-gutter));
  column-gap: 8px;
  align-content: start;
}

.tcw-watchlist-columns,
.tcw-watchlist-row {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  align-items: center;
}
/* The cells start after the leading gutter; the rest follow in order. */
.tcw-watchlist-columns > :first-child,
.tcw-watchlist-row > :first-child {
  grid-column-start: 2;
}

/* The columns' names: small and quiet, held at the top as the rows scroll. */
.tcw-watchlist-columns {
  position: sticky;
  top: 0;
  z-index: 1;
  height: 20px;
  background: var(--tcw-bg-surface);
  border-bottom: 1px solid var(--tcw-border);
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
  white-space: nowrap;
}
.tcw-watchlist-columns > :not(.tcw-watchlist-column-symbol) {
  text-align: end;
}

/* A line a symbol, as short as its figures read: more of the list in sight. */
.tcw-watchlist-row {
  position: relative;
  min-height: 24px;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease);
  outline: none;
}

/* The mark of the row in use or under the keyboard: a bar at its start, in the leading gutter. */
.tcw-watchlist-row::before {
  content: '';
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  width: 2px;
}

.tcw-watchlist-row:hover {
  background: var(--tcw-hover-bg);
}

.tcw-watchlist-row:focus-visible {
  background: var(--tcw-hover-bg);
}

.tcw-watchlist-row.tcw-watchlist-active {
  background: var(--tcw-accent-soft);
}

.tcw-watchlist-row:focus-visible::before,
.tcw-watchlist-row.tcw-watchlist-active::before {
  background: var(--tcw-accent);
}

.tcw-watchlist-symbol {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
  letter-spacing: -0.005em;
  white-space: nowrap;
}

/* With a logo in the list, a row without one keeps its room: the tickers line up. */
.tcw-watchlist-logos .tcw-watchlist-symbol:not(.tcw-watchlist-symbol-logo) {
  padding-inline-start: calc(1.25em + var(--tcw-space-2));
}

/* A symbol's logo before its ticker, as tall as the ticker's capitals, cornered as the look's tags.
   Inline whatever the page's own reset says of images (\`img { display: block }\` put it on a line of its own). */
.tcw-watchlist-symbol .tcw-watchlist-logo {
  display: inline-block;
  width: 1.25em;
  height: 1.25em;
  margin-inline-end: var(--tcw-space-2);
  vertical-align: -0.25em;
  border-radius: var(--tcw-tag-radius);
  object-fit: contain;
}

.tcw-watchlist-spark {
  width: 48px;
  height: 18px;
  align-self: center;
}

.tcw-watchlist-price,
.tcw-watchlist-move,
.tcw-watchlist-change {
  text-align: end;
  white-space: nowrap;
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight);
  color: var(--tcw-text-muted);
}

.tcw-watchlist-price {
  color: var(--tcw-text);
}

/* A panel too narrow for four figures drops the move first: the price and the % still read, and the
   name keeps its room. 300 holds the longest a row's figures run to, a price of 0.00000528 and a
   move of -0.00000003, beside "DOGE/USDT"; the dock opens narrower, so it starts with three. */
@container tcw-watchlist (width < 300px) {
  .tcw-watchlist-move,
  .tcw-watchlist-column-move {
    display: none;
  }
}

.tcw-watchlist-move.tcw-up,
.tcw-watchlist-change.tcw-up {
  color: var(--tcw-green);
}

.tcw-watchlist-move.tcw-down,
.tcw-watchlist-change.tcw-down {
  color: var(--tcw-red);
}

/* === Toast === */

.tcw-toast-icon {
  display: inline-flex;
  vertical-align: -2px;
  margin-inline-end: 7px;
  color: var(--tcw-accent);
}
.tcw-toast-error .tcw-toast-icon { color: var(--tcw-red); }

/* Over an open dialog: above its backdrop, at the window's foot. */
.tcw-toast.tcw-toast-over {
  position: fixed;
  z-index: 120;
}

.tcw-toast {
  position: absolute;
  bottom: 60px;
  left: 50%;
  transform: translate(-50%, 12px);
  z-index: 40;
  padding: var(--tcw-space-4) var(--tcw-space-5);
  background: var(--tcw-bg-elevated);
  border: 1px solid var(--tcw-border-strong);
  border-radius: var(--tcw-toast-radius);
  box-shadow: var(--tcw-menu-shadow);
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight);
  color: var(--tcw-text);
  opacity: 0;
  transition: opacity var(--tcw-dur-normal) var(--tcw-ease-out), transform var(--tcw-dur-normal) var(--tcw-ease-out);
  pointer-events: none;
  max-width: calc(100% - 32px);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: -0.005em;
}

.tcw-toast.tcw-toast-in {
  opacity: 1;
  transform: translate(-50%, 0);
}

.tcw-toast-error {
  border-color: var(--tcw-red);
  color: var(--tcw-red);
}

/* === Replay bar ===
 * A transport over the foot of the main pane: step back / play / step
 * forward, where the replay is (its date and a track with the played part
 * filled), its pace (speed, step), and the ways out (pick another bar, back
 * to now). Only --tcw-* tokens; its sizes come from the look's own ladder.
 * The widget sets where it sits (--tcw-replay-foot, --tcw-replay-plot-*)
 * from the main pane, and the tier (data-fit) from the room it has.
 */

/* Picking the replay start: the bars right of the pointer would be hidden. */
.tcw-replay-shade {
  position: absolute;
  z-index: 4;
  pointer-events: none;
  background: color-mix(in srgb, var(--tcw-bg) 62%, transparent);
  border-inline-start: 1.5px dashed var(--tcw-accent);
}

.tcw-replay-bar {
  /* Buttons are the look's controls; Play two small steps above them. */
  --tcw-replay-btn: var(--tcw-control-h);
  --tcw-replay-play: calc(var(--tcw-control-h) + 2 * var(--tcw-space-2));
  --tcw-replay-track-w: calc(var(--tcw-space-7) * 6);
  --tcw-replay-track-min: calc(var(--tcw-space-7) * 3);
  --tcw-replay-rail: var(--tcw-space-2);
  --tcw-replay-head-w: var(--tcw-space-2);
  --tcw-replay-head-h: var(--tcw-space-5);
  position: absolute;
  /* On the main pane's foot (over the volume, clear of the bottom panes), above the time axis without them. */
  bottom: calc(var(--tcw-replay-foot, 30px) + var(--tcw-space-4));
  inset-inline: var(--tcw-replay-plot-start, 0px) var(--tcw-replay-plot-end, 0px);
  /* Centred on the plot by its margins: an entrance on \`transform\` would undo a translate. */
  margin-inline: auto;
  box-sizing: border-box;
  width: max-content;
  max-width: calc(100% - var(--tcw-replay-plot-start, 0px) - var(--tcw-replay-plot-end, 0px) - 2 * var(--tcw-space-4));
  z-index: 25;
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  padding: var(--tcw-space-3);
  background: var(--tcw-bg-elevated);
  background: color-mix(in srgb, var(--tcw-bg-elevated) var(--tcw-surface-opacity, 100%), transparent);
  backdrop-filter: blur(var(--tcw-blur));
  -webkit-backdrop-filter: blur(var(--tcw-blur));
  /* The look's menu shadow carries its hairline (Print, Terminal, Capsule): no border of its own on top. */
  border-radius: var(--tcw-panel-radius);
  box-shadow: var(--tcw-menu-shadow);
  color: var(--tcw-text);
  font-size: var(--tcw-font-size-sm);
  line-height: 1.2;
  animation: tcw-sel-in var(--tcw-dur-normal) var(--tcw-ease-out);
}

.tcw-replay-group,
.tcw-replay-slot {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-2);
  min-width: 0;
}
.tcw-replay-bar [hidden] { display: none !important; }
/* The step field on a single step: nothing there, no gap for it. */
.tcw-replay-slot:empty { display: none; }

/* Hairlines between the groups where the look draws separators (Print, Terminal); a gap in the others. */
.tcw-replay-sep {
  flex: none;
  align-self: stretch;
  width: var(--tcw-sep-w);
  margin-block: var(--tcw-space-2);
  background: var(--tcw-divider);
}

/* --- Buttons --- */
.tcw-replay-btn {
  flex: none;
  display: inline-grid;
  place-items: center;
  inline-size: var(--tcw-replay-btn);
  block-size: var(--tcw-replay-btn);
  padding: 0;
  border: 0;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  cursor: pointer;
  transition:
    background-color var(--tcw-dur-fast) var(--tcw-ease),
    color var(--tcw-dur-fast) var(--tcw-ease),
    transform var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-replay-btn > svg,
.tcw-replay-text-btn svg { width: var(--tcw-icon); height: var(--tcw-icon); flex: none; }
.tcw-replay-btn:hover { background: var(--tcw-hover-bg); color: var(--tcw-text); }
.tcw-replay-btn:active { background: var(--tcw-active-bg); transform: scale(0.94); }
.tcw-replay-btn:focus-visible { outline: none; box-shadow: var(--tcw-ring); }

/* Play: the one filled control. Its focus ring stands off the fill, or it would vanish into it. */
.tcw-replay-btn.tcw-replay-play {
  inline-size: var(--tcw-replay-play);
  block-size: var(--tcw-replay-play);
  background: var(--tcw-accent);
  color: var(--tcw-accent-ink);
}
.tcw-replay-btn.tcw-replay-play:hover { background: var(--tcw-accent-hover); color: var(--tcw-accent-ink); }
.tcw-replay-btn.tcw-replay-play:focus-visible {
  box-shadow: 0 0 0 var(--tcw-space-1) var(--tcw-bg-elevated), 0 0 0 calc(2 * var(--tcw-space-1)) var(--tcw-accent-line);
}

.tcw-replay-btn:disabled,
.tcw-replay-text-btn:disabled,
.tcw-replay-scrubber:disabled,
.tcw-replay-speed:disabled { opacity: 0.4; cursor: default; transform: none; }
/* Nothing left to play: a muted fill, not a faded accent that reads as pressed. */
.tcw-replay-btn.tcw-replay-play:disabled { background: var(--tcw-active-bg); color: var(--tcw-text-muted); opacity: 1; }

/* --- Where the replay is --- */
.tcw-replay-timeline {
  flex: 1 1 auto;
  gap: var(--tcw-space-4);
}
.tcw-replay-time {
  flex: none;
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-sm);
  font-variant-numeric: tabular-nums;
  color: var(--tcw-text);
  white-space: nowrap;
}
.tcw-replay-group[aria-busy='true'] .tcw-replay-time,
.tcw-replay-group[aria-busy='true'] .tcw-replay-hint { color: var(--tcw-text-muted); }

.tcw-root input[type='range'].tcw-replay-scrubber {
  --tcw-replay-rest: var(--tcw-border-strong);
  flex: 1 1 var(--tcw-replay-track-w);
  min-inline-size: var(--tcw-replay-track-min);
  inline-size: var(--tcw-replay-track-w);
  block-size: var(--tcw-replay-btn);
  margin: 0;
  padding: 0;
  appearance: none;
  -webkit-appearance: none;
  background: transparent;
  border: 0;
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
/* Measured at its least: the bar's width with no slack in the track. */
.tcw-replay-bar[data-measure] { max-width: none; animation: none; }
.tcw-replay-bar[data-measure] input[type='range'].tcw-replay-scrubber { inline-size: var(--tcw-replay-track-min); flex: none; }
.tcw-root input[type='range'].tcw-replay-scrubber:hover { --tcw-replay-rest: var(--tcw-text-muted); }
.tcw-root input[type='range'].tcw-replay-scrubber:focus-visible { outline: none; box-shadow: var(--tcw-ring); }
/* The played part in the accent, the rest a rail; Firefox fills it itself. */
.tcw-root input[type='range'].tcw-replay-scrubber::-webkit-slider-runnable-track {
  block-size: var(--tcw-replay-rail);
  border-radius: var(--tcw-radius-xs);
  background: linear-gradient(to right, var(--tcw-accent) 0 var(--tcw-replay-done, 0%), var(--tcw-replay-rest) var(--tcw-replay-done, 0%) 100%);
}
.tcw-root input[type='range'].tcw-replay-scrubber::-moz-range-track { block-size: var(--tcw-replay-rail); border-radius: var(--tcw-radius-xs); background: var(--tcw-replay-rest); }
.tcw-root input[type='range'].tcw-replay-scrubber::-moz-range-progress { block-size: var(--tcw-replay-rail); border-radius: var(--tcw-radius-xs); background: var(--tcw-accent); }
/* A playhead, as the chart marks the replay's cut: a short upright in ink, rounded as the look rounds. */
.tcw-root input[type='range'].tcw-replay-scrubber::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  inline-size: var(--tcw-replay-head-w);
  block-size: var(--tcw-replay-head-h);
  margin-top: calc((var(--tcw-replay-rail) - var(--tcw-replay-head-h)) / 2);
  border: 0;
  border-radius: var(--tcw-radius-xs);
  background: var(--tcw-text);
  box-shadow: 0 0 0 var(--tcw-space-1) var(--tcw-bg-elevated);
  transition: transform var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-root input[type='range'].tcw-replay-scrubber:hover::-webkit-slider-thumb,
.tcw-root input[type='range'].tcw-replay-scrubber:active::-webkit-slider-thumb { transform: scaleY(1.25); }
.tcw-root input[type='range'].tcw-replay-scrubber::-moz-range-thumb {
  inline-size: var(--tcw-replay-head-w);
  block-size: var(--tcw-replay-head-h);
  border: 0;
  border-radius: var(--tcw-radius-xs);
  background: var(--tcw-text);
  box-shadow: 0 0 0 var(--tcw-space-1) var(--tcw-bg-elevated);
}

/* --- Pace: speed and step, each a labelled field --- */
.tcw-replay-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-3);
  flex: none;
}
.tcw-replay-chip-label {
  font-size: var(--tcw-font-size-xs);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  color: var(--tcw-text-muted);
  white-space: nowrap;
}
.tcw-root .tcw-replay-chip select.tcw-replay-speed {
  block-size: var(--tcw-replay-btn);
  padding-block: 0;
  padding-inline-start: var(--tcw-space-4);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-sm);
  font-variant-numeric: tabular-nums;
}

/* --- The ways out, and picking --- */
.tcw-replay-text-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-3);
  block-size: var(--tcw-replay-btn);
  padding-inline: var(--tcw-space-4);
  border: 0;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  font-weight: var(--tcw-weight);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease), transform var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-replay-text-btn:hover { background: var(--tcw-hover-bg); color: var(--tcw-text); }
.tcw-replay-text-btn:active { background: var(--tcw-active-bg); transform: scale(0.97); }
.tcw-replay-text-btn:focus-visible { outline: none; box-shadow: var(--tcw-ring); }
/* Random bar: outlined, the one thing to press while picking. */
.tcw-replay-text-btn.tcw-replay-ghost { border: var(--tcw-border-w) solid var(--tcw-border-strong); color: var(--tcw-text); }
/* The close glyph is the phone's: on wider bars the words say it. */
.tcw-replay-close-icon { display: none; }
/* At the last bar, the way back to now is the next thing to do. */
.tcw-replay-bar--ended .tcw-replay-realtime { background: var(--tcw-accent); color: var(--tcw-accent-ink); }
.tcw-replay-bar--ended .tcw-replay-realtime:hover { background: var(--tcw-accent-hover); color: var(--tcw-accent-ink); }

.tcw-replay-hint {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-3);
  padding-inline: var(--tcw-space-3);
  color: var(--tcw-text-dim);
  white-space: nowrap;
}
.tcw-replay-hint > svg { flex: none; width: var(--tcw-icon); height: var(--tcw-icon); color: var(--tcw-accent); }

/* --- Narrower: the fields lose their captions (they stay their names) --- */
.tcw-replay-bar:is([data-fit='compact'], [data-fit='stack']) .tcw-replay-chip-label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* --- A phone, or a narrow chart: two rows across the plot, where the replay is on top --- */
.tcw-replay-bar[data-fit='stack'] {
  /* Touch targets: 40 px (44 for Play) at least, as the toolbar's on a phone. */
  --tcw-replay-btn: max(40px, var(--tcw-control-h));
  --tcw-replay-play: max(44px, calc(var(--tcw-control-h) + 2 * var(--tcw-space-2)));
  inset-inline: var(--tcw-space-4);
  width: auto;
  max-width: none;
  margin-inline: 0;
  flex-wrap: wrap;
  gap: var(--tcw-space-2);
}
.tcw-replay-bar[data-fit='stack'] .tcw-replay-sep { display: none; }
.tcw-replay-bar[data-fit='stack'] .tcw-replay-timeline {
  order: -2;
  /* The first row, beside the close button; the rest wraps below. */
  flex: 1 1 calc(100% - var(--tcw-replay-btn) - 2 * var(--tcw-space-2));
  box-sizing: border-box;
  padding-inline-start: var(--tcw-space-3);
}
.tcw-replay-bar[data-fit='stack'] input[type='range'].tcw-replay-scrubber { block-size: var(--tcw-menu-item-h); min-inline-size: 0; }
/* Back to realtime closes the bar from the first row, a glyph touch users know. */
.tcw-replay-bar[data-fit='stack'] .tcw-replay-exits { display: contents; }
.tcw-replay-bar[data-fit='stack'] .tcw-replay-realtime { order: -1; inline-size: var(--tcw-replay-btn); padding: 0; justify-content: center; }
.tcw-replay-bar[data-fit='stack'] .tcw-replay-realtime .tcw-replay-text { display: none; }
.tcw-replay-bar[data-fit='stack'] .tcw-replay-close-icon { display: inline-flex; }
.tcw-replay-bar[data-fit='stack'] .tcw-replay-transport { flex: 1 0 auto; }
.tcw-replay-bar[data-fit='stack'] .tcw-replay-hint { white-space: normal; flex: 1 0 100%; padding-block: var(--tcw-space-2); }
.tcw-replay-bar[data-fit='stack'] .tcw-replay-picking { display: contents; }

/* While the bar holds the plot's foot, what lives there makes room: the toasts and the phone's drawing button. */
.tcw-root[data-tcw-replay] > .tcw-toast:not(.tcw-toast-over) {
  bottom: calc(var(--tcw-replay-lift, 0px) + var(--tcw-space-4));
}
.tcw-root[data-tcw-narrow][data-tcw-replay] > .tcw-body > .tcw-sidebar-fab {
  bottom: calc(var(--tcw-replay-lift, 0px) + var(--tcw-space-4));
}

@media (forced-colors: active) {
  .tcw-replay-bar { border: 1px solid CanvasText; }
  .tcw-replay-btn.tcw-replay-play { border: 1px solid ButtonText; }
  .tcw-root input[type='range'].tcw-replay-scrubber::-webkit-slider-runnable-track { background: GrayText; }
  .tcw-root input[type='range'].tcw-replay-scrubber::-webkit-slider-thumb { background: Highlight; }
}

@media (prefers-reduced-motion: reduce) {
  .tcw-replay-bar { animation: none; }
  .tcw-replay-btn,
  .tcw-replay-text-btn,
  .tcw-root input[type='range'].tcw-replay-scrubber::-webkit-slider-thumb { transition: none; }
}

/* === Responsive === */

@media (max-width: 768px) {
  .tcw-toolbar {
    padding: 0 4px;
    height: max(44px, var(--tcw-toolbar-h));   /* Apple HIG minimum touch target */
  }
  .tcw-toolbar-sep {
    display: none;
  }
  .tcw-btn,
  .tcw-dropdown-trigger {
    height: max(40px, var(--tcw-control-h));   /* fatter tap target */
    padding: 0 12px;
    font-size: var(--tcw-font-size);
  }
  .tcw-btn-icon {
    width: max(40px, var(--tcw-control-h));
    height: max(40px, var(--tcw-control-h));
  }
  .tcw-sidebar {
    width: max(44px, var(--tcw-sidebar-w));
  }
  .tcw-sidebar-btn {
    width: max(40px, var(--tcw-tool-size));
    height: max(40px, var(--tcw-tool-size));
  }
  .tcw-modal {
    width: 94vw;
    border-radius: var(--tcw-dialog-radius);
  }
}

/* === Mobile bottom-sheet pattern ===
 * On phones, swap floating-centered modals for full-width sheets that slide
 * up from the bottom. Bigger hit targets, no awkward off-screen clipping,
 * matches how every modern iOS/Android app handles overflow UI.
 */
@media (max-width: 640px) {
  .tcw-modal {
    top: auto;
    /* Above the on-screen keyboard (the widget sets it from visualViewport). */
    bottom: var(--tcw-keyboard-inset, 0px);
    padding-left: env(safe-area-inset-left, 0px);
    padding-right: env(safe-area-inset-right, 0px);
    left: 0;
    right: 0;
    transform: none;
    /* The border and the safe-area padding inside the screen's width. */
    box-sizing: border-box;
    width: 100vw;
    max-width: 100vw;
    /* Less the on-screen keyboard: a sheet's top never goes above the screen. */
    max-height: calc(92vh - var(--tcw-keyboard-inset, 0px));
    max-height: calc(92dvh - var(--tcw-keyboard-inset, 0px));
    border-radius: var(--tcw-dialog-radius) var(--tcw-dialog-radius) 0 0;
    border-bottom: none;
    /* Grab handle */
    padding-top: 8px;
  }

  /* Visual "grab handle" affordance — a short pill at the top of every sheet */
  .tcw-modal::before {
    content: '';
    display: block;
    width: 36px;
    height: 4px;
    border-radius: 2px;
    background: var(--tcw-border-strong);
    margin: 0 auto 8px;
    opacity: 0.7;
  }

  /* Reuse the existing modal-in animation but slide from below instead of
   * popping from center, so the entrance reads as a sheet, not a dialog. */
  @keyframes tcw-modal-in {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .tcw-modal {
    animation: tcw-modal-in var(--tcw-dur-slow) var(--tcw-ease-out);
  }

  /* Safe-area-aware footer padding for iPhone notch / home indicator */
  .tcw-modal-footer {
    padding-bottom: max(14px, env(safe-area-inset-bottom));
  }

  /* Larger tap targets inside sheets: taller, not more padding, so a tab's text stays inside its chip. */
  .tcw-modal-tab {
    min-height: 40px;
    padding-inline: 16px;
  }
  .tcw-dropdown-item {
    padding: 12px 12px;
    font-size: var(--tcw-font-size-lg);
  }
}

/* === Price alerts panel === */

.tcw-alerts-panel {
  position: absolute;
  top: var(--tcw-panel-top);
  inset-inline-end: 12px;
  z-index: 40;
  width: 300px;
  max-width: calc(100vw - 24px);
  display: flex;
  flex-direction: column;
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: var(--tcw-panel-radius);
  box-shadow: var(--tcw-menu-shadow);
  overflow: hidden;
  animation: tcw-alerts-in var(--tcw-dur, 160ms) var(--tcw-ease, ease) both;
}

@keyframes tcw-alerts-in {
  from { opacity: 0; transform: translateY(-6px) scale(0.98); }
  to { opacity: 1; transform: none; }
}

.tcw-alerts-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  font-weight: var(--tcw-weight-strong);
  font-size: var(--tcw-font-size);
  color: var(--tcw-text);
  border-bottom: 1px solid var(--tcw-border);
}

.tcw-alerts-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-alerts-close:hover {
  background: var(--tcw-bg-surface);
  color: var(--tcw-text);
}

.tcw-alerts-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 12px;
  border-bottom: 1px solid var(--tcw-border);
}

.tcw-alerts-form input,
.tcw-alerts-form select {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  height: 32px;
  padding: 0 8px;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text);
  background: var(--tcw-bg-surface);
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-radius-sm);
  outline: none;
}
.tcw-alerts-form input:focus,
.tcw-alerts-form select:focus {
  border-color: var(--tcw-accent);
  box-shadow: 0 0 0 2px var(--tcw-accent-soft);
}
.tcw-alerts-message,
.tcw-alerts-source {
  grid-column: 1 / -1;
}

.tcw-alerts-add {
  grid-column: 1 / -1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-accent-ink);
  background: var(--tcw-accent);
  border: none;
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-alerts-add:hover {
  background: var(--tcw-accent-hover);
}

.tcw-alerts-list {
  max-height: 260px;
  overflow-y: auto;
  padding: 6px;
}

.tcw-alerts-empty {
  padding: 18px 12px;
  text-align: center;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text-muted);
  line-height: 1.5;
}

.tcw-alerts-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 8px;
  border-radius: var(--tcw-radius-sm);
}
.tcw-alerts-row:hover {
  background: var(--tcw-bg-surface);
}
.tcw-alerts-triggered {
  background: var(--tcw-accent-soft);
}

.tcw-alerts-info {
  min-width: 0;
}
.tcw-alerts-row-main {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
  font-variant-numeric: tabular-nums;
}
.tcw-alerts-row-note {
  margin-top: 2px;
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tcw-alerts-badge {
  font-size: var(--tcw-font-size-xs);
  font-weight: calc(var(--tcw-weight-strong) + 100);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  padding: 2px 5px;
  border-radius: var(--tcw-tag-radius);
  color: var(--tcw-accent);
  background: var(--tcw-accent-soft);
}

.tcw-alerts-del {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-alerts-del:hover {
  background: var(--tcw-red-soft);
  color: var(--tcw-red);
}

@media (max-width: 640px) {
  .tcw-alerts-panel {
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100vw;
    max-width: 100vw;
    border-radius: var(--tcw-radius-xl) var(--tcw-radius-xl) 0 0;
  }
  .tcw-alerts-list {
    max-height: 40vh;
    max-height: 40dvh;
    padding-bottom: max(8px, env(safe-area-inset-bottom));
  }
}

/* === Data Window === */

.tcw-datawin {
  position: absolute;
  top: var(--tcw-panel-top);
  inset-inline-end: 12px;
  z-index: 38;
  width: 200px;
  display: flex;
  flex-direction: column;
  background: var(--tcw-bg-elevated);
  border: 1px solid var(--tcw-border-strong);
  border-radius: var(--tcw-panel-radius);
  box-shadow: var(--tcw-menu-shadow);
  overflow: hidden;
  animation: tcw-alerts-in var(--tcw-dur, 160ms) var(--tcw-ease, ease) both;
}
.tcw-datawin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
  border-bottom: 1px solid var(--tcw-border);
}
.tcw-datawin-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-datawin-close:hover { background: var(--tcw-bg-surface); color: var(--tcw-text); }
.tcw-datawin-body { padding: 6px 4px; max-height: 360px; overflow-y: auto; }
.tcw-datawin-empty { padding: 14px; text-align: center; font-size: var(--tcw-font-size-sm); color: var(--tcw-text-muted); }
.tcw-datawin-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 3px 8px;
  font-size: var(--tcw-font-size-sm);
}
.tcw-datawin-label { color: var(--tcw-text-muted); }
.tcw-datawin-value { color: var(--tcw-text); font-variant-numeric: tabular-nums; font-weight: var(--tcw-weight-strong); }
.tcw-datawin-value.tcw-up { color: var(--tcw-green); }
.tcw-datawin-value.tcw-down { color: var(--tcw-red); }
.tcw-datawin-sub {
  margin: 6px 8px 2px;
  font-size: var(--tcw-font-size-xs);
  font-weight: calc(var(--tcw-weight-strong) + 100);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  color: var(--tcw-text-muted);
  border-top: 1px solid var(--tcw-border);
  padding-top: 6px;
}

@media (max-width: 640px) {
  .tcw-datawin { top: auto; bottom: 0; left: 0; right: 0; width: 100vw; border-radius: var(--tcw-radius-xl) var(--tcw-radius-xl) 0 0; }
}

/* === Bracket order placement === */

.tcw-btn-long:hover { color: var(--tcw-green) !important; }
.tcw-btn-short:hover { color: var(--tcw-red) !important; }

/*
 * Placing a bracket: a strip at the foot of the chart, over its time axis
 * (30 px, the chart's TIME_AXIS_HEIGHT), clear of the tags along its top; its
 * name and Place in the side's colour. Centred by its margins, not a
 * transform: the entrance animation ends on \`transform: none\`, which left it
 * starting at the middle.
 */
.tcw-bracket-bar {
  position: absolute;
  bottom: calc(30px + var(--tcw-space-5));
  inset-inline: 0;
  margin-inline: auto;
  box-sizing: border-box;
  width: max-content;
  max-width: calc(100% - 2 * var(--tcw-space-4));
  z-index: 45;
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  padding-block: var(--tcw-space-3);
  padding-inline: var(--tcw-space-5) var(--tcw-space-3);
  background: var(--tcw-bg-elevated);
  border-radius: var(--tcw-panel-radius);
  box-shadow: var(--tcw-menu-shadow);
  animation: tcw-alerts-in var(--tcw-dur, 160ms) var(--tcw-ease, ease) both;
}
.tcw-bracket-bar[data-side='buy'] { --tcw-side: var(--tcw-green); }
.tcw-bracket-bar[data-side='sell'] { --tcw-side: var(--tcw-red); }
/* The name gives way first: in German or Russian it would push Place off a phone. */
.tcw-bracket-label {
  min-width: 0;
  overflow: hidden;
  color: var(--tcw-side, var(--tcw-text));
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight-strong);
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* The replay bar has the chart's foot while it shows: the bracket's goes to the top. */
.tcw-root[data-tcw-replay] .tcw-bracket-bar {
  top: var(--tcw-space-4);
  bottom: auto;
}
.tcw-bracket-hint {
  min-width: 0;
  overflow: hidden;
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.tcw-bracket-cancel,
.tcw-bracket-confirm {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--tcw-space-3);
  height: var(--tcw-control-h);
  padding-inline: var(--tcw-space-5);
  border-radius: var(--tcw-control-radius);
  font: inherit;
  font-size: var(--tcw-font-size);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-bracket-cancel {
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  background: transparent;
  color: var(--tcw-text);
}
.tcw-bracket-cancel:hover { background: var(--tcw-hover-bg); }
/* The ground's own colour reads on the side's: dark on the dark theme's light greens, paper on the light theme's deep ones. */
.tcw-bracket-confirm {
  border: none;
  background: var(--tcw-side, var(--tcw-accent));
  color: var(--tcw-bg);
  font-weight: var(--tcw-weight-strong);
}
.tcw-bracket-confirm:hover { background: color-mix(in srgb, var(--tcw-side, var(--tcw-accent)) 86%, var(--tcw-text)); }
.tcw-bracket-cancel:focus-visible,
.tcw-bracket-confirm:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

@media (max-width: 640px) {
  .tcw-bracket-bar {
    inset-inline: var(--tcw-space-4);
    width: auto;
    max-width: none;
  }
  .tcw-bracket-hint { display: none; }
  .tcw-bracket-label { margin-inline-end: auto; }
  .tcw-bracket-cancel,
  .tcw-bracket-confirm { height: 34px; }
}

@media (forced-colors: active) {
  .tcw-bracket-bar { border: 1px solid CanvasText; }
  .tcw-bracket-confirm { border: 1px solid ButtonText; }
  .tcw-bracket-cancel:focus-visible,
  .tcw-bracket-confirm:focus-visible { outline: 2px solid Highlight; }
}

/* === Drawing style + templates popover === */

.tcw-style-panel {
  position: absolute;
  bottom: 12px;
  inset-inline-start: var(--tcw-panel-left);
  z-index: 40;
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: var(--tcw-bg-elevated);
  border: 1px solid var(--tcw-border-strong);
  border-radius: var(--tcw-panel-radius);
  box-shadow: var(--tcw-menu-shadow);
  animation: tcw-alerts-in var(--tcw-dur, 160ms) var(--tcw-ease, ease) both;
}
.tcw-style-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
}
.tcw-style-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-style-close:hover { background: var(--tcw-bg-surface); color: var(--tcw-text); }

.tcw-style-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.tcw-style-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid var(--tcw-border-strong);
  cursor: pointer;
  padding: 0;
}
.tcw-style-swatch.tcw-on { outline: 2px solid var(--tcw-accent); outline-offset: 1px; }
.tcw-style-picker {
  width: 22px;
  height: 22px;
  padding: 0;
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-radius-sm);
  background: transparent;
  cursor: pointer;
}
.tcw-style-width, .tcw-style-dash {
  flex: 1;
  min-width: 0;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--tcw-bg-surface);
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-control-radius);
  color: var(--tcw-text-dim);
  cursor: pointer;
  font-size: var(--tcw-font-size-xs);
}
.tcw-style-width span { width: 16px; background: currentColor; border-radius: var(--tcw-radius-xs); }
.tcw-style-width.tcw-on, .tcw-style-dash.tcw-on {
  border-color: var(--tcw-accent);
  color: var(--tcw-accent);
}

.tcw-style-subhead {
  font-size: var(--tcw-font-size-xs);
  font-weight: calc(var(--tcw-weight-strong) + 100);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  color: var(--tcw-text-muted);
  margin-top: 2px;
}
.tcw-style-save { display: flex; gap: 6px; }
.tcw-style-name {
  flex: 1;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text);
  background: var(--tcw-bg-surface);
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-input-radius);
  outline: none;
}
.tcw-style-name:focus { border-color: var(--tcw-accent); }
.tcw-style-savebtn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 10px;
  height: 28px;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-accent-ink);
  background: var(--tcw-accent);
  border: none;
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-style-savebtn:hover { background: var(--tcw-accent-hover); }

.tcw-style-templates { display: flex; flex-direction: column; gap: 2px; max-height: 140px; overflow-y: auto; }
.tcw-style-empty { font-size: var(--tcw-font-size-xs); color: var(--tcw-text-muted); padding: 4px 0; }
.tcw-style-template { display: flex; align-items: center; gap: 4px; }
.tcw-style-apply {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 7px;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text);
  background: transparent;
  border: none;
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
  text-align: start;
}
.tcw-style-apply:hover { background: var(--tcw-bg-surface); }
.tcw-style-tdot { flex-shrink: 0; width: 9px; height: 9px; border-radius: 50%; }
.tcw-style-tdel {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-style-tdel:hover { background: var(--tcw-red-soft); color: var(--tcw-red); }

/* === Settings range slider === */

.tcw-settings-range {
  display: flex;
  align-items: center;
  gap: 8px;
}
.tcw-settings-range input[type='range'] {
  width: 110px;
  accent-color: var(--tcw-accent);
  cursor: pointer;
}
.tcw-settings-range-val {
  min-width: 38px;
  text-align: end;
  font-size: var(--tcw-font-size-sm);
  font-variant-numeric: tabular-nums;
  color: var(--tcw-text-dim);
}

/* === Indicator settings dialog === */

/* Narrow on a desktop; on a phone a sheet across the screen like every dialog. */
@media (min-width: 641px) {
  .tcw-modal-narrow {
    max-width: 360px;
  }
}
.tcw-indi-input {
  width: 110px;
  height: 30px;
  padding: 0 8px;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text);
  background: var(--tcw-bg-surface);
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-input-radius);
  outline: none;
  font-variant-numeric: tabular-nums;
}
.tcw-indi-input:focus {
  border-color: var(--tcw-accent);
  box-shadow: 0 0 0 2px var(--tcw-accent-soft);
}
.tcw-indi-select {
  width: 150px;
  padding-right: 4px;
  cursor: pointer;
}
/* A level: its value and a remove button. */
.tcw-indi-level {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.tcw-indi-remove {
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  padding: 0;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
}
.tcw-indi-remove:hover {
  color: var(--tcw-red);
  background: var(--tcw-hover-bg);
}
.tcw-indi-remove:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: -2px;
}
.tcw-indi-add {
  margin-top: 8px;
}
.tcw-indi-color {
  width: 36px;
  height: 28px;
  padding: 2px;
  background: var(--tcw-bg-surface);
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-radius-sm);
  cursor: pointer;
}

/* === Object tree panel === */

.tcw-tree-panel {
  position: absolute;
  top: var(--tcw-panel-top);
  inset-inline-end: 12px;
  z-index: 39;
  width: 280px;
  max-width: calc(100vw - 24px);
  display: flex;
  flex-direction: column;
  background: var(--tcw-bg-elevated);
  border: 1px solid var(--tcw-border-strong);
  border-radius: var(--tcw-panel-radius);
  box-shadow: var(--tcw-menu-shadow);
  overflow: hidden;
  animation: tcw-alerts-in var(--tcw-dur, 160ms) var(--tcw-ease, ease) both;
}

.tcw-tree-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  font-weight: var(--tcw-weight-strong);
  font-size: var(--tcw-font-size);
  color: var(--tcw-text);
  border-bottom: 1px solid var(--tcw-border);
}
.tcw-tree-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-tree-close:hover {
  background: var(--tcw-bg-surface);
  color: var(--tcw-text);
}

.tcw-tree-section {
  padding: 6px;
  border-bottom: 1px solid var(--tcw-border);
}
.tcw-tree-section:last-child {
  border-bottom: none;
}
.tcw-tree-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px 4px;
  font-size: var(--tcw-font-size-xs);
  font-weight: calc(var(--tcw-weight-strong) + 100);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  color: var(--tcw-text-muted);
}
.tcw-tree-add {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-tree-add:hover {
  background: var(--tcw-accent-soft);
  color: var(--tcw-accent);
}
.tcw-tree-dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.tcw-tree-list {
  max-height: 200px;
  overflow-y: auto;
}

.tcw-tree-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  border-radius: var(--tcw-radius-sm);
}
.tcw-tree-row:hover {
  background: var(--tcw-bg-surface);
}
.tcw-tree-hidden .tcw-tree-name {
  opacity: 0.5;
}
.tcw-tree-name {
  min-width: 0;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* A compare: its colour and symbol, then how it is compared, taking the room left before its button. */
.tcw-tree-compare {
  justify-content: flex-start;
}
.tcw-tree-compare .tcw-tree-name {
  flex: 0 1 auto;
}
.tcw-tree-compare .tcw-tree-del {
  flex: none;
  margin-inline-start: auto;
}
.tcw-tree-way {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--tcw-text-dim);
  font-size: var(--tcw-font-size-xs);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tcw-tree-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}
.tcw-tree-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  background: transparent;
  color: var(--tcw-text-muted);
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
}
.tcw-tree-btn:hover {
  background: var(--tcw-bg-elevated);
  color: var(--tcw-text);
}
.tcw-tree-btn.tcw-tree-on {
  color: var(--tcw-accent);
}
/* A drawing row's grip: dragged, it moves the drawing up or down the order. */
.tcw-tree-btn.tcw-tree-grip {
  flex: none;
  cursor: grab;
  touch-action: none;
}
.tcw-tree-row:not(:hover) .tcw-tree-grip:not(:focus-visible) {
  opacity: 0.45;
}
/* The row a dragged drawing would take the place of. */
.tcw-tree-row.tcw-tree-drop {
  box-shadow: inset 0 0 0 1px var(--tcw-accent);
}
/* A drawing's name selects it on the chart. */
.tcw-tree-name.tcw-tree-pick {
  flex: 1 1 auto;
  cursor: pointer;
}
.tcw-tree-btn.tcw-tree-del:hover {
  background: var(--tcw-red-soft);
  color: var(--tcw-red);
}
.tcw-tree-group .tcw-tree-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: var(--tcw-weight-strong);
}
.tcw-tree-group .tcw-tree-name svg {
  flex: none;
  color: var(--tcw-text-muted);
}
.tcw-tree-member {
  margin-left: 14px;
  padding-left: 10px;
  border-inline-start: 1px solid var(--tcw-border-strong);
  border-radius: 0 var(--tcw-radius-sm) var(--tcw-radius-sm) 0;
}
.tcw-tree-rename {
  flex: 1;
  min-width: 0;
  padding: 3px 6px;
  border: 1px solid var(--tcw-accent-line);
  border-radius: var(--tcw-input-radius);
  background: var(--tcw-bg-surface);
  color: var(--tcw-text);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
}
.tcw-tree-rename:focus {
  outline: none;
  box-shadow: 0 0 0 2px var(--tcw-accent-soft);
}
.tcw-tree-empty {
  padding: 8px;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text-muted);
}

@media (max-width: 640px) {
  .tcw-tree-panel {
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100vw;
    max-width: 100vw;
    border-radius: var(--tcw-radius-xl) var(--tcw-radius-xl) 0 0;
  }
  .tcw-tree-list {
    max-height: 30vh;
    max-height: 30dvh;
  }
  .tcw-tree-section:last-child {
    padding-bottom: max(6px, env(safe-area-inset-bottom));
  }
}

/* === Reduced motion === */

@media (prefers-reduced-motion: reduce) {
  .tcw-root *,
  .tcw-root *::before,
  .tcw-root *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  /* Except the loader's slow glow (opacity only): without it a long wait
     looks frozen. */
  .tcw-root .tcw-loading-candle {
    animation-duration: 2.4s !important;
    animation-iteration-count: infinite !important;
    animation-delay: var(--tcw-delay, 0ms) !important;
  }
}

/* --- Drawing settings dialog --- */
.tcw-drawing-text {
  min-height: 56px;
  resize: vertical;
  font-family: inherit;
}
/* The text a drawing writes takes the dialog's width, under its name. */
.tcw-text-row {
  flex-direction: column;
  align-items: stretch;
  gap: var(--tcw-space-3);
}
.tcw-text-row .tcw-drawing-text { box-sizing: border-box; width: 100%; }
.tcw-levels-editor { display: grid; gap: var(--tcw-space-3); }
/* Two columns of levels on a desktop, as a Fibonacci tool has a dozen. */
.tcw-levels-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--tcw-space-3) var(--tcw-space-6);
  max-height: 260px;
  overflow-y: auto;
  padding-inline-end: var(--tcw-space-1);
}
@media (max-width: 640px) {
  .tcw-levels-grid { grid-template-columns: minmax(0, 1fr); }
}
.tcw-level-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--tcw-space-3);
}
.tcw-level-row .tcw-indi-input { box-sizing: border-box; width: 100%; min-width: 0; }
.tcw-level-row input[type='checkbox'] { accent-color: var(--tcw-accent); }
.tcw-level-remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: 0;
  border-radius: var(--tcw-radius-sm, 4px);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
}
.tcw-level-remove:hover { color: var(--tcw-text); background: var(--tcw-bg-elevated); }
.tcw-level-remove:focus-visible { outline: 2px solid var(--tcw-accent); outline-offset: 1px; }
.tcw-level-add { justify-self: start; }

/* --- Context menu (right-click on a drawing) --- */
.tcw-context-menu {
  position: absolute;
  z-index: 70;
  min-width: 200px;
  /* Taller than the room (many templates, say), it scrolls. */
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--tcw-menu-pad);
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-menu-radius);
  box-shadow: var(--tcw-menu-shadow);
  /* Frosted with the other menus (\`ui.blur\` above 0): the chart under it blurred, not sharp behind its words. */
  backdrop-filter: blur(var(--tcw-blur));
  -webkit-backdrop-filter: blur(var(--tcw-blur));
}
.tcw-context-item {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  width: 100%;
  min-height: var(--tcw-menu-item-h);
  padding: var(--tcw-space-1) var(--tcw-space-4);
  border: 0;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  font-size: var(--tcw-font-size);
  text-align: start;
  cursor: pointer;
}
.tcw-context-item svg, .tcw-context-icon { flex: none; width: 14px; height: 14px; color: var(--tcw-text-muted); }
.tcw-context-item:hover, .tcw-context-item:focus-visible { background: var(--tcw-hover-bg); outline: none; }
.tcw-context-item:focus-visible { box-shadow: inset 0 0 0 1px var(--tcw-accent); }
.tcw-context-danger, .tcw-context-danger svg { color: var(--tcw-red); }
.tcw-context-sep { height: 1px; margin: var(--tcw-space-2) var(--tcw-space-4); background: var(--tcw-divider); }
.tcw-context-label { flex: 1; min-width: 0; }
/* A shortcut, a count, and the mark of a submenu, at the row's end. */
.tcw-context-key, .tcw-context-count {
  flex: none;
  margin-inline-start: var(--tcw-space-5);
  font: inherit;
  font-size: var(--tcw-font-size-xs);
  font-variant-numeric: tabular-nums;
  color: var(--tcw-text-muted);
}
.tcw-context-item svg.tcw-context-more { width: 12px; height: 12px; }
/* Right to left, a submenu opens to the left: its marks point there. */
[dir='rtl'] .tcw-context-more, [dir='rtl'] .tcw-context-back > svg { transform: scaleX(-1); }
/* No keyboard under a finger: the keys stay named to a screen reader only. */
@media (hover: none) { .tcw-context-key { display: none; } }
.tcw-context-item[aria-expanded='true'] { background: var(--tcw-hover-bg); }
/* The choice made among radios: a dot where a switch has its tick. */
.tcw-context-dot { display: grid; place-items: center; }
.tcw-context-dot::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--tcw-text); }
/* An entry that can be removed: its x on the row in hand, always on a touch screen. */
.tcw-context-row { display: flex; align-items: center; border-radius: var(--tcw-menu-item-radius); }
.tcw-context-row .tcw-context-item { flex: 1; min-width: 0; }
.tcw-context-row:hover { background: var(--tcw-hover-bg); }
.tcw-context-row:hover .tcw-context-item { background: transparent; }
.tcw-context-remove {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  margin-inline-end: var(--tcw-space-1);
  border: 0;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-context-row:hover .tcw-context-remove, .tcw-context-row:focus-within .tcw-context-remove { opacity: 1; }
.tcw-context-remove:hover { color: var(--tcw-red); background: var(--tcw-hover-bg); }
@media (hover: none) { .tcw-context-remove { opacity: 1; } }
/* --- Toolbar over a selected drawing --- */
.tcw-sel-toolbar {
  position: absolute;
  z-index: 65;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-divider);
  border-radius: var(--tcw-menu-radius);
  box-shadow: var(--tcw-menu-shadow);
  font-family: var(--tcw-font);
  white-space: nowrap;
  animation: tcw-sel-in var(--tcw-dur-fast) var(--tcw-ease-out);
}
@keyframes tcw-sel-in { from { opacity: 0; transform: translateY(3px); } }
.tcw-sel-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  padding: 0 6px;
  border: 0;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  font: inherit;
  font-size: var(--tcw-font-size-xs);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-sel-btn svg { flex: none; }
.tcw-sel-btn:hover, .tcw-sel-btn[aria-expanded="true"] { background: var(--tcw-hover-bg); color: var(--tcw-text); }
.tcw-sel-btn:focus-visible, .tcw-sel-swatch:focus-visible, .tcw-sel-option:focus-visible { outline: none; box-shadow: inset 0 0 0 1px var(--tcw-accent); }
.tcw-sel-btn.tcw-sel-on { color: var(--tcw-accent); background: var(--tcw-accent-soft); }
.tcw-sel-danger:hover { color: var(--tcw-red); background: var(--tcw-red-soft); }
.tcw-sel-color {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tcw-text) 25%, transparent);
}
/* The fill picker: a square, where the line colour is a dot. */
.tcw-sel-fill { border-radius: 3px; }
/* The text colour picker: a letter over a bar in the text's colour. */
.tcw-sel-text {
  font-weight: var(--tcw-weight-strong);
  font-size: var(--tcw-font-size-sm);
  line-height: 1;
  padding-bottom: 1px;
  border-bottom: 3px solid var(--c, currentColor);
}
.tcw-sel-width {
  display: inline-block;
  width: 16px;
  height: var(--w, 1px);
  max-height: 6px;
  border-radius: 1px;
  background: currentColor;
}
.tcw-sel-sep { flex: none; width: 1px; height: 18px; margin: 0 3px; background: var(--tcw-divider); }
.tcw-sel-pop {
  position: absolute;
  z-index: 66;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 120px;
  padding: 4px;
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-divider);
  border-radius: var(--tcw-menu-radius);
  box-shadow: var(--tcw-menu-shadow);
  font-family: var(--tcw-font);
}
.tcw-sel-pop--color {
  display: grid;
  grid-template-columns: repeat(4, 24px);
  gap: 6px;
  min-width: 0;
  padding: 8px;
}
.tcw-sel-swatch {
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tcw-text) 20%, transparent);
  cursor: pointer;
  transition: transform var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-sel-swatch:hover { transform: scale(1.1); }
.tcw-sel-swatch.tcw-sel-on { box-shadow: 0 0 0 2px var(--tcw-bg-elevated), 0 0 0 4px var(--tcw-accent); }
.tcw-sel-option {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: var(--tcw-menu-item-h);
  padding: 4px 10px;
  border: 0;
  border-radius: var(--tcw-radius-sm);
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
  text-align: start;
  cursor: pointer;
}
.tcw-sel-option:hover { background: var(--tcw-bg-surface); }
.tcw-sel-option.tcw-sel-on { color: var(--tcw-accent); }
@media (prefers-reduced-motion: reduce) {
  .tcw-sel-toolbar { animation: none; }
  .tcw-sel-swatch { transition: none; }
}

/* --- The account: a panel under the chart; its head the tabs, the totals, a new order and its close. --- */
.tcw-account-dock {
  flex: none;
}
.tcw-account {
  display: flex;
  flex-direction: column;
  /* 233, on the widget's φ ladder. */
  height: 233px;
  border-top: var(--tcw-border-w) solid var(--tcw-border);
  background: var(--tcw-bg-surface);
}
.tcw-account-head {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  min-height: calc(var(--tcw-space-6) + var(--tcw-space-5));
  padding-inline: var(--tcw-space-4) var(--tcw-space-3);
  border-bottom: 1px solid var(--tcw-divider);
}
.tcw-account-tabs {
  display: flex;
  gap: var(--tcw-space-1);
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.tcw-account-tab {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-3);
  height: var(--tcw-tab-h);
  padding: var(--tcw-tab-pad);
  border: 0;
  border-radius: var(--tcw-tab-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
  white-space: nowrap;
  cursor: pointer;
}
.tcw-account-tab:hover { color: var(--tcw-text); background: var(--tcw-tab-hover); }
.tcw-account-tab[aria-selected='true'] {
  color: var(--tcw-tab-on-fg);
  background: var(--tcw-tab-on-bg);
  font-weight: var(--tcw-weight-strong);
  box-shadow: inset 0 calc(-1 * var(--tcw-tab-line)) 0 var(--tcw-accent);
}
/* A tab's count: a figure in a soft pill. */
.tcw-account-count {
  min-width: 1.6em;
  padding-inline: var(--tcw-space-2);
  border-radius: 999px;
  background: var(--tcw-hover-bg);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-xs);
  font-variant-numeric: tabular-nums;
  text-align: center;
}
/* The open and realised P&L, on every tab, in the mono figures. Short of room, they keep their start: the open P&L's words stay whole. */
.tcw-account-totals {
  display: flex;
  flex: 1;
  justify-content: flex-end;
  justify-content: safe flex-end;
  gap: var(--tcw-space-5);
  min-width: 0;
  overflow: hidden;
  color: var(--tcw-text-dim);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-sm);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.tcw-account-new {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--tcw-space-3);
  height: var(--tcw-control-h);
  padding-inline: var(--tcw-space-4);
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
  cursor: pointer;
}
.tcw-account-new:hover { background: var(--tcw-hover-bg); }
.tcw-account-tab:focus-visible,
.tcw-account-new:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}
.tcw-account-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
}
/* The rows: headings in the label case, figures set right in the mono type. */
.tcw-account-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--tcw-font-size-sm);
}
.tcw-account-table th {
  position: sticky;
  top: 0;
  z-index: 1;
  height: var(--tcw-control-h);
  padding-inline: var(--tcw-space-4);
  border-bottom: 1px solid var(--tcw-divider);
  background: var(--tcw-bg-surface);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-align: start;
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  white-space: nowrap;
}
.tcw-account-table td {
  height: calc(var(--tcw-control-h) + var(--tcw-space-2));
  padding-inline: var(--tcw-space-4);
  border-bottom: 1px solid var(--tcw-divider);
  color: var(--tcw-text);
  white-space: nowrap;
}
.tcw-account-table :is(th, td).tcw-num {
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
  text-align: end;
}
.tcw-account-table tbody tr:hover td { background: var(--tcw-hover-bg); }
.tcw-account-side { font-weight: var(--tcw-weight-strong); }
.tcw-account-buy, .tcw-account-up { color: var(--tcw-green); }
.tcw-account-sell, .tcw-account-down { color: var(--tcw-red); }
.tcw-account-actions { display: flex; justify-content: flex-end; gap: var(--tcw-space-1); }
.tcw-account-empty {
  margin: 0;
  padding: var(--tcw-space-6);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
  text-align: center;
}

/*
 * A narrow widget (a phone, a narrow column): the totals go under the tabs,
 * and each row is a card of named figures. The headings stay for a screen
 * reader, unseen: the cells name themselves on screen. The panel is a step
 * of phi taller (377) for two cards and more, at most 45% of a phone's screen.
 */
.tcw-root[data-tcw-narrow] .tcw-account {
  height: 377px;
  max-height: 45vh;
  max-height: 45dvh;
}
.tcw-root[data-tcw-narrow] .tcw-account-head { flex-wrap: wrap; padding-block: var(--tcw-space-2); }
/* The tabs give way (they scroll): New order and the close keep the first line. */
.tcw-root[data-tcw-narrow] .tcw-account-tabs { flex: 1 1 0; }
.tcw-root[data-tcw-narrow] .tcw-account-totals { order: 3; flex-basis: 100%; justify-content: flex-start; padding-inline: var(--tcw-space-3); }
.tcw-root[data-tcw-narrow] .tcw-account-table thead {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.tcw-root[data-tcw-narrow] .tcw-account-table,
.tcw-root[data-tcw-narrow] .tcw-account-table tbody { display: block; }
.tcw-root[data-tcw-narrow] .tcw-account-table tbody tr {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--tcw-space-2) var(--tcw-space-5);
  padding: var(--tcw-space-4);
  border-bottom: 1px solid var(--tcw-divider);
}
.tcw-root[data-tcw-narrow] .tcw-account-table td {
  display: flex;
  justify-content: space-between;
  gap: var(--tcw-space-3);
  height: auto;
  padding: 0;
  border: 0;
}
.tcw-root[data-tcw-narrow] .tcw-account-table td::before {
  content: attr(data-label);
  color: var(--tcw-text-muted);
  font-family: var(--tcw-font);
  font-size: var(--tcw-font-size-xs);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}
.tcw-root[data-tcw-narrow] .tcw-account-table td:first-child,
.tcw-root[data-tcw-narrow] .tcw-account-table td[data-label=''] { grid-column: 1 / -1; }
.tcw-root[data-tcw-narrow] .tcw-account-table td[data-label='']::before { content: none; }
.tcw-root[data-tcw-narrow] .tcw-account-table td[data-label=''] .tcw-account-actions { width: 100%; }
.tcw-root[data-tcw-narrow] .tcw-account-table .tcw-tree-btn { width: 34px; height: 34px; }

@media (forced-colors: active) {
  .tcw-account-tab[aria-selected='true'] { outline: 2px solid Highlight; }
  .tcw-account-tab:focus-visible,
  .tcw-account-new:focus-visible { outline: 2px solid Highlight; }
}

/* --- Named layouts --- */
.tcw-layouts-btn { max-width: 190px; }
.tcw-layouts-label {
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.tcw-layouts-dirty {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--tcw-accent);
}
.tcw-name-field { display: flex; flex-direction: column; gap: 6px; font-size: var(--tcw-font-size-sm); color: var(--tcw-text-dim); }
.tcw-name-field .tcw-indi-input { width: 100%; height: 34px; font-size: var(--tcw-font-size); }

/* --- Chart grid --- */
.tcw-grid { background: var(--tcw-bg); }
.tcw-grid-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: calc(var(--tcw-control-h) + 8px);
  padding: 0 8px;
  border-bottom: 1px solid var(--tcw-border);
  background: var(--tcw-bg-surface);
  overflow-x: auto;
  scrollbar-width: none;
}
.tcw-grid-bar::-webkit-scrollbar { display: none; }
.tcw-grid-group { display: flex; align-items: center; gap: 2px; flex: none; }
.tcw-grid-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 4px;
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  letter-spacing: var(--tcw-label-tracking);
  text-transform: var(--tcw-label-case);
  color: var(--tcw-text-muted);
}
.tcw-grid-sync[aria-pressed="true"] { color: var(--tcw-accent); }
.tcw-grid-cells {
  flex: 1;
  min-height: 0;
  display: grid;
  gap: 1px;
  background: var(--tcw-border);
}
.tcw-grid-cell {
  position: relative;
  min-width: 0;
  min-height: 0;
  background: var(--tcw-bg);
}
.tcw-grid-cell-active::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--tcw-accent);
  pointer-events: none;
  z-index: 5;
}
/* The arrangement button: the one in use, and the picker it opens. */
.tcw-grid-layout-btn {
  gap: var(--tcw-space-2);
  padding: 0 var(--tcw-space-3);
}
.tcw-grid-layout-btn > svg:first-child { color: var(--tcw-text); }
.tcw-grid-layout-btn[aria-expanded='true'] { background: var(--tcw-hover-bg); color: var(--tcw-text); }
/* A row for each chart count: the count, then its arrangements. */
.tcw-grid-picker { min-width: 0; }
.tcw-grid-picker-group {
  display: flex;
  align-items: flex-start;
  gap: var(--tcw-space-3);
  padding: 1px var(--tcw-space-2);
}
.tcw-grid-picker-group + .tcw-grid-picker-group { border-top: 1px solid var(--tcw-divider); }
.tcw-grid-picker-count {
  flex: none;
  min-width: 1.5em;
  line-height: var(--tcw-control-h);
  text-align: end;
  font-size: var(--tcw-font-size-xs);
  font-variant-numeric: tabular-nums;
  color: var(--tcw-text-muted);
}
.tcw-grid-picker-row { display: flex; flex-wrap: wrap; gap: 2px; }
.tcw-grid-picker-item[aria-checked='true'] {
  background: var(--tcw-on-icon-bg);
  color: var(--tcw-on-icon-fg);
  box-shadow: var(--tcw-on-icon-ring);
}

/* --- Host toolbar buttons --- */
.tcw-toolbar-host { display: inline-flex; align-items: center; gap: 2px; }
.tcw-toolbar-host:empty { display: none; }
.tcw-host-btn { display: inline-flex; align-items: center; gap: 4px; }

/* --- Host sidebar buttons, status bar items, and the layer over the chart --- */
.tcw-sidebar-host { display: flex; flex-direction: column; align-items: center; }
.tcw-sidebar-host:empty { display: none; }
/* Your items keep their width (the range presets fold for them), and on the left a gap
   before the right group, whose auto margin closes up when the bar is full. */
.tcw-status-host { display: flex; align-items: center; gap: 10px; flex: none; }
.tcw-statusbar > .tcw-status-host { margin-inline-end: var(--tcw-space-5); }
.tcw-status-host:empty { display: none; }
.tcw-status-host-item { white-space: nowrap; }
.tcw-status-host-btn {
  margin: -4px -6px;
  padding: 4px 6px;
  font: inherit;
  color: inherit;
  background: transparent;
  border: none;
  border-radius: var(--tcw-control-radius);
  cursor: pointer;
  transition: color var(--tcw-dur-fast) var(--tcw-ease), background var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-status-host-btn:hover { color: var(--tcw-text); background: var(--tcw-hover-bg); }
.tcw-status-host-btn:focus-visible { outline: 2px solid var(--tcw-accent); outline-offset: -2px; }
/* Over the plot and under the widget's own overlays; the pointer reaches the chart unless an element of yours takes it. */
.tcw-host-layer { position: absolute; inset: 0; z-index: 2; pointer-events: none; }

/* --- Pane buttons (move, fold, maximise) --- */
.tcw-pane-controls {
  position: absolute;
  z-index: 4;
  display: flex;
  gap: 1px;
  transform: translateX(-100%);
  padding: 1px;
  border-radius: var(--tcw-radius-sm);
  background: color-mix(in srgb, var(--tcw-bg) 80%, transparent);
  opacity: 0.55;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-pane-controls:hover,
.tcw-pane-controls:focus-within { opacity: 1; }
.tcw-pane-btn {
  display: inline-grid;
  place-items: center;
  width: 18px;
  height: 16px;
  padding: 0;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
}
.tcw-pane-btn:hover { color: var(--tcw-text); background: var(--tcw-hover-bg); }
.tcw-pane-btn:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--tcw-accent-soft); }

/* --- Typed interval --- */
.tcw-interval-input {
  position: absolute;
  z-index: 20;
  left: 50%;
  top: 40%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-radius-lg, 10px);
  background: var(--tcw-bg-elevated);
  box-shadow: var(--tcw-menu-shadow);
}
.tcw-interval-field {
  width: 150px;
  height: 36px;
  padding: 0 10px;
  font: inherit;
  font-size: var(--tcw-font-size-xl);
  font-weight: var(--tcw-weight-strong);
  font-variant-numeric: tabular-nums;
  color: var(--tcw-text);
  background: var(--tcw-bg-surface);
  border: 1px solid var(--tcw-accent);
  border-radius: var(--tcw-input-radius);
  outline: none;
}
.tcw-interval-field[aria-invalid] { border-color: var(--tcw-red); }
.tcw-interval-hint { font-size: var(--tcw-font-size-xs); color: var(--tcw-text-muted); max-width: 170px; }

/* --- Alerts: lines, moves, bar close, expiry --- */
.tcw-alerts-source { grid-column: auto; }
.tcw-alerts-row-fields {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.tcw-alerts-row-fields[hidden] { display: none; }
.tcw-alerts-row-fields > input[hidden] { display: none; }
.tcw-alerts-row-fields:has(> input[hidden]) { grid-template-columns: 1fr; }
.tcw-alerts-options { align-items: center; }
.tcw-alerts-form .tcw-alerts-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text-dim);
}
.tcw-alerts-form .tcw-alerts-check input { width: auto; height: auto; }
.tcw-alerts-form input[aria-invalid="true"] { border-color: var(--tcw-red); }
.tcw-alerts-row-meta { margin-top: 2px; font-size: var(--tcw-font-size-xs); color: var(--tcw-text-muted); }
.tcw-alerts-expired { opacity: 0.6; }

/* --- Signal marker note --- */
.tcw-marker-tip {
  position: absolute;
  z-index: 12;
  pointer-events: none;
  padding: 6px 8px;
  border: 1px solid var(--tcw-border);
  border-radius: var(--tcw-tooltip-radius);
  background: var(--tcw-tooltip-bg);
  color: var(--tcw-tooltip-fg);
  font-size: var(--tcw-font-size-xs);
  line-height: 1.45;
  font-variant-numeric: tabular-nums;
  box-shadow: var(--tcw-menu-shadow);
  max-width: 240px;
}
.tcw-marker-tip strong { display: block; font-size: var(--tcw-font-size-sm); }

/* === Navigation over the chart ===
 * Centred on the plot's bottom edge, shown while a mouse is over the chart. */
.tcw-nav {
  position: absolute;
  z-index: 15;
  display: flex;
  gap: 2px;
  padding: 3px;
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: calc(var(--tcw-control-radius) + 3px);
  background: var(--tcw-bg-elevated);
  box-shadow: var(--tcw-menu-shadow);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, calc(-100% - 12px));
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-nav.tcw-nav-shown {
  opacity: 1;
  pointer-events: auto;
}
.tcw-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h);
  height: var(--tcw-control-h);
  border: 0;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  cursor: pointer;
  touch-action: none;
}
.tcw-nav-btn:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}
.tcw-nav-btn:active {
  background: var(--tcw-active-bg);
}
.tcw-nav-btn:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}
.tcw-nav-btn svg {
  width: var(--tcw-icon);
  height: var(--tcw-icon);
}
@media (hover: none) {
  .tcw-nav { display: none; }
}

/* === Symbol info ===
 * Top left, beside the drawing tools: the panels on the right stay clear. */
.tcw-syminfo {
  position: absolute;
  top: var(--tcw-panel-top);
  inset-inline-start: var(--tcw-panel-left);
  z-index: 38;
  width: 288px;
  max-height: calc(100% - var(--tcw-panel-top) - 12px);
  display: flex;
  flex-direction: column;
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: var(--tcw-panel-radius);
  box-shadow: var(--tcw-menu-shadow);
  overflow: hidden;
  animation: tcw-alerts-in var(--tcw-dur, 160ms) var(--tcw-ease, ease) both;
}
.tcw-syminfo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
  border-bottom: 1px solid var(--tcw-border);
}
.tcw-syminfo-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
}
.tcw-syminfo-close:hover { background: var(--tcw-bg-surface); color: var(--tcw-text); }
.tcw-syminfo-body,
.tcw-syminfo-news {
  padding: 12px 14px;
  overflow-y: auto;
}
.tcw-syminfo-body {
  display: grid;
  gap: 10px;
}
.tcw-syminfo-symbol {
  font-size: var(--tcw-font-size-lg);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
}
.tcw-syminfo-desc {
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text-dim);
}
.tcw-syminfo-meta {
  margin-top: 2px;
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
}
.tcw-syminfo-quote {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
}
.tcw-syminfo-price {
  font-size: var(--tcw-font-size-display);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text);
}
.tcw-syminfo-change { font-size: var(--tcw-font-size-sm); }
.tcw-syminfo-change.tcw-up { color: var(--tcw-green); }
.tcw-syminfo-change.tcw-down { color: var(--tcw-red); }
.tcw-syminfo-status {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: var(--tcw-font-size-sm);
  color: var(--tcw-text-dim);
}
.tcw-syminfo-status::before,
.tcw-status-market::before {
  content: '';
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tcw-text-muted);
}
.tcw-syminfo-status[data-state='open']::before,
.tcw-syminfo-status[data-state='always']::before,
.tcw-status-market[data-state='open']::before {
  background: var(--tcw-green);
}
.tcw-syminfo-stats {
  display: grid;
  gap: 4px;
  margin: 0;
  padding-top: 10px;
  border-top: 1px solid var(--tcw-divider);
}
.tcw-syminfo-stat {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: var(--tcw-font-size-sm);
}
.tcw-syminfo-stat dt { color: var(--tcw-text-muted); }
.tcw-syminfo-stat dd {
  margin: 0;
  color: var(--tcw-text);
  text-align: end;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.tcw-syminfo-news {
  border-top: 1px solid var(--tcw-divider);
}
.tcw-syminfo-news-title {
  margin-bottom: 8px;
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text-muted);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}
.tcw-syminfo-news-list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.tcw-syminfo-news-item {
  font-size: var(--tcw-font-size-sm);
  line-height: 1.4;
  color: var(--tcw-text);
}
.tcw-syminfo-news-item a {
  color: var(--tcw-text);
  text-decoration: none;
}
.tcw-syminfo-news-item a:hover { color: var(--tcw-accent); text-decoration: underline; }
.tcw-syminfo-news-item a:focus-visible { outline: none; box-shadow: var(--tcw-ring); border-radius: var(--tcw-radius-xs); }
.tcw-syminfo-news-meta,
.tcw-syminfo-news-note {
  margin-top: 2px;
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
}

/* Numbers keep their sign on the left, and mixed text its own order, in a right-to-left widget too. */
.tcw-watchlist-price,
.tcw-watchlist-move,
.tcw-watchlist-change,
.tcw-syminfo-price,
.tcw-syminfo-change {
  unicode-bidi: isolate;
  direction: ltr;
}
.tcw-syminfo-desc,
.tcw-syminfo-meta,
.tcw-syminfo-status,
.tcw-syminfo-stat dd,
.tcw-syminfo-news-meta {
  unicode-bidi: plaintext;
}

/* The market's status in the status bar. */
.tcw-status-market {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--tcw-text-muted);
}

@media (max-width: 640px) {
  .tcw-syminfo {
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100vw;
    max-height: 70%;
    border-radius: var(--tcw-dialog-radius) var(--tcw-dialog-radius) 0 0;
  }
}

/* === The look: how chosen controls show, floating bars, segmented intervals ===
 * Each switch sets variables on its own root, which its parts read: a grid's
 * look never reaches into a chart that has one of its own. */

/* The icons' lines (\`ui.iconStroke\`): one width at every icon size, on the widget and in its
 * portal, when the look sets one; otherwise as the icon set draws them. */
[data-tcw-icon-stroke='set'] .tc-icon {
  stroke-width: var(--tcw-icon-stroke);
}
[data-tcw-icon-stroke='set'] .tc-icon > * {
  vector-effect: non-scaling-stroke;
}
/* Its filled dots (a drawing tool's anchors) were sized for the drawn line: smaller with the fine
   one, so they don't outweigh it. */
[data-tcw-icon-stroke='set'] .tc-icon > circle[stroke='none'] {
  transform-box: fill-box;
  transform-origin: center;
  transform: scale(0.7);
}
/* A small icon (the legend's, a pin, 10 to 13 px) at most 1 px, so it isn't heavier than the
   rest: drawn as it is, its line was under 1 px. */
[data-tcw-icon-stroke='set'] .tc-icon:is([width='10'], [width='11'], [width='12'], [width='13']) {
  stroke-width: min(var(--tcw-icon-stroke), 1px);
}

/* A chosen button (\`ui.active\`): a tinted fill (default), a solid pill, or an underline.
 * Dialog tabs are chips, or underlined in the underline look. Panels sit below the
 * toolbar and beside the drawing tools. */
.tcw-root {
  --tcw-on-bg: var(--tcw-accent-soft);
  --tcw-on-fg: var(--tcw-accent);
  --tcw-on-ring: none;
  --tcw-on-icon-bg: var(--tcw-accent-soft);
  --tcw-on-icon-fg: var(--tcw-accent);
  --tcw-on-icon-ring: none;
  --tcw-tabs-pad-block: var(--tcw-space-4);
  --tcw-tab-h: var(--tcw-control-h);
  --tcw-tab-pad: 0 var(--tcw-space-5);
  --tcw-tab-line: 0px;
  --tcw-tab-radius: var(--tcw-control-radius);
  --tcw-tab-hover: var(--tcw-hover-bg);
  --tcw-tab-on-bg: var(--tcw-on-bg);
  --tcw-tab-on-fg: var(--tcw-on-fg);
  /* A menu's rows sit inside its padding with corners that follow its own: the menu's
   * corner less the padding between, so the two curves run parallel (Print: 5 - 3 = 2). */
  --tcw-menu-pad: var(--tcw-space-2);
  --tcw-menu-item-radius: max(0px, calc(var(--tcw-menu-radius) - var(--tcw-menu-pad)));
  --tcw-panel-top: calc(var(--tcw-toolbar-h) + var(--tcw-space-3));
  --tcw-panel-left: calc(var(--tcw-sidebar-w) + var(--tcw-space-5));
}
.tcw-root[data-tcw-active='solid'] {
  --tcw-on-bg: var(--tcw-text);
  --tcw-on-fg: var(--tcw-bg);
  --tcw-on-icon-bg: var(--tcw-text);
  --tcw-on-icon-fg: var(--tcw-bg);
}
/* Print picks a tool in ink blue on a tint: a solid square would outweigh the chart beside it. */
.tcw-root[data-tcw-ui='print'][data-tcw-active='solid'] {
  --tcw-on-icon-bg: var(--tcw-accent-soft);
  --tcw-on-icon-fg: var(--tcw-accent);
}
.tcw-root[data-tcw-active='underline'] {
  --tcw-on-bg: var(--tcw-active-bg);
  --tcw-on-fg: var(--tcw-text);
  --tcw-on-ring: inset 0 -2px 0 var(--tcw-accent);
  --tcw-on-icon-bg: var(--tcw-active-bg);
  --tcw-on-icon-fg: var(--tcw-accent);
  --tcw-on-icon-ring: inset 2px 0 0 var(--tcw-accent);
  --tcw-tabs-pad-block: 0px;
  --tcw-tab-h: auto;
  --tcw-tab-pad: 11px 14px;
  --tcw-tab-line: 2px;
  --tcw-tab-radius: 0px;
  --tcw-tab-hover: transparent;
  --tcw-tab-on-bg: transparent;
  --tcw-tab-on-fg: var(--tcw-accent);
}
.tcw-root[data-tcw-toolbar='floating'] {
  --tcw-panel-top: calc(var(--tcw-toolbar-h) + 2 * var(--tcw-border-w) + 14px);
}
.tcw-root[data-tcw-sidebar='floating'] {
  --tcw-panel-left: calc(var(--tcw-sidebar-w) + 2 * var(--tcw-border-w) + 22px);
}

/* The toolbar as an island (\`ui.toolbar: 'floating'\`). */
.tcw-root[data-tcw-toolbar='floating'] > .tcw-toolbar {
  margin: 8px 10px 0;
  padding-inline: calc(min(var(--tcw-toolbar-radius), var(--tcw-toolbar-h) / 2) / 2 + 8px);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-toolbar-radius);
  background: var(--tcw-bg-elevated);
  box-shadow: var(--tcw-menu-shadow);
}

/* The drawing tools as an island (\`ui.sidebar: 'floating'\`). */
.tcw-root[data-tcw-sidebar='floating'] > .tcw-body > .tcw-sidebar {
  align-self: flex-start;
  max-height: calc(100% - 20px);
  margin: 10px 6px 10px 10px;
  padding-block: calc(min(var(--tcw-sidebar-radius), var(--tcw-sidebar-w) / 2) / 2 + 6px);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-sidebar-radius);
  background: var(--tcw-bg-elevated);
  box-shadow: var(--tcw-menu-shadow);
}

/* Frosted menus (\`ui.blur\` above 0): the chart shows through, blurred. */
@supports (background: color-mix(in srgb, red 50%, transparent)) {
  .tcw-dropdown,
  .tcw-flyout,
  .tcw-context-menu {
    background: color-mix(in srgb, var(--tcw-bg-elevated) var(--tcw-surface-opacity), transparent);
  }
}

/* The interval buttons in one track (\`ui.intervals: 'segmented'\`). */
.tcw-root[data-tcw-intervals='segmented'] > .tcw-toolbar > .tcw-tf-group {
  gap: 2px;
  margin: 0 4px;
  padding: 3px;
  border-radius: calc(var(--tcw-control-radius) + 3px);
  background: var(--tcw-hover-bg);
}
.tcw-root[data-tcw-intervals='segmented'] > .tcw-toolbar > .tcw-tf-group .tcw-btn {
  height: calc(var(--tcw-control-h) - 6px);
  padding: 0 9px;
}

/* Phones: the variants keep comfortable tap targets and room for the bar. */
@media (max-width: 768px) {
  .tcw-root[data-tcw-intervals='segmented'] > .tcw-toolbar > .tcw-tf-group .tcw-btn {
    height: max(34px, calc(var(--tcw-control-h) - 6px));
    padding: 0 10px;
  }
  .tcw-root[data-tcw-toolbar='floating'] > .tcw-toolbar {
    margin: 6px 6px 0;
    padding-inline: 4px;
  }
  .tcw-root[data-tcw-sidebar='floating'] > .tcw-body > .tcw-sidebar {
    margin: 6px 4px 6px 6px;
  }
}

/* --- Phones and tablets --- */

/* Taps without the grey flash or the double-tap zoom's wait. The chart area
   sets its own touch-action for its gestures. */
.tcw-root {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

/* iOS zooms the page into an input under 16 px when it takes focus. */
@media (pointer: coarse) {
  .tcw-root input:not([type='color']):not([type='range']):not([type='checkbox']):not([type='radio']),
  .tcw-root select,
  .tcw-root textarea {
    font-size: max(16px, 1em);
  }
}

/* Sheets and lists scroll on their own, without dragging the page behind them. */
.tcw-modal {
  overscroll-behavior: contain;
}

/* === The bars' newer parts ===
 * Interval sections and the chart type's icon, the Trade menu's button, undo
 * and redo off while idle, the tool menus' shortcuts and stars, the status
 * bar's clock and scale switches, and the grip of the selection toolbar. */

/* The interval menu: each unit under its heading, a hairline between them. */
.tcw-tf-section + .tcw-tf-section {
  margin-top: var(--tcw-space-2);
  padding-top: var(--tcw-space-1);
  border-top: 1px solid var(--tcw-divider);
}

/* The chart type: its icon alone, square. */
.tcw-dropdown-trigger[data-role='charttype'] {
  justify-content: center;
  width: var(--tcw-control-h);
  padding: 0;
}
.tcw-dropdown-trigger[data-role='charttype'] svg {
  width: var(--tcw-icon);
  height: var(--tcw-icon);
}

/* Undo and redo with nothing to do: there, quiet, not pressable. */
.tcw-btn-icon:disabled {
  opacity: 0.35;
  cursor: default;
  background: transparent;
  color: var(--tcw-text-muted);
}

/* A tool menu's row: the tool, its shortcut, and a star beside it. */
.tcw-flyout-row {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-1);
}
.tcw-flyout-row > .tcw-flyout-item {
  flex: 1;
  min-width: 0;
}
.tcw-flyout-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tcw-flyout-key {
  flex: none;
  margin-inline-start: var(--tcw-space-5);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-xs);
  color: var(--tcw-text-muted);
}
.tcw-flyout-pin {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}
/* Shown on the row in hand; always for a pinned tool, filled in ink blue; always on a touch screen. */
.tcw-flyout-row:hover .tcw-flyout-pin,
.tcw-flyout-row:focus-within .tcw-flyout-pin,
.tcw-flyout-pin[aria-pressed='true'],
.tcw-root[data-tcw-narrow] .tcw-flyout-pin {
  opacity: 1;
}
@media (hover: none) {
  .tcw-flyout-pin {
    opacity: 1;
  }
}
.tcw-flyout-pin:hover {
  color: var(--tcw-text);
  background: var(--tcw-hover-bg);
}
.tcw-flyout-pin[aria-pressed='true'] {
  color: var(--tcw-accent);
}
.tcw-flyout-pin[aria-pressed='true'] svg path {
  fill: currentColor;
}

/* The clock: the time in figures, the zone beside it; it opens the zones. */
.tcw-status-clock,
.tcw-status-scale-btn {
  height: var(--tcw-control-h-sm);
  padding: 0 var(--tcw-space-3);
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  cursor: pointer;
  transition: color var(--tcw-dur-fast) var(--tcw-ease), background var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-status-clock {
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
}
.tcw-status-clock:hover,
.tcw-status-scale-btn:hover {
  color: var(--tcw-text);
  background: var(--tcw-hover-bg);
}
.tcw-status-clock:focus-visible,
.tcw-status-scale-btn:focus-visible {
  outline: 2px solid var(--tcw-accent);
  outline-offset: -2px;
}

/* The scale switches: %, log, auto, in ink blue while on. */
.tcw-status-scale {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-1);
  padding-inline-start: var(--tcw-space-3);
  border-inline-start: var(--tcw-sep-w) solid var(--tcw-border);
}
.tcw-status-scale-btn[aria-pressed='true'] {
  color: var(--tcw-accent);
  font-weight: var(--tcw-weight-strong);
}

/* A narrow widget keeps the range presets and the clock: the scale switches (also in the
   settings and the scale's menu) give them the room, and the connection's word is left to
   screen readers beside its dot. */
.tcw-root[data-tcw-narrow] .tcw-status-scale {
  display: none;
}
/* The market's status in a word ("Closed"), when even with everything folded under "more"
   the bar has no room: the full words are left to screen readers and the tooltip. */
.tcw-status-market-short {
  display: none;
}
.tcw-statusbar--short-market .tcw-status-market-short {
  display: inline;
}
.tcw-root[data-tcw-narrow] .tcw-status-indicator > span:not(.tcw-status-dot),
.tcw-statusbar--short-market .tcw-status-market-text {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* The selection toolbar's grip: dots to take it by. */
.tcw-sel-grip {
  flex: none;
  width: var(--tcw-space-4);
  height: var(--tcw-control-h-sm);
  margin-inline: var(--tcw-space-1) var(--tcw-space-2);
  background-image: radial-gradient(circle, var(--tcw-text-muted) 1px, transparent 1.4px);
  background-size: 4px 4px;
  background-position: center;
  opacity: 0.7;
  cursor: grab;
  touch-action: none;
}
.tcw-sel-grip:active {
  cursor: grabbing;
}

/* --- A narrow widget (a phone, or a narrow column): data-tcw-narrow ---
   Set from the widget's own width, below 641px. The toolbar keeps the
   chart's own controls (symbol, interval, type, indicators) and puts the
   rest under "more"; the drawing tools wait behind a button over the chart;
   a grid shows one chart at a time, picked by its tab. */

.tcw-toolbar-more,
.tcw-sidebar-fab,
.tcw-tf-current,
.tcw-grid-tabs {
  display: none;
}

/* The toolbar fits itself too (on a tablet, a window half a screen wide):
   the right-hand buttons that don't fit fold under "more" (\`--collapsed\`
   shows it), a host's left-hand ones last, and \`--icons\` drops the menus'
   labels and the interval buttons. Narrow folds them all. */
.tcw-toolbar [data-tcw-folded],
.tcw-root[data-tcw-narrow] > .tcw-toolbar .tcw-toolbar-overflow {
  display: none;
}
.tcw-toolbar--collapsed > .tcw-toolbar-more,
.tcw-root[data-tcw-narrow] > .tcw-toolbar > .tcw-toolbar-more {
  display: inline-flex;
  margin-inline-start: auto;
}
.tcw-toolbar--icons.tcw-toolbar--tf-menu > .tcw-tf-group,
.tcw-root[data-tcw-narrow] > .tcw-toolbar.tcw-toolbar--tf-menu > .tcw-tf-group {
  display: none;
}
.tcw-toolbar--icons .tcw-tf-more,
.tcw-root[data-tcw-narrow] > .tcw-toolbar .tcw-tf-more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 10px;
}
.tcw-toolbar--icons .tcw-tf-current,
.tcw-root[data-tcw-narrow] > .tcw-toolbar .tcw-tf-current {
  display: inline;
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-accent);
}
.tcw-toolbar--icons .tcw-trigger-label,
.tcw-root[data-tcw-narrow] > .tcw-toolbar .tcw-trigger-label {
  display: none;
}

/* The drawing tools lie over the chart when opened, from its edge. */
.tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  /* Under the toolbar (20), whose menus open over it. */
  z-index: 18;
  box-shadow: var(--tcw-menu-shadow);
  transform: translateX(-100%);
  visibility: hidden;
  transition: transform var(--tcw-dur-normal) var(--tcw-ease-out), visibility 0s linear var(--tcw-dur-normal);
}
.tcw-root[data-tcw-narrow][dir='rtl'] > .tcw-body > .tcw-sidebar {
  transform: translateX(100%);
}
.tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar.tcw-sidebar-open {
  transform: none;
  visibility: visible;
  transition: transform var(--tcw-dur-normal) var(--tcw-ease-out), visibility 0s;
}
.tcw-root[data-tcw-narrow] > .tcw-body > .tcw-flyout {
  z-index: 19;
}
.tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar-fab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  /* Over the plot, in from its left edge (the widget sets where it starts): the
     price axis stays on the chart's right in either direction, so a
     right-to-left widget keeps the button on the left too, off the axis. */
  left: calc(var(--tcw-fab-plot-left, 0px) + 10px);
  /* Clear of the time axis. */
  bottom: 44px;
  z-index: 17;
  width: 44px;
  height: 44px;
  padding: 0;
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: 999px;
  background: var(--tcw-bg-elevated);
  color: var(--tcw-text);
  box-shadow: var(--tcw-menu-shadow);
  cursor: pointer;
  transition: background var(--tcw-dur-fast), color var(--tcw-dur-fast), border-color var(--tcw-dur-fast);
}
.tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar-fab.tcw-active {
  background: var(--tcw-accent);
  border-color: var(--tcw-accent);
  color: var(--tcw-accent-ink);
}
.tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar-fab:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}
.tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar-fab[aria-expanded='true'] {
  visibility: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar,
  .tcw-root[data-tcw-narrow] > .tcw-body > .tcw-sidebar.tcw-sidebar-open {
    transition: none;
  }
}

/* A narrow grid: one chart at a time, a tab for each. */
.tcw-grid[data-tcw-narrow] > .tcw-grid-bar > .tcw-grid-tabs {
  display: flex;
}
.tcw-grid-tab {
  white-space: nowrap;
}
.tcw-grid-has-tabs[data-tcw-narrow] > .tcw-grid-cells {
  display: flex;
  flex-direction: column;
}
.tcw-grid-has-tabs[data-tcw-narrow] > .tcw-grid-cells > .tcw-grid-cell {
  flex: 1;
}
.tcw-grid-has-tabs[data-tcw-narrow] > .tcw-grid-cells > .tcw-grid-cell:not(.tcw-grid-cell-current) {
  display: none;
}
.tcw-grid-has-tabs[data-tcw-narrow] > .tcw-grid-cells > .tcw-grid-cell-active::after {
  display: none;
}

/* Phones: menus open as sheets from the bottom, in reach of a thumb and
   never off screen (a menu's own place may be off the side of a phone). */
@media (max-width: 640px) {
  .tcw-dropdown,
  .tcw-context-menu {
    position: fixed !important;
    /* Above the on-screen keyboard (the indicators' search). */
    inset: auto 0 var(--tcw-keyboard-inset, 0px) 0 !important;
    margin: 0 !important;
    width: auto;
    max-width: none;
    max-height: 70vh !important;
    max-height: 70dvh !important;
    overflow-y: auto;
    overscroll-behavior: contain;
    z-index: 80;
    padding: 8px 8px calc(8px + env(safe-area-inset-bottom, 0px));
    border-radius: var(--tcw-dialog-radius) var(--tcw-dialog-radius) 0 0;
    border-bottom: none;
  }
  .tcw-dropdown-item,
  .tcw-context-item {
    min-height: 44px;
  }
}
`,jo=`/* === Base controls: fields, selects, checks, sliders, calendar, scrollbars ===
 *
 * One look for every form control in the widget, from tokens. Fields are
 * quiet until used: a faint fill and hairline, a firmer line on hover, and
 * on focus the line turns accent (no ring). Selects and date fields open
 * the widget's own list and calendar (formControls.ts).
 */

.tcw-root {
  color-scheme: dark;

  --tcw-field-bg: rgba(230, 227, 220, 0.04);
  --tcw-field-bg-hover: rgba(230, 227, 220, 0.06);
  --tcw-field-bg-focus: rgba(230, 227, 220, 0.03);
  --tcw-field-line: rgba(230, 227, 220, 0.12);
  --tcw-field-line-hover: rgba(230, 227, 220, 0.22);
  --tcw-field-line-focus: var(--tcw-accent-line);
  --tcw-field-placeholder: var(--tcw-text-muted);
  --tcw-check-line: rgba(230, 227, 220, 0.3);
  --tcw-scroll-thumb: rgba(230, 227, 220, 0.14);
  --tcw-scroll-thumb-hover: rgba(230, 227, 220, 0.26);
  /* Glyphs drawn in a field's background (a background image takes no currentColor). */
  --tcw-field-chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M3 4.75l3 3 3-3' fill='none' stroke='%23918f8a' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  --tcw-field-calendar: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cg fill='none' stroke='%23918f8a' stroke-width='1.3' stroke-linecap='round'%3E%3Crect x='2.5' y='3.5' width='11' height='10' rx='2'/%3E%3Cpath d='M2.5 6.5h11M5.5 2v3M10.5 2v3'/%3E%3C/g%3E%3C/svg%3E");
  --tcw-check-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.25l2.6 2.6L12 5.5' fill='none' stroke='%23131416' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

.tcw-root[data-tcw-theme='light'] {
  color-scheme: light;

  /* Fields are white boxes on the paper, ruled in ink, as on a printed form. */
  --tcw-field-bg: #ffffff;
  --tcw-field-bg-hover: #ffffff;
  --tcw-field-bg-focus: #ffffff;
  --tcw-field-line: rgba(27, 29, 33, 0.16);
  --tcw-field-line-hover: rgba(27, 29, 33, 0.3);
  --tcw-check-line: rgba(27, 29, 33, 0.34);
  --tcw-scroll-thumb: rgba(27, 29, 33, 0.16);
  --tcw-scroll-thumb-hover: rgba(27, 29, 33, 0.3);
  --tcw-field-chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M3 4.75l3 3 3-3' fill='none' stroke='%236a6e75' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  --tcw-field-calendar: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cg fill='none' stroke='%236a6e75' stroke-width='1.3' stroke-linecap='round'%3E%3Crect x='2.5' y='3.5' width='11' height='10' rx='2'/%3E%3Cpath d='M2.5 6.5h11M5.5 2v3M10.5 2v3'/%3E%3C/g%3E%3C/svg%3E");
  --tcw-check-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.25l2.6 2.6L12 5.5' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

/* --- Text, number, date and time fields, and selects --- */

/* Fields speak the widget's type, not the browser's (a part's own font still wins).
 * The browser's control font resets the OpenType features, so --tcw-font-features
 * set on .tcw-root reaches every button and field only through this. */
:where(.tcw-root) :where(input, select, textarea, button) {
  font-family: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  font-feature-settings: inherit;
}

.tcw-root :is(
  .tcw-tf-custom-input,
  .tcw-settings-select,
  .tcw-settings-number,
  .tcw-goto-input,
  .tcw-watchlist-input,
  .tcw-indi-input,
  .tcw-style-name,
  .tcw-drawing-text,
  .tcw-replay-speed,
  .tcw-alerts-form input:not([type='checkbox']),
  .tcw-alerts-form select
) {
  border: 1px solid var(--tcw-field-line);
  border-radius: var(--tcw-input-radius);
  background-color: var(--tcw-field-bg);
  color: var(--tcw-text);
  outline: none;
  box-shadow: none;
  transition:
    border-color var(--tcw-dur-fast) var(--tcw-ease),
    background-color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-root :is(
  .tcw-tf-custom-input,
  .tcw-settings-select,
  .tcw-settings-number,
  .tcw-goto-input,
  .tcw-watchlist-input,
  .tcw-indi-input,
  .tcw-style-name,
  .tcw-drawing-text,
  .tcw-replay-speed,
  .tcw-alerts-form input:not([type='checkbox']),
  .tcw-alerts-form select
):hover:not(:disabled, :focus) {
  border-color: var(--tcw-field-line-hover);
  background-color: var(--tcw-field-bg-hover);
}

.tcw-root :is(
  .tcw-tf-custom-input,
  .tcw-settings-select,
  .tcw-settings-number,
  .tcw-goto-input,
  .tcw-watchlist-input,
  .tcw-indi-input,
  .tcw-style-name,
  .tcw-drawing-text,
  .tcw-replay-speed,
  .tcw-alerts-form input:not([type='checkbox']),
  .tcw-alerts-form select
):is(:focus, :focus-visible, [aria-expanded='true']) {
  border-color: var(--tcw-field-line-focus);
  background-color: var(--tcw-field-bg-focus);
  outline: none;
  box-shadow: none;
}

.tcw-root :is(
  .tcw-tf-custom-input,
  .tcw-indi-input,
  .tcw-watchlist-input,
  .tcw-goto-input,
  .tcw-alerts-form input:not([type='checkbox']),
  .tcw-settings-number
):is([aria-invalid='true']):is(*, :hover, :focus) {
  /* As specific as the hover rule (its list holds the same :not) and later, so a wrong value stays red
     under the pointer and in focus. */
  border-color: var(--tcw-red);
  box-shadow: none;
}

.tcw-root :is(input, textarea)::placeholder {
  color: var(--tcw-field-placeholder);
  opacity: 1;
}

.tcw-root :is(input, select, textarea):disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Selects: the browser's arrow gives way to a fine chevron. */
.tcw-root select:not([multiple]):not([size]) {
  appearance: none;
  -webkit-appearance: none;
  background-image: var(--tcw-field-chevron);
  background-repeat: no-repeat;
  background-size: 12px 12px;
  background-position: right 8px center;
  padding-inline-end: 26px;
  text-overflow: ellipsis;
  cursor: pointer;
}

.tcw-root[dir='rtl'] select:not([multiple]):not([size]),
.tcw-root [dir='rtl'] select:not([multiple]):not([size]) {
  background-position: left 8px center;
}

/* A select laid out left to right inside a right-to-left widget (the chart's
 * own area is LTR, the replay's figures too) keeps its chevron on the right,
 * where its padding is. */
.tcw-root[dir='rtl'] [dir='ltr'] select:not([multiple]):not([size]),
.tcw-root[dir='rtl'] select[dir='ltr']:not([multiple]):not([size]) {
  background-position: right 8px center;
}

/* Number fields: the steppers show only on a field in use. */
.tcw-root input[type='number']::-webkit-inner-spin-button,
.tcw-root input[type='number']::-webkit-outer-spin-button {
  opacity: 0;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-root input[type='number']:is(:hover, :focus)::-webkit-inner-spin-button {
  opacity: 0.55;
}

/* Date and time: the widget's calendar icon where the browser's own can be hidden. */
@supports selector(::-webkit-calendar-picker-indicator) {
  .tcw-root input[type='date'] {
    background-image: var(--tcw-field-calendar);
    background-repeat: no-repeat;
    background-size: 15px 15px;
    background-position: right 8px center;
    padding-inline-end: 30px;
    cursor: text;
  }

  .tcw-root[dir='rtl'] input[type='date'],
  .tcw-root [dir='rtl'] input[type='date'] {
    background-position: left 8px center;
  }
}

.tcw-root input:is([type='date'], [type='time'])::-webkit-calendar-picker-indicator {
  display: none;
}

.tcw-root input:is([type='date'], [type='time'])::-webkit-datetime-edit-fields-wrapper {
  padding: 0;
}

/* --- Checkboxes and radios --- */

.tcw-root input:is([type='checkbox'], [type='radio']) {
  appearance: none;
  -webkit-appearance: none;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
  border: 1.5px solid var(--tcw-check-line);
  border-radius: var(--tcw-radius-sm);
  background: transparent center / 14px 14px no-repeat;
  cursor: pointer;
  vertical-align: middle;
  transition:
    border-color var(--tcw-dur-fast) var(--tcw-ease),
    background-color var(--tcw-dur-fast) var(--tcw-ease),
    box-shadow var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-root input[type='radio'] {
  border-radius: 50%;
}

.tcw-root input:is([type='checkbox'], [type='radio']):hover:not(:disabled) {
  border-color: var(--tcw-text-dim);
}

.tcw-root input[type='checkbox']:checked {
  border-color: var(--tcw-accent);
  background-color: var(--tcw-accent);
  background-image: var(--tcw-check-mark);
}

.tcw-root input[type='radio']:checked {
  border-color: var(--tcw-accent);
  background-image: radial-gradient(circle, var(--tcw-accent) 0 3.5px, transparent 4px);
}

.tcw-root input:is([type='checkbox'], [type='radio']):focus {
  outline: none;
}

.tcw-root input:is([type='checkbox'], [type='radio']):focus-visible {
  box-shadow: 0 0 0 3px var(--tcw-accent-soft);
}

/* --- Sliders --- */

.tcw-root input[type='range'] {
  appearance: none;
  -webkit-appearance: none;
  height: 4px;
  border-radius: 999px;
  background: var(--tcw-field-line-hover);
  outline: none;
  cursor: pointer;
}

.tcw-root input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--tcw-accent);
  border: 2px solid var(--tcw-bg-elevated);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  transition: transform var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-root input[type='range']::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--tcw-accent);
  border: 2px solid var(--tcw-bg-elevated);
}

.tcw-root input[type='range']:hover::-webkit-slider-thumb {
  transform: scale(1.12);
}

.tcw-root input[type='range']:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 4px var(--tcw-accent-soft);
}

/* --- The select list --- */

.tcw-select-menu {
  z-index: 120;
  padding: var(--tcw-menu-pad);
  max-width: min(360px, calc(100vw - 16px));
  font-size: var(--tcw-font-size);
}

.tcw-select-group {
  padding: var(--tcw-space-4) var(--tcw-space-4) var(--tcw-space-2);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text-muted);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

.tcw-select-option {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-3);
  min-height: var(--tcw-menu-item-h);
  padding-block: 0;
  padding-inline: var(--tcw-space-3) var(--tcw-space-5);
  border-radius: var(--tcw-menu-item-radius);
  color: var(--tcw-text-dim);
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
}

.tcw-select-option-text {
  overflow: hidden;
  text-overflow: ellipsis;
}

.tcw-select-check {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
}

.tcw-select-option.tcw-active {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-select-option[aria-selected='true'] {
  color: var(--tcw-text);
  font-weight: var(--tcw-weight-strong);
}

.tcw-select-option[aria-selected='true'] .tcw-select-check {
  background: var(--tcw-accent);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.25l3 3L12.5 5' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.25l3 3L12.5 5' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / contain no-repeat;
}

.tcw-select-option[aria-disabled='true'] {
  opacity: 0.4;
  cursor: default;
  background: none;
}

/* --- The calendar --- */

.tcw-calendar {
  z-index: 120;
  width: 268px;
  padding: 10px;
  background: var(--tcw-bg-elevated);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-menu-radius);
  box-shadow: var(--tcw-menu-shadow);
  color: var(--tcw-text);
  font-size: var(--tcw-font-size-sm);
  backdrop-filter: blur(var(--tcw-blur));
  -webkit-backdrop-filter: blur(var(--tcw-blur));
  animation: tcw-pop-in var(--tcw-dur-normal) var(--tcw-ease-out);
}

.tcw-calendar-head {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
}

.tcw-calendar-title {
  flex: 1;
  text-align: center;
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight-strong);
  letter-spacing: -0.01em;
}

.tcw-calendar-nav {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--tcw-radius-sm);
  background: transparent;
  color: var(--tcw-text-dim);
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-calendar-nav svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tcw-calendar[dir='rtl'] .tcw-calendar-nav svg,
[dir='rtl'] .tcw-calendar-nav svg {
  transform: scaleX(-1);
}

.tcw-calendar-nav:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-calendar-weekdays,
.tcw-calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
}

.tcw-calendar-weekdays {
  margin-bottom: 4px;
  padding: 3px 0;
  border-radius: var(--tcw-radius-sm);
  background: var(--tcw-hover-bg);
}

.tcw-calendar-weekday {
  text-align: center;
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  color: var(--tcw-text-muted);
  line-height: 20px;
}

.tcw-calendar-grid {
  row-gap: 2px;
}

.tcw-calendar-week {
  display: contents;
}

.tcw-calendar-day {
  position: relative;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: var(--tcw-radius-sm);
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-calendar-day:hover:not(:disabled) {
  background: var(--tcw-hover-bg);
}

.tcw-calendar-day.tcw-outside {
  color: var(--tcw-text-muted);
  opacity: 0.55;
}

/* Today: accent figures over a short line. */
.tcw-calendar-day.tcw-today {
  color: var(--tcw-accent);
  font-weight: var(--tcw-weight-strong);
}

.tcw-calendar-day.tcw-today::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 5px;
  width: 12px;
  height: 2px;
  margin-left: -6px;
  border-radius: 1px;
  background: currentColor;
}

.tcw-calendar-day[aria-selected='true'] {
  background: var(--tcw-accent);
  color: var(--tcw-accent-ink);
  font-weight: var(--tcw-weight-strong);
  opacity: 1;
}

.tcw-calendar-day:disabled {
  opacity: 0.28;
  cursor: not-allowed;
}

.tcw-calendar-day:focus {
  outline: none;
}

.tcw-calendar-day:focus-visible {
  box-shadow: inset 0 0 0 1.5px var(--tcw-accent);
}

.tcw-calendar-foot {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--tcw-divider);
}

.tcw-calendar-today {
  height: 26px;
  padding: 0 10px;
  border: none;
  border-radius: var(--tcw-radius-sm);
  background: transparent;
  color: var(--tcw-accent);
  font: inherit;
  font-weight: var(--tcw-weight-strong);
  cursor: pointer;
}

.tcw-calendar-today:hover {
  background: var(--tcw-accent-soft);
}

.tcw-calendar-today:focus-visible,
.tcw-calendar-nav:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 1.5px var(--tcw-accent);
}

/* --- Scrollbars: thin and rounded, a thumb on no track. Low specificity:
   a part that hides its bar keeps it hidden. --- */

:where(.tcw-root) ::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

:where(.tcw-root) ::-webkit-scrollbar-track,
:where(.tcw-root) ::-webkit-scrollbar-corner {
  background: transparent;
}

:where(.tcw-root) ::-webkit-scrollbar-thumb {
  background: var(--tcw-scroll-thumb);
  background-clip: padding-box;
  border: 3px solid transparent;
  border-radius: 999px;
}

:where(.tcw-root) ::-webkit-scrollbar-thumb:hover {
  background: var(--tcw-scroll-thumb-hover);
  background-clip: padding-box;
  border: 2.5px solid transparent;
}

/* Engines without the pseudo-elements take the standard properties. */
@supports not selector(::-webkit-scrollbar) {
  :where(.tcw-root, .tcw-root *) {
    scrollbar-width: thin;
    scrollbar-color: var(--tcw-scroll-thumb) transparent;
  }
}

/* --- Switches: flat, no glow --- */

.tcw-root .tcw-toggle.tcw-on {
  box-shadow: none;
}

.tcw-root .tcw-toggle::after {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
}

.tcw-root .tcw-toggle:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--tcw-accent-soft);
}

/* One choice of a few in a row (a radio group): the chosen one as the look shows a chosen button. */
.tcw-segmented {
  display: inline-flex;
  flex-wrap: wrap;
  max-width: 100%;
  gap: 2px;
  padding: 2px;
  border-radius: calc(var(--tcw-control-radius) + 2px);
  background: var(--tcw-hover-bg);
}
.tcw-segment {
  height: calc(var(--tcw-control-h) - 4px);
  padding-inline: var(--tcw-space-4);
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-segment:hover { color: var(--tcw-text); }
.tcw-segment[aria-checked='true'] {
  background: var(--tcw-on-bg);
  color: var(--tcw-on-fg);
  font-weight: var(--tcw-weight-strong);
  box-shadow: var(--tcw-on-ring);
}
.tcw-segment:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* A number between a − and a +: one field, the figure right-aligned in the chart's mono type. */
.tcw-stepper {
  box-sizing: border-box;
  display: inline-flex;
  align-items: stretch;
  height: var(--tcw-control-h);
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: var(--tcw-control-radius);
  background: var(--tcw-bg);
  overflow: hidden;
}
.tcw-stepper:focus-within { box-shadow: var(--tcw-ring); }
.tcw-stepper .tcw-indi-input {
  width: 110px;
  height: auto;
  padding-inline: var(--tcw-space-3);
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
  text-align: end;
  -moz-appearance: textfield;
  appearance: textfield;
}
.tcw-stepper .tcw-indi-input::-webkit-inner-spin-button,
.tcw-stepper .tcw-indi-input::-webkit-outer-spin-button { margin: 0; -webkit-appearance: none; }
.tcw-stepper .tcw-indi-input:focus { outline: none; box-shadow: none; }
.tcw-stepper-btn {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--tcw-control-h);
  border: none;
  background: transparent;
  color: var(--tcw-text-dim);
  cursor: pointer;
}
.tcw-stepper-btn:hover { background: var(--tcw-hover-bg); color: var(--tcw-text); }
.tcw-stepper-btn:focus-visible { outline: none; background: var(--tcw-hover-bg); color: var(--tcw-text); }

/* Forced colours drop the box-shadow rings: an outline marks focus and the chosen choice. */
@media (forced-colors: active) {
  .tcw-segment[aria-checked='true'] { outline: 2px solid Highlight; }
  .tcw-segment:focus-visible,
  .tcw-stepper-btn:focus-visible { outline: 2px solid Highlight; outline-offset: -2px; }
  .tcw-stepper:focus-within { outline: 2px solid Highlight; }
}
`,Wo=`/* === The indicators dialog === */

/* 610 wide, a Fibonacci number: the groups take 233 and the list 377 beside them (377 : 233 = phi).
   A fixed height, so the dialog keeps still while a search shortens the list. */
.tcw-modal.tcw-ip {
  width: 610px;
  height: min(610px, 86vh);
  height: min(610px, 86dvh);
  max-height: none;
}

/* A dialog's search is a band across it, under its title, with a rule beneath: no box, no ring when
   focused. The caret and the dialog itself say where typing goes; a lit box around the one field a
   search dialog has only shouted it. As tall as the field and its margins were, set in as the title. */
.tcw-ip-search,
.tcw-ss-search {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  flex: none;
  height: calc(var(--tcw-control-h) + 2 * var(--tcw-space-4));
  margin: 0;
  padding: 0 var(--tcw-space-6);
  border: none;
  border-bottom: 1px solid var(--tcw-divider);
  border-radius: 0;
  background: transparent;
  color: var(--tcw-text-muted);
  transition: color var(--tcw-dur-fast) var(--tcw-ease);
}

/* Focused, only the magnifier takes the text's colour. */
.tcw-ip-search:focus-within,
.tcw-ss-search:focus-within {
  color: var(--tcw-text);
}

/* The magnifier root phi of the typed text (19 at 15), as the close is of the title. */
.tcw-ip-search svg,
.tcw-ss-search svg {
  flex: none;
  width: calc(var(--tcw-font-size-lg) * 1.272);
  height: calc(var(--tcw-font-size-lg) * 1.272);
}

.tcw-ip-search input,
.tcw-ss-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  font-size: var(--tcw-font-size-lg);
}

/* In forced colours the muted and the text's colour may be one: the band keeps an outline there,
   so the field is still found. */
@media (forced-colors: active) {
  .tcw-ip-search:focus-within,
  .tcw-ss-search:focus-within {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}

/* The browser's clear button for a search field (bold, and blue in Chrome's light scheme) as the
   icon set's close, in the muted text, the text's on hover. A mask, so it takes the colour. */
.tcw-ip-search input::-webkit-search-cancel-button,
.tcw-ss-search input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
  width: calc(var(--tcw-font-size-lg) * 1.272);
  height: calc(var(--tcw-font-size-lg) * 1.272);
  background: var(--tcw-text-muted);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 6L18 18M18 6L6 18' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 6L18 18M18 6L6 18' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='round'/%3E%3C/svg%3E") center / contain no-repeat;
  cursor: pointer;
}

.tcw-ip-search input::-webkit-search-cancel-button:hover,
.tcw-ss-search input::-webkit-search-cancel-button:hover {
  background: var(--tcw-text);
}

.tcw-ip-search input::placeholder,
.tcw-ss-search input::placeholder {
  color: var(--tcw-text-muted);
}

.tcw-ip-body {
  display: grid;
  grid-template-columns: 233px minmax(0, 1fr);
  flex: 1;
  min-height: 0;
}

.tcw-ip-nav,
.tcw-set-nav {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: var(--tcw-space-4) var(--tcw-space-3);
  /* Logical sides: in Arabic, Hebrew or Persian the tabs sit on the right. */
  border-inline-end: 1px solid var(--tcw-divider);
  background: var(--tcw-bg-surface);
  overflow-y: auto;
  border-end-start-radius: var(--tcw-dialog-radius);
}

.tcw-ip-tab,
.tcw-set-tab {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-3);
  flex: none;
  height: var(--tcw-menu-item-h);
  padding: 0 var(--tcw-space-4);
  border: none;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  font-size: var(--tcw-font-size);
  text-align: start;
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-ip-tab svg,
.tcw-set-tab svg {
  flex: none;
}

/* The kinds start below a gap: favourites and templates are yours, the rest the library's. */
.tcw-ip-tab[data-view='all'] {
  margin-top: var(--tcw-space-4);
}

.tcw-ip-tab:hover,
.tcw-set-tab:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-ip-tab.tcw-active,
.tcw-set-tab.tcw-active {
  background: var(--tcw-on-bg);
  color: var(--tcw-on-fg);
  font-weight: var(--tcw-weight-strong);
}

.tcw-ip-nav--searching .tcw-ip-tab.tcw-active {
  background: transparent;
  color: var(--tcw-text-dim);
  font-weight: var(--tcw-weight);
}

.tcw-ip-list {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 var(--tcw-space-4) var(--tcw-space-5);
}

/* Each kind's name stays at the top while its indicators scroll under it. */
.tcw-ip-heading {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: var(--tcw-space-5) var(--tcw-space-4) var(--tcw-space-2);
  background: var(--tcw-bg-elevated);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

.tcw-ip-list > :first-child:not(.tcw-ip-heading) {
  margin-top: var(--tcw-space-4);
}

.tcw-ip-row {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-1);
  border-radius: var(--tcw-menu-item-radius);
  transition: background var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-ip-row:hover {
  background: var(--tcw-hover-bg);
}

.tcw-ip-add {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-3);
  flex: 1;
  min-width: 0;
  height: var(--tcw-menu-item-h);
  padding: 0 var(--tcw-space-4);
  border: none;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  font-size: var(--tcw-font-size);
  text-align: start;
  cursor: pointer;
}

.tcw-ip-add:focus-visible,
.tcw-ip-aside:focus-visible,
.tcw-ip-tab:focus-visible,
.tcw-set-tab:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

.tcw-ip-add svg {
  flex: none;
  color: var(--tcw-text-muted);
}

.tcw-ip-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tcw-ip-short {
  flex: none;
  color: var(--tcw-text-muted);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-xs);
}

/* Where it draws, quietly at the row's end. */
.tcw-ip-kind {
  flex: none;
  margin-inline-start: auto;
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

/* How many are on the chart: ink on its wash, the figures in a column. */
.tcw-ip-count {
  flex: none;
  display: inline-grid;
  place-items: center;
  min-width: var(--tcw-space-6);
  height: var(--tcw-space-6);
  padding: 0 var(--tcw-space-2);
  border-radius: var(--tcw-tag-radius);
  background: var(--tcw-accent-soft);
  color: var(--tcw-accent);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-xs);
  font-variant-numeric: tabular-nums;
}

.tcw-ip-aside {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  border: none;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

/* Shown on the row in hand; always for a starred one, filled in ink; always on a touch screen. */
.tcw-ip-row:hover .tcw-ip-aside,
.tcw-ip-row:focus-within .tcw-ip-aside,
.tcw-ip-star[aria-pressed='true'] {
  opacity: 1;
}

@media (hover: none) {
  .tcw-ip-aside {
    opacity: 1;
  }
}

.tcw-ip-aside:hover {
  color: var(--tcw-text);
  background: var(--tcw-hover-bg);
}

.tcw-ip-star[aria-pressed='true'] {
  color: var(--tcw-accent);
}

.tcw-ip-star[aria-pressed='true'] svg path {
  fill: currentColor;
}

.tcw-ip-remove:hover {
  color: var(--tcw-red);
}

.tcw-ip-save {
  flex: none;
  width: 100%;
  color: var(--tcw-accent);
  font-weight: var(--tcw-weight-strong);
}

.tcw-ip-save svg {
  color: currentColor;
}

.tcw-ip-save:hover {
  background: var(--tcw-accent-soft);
}

.tcw-ip-empty {
  max-width: 34ch;
  padding: var(--tcw-space-6) var(--tcw-space-4);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
  line-height: 1.5;
  text-wrap: pretty;
}

/* Heard by a screen reader, not seen. */
.tcw-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* A phone: the dialog is the widget's sheet, as tall as a sheet goes, and the groups a row of chips. */
@media (max-width: 640px) {
  .tcw-modal.tcw-ip {
    /* Above the on-screen keyboard: the sheet's top stays on the screen. */
    height: calc(92vh - var(--tcw-keyboard-inset, 0px));
    height: calc(92dvh - var(--tcw-keyboard-inset, 0px));
  }

  .tcw-ip-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }

  .tcw-ip-nav,
  .tcw-set-nav {
    flex-direction: row;
    gap: var(--tcw-space-2);
    padding: var(--tcw-space-3) var(--tcw-space-4);
    border-inline-end: none;
    border-bottom: 1px solid var(--tcw-divider);
    border-radius: 0;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
  }

  .tcw-ip-tab[data-view='all'] {
    margin-top: 0;
    margin-inline-start: var(--tcw-space-4);
  }

  .tcw-ip-tab,
  .tcw-set-tab {
    /* A finger's size, as the dialogs' other tabs on a phone. */
    min-height: 40px;
    border: var(--tcw-border-w) solid var(--tcw-border);
  }


  .tcw-ip-list {
    padding-inline: var(--tcw-space-3);
  }
}

/* === The indicator settings, and a drawing's === */

/* One half step of phi under the indicators dialog: 610 / sqrt(phi) = 480. */
@media (min-width: 641px) {
  .tcw-modal.tcw-modal-narrow.tcw-indi,
  .tcw-modal.tcw-modal-narrow.tcw-drawing-settings {
    width: 480px;
    max-width: 92vw;
  }
}

/* A line, or a kind of interval: ticked where it shows, its name, then what sets it. */
.tcw-indi-plot-name {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-4);
  min-width: 0;
  cursor: pointer;
}

.tcw-indi-plot-name .tcw-settings-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Unticked, its name steps back. */
.tcw-indi-plot-name:has(input:not(:checked)) .tcw-settings-label {
  color: var(--tcw-text-muted);
}

.tcw-indi-plot-controls,
.tcw-indi-range {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-3);
  flex: none;
}

/* A box ticked beside other controls in a row (bold, italics, a text box's background). */
.tcw-inline-check {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-2);
  cursor: pointer;
  white-space: nowrap;
}

.tcw-indi-plot-controls .tcw-indi-select {
  width: 104px;
}

.tcw-indi-range {
  color: var(--tcw-text-muted);
}

.tcw-indi-range .tcw-indi-input {
  width: 68px;
  text-align: end;
}

.tcw-indi-range .tcw-indi-input:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Defaults on the left; Cancel and Ok on the right, one height for all three. */
.tcw-indi .tcw-modal-footer,
.tcw-set .tcw-modal-footer,
.tcw-drawing-settings .tcw-modal-footer {
  gap: var(--tcw-space-4);
}

.tcw-footer-end {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
}

.tcw-indi .tcw-modal-footer button,
.tcw-set .tcw-modal-footer button,
.tcw-drawing-settings .tcw-modal-footer button {
  height: var(--tcw-menu-item-h);
  padding-block: 0;
}

.tcw-footer-menu,
.tcw-footer-cancel {
  display: inline-flex;
  align-items: center;
  gap: var(--tcw-space-2);
  padding-inline: var(--tcw-space-5);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  font-size: var(--tcw-font-size);
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease), border-color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-footer-cancel {
  border-color: var(--tcw-border-strong);
  color: var(--tcw-text);
}

.tcw-footer-menu:hover,
.tcw-footer-menu[aria-expanded='true'],
.tcw-footer-cancel:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-footer-menu:focus-visible,
.tcw-footer-cancel:focus-visible,
.tcw-indi .tcw-done-btn:focus-visible,
.tcw-set .tcw-done-btn:focus-visible,
.tcw-drawing-settings .tcw-done-btn:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* A drawing's switches: the box, then its name, a list without rules between. */
.tcw-check-row {
  justify-content: flex-start;
  gap: var(--tcw-space-4);
  padding-block: var(--tcw-space-3);
  cursor: pointer;
}

.tcw-settings-row + .tcw-check-row,
.tcw-check-row + .tcw-settings-row {
  border-top: 0;
}

/* A point: its name, then its price, date and time in columns; on a phone the price over the date and time. */
.tcw-draw-point {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.3fr) minmax(0, 1fr);
  gap: var(--tcw-space-4);
}

.tcw-draw-point > .tcw-settings-label {
  white-space: nowrap;
}

.tcw-draw-point .tcw-indi-plot-controls {
  display: contents;
}

.tcw-draw-point input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
}

.tcw-draw-point input[type='number'] {
  text-align: end;
}

@media (max-width: 640px) {
  .tcw-draw-point {
    grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr);
  }

  .tcw-draw-point > .tcw-settings-label {
    grid-row: span 2;
  }

  .tcw-draw-point input[type='number'] {
    grid-column: span 2;
  }
}

.tcw-drawing-settings .tcw-indi-plot-controls input[type='number']:not(.tcw-draw-point *) {
  width: 68px;
  text-align: end;
}

/* The unit after a number (the fill's opacity in %). */
.tcw-unit {
  margin-inline-start: calc(-1 * var(--tcw-space-2));
  color: var(--tcw-text-muted);
}

/* === The chart settings === */

/* 776 x 610: half a step of phi wider than the indicators dialog (610 x sqrt(phi) = 776), as tall as it,
   so the dialog is a sqrt(phi) rectangle. The tabs take 233 down the side, as the indicator groups do. */
.tcw-modal.tcw-set {
  width: 776px;
  max-width: 94vw;
  height: min(610px, 86vh);
  height: min(610px, 86dvh);
  max-height: none;
}

.tcw-set-body {
  display: grid;
  grid-template-columns: 233px minmax(0, 1fr);
  flex: 1;
  min-height: 0;
}

.tcw-set-panel {
  min-width: 0;
}

/* A phone: the widget's sheet across the screen, the tabs a row of chips over the settings. After the rules above, which it overrides. */
@media (max-width: 640px) {
  .tcw-modal.tcw-set {
    width: 100vw;
    max-width: 100vw;
    /* Above the on-screen keyboard: the sheet's top stays on the screen. */
    height: calc(92vh - var(--tcw-keyboard-inset, 0px));
    height: calc(92dvh - var(--tcw-keyboard-inset, 0px));
  }

  .tcw-set-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
}

/* === The symbol search, and the same dialog comparing === */

/* As still as the indicators dialog: a fixed height while a search shortens the list. As wide as it,
   610, up to a screen 1597 wide; past that a phi share of the screen (1 / phi^2), up to 987, the next
   Fibonacci number: about 733 at 1920, 978 at 2560, room for ids with a venue before the ticker. */
.tcw-modal.tcw-ss {
  width: min(987px, max(610px, 38.2vw));
  height: min(610px, 86vh);
  height: min(610px, 86dvh);
  max-height: none;
}

/* Comparing: how the next symbol goes on the chart, under the search. */
.tcw-ss-way {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  flex: none;
  margin: 0 var(--tcw-space-6) var(--tcw-space-4);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
}

.tcw-ss-way > span {
  flex: none;
}

.tcw-root .tcw-ss-way-select {
  flex: 1;
  min-width: 0;
  height: var(--tcw-control-h);
  padding-block: 0;
}

/* The heads' height, which the rows scroll in below; the room after a symbol before its name. */
.tcw-modal.tcw-ss {
  --tcw-ss-head-h: var(--tcw-control-h);
  --tcw-ss-name-gap: var(--tcw-space-4);
}

[dir='rtl'] .tcw-ss-symbol {
  padding-right: 0;
  padding-left: var(--tcw-ss-name-gap);
}

/* Over the list: the kinds the rows come in, and their exchanges once there are two. The exchanges sit
   on the tabs' first line when the tabs wrap, not between their lines. */
.tcw-ss-filters {
  display: flex;
  align-items: flex-start;
  gap: var(--tcw-space-4);
  flex: none;
  margin: 0 var(--tcw-space-6) var(--tcw-space-4);
}

/* The row right under the search's band (the filters, or the compare's way) stands off its rule as
   it stands off the list: the tabs' and the exchanges' borders never sit on the rule. */
.tcw-ss-search + .tcw-ss-filters,
.tcw-ss-search + .tcw-ss-way {
  margin-top: var(--tcw-space-4);
}

/* The kinds as tabs (All, stock, crypto…), showing the one picked as the look shows a choice. */
.tcw-ss-kinds {
  display: flex;
  flex-wrap: wrap;
  flex: 1;
  min-width: 0;
  gap: var(--tcw-space-2);
}

/* Where they scroll in one line, the tabs fade out at an end with more past it, so a tab cut there
   reads as more to scroll to. A mask: only its alpha counts, so what shows is drawn in the text's
   colour, which is opaque, and what fades goes to transparent. */
.tcw-ss-kinds[data-more] {
  --tcw-ss-shown: currentColor;
  --tcw-ss-fade-start: var(--tcw-ss-shown);
  --tcw-ss-fade-end: var(--tcw-ss-shown);
  -webkit-mask-image: linear-gradient(to right, var(--tcw-ss-fade-start), var(--tcw-ss-shown) var(--tcw-space-6), var(--tcw-ss-shown) calc(100% - var(--tcw-space-6)), var(--tcw-ss-fade-end));
  mask-image: linear-gradient(to right, var(--tcw-ss-fade-start), var(--tcw-ss-shown) var(--tcw-space-6), var(--tcw-ss-shown) calc(100% - var(--tcw-space-6)), var(--tcw-ss-fade-end));
}

[dir='rtl'] .tcw-ss-kinds[data-more] {
  -webkit-mask-image: linear-gradient(to left, var(--tcw-ss-fade-start), var(--tcw-ss-shown) var(--tcw-space-6), var(--tcw-ss-shown) calc(100% - var(--tcw-space-6)), var(--tcw-ss-fade-end));
  mask-image: linear-gradient(to left, var(--tcw-ss-fade-start), var(--tcw-ss-shown) var(--tcw-space-6), var(--tcw-ss-shown) calc(100% - var(--tcw-space-6)), var(--tcw-ss-fade-end));
}

.tcw-ss-kinds[data-more~='start'] {
  --tcw-ss-fade-start: transparent;
}

.tcw-ss-kinds[data-more~='end'] {
  --tcw-ss-fade-end: transparent;
}

.tcw-ss-type {
  flex: none;
  height: var(--tcw-control-h);
  padding: 0 var(--tcw-space-5);
  border: none;
  border-radius: var(--tcw-tab-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

/* A feed's words as it wrote them ("Cổ phiếu" stays so), only the first letter raised. */
.tcw-ss-type::first-letter {
  text-transform: uppercase;
}

.tcw-ss-type:hover {
  background: var(--tcw-tab-hover);
  color: var(--tcw-text);
}

.tcw-ss-type[aria-pressed='true'] {
  background: var(--tcw-tab-on-bg);
  color: var(--tcw-tab-on-fg);
  box-shadow: inset 0 calc(-1 * var(--tcw-tab-line)) 0 var(--tcw-accent);
  font-weight: var(--tcw-weight-strong);
}

.tcw-ss-type:focus-visible,
.tcw-ss-remove:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* The exchanges at the end of the row, as wide as the longest up to 144. */
.tcw-root .tcw-ss-exchange-filter {
  flex: none;
  width: auto;
  max-width: 144px;
  height: var(--tcw-control-h);
  margin-inline-start: auto;
  padding-block: 0;
  font-size: var(--tcw-font-size-sm);
}

/* What scrolls is one grid, and the heads, the list and each row are its subgrids, so a column is
   as wide in every row: the badge, the symbol up to a quarter of the list (144 at 610, 233 in a wide
   dialog, the next Fibonacci number), the name the rest, the kind up to 89, the exchange up to 144
   ('XYZ · HYPERLIQUID' whole), the check. An empty cell keeps its column. */
.tcw-ss-results {
  display: grid;
  grid-template-columns: max-content fit-content(clamp(144px, 25%, 233px)) minmax(0, 1fr) fit-content(89px) fit-content(144px) auto;
  align-content: start;
  column-gap: var(--tcw-space-4);
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  /* A row the arrows reach scrolls in below the heads, not under them. */
  scroll-padding-block-start: calc(var(--tcw-ss-head-h) + var(--tcw-space-2));
  padding: 0 var(--tcw-space-4) var(--tcw-space-5);
}

/* Comparing, under a heading of its own as well. */
.tcw-ss--compare .tcw-ss-results {
  scroll-padding-block-start: calc(var(--tcw-ss-head-h) + var(--tcw-space-5) + var(--tcw-space-2) + var(--tcw-font-size-xs) * 1.5);
}

.tcw-ss-results > * {
  grid-column: 1 / -1;
}

.tcw-ss-columns,
.tcw-ss-list,
.tcw-ss-added,
.tcw-ss-row,
.tcw-ss-added-row {
  display: grid;
  grid-column: 1 / -1;
  /* Where subgrids aren't drawn: fixed columns, the rest sized row by row. */
  grid-template-columns: var(--tcw-control-h-sm) 89px minmax(0, 1fr) auto auto auto;
  grid-template-columns: subgrid;
  align-items: center;
  column-gap: inherit;
}

/* The heads stay at the top while the rows scroll under them. */
.tcw-ss-columns {
  position: sticky;
  top: 0;
  z-index: 2;
  height: var(--tcw-ss-head-h);
  margin-bottom: var(--tcw-space-2);
  padding: 0 var(--tcw-space-4);
  background: var(--tcw-bg-elevated);
  box-shadow: 0 1px 0 var(--tcw-divider);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
  white-space: nowrap;
}

.tcw-ss-head {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tcw-ss-head:nth-child(1) { grid-column: 1; }
.tcw-ss-head:nth-child(2) { grid-column: 2; }
.tcw-ss-head:nth-child(3) { grid-column: 3; }
.tcw-ss-head:nth-child(4) { grid-column: 4; justify-self: end; }
.tcw-ss-head:nth-child(5) { grid-column: 5; justify-self: end; }

.tcw-ss-row {
  min-height: var(--tcw-menu-item-h);
  padding: 0 var(--tcw-space-4);
  border-radius: var(--tcw-menu-item-radius);
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-ss-row.tcw-selected {
  background: var(--tcw-hover-bg);
}

/* The logo, or the ticker's first letter on a tint of its kind's colour, cornered as the look's tags. */
.tcw-ss-badge {
  --tcw-ss-kind: var(--tcw-text-dim);
  grid-column: 1;
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h-sm);
  height: var(--tcw-control-h-sm);
  overflow: hidden;
  border-radius: var(--tcw-tag-radius);
  background: color-mix(in srgb, var(--tcw-ss-kind) 16%, transparent);
  color: var(--tcw-ss-kind);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  line-height: 1;
}

.tcw-ss-badge[data-kind='1'] { --tcw-ss-kind: var(--tcw-kind-1); }
.tcw-ss-badge[data-kind='2'] { --tcw-ss-kind: var(--tcw-kind-2); }
.tcw-ss-badge[data-kind='3'] { --tcw-ss-kind: var(--tcw-kind-3); }
.tcw-ss-badge[data-kind='4'] { --tcw-ss-kind: var(--tcw-kind-4); }
.tcw-ss-badge[data-kind='5'] { --tcw-ss-kind: var(--tcw-kind-5); }

img.tcw-ss-badge {
  background: transparent;
  object-fit: cover;
}

/* The figures of a ticker, in the mono face, left to right in any widget, at the start of its column;
   the chart's own in ink. Padding on the name's side, counted in the column, keeps the longest id a
   gap twice the columns' from the name ("BINANCE:BTCUSDT" ran into "BTC perpetual"). The cell is
   left to right itself, so the side is named, not its end. */
.tcw-ss-symbol {
  grid-column: 2;
  display: flex;
  justify-self: start;
  max-width: 100%;
  min-width: 0;
  padding-right: var(--tcw-ss-name-gap);
  overflow: hidden;
  color: var(--tcw-text);
  font-family: var(--tcw-font-mono);
  font-weight: var(--tcw-weight-strong);
  white-space: nowrap;
}

/* The ticker alone (a venue before it is the exchange column's): cut only when it is wider than its column. */
.tcw-ss-ticker {
  flex: none;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tcw-ss-row.tcw-current .tcw-ss-symbol {
  color: var(--tcw-accent);
}

.tcw-ss-symbol mark {
  background: transparent;
  color: var(--tcw-accent);
}

.tcw-ss-desc-cell {
  grid-column: 3;
  min-width: 0;
}

/* As wide as its words, at the start of the column, whichever way they run. */
.tcw-ss-desc {
  display: block;
  width: fit-content;
  max-width: 100%;
  overflow: hidden;
  color: var(--tcw-text-dim);
  font-size: var(--tcw-font-size-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* The kind as the feed wrote it, and the exchange, each at the end of its column. */
.tcw-ss-kind,
.tcw-ss-exchange {
  justify-self: end;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  font-size: var(--tcw-font-size-xs);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tcw-ss-kind {
  grid-column: 4;
  color: var(--tcw-text-muted);
}

.tcw-ss-exchange {
  grid-column: 5;
  color: var(--tcw-text-dim);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

/* The chart's symbol, or one on it already: a check in the last column. */
.tcw-ss-check {
  grid-column: 6;
  display: inline-grid;
  place-items: center;
  color: var(--tcw-accent);
}

.tcw-ss-heading[hidden] {
  display: none;
}

/* "On the chart" and "Symbols", under the heads while their rows scroll. */
.tcw-ss-heading {
  position: sticky;
  top: var(--tcw-ss-head-h);
  z-index: 1;
  padding: var(--tcw-space-5) var(--tcw-space-4) var(--tcw-space-2);
  background: var(--tcw-bg-elevated);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

.tcw-ss-added-row {
  min-height: var(--tcw-menu-item-h);
  padding: 0 var(--tcw-space-4);
  border-radius: var(--tcw-menu-item-radius);
}

.tcw-ss-added-row:hover {
  background: var(--tcw-hover-bg);
}

/* How it is compared, across the name, kind and exchange; the line's colour, where it has one of its own, where the badges are. */
.tcw-ss-way-cell {
  grid-column: 3 / 6;
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  min-width: 0;
}

.tcw-ss-swatch {
  grid-column: 1;
  justify-self: center;
  width: var(--tcw-space-4);
  height: var(--tcw-space-4);
  border-radius: var(--tcw-radius-sm);
}

.tcw-ss-way-label {
  min-width: 0;
  overflow: hidden;
  color: var(--tcw-text-dim);
  font-size: var(--tcw-font-size-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tcw-ss-remove {
  grid-column: 6;
  display: inline-grid;
  place-items: center;
  width: var(--tcw-control-h);
  height: var(--tcw-control-h);
  border: none;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
}

.tcw-ss-remove:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-red);
}

.tcw-ss-empty {
  max-width: 44ch;
  padding: var(--tcw-space-6) var(--tcw-space-4);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
  line-height: 1.5;
  text-wrap: pretty;
}

/* Under a list cut short: how many more match, for typing to narrow. */
.tcw-ss-more {
  padding: var(--tcw-space-4);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  line-height: 1.5;
}

/* The way the dialog opens too: a letter typed on the chart. */
.tcw-ss-foot {
  flex: none;
  padding: var(--tcw-space-5) var(--tcw-space-6);
  border-top: 1px solid var(--tcw-divider);
  border-radius: 0 0 var(--tcw-dialog-radius) var(--tcw-dialog-radius);
  background: var(--tcw-bg-surface);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  text-align: center;
}

/* === Go to === */

/* 377: the step of phi under the search dialogs. */
@media (min-width: 641px) {
  .tcw-modal.tcw-goto {
    width: 377px;
  }
}

.tcw-goto-form {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.tcw-goto-fields {
  display: grid;
  gap: var(--tcw-space-5);
  padding: var(--tcw-space-6) var(--tcw-space-6) var(--tcw-space-4);
}

/* The date takes the room; the time 144 beside it; a range's end named above its two. */
.tcw-goto-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 144px;
  gap: var(--tcw-space-3) var(--tcw-space-4);
  align-items: center;
}

.tcw-goto-label {
  grid-column: 1 / -1;
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

.tcw-root .tcw-goto-input {
  width: 100%;
  min-width: 0;
  height: var(--tcw-control-h);
  box-sizing: border-box;
  padding: 0 var(--tcw-space-4);
  font-size: var(--tcw-font-size);
  font-variant-numeric: tabular-nums;
}

/* No time on daily bars: the date across the row. */
.tcw-goto-input[type='date']:last-child {
  grid-column: 1 / -1;
}

/* The month under the fields, part of the dialog: no card of its own. */
.tcw-calendar.tcw-goto-calendar {
  position: static;
  width: auto;
  padding: var(--tcw-space-4) var(--tcw-space-6) var(--tcw-space-5);
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  animation: none;
}

.tcw-goto-calendar .tcw-calendar-day {
  height: 34px;
}

.tcw-goto .tcw-modal-footer {
  justify-content: flex-end;
  gap: var(--tcw-space-4);
}

.tcw-goto .tcw-modal-footer button {
  height: var(--tcw-menu-item-h);
  padding-block: 0;
}

.tcw-goto .tcw-done-btn:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* A phone: both are the widget's sheet; the search as tall as a sheet goes, its symbols up to 89
   wide. The kind's column goes (the badge's colour still tells it), the tabs scroll in one line, and
   a row is a finger's height. */
@media (max-width: 640px) {
  .tcw-modal.tcw-ss {
    /* Above the on-screen keyboard: the sheet's top stays on the screen. */
    height: calc(92vh - var(--tcw-keyboard-inset, 0px));
    height: calc(92dvh - var(--tcw-keyboard-inset, 0px));
    /* The column's room goes to the ticker; the columns' own gap is enough here. */
    --tcw-ss-name-gap: 0px;
  }

  .tcw-ss-way,
  .tcw-ss-filters {
    margin-inline: var(--tcw-space-4);
  }

  .tcw-ss-kinds {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tcw-ss-kinds::-webkit-scrollbar {
    display: none;
  }

  .tcw-root .tcw-ss-exchange-filter {
    max-width: 110px;
  }

  /* The ticker is the row's key: its column as wide as the widest ticker, up to 144 or 38.2% of the
     row, and the name gives way first. The exchange's up to 55, each cut in its own row. */
  .tcw-ss-results {
    grid-template-columns: max-content fit-content(min(144px, 38.2%)) minmax(0, 1fr) fit-content(55px) auto;
  }

  /* The head over the exchanges reads whole, over the gap before it if it must. */
  .tcw-ss-head:nth-child(5) {
    overflow: visible;
  }

  .tcw-ss-columns,
  .tcw-ss-list,
  .tcw-ss-added,
  .tcw-ss-row,
  .tcw-ss-added-row {
    grid-template-columns: var(--tcw-control-h-sm) 89px minmax(0, 1fr) auto auto;
    grid-template-columns: subgrid;
  }

  .tcw-ss-kind,
  .tcw-ss-head:nth-child(4) {
    display: none;
  }

  .tcw-ss-exchange,
  .tcw-ss-head:nth-child(5) {
    grid-column: 4;
  }

  .tcw-ss-check,
  .tcw-ss-remove {
    grid-column: 5;
  }

  .tcw-ss-way-cell {
    grid-column: 3 / 5;
  }

  .tcw-ss-row,
  .tcw-ss-added-row {
    min-height: 44px;
  }
}

/* Without a keyboard there are no letters to type on the chart. */
@media (hover: none) and (pointer: coarse) {
  .tcw-ss-foot {
    display: none;
  }
}

/* === The shortcut sheet === */

/* As wide and as still as the indicators dialog: 610, a fixed height while a search shortens the list. */
.tcw-modal.tcw-hotkey-sheet {
  width: 610px;
  height: min(610px, 86vh);
  height: min(610px, 86dvh);
  max-height: none;
}

.tcw-hotkey-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 var(--tcw-space-6) var(--tcw-space-5);
}

/* Two columns as tall as their groups, inside the box that scrolls: on the box itself, of a fixed
   height, the groups past its foot went into columns to the side, out of reach. */
.tcw-hotkey-columns {
  columns: 2;
  column-gap: var(--tcw-space-7);
}

/* A group keeps together in its column, its name above its rows. */
.tcw-hotkey-group {
  break-inside: avoid;
  padding-top: var(--tcw-space-5);
}

.tcw-hotkey-heading {
  padding-bottom: var(--tcw-space-3);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

/* What it does on the left, its keys on the right, the keys in a column of their own. */
.tcw-hotkey-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--tcw-space-4);
  min-height: calc(var(--tcw-space-6) + var(--tcw-space-3));
  padding: var(--tcw-space-2) 0;
}

.tcw-hotkey-label {
  min-width: 0;
  color: var(--tcw-text);
  font-size: var(--tcw-font-size-sm);
  line-height: 1.4;
}

.tcw-hotkey-keys {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--tcw-space-2);
  flex: none;
  max-width: 55%;
}

/* A key: its name in the mono face on a key's face. */
.tcw-hotkey-key,
.tcw-cp-key {
  display: inline-block;
  min-width: calc(var(--tcw-space-6) - var(--tcw-space-2));
  padding: 0 var(--tcw-space-3);
  border: var(--tcw-border-w) solid var(--tcw-border);
  border-bottom-width: 2px;
  border-radius: var(--tcw-tag-radius);
  background: var(--tcw-bg);
  color: var(--tcw-text-dim);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-xs);
  line-height: 1.6;
  text-align: center;
  white-space: nowrap;
}

/* A gesture is not a key: its words, quieter. */
.tcw-hotkey-gesture {
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  white-space: nowrap;
}

.tcw-hotkey-sep {
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
}

.tcw-hotkey-empty {
  padding: var(--tcw-space-6) 0;
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
}

/* How to open it again, at its foot. */
.tcw-hotkey-foot {
  flex: none;
  padding: var(--tcw-space-5) var(--tcw-space-6);
  border-top: 1px solid var(--tcw-divider);
  border-radius: 0 0 var(--tcw-dialog-radius) var(--tcw-dialog-radius);
  background: var(--tcw-bg-surface);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
}

/* === The command palette === */

/* 610 wide, a third of the way down: a launcher, not a form; its search is the dialogs' search row. */
.tcw-modal.tcw-cp {
  top: 19.1%;
  transform: translate(-50%, 0);
  width: 610px;
  max-height: min(610px, 76.4vh);
  max-height: min(610px, 76.4dvh);
  animation: none;
}

.tcw-cp-results {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  /* A row the arrows reach scrolls in below its group's heading, not under it. */
  scroll-padding-block-start: calc(var(--tcw-space-5) + var(--tcw-space-2) + var(--tcw-font-size-xs) * 1.5);
  padding: 0 var(--tcw-space-4) var(--tcw-space-4);
}

.tcw-cp-heading {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: var(--tcw-space-5) var(--tcw-space-4) var(--tcw-space-2);
  background: var(--tcw-bg-elevated);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}

.tcw-cp-row {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-4);
  min-height: var(--tcw-menu-item-h);
  padding: 0 var(--tcw-space-4);
  border-radius: var(--tcw-menu-item-radius);
  color: var(--tcw-text);
  font-size: var(--tcw-font-size);
  cursor: pointer;
}

.tcw-cp-row.tcw-selected {
  background: var(--tcw-hover-bg);
}

.tcw-cp-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* What is on now: its name in ink, a check at the end. */
.tcw-cp-row.tcw-on .tcw-cp-label {
  color: var(--tcw-accent);
}

.tcw-cp-check {
  display: inline-grid;
  place-items: center;
  flex: none;
  color: var(--tcw-accent);
}

.tcw-cp-empty {
  padding: var(--tcw-space-6) var(--tcw-space-4);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
}

/* === Layouts === */

/* 480, as the settings of an indicator: a list of names and when they were saved. On a phone, the sheet's width. */
.tcw-modal.tcw-layouts-dialog {
  max-height: min(610px, 86vh);
  max-height: min(610px, 86dvh);
}
@media (min-width: 641px) {
  .tcw-modal.tcw-layouts-dialog { width: 480px; }
}

.tcw-layouts-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--tcw-space-3) var(--tcw-space-4) var(--tcw-space-5);
}

.tcw-layouts-list {
  display: flex;
  flex-direction: column;
  gap: var(--tcw-space-1);
}

.tcw-layouts-row {
  display: flex;
  align-items: center;
  gap: var(--tcw-space-2);
  padding-inline-end: var(--tcw-space-3);
  border-radius: var(--tcw-menu-item-radius);
}

.tcw-layouts-row:hover,
.tcw-layouts-row:focus-within {
  background: var(--tcw-hover-bg);
}

/* A column for the check of the one open, so every name starts at the same place. */
.tcw-layouts-open {
  display: grid;
  grid-template-columns: var(--tcw-space-5) minmax(0, 1fr);
  column-gap: var(--tcw-space-3);
  align-items: center;
  flex: 1;
  min-width: 0;
  padding: var(--tcw-space-3) var(--tcw-space-4);
  border: none;
  border-radius: var(--tcw-menu-item-radius);
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.tcw-layouts-open:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

.tcw-layouts-name,
.tcw-layouts-meta {
  grid-column: 2;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tcw-layouts-name {
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight-strong);
}

.tcw-layouts-meta {
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-variant-numeric: tabular-nums;
}

.tcw-layouts-check {
  display: inline-grid;
  place-items: center;
  grid-column: 1;
  grid-row: 1 / span 2;
  color: var(--tcw-accent);
}

.tcw-layouts-open[aria-current='true'] .tcw-layouts-name {
  color: var(--tcw-accent);
}

/* Rename and delete show on the row in hand; always on a touch screen. */
.tcw-layouts-row .tcw-account-actions {
  display: flex;
  gap: var(--tcw-space-1);
  opacity: 0;
  transition: opacity var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-layouts-row:is(:hover, :focus-within) .tcw-account-actions,
.tcw-layouts-row .tcw-account-actions:has(.tcw-layouts-confirm) {
  opacity: 1;
}

@media (hover: none) {
  .tcw-layouts-row .tcw-account-actions {
    opacity: 1;
  }
}

.tcw-layouts-confirm {
  height: var(--tcw-control-h);
  padding: 0 var(--tcw-space-4);
  border: none;
  border-radius: var(--tcw-control-radius);
  background: var(--tcw-red);
  /* The accent fill's ink reads on the red too: dark on the dark theme's, white on the light's. */
  color: var(--tcw-accent-ink);
  font: inherit;
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  cursor: pointer;
}

.tcw-layouts-confirm:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* A phone: the sheets as tall as they go, the shortcuts in one column. */
@media (max-width: 640px) {
  .tcw-modal.tcw-hotkey-sheet {
    height: calc(92vh - var(--tcw-keyboard-inset, 0px));
    height: calc(92dvh - var(--tcw-keyboard-inset, 0px));
  }

  .tcw-hotkey-body {
    padding-inline: var(--tcw-space-4);
  }

  .tcw-hotkey-columns {
    columns: 1;
  }

  /* Their own heights outrank the sheet's: give them back its height, less the keyboard, and the palette its slide up. */
  .tcw-modal.tcw-cp,
  .tcw-modal.tcw-layouts-dialog {
    max-height: calc(92vh - var(--tcw-keyboard-inset, 0px));
    max-height: calc(92dvh - var(--tcw-keyboard-inset, 0px));
  }

  .tcw-modal.tcw-cp {
    top: auto;
    transform: none;
    animation: tcw-modal-in var(--tcw-dur-slow) var(--tcw-ease-out);
  }

  .tcw-cp-row {
    min-height: 44px;
  }
}

/* === The order ticket === */

/* 480, as a drawing's settings: the side, the order, its stop and target, then the receipt. On a phone, the sheet's width. */
.tcw-modal.tcw-order-ticket {
  max-height: min(610px, 92vh);
  max-height: min(610px, 92dvh);
}
@media (min-width: 641px) {
  .tcw-modal.tcw-order-ticket { width: 480px; }
}
.tcw-order-ticket[data-side='buy'] { --tcw-side: var(--tcw-green); }
.tcw-order-ticket[data-side='sell'] { --tcw-side: var(--tcw-red); }

.tcw-ticket-heading {
  display: flex;
  align-items: baseline;
  gap: var(--tcw-space-4);
  min-width: 0;
}
.tcw-ticket-symbol {
  overflow: hidden;
  color: var(--tcw-text-muted);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.tcw-ticket-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

/* Buy and Sell: the chosen one filled with its colour, the ground's own colour on it. */
.tcw-ticket-side {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--tcw-space-3);
  margin-bottom: var(--tcw-space-4);
}
.tcw-ticket-side-btn {
  height: 34px;
  border: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-dim);
  font: inherit;
  font-size: var(--tcw-font-size-lg);
  font-weight: var(--tcw-weight-strong);
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}
.tcw-ticket-side-btn:hover { color: var(--tcw-text); }
.tcw-ticket-buy[aria-pressed='true'] { border-color: var(--tcw-green); background: var(--tcw-green); color: var(--tcw-bg); }
.tcw-ticket-sell[aria-pressed='true'] { border-color: var(--tcw-red); background: var(--tcw-red); color: var(--tcw-bg); }
.tcw-ticket-side-btn:focus-visible { outline: none; box-shadow: var(--tcw-ring); }

/* A row's control goes under its name when they don't fit side by side (a long choice at 320 px). */
.tcw-ticket-row {
  flex-wrap: wrap;
  gap: var(--tcw-space-3) var(--tcw-space-5);
}
.tcw-ticket-market {
  color: var(--tcw-text-dim);
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
}

/* A stop or a target: its switch, its name with how far it is under it, then its price. */
.tcw-ticket-optional {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--tcw-space-4);
}
.tcw-ticket-optional-name {
  display: flex;
  flex-direction: column;
  gap: var(--tcw-space-1);
  min-width: 0;
}
.tcw-ticket-away {
  color: var(--tcw-text-muted);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-sm);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
  /* Left to right inside, but at the name's start in either direction (the column's, not its own). */
  align-self: flex-start;
}

/* The receipt: under a torn-paper rule, each sum a label and a figure in the mono type. */
.tcw-ticket-summary:not(:empty) {
  display: grid;
  gap: var(--tcw-space-2);
  margin: 0 var(--tcw-space-6) var(--tcw-space-4);
  padding-top: var(--tcw-space-4);
  border-top: var(--tcw-border-w) dashed var(--tcw-border-strong);
}
.tcw-ticket-summary-row {
  display: flex;
  justify-content: space-between;
  gap: var(--tcw-space-5);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
}
.tcw-ticket-figure {
  color: var(--tcw-text);
  font-family: var(--tcw-font-mono);
  font-variant-numeric: tabular-nums;
}
.tcw-ticket-figure.tcw-ticket-up { color: var(--tcw-green); }
.tcw-ticket-figure.tcw-ticket-down { color: var(--tcw-red); }

.tcw-ticket-problems {
  padding: 0 var(--tcw-space-6) var(--tcw-space-4);
  color: var(--tcw-red);
  font-size: var(--tcw-font-size-sm);
}
.tcw-ticket-problems p { margin: var(--tcw-space-1) 0; }

/* Cancel and Place alone, at the end, as tall as each other. */
.tcw-order-ticket .tcw-modal-footer { justify-content: flex-end; }
.tcw-order-ticket .tcw-modal-footer button { height: var(--tcw-menu-item-h); padding-block: 0; }
.tcw-ticket-place {
  height: var(--tcw-menu-item-h);
  padding-inline: var(--tcw-space-6);
  border: none;
  border-radius: var(--tcw-control-radius);
  background: var(--tcw-side, var(--tcw-accent));
  color: var(--tcw-bg);
  font: inherit;
  font-size: var(--tcw-font-size);
  font-weight: var(--tcw-weight-strong);
  cursor: pointer;
}
.tcw-ticket-place:hover:not(:disabled) { background: color-mix(in srgb, var(--tcw-side, var(--tcw-accent)) 86%, var(--tcw-text)); }
.tcw-ticket-place:disabled { opacity: 0.45; cursor: not-allowed; }
.tcw-ticket-place:focus-visible { outline: none; box-shadow: var(--tcw-ring); }

/* A phone: the ticket is a sheet above the keyboard, its controls a finger's size. */
@media (max-width: 640px) {
  .tcw-modal.tcw-order-ticket {
    max-height: calc(92vh - var(--tcw-keyboard-inset, 0px));
    max-height: calc(92dvh - var(--tcw-keyboard-inset, 0px));
  }
  .tcw-stepper .tcw-indi-input { width: 96px; }
  .tcw-stepper-btn, .tcw-segment { min-width: 34px; }
  .tcw-segment { height: 34px; }
  .tcw-stepper { height: 38px; }
}

/* Forced colours drop the box-shadow rings: an outline marks focus and the chosen side. */
@media (forced-colors: active) {
  .tcw-ticket-side-btn[aria-pressed='true'] { outline: 2px solid Highlight; }
  .tcw-ticket-place { border: 1px solid ButtonText; }
  .tcw-ticket-side-btn:focus-visible,
  .tcw-ticket-place:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; }
}
`,Vo=`/* === The dock: the panels by the chart, and their rail === */

/* In the body's row after the chart: the panel of the page open beside the chart, the rail at the outer edge
   (both mirror in a right-to-left widget). */
.tcw-dock {
  position: relative;
  display: flex;
  flex: none;
  min-height: 0;
}

/* The rail: as wide as the drawing tools on the other side, its buttons as theirs. */
.tcw-dock-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--tcw-space-2);
  width: var(--tcw-sidebar-w);
  padding: var(--tcw-space-3) 0;
  border-inline-start: var(--tcw-border-w) solid var(--tcw-border);
  background: var(--tcw-bg-surface);
}

.tcw-dock-btn {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--tcw-tool-size);
  height: var(--tcw-tool-size);
  padding: 0;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
  transition: background var(--tcw-dur-fast) var(--tcw-ease), color var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-dock-btn svg {
  width: var(--tcw-tool-icon-size);
  height: var(--tcw-tool-icon-size);
}

.tcw-dock-btn:hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

/* The page open: in ink on its wash, as a tool in use on the other side. */
.tcw-dock-btn[aria-pressed='true'] {
  background: var(--tcw-on-icon-bg, var(--tcw-accent-soft));
  color: var(--tcw-on-icon-fg, var(--tcw-accent));
}

.tcw-dock-btn:focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* The edge in focus shows as its line, in ink: a ring round a strip this thin reads as two lines. */
.tcw-dock-resize:focus-visible {
  outline: none;
}

@media (forced-colors: active) {
  .tcw-dock-resize:is(:hover, :active, :focus-visible)::after {
    background: Highlight;
  }
}

/* The panel: 262 wide to start (233 x phi^(1/4)), from 233 to 377. */
.tcw-dock-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--tcw-dock-w, 262px);
  min-height: 0;
  border-inline-start: var(--tcw-border-w) solid var(--tcw-border);
  background: var(--tcw-bg-surface);
}

/* Its edge by the chart: a strip to drag, a line in ink while in hand. */
.tcw-dock-resize {
  position: absolute;
  inset-block: 0;
  inset-inline-start: calc(var(--tcw-space-3) * -1);
  z-index: 3;
  width: calc(var(--tcw-space-3) * 2);
  cursor: col-resize;
  touch-action: none;
}

.tcw-dock-resize::after {
  content: '';
  position: absolute;
  inset-block: 0;
  inset-inline-start: calc(var(--tcw-space-3) - 1px);
  width: 2px;
  background: transparent;
  transition: background var(--tcw-dur-fast) var(--tcw-ease);
}

.tcw-dock-resize:hover::after,
.tcw-dock-resize:active::after,
.tcw-dock-resize:focus-visible::after {
  background: var(--tcw-accent);
}

/* A page's header: 34 tall (21 + 13), or a control's height where that is more, and the rule under
   it. Its height and the page's scroll padding are both these, so they never part. */
.tcw-dock-page {
  --tcw-dock-head-h: max(calc(var(--tcw-space-6) + var(--tcw-space-5)), var(--tcw-control-h));
  --tcw-dock-head-rule: 1px;
}

/* A page fills the panel and scrolls under its header; the floating panels it was lose their card. */
.tcw-dock-panel > .tcw-dock-page {
  position: static;
  inset: auto;
  display: flex;
  flex-direction: column;
  flex: 1;
  width: auto;
  max-width: none;
  max-height: none;
  min-height: 0;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  /* A row the keyboard moves to scrolls in below the header and its rule, not under them. */
  scroll-padding-block-start: calc(var(--tcw-dock-head-h) + var(--tcw-dock-head-rule));
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  animation: none;
}

/* One header for every page: its title, its own buttons, and the close at the end. */
.tcw-dock-page > :is(.tcw-watchlist-header, .tcw-alerts-header, .tcw-tree-header, .tcw-datawin-header, .tcw-syminfo-header, .tcw-ladder-header) {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: var(--tcw-space-2);
  flex: none;
  min-height: var(--tcw-dock-head-h);
  margin: 0;
  padding-block: 0;
  padding-inline: var(--tcw-space-5) var(--tcw-space-3);
  border-bottom: var(--tcw-dock-head-rule) solid var(--tcw-divider);
  background: var(--tcw-bg-surface);
  color: var(--tcw-text);
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
}

.tcw-dock-page > :is(.tcw-alerts-header, .tcw-tree-header, .tcw-datawin-header, .tcw-syminfo-header) > span:first-child {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tcw-dock-page :is(.tcw-watchlist-add, .tcw-watchlist-close, .tcw-alerts-close, .tcw-tree-close, .tcw-datawin-close, .tcw-syminfo-close, .tcw-ladder-close) {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: var(--tcw-control-h);
  height: var(--tcw-control-h);
  padding: 0;
  border: none;
  border-radius: var(--tcw-control-radius);
  background: transparent;
  color: var(--tcw-text-muted);
  cursor: pointer;
}

.tcw-dock-page :is(.tcw-watchlist-add, .tcw-watchlist-close, .tcw-alerts-close, .tcw-tree-close, .tcw-datawin-close, .tcw-syminfo-close, .tcw-ladder-close):hover {
  background: var(--tcw-hover-bg);
  color: var(--tcw-text);
}

.tcw-dock-page :is(.tcw-watchlist-add, .tcw-watchlist-close, .tcw-alerts-close, .tcw-tree-close, .tcw-datawin-close, .tcw-syminfo-close, .tcw-ladder-close):focus-visible {
  outline: none;
  box-shadow: var(--tcw-ring);
}

/* What scrolled in a box of its own on a floating panel scrolls with the page here (a phone's caps too). */
.tcw-dock-page :is(.tcw-alerts-list, .tcw-datawin-body, .tcw-watchlist-list, .tcw-tree-list) {
  max-height: none;
  overflow-y: visible;
}

.tcw-dock-page .tcw-watchlist-list {
  flex: 1;
}

/* The watchlist was a bar of its own: its width and shadow are the panel's now. It scrolls as a page
   (no overflow of its own here: this rule, as specific as the page's and later, would win). */
.tcw-dock-panel > .tcw-watchlist {
  width: auto;
  border-inline-start: none;
  box-shadow: none;
}

/* The symbol info's own padding sits under the header. */
.tcw-dock-page.tcw-syminfo > .tcw-syminfo-body {
  padding: var(--tcw-space-5);
}

/* Narrow (a phone, a narrow column): no rail; the panel rises from the bottom over the chart, 61.8% tall. */
.tcw-root[data-tcw-narrow] .tcw-dock-rail,
.tcw-root[data-tcw-narrow] .tcw-dock-resize {
  display: none;
}

.tcw-root[data-tcw-narrow] .tcw-dock {
  position: static;
}

/* Above the chart's lines and tags, under its toasts; above the on-screen keyboard. */
.tcw-root[data-tcw-narrow] .tcw-dock-panel {
  position: absolute;
  inset-inline: 0;
  bottom: var(--tcw-keyboard-inset, 0px);
  z-index: 38;
  width: auto;
  height: 61.8%;
  max-height: calc(100% - var(--tcw-keyboard-inset, 0px));
  border-inline-start: none;
  border-top: var(--tcw-border-w) solid var(--tcw-border-strong);
  border-radius: var(--tcw-dialog-radius) var(--tcw-dialog-radius) 0 0;
  background: var(--tcw-bg-elevated);
  box-shadow: var(--tcw-dialog-shadow);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}

.tcw-root[data-tcw-narrow] .tcw-dock-page > :is(.tcw-watchlist-header, .tcw-alerts-header, .tcw-tree-header, .tcw-datawin-header, .tcw-syminfo-header, .tcw-ladder-header) {
  background: var(--tcw-bg-elevated);
}

/* The small buttons in a panel's rows: the browser's padding left their icons 8 px wide in a 20 px button. */
:is(.tcw-tree-btn, .tcw-tree-add, .tcw-alerts-del, .tcw-watchlist-remove) {
  padding: 0;
}

:is(.tcw-tree-btn, .tcw-tree-add, .tcw-alerts-del, .tcw-watchlist-remove) svg {
  flex: none;
}

/* A page's title as the others': the watchlist's is its list's name, a menu. */
.tcw-dock-page .tcw-watchlist-name {
  height: var(--tcw-control-h);
  padding: 0 var(--tcw-space-3);
  margin-inline-start: calc(var(--tcw-space-3) * -1);
  color: var(--tcw-text);
  font-size: var(--tcw-font-size-sm);
  font-weight: var(--tcw-weight-strong);
  text-transform: none;
  letter-spacing: normal;
  flex: 0 1 auto;
}

/* Its caret beside the name, the add and close buttons at the end. */
.tcw-dock-page .tcw-watchlist-name::after {
  margin-inline-start: var(--tcw-space-3);
}

.tcw-dock-page .tcw-watchlist-add {
  margin-inline-start: auto;
}

/* === The depth ladder, a page of the dock === */

.tcw-ladder-title {
  flex: 1;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  font: inherit;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/*
 * Bid, price, ask: under the header, in the label case. The heading and each
 * row are grids of their own, so their columns are fixed shares: a row's
 * content (a mark of your orders) never moves its column off the others'.
 */
.tcw-ladder-cols,
.tcw-ladder-row {
  --tcw-ladder-columns: minmax(0, 1fr) minmax(0, 1.3fr) minmax(0, 1fr);
}
.tcw-ladder-cols {
  position: sticky;
  top: calc(var(--tcw-space-6) + var(--tcw-space-5));
  z-index: 1;
  display: grid;
  grid-template-columns: var(--tcw-ladder-columns);
  align-items: center;
  height: var(--tcw-space-6);
  padding-inline: var(--tcw-space-3);
  border-bottom: 1px solid var(--tcw-divider);
  background: var(--tcw-bg-surface);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
  text-transform: var(--tcw-label-case);
  letter-spacing: var(--tcw-label-tracking);
}
.tcw-ladder-cols span:first-child { text-align: end; padding-inline-end: var(--tcw-space-4); }
.tcw-ladder-cols span:nth-child(2) { text-align: center; }
.tcw-ladder-cols span:last-child { padding-inline-start: var(--tcw-space-4); }

.tcw-ladder-body { flex: 1; padding-inline: var(--tcw-space-3); }

/* A row 21 tall: the bid's size, the price, the ask's size, in the mono figures. */
.tcw-ladder-row {
  display: grid;
  grid-template-columns: var(--tcw-ladder-columns);
  height: var(--tcw-space-6);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-sm);
  font-variant-numeric: tabular-nums;
}
/* A side's size over a bar grown from the price outward, as long as its share of the largest. */
.tcw-ladder-cell {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-width: 0;
  padding-inline: var(--tcw-space-4);
  border: none;
  background: transparent;
  color: var(--tcw-text);
  font: inherit;
  cursor: pointer;
}
.tcw-ladder-cell::before {
  content: '';
  position: absolute;
  inset-block: 2px;
  z-index: -1;
  width: var(--w, 0%);
  border-radius: 1px;
}
.tcw-ladder-bid { justify-content: flex-end; }
.tcw-ladder-bid::before { inset-inline-end: 0; background: var(--tcw-green-soft); }
.tcw-ladder-ask { justify-content: flex-start; }
.tcw-ladder-ask::before { inset-inline-start: 0; background: var(--tcw-red-soft); }
.tcw-ladder-cell:not(:disabled):hover { background: var(--tcw-hover-bg); }
.tcw-ladder-cell:disabled { cursor: default; }
.tcw-ladder-cell:focus-visible { outline: none; box-shadow: inset var(--tcw-ring); }
.tcw-ladder-price {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--tcw-space-2);
  min-width: 0;
  overflow: hidden;
  padding-inline: var(--tcw-space-3);
  border-inline: 1px solid var(--tcw-divider);
  white-space: nowrap;
}
.tcw-ladder-price.tcw-ask { color: var(--tcw-red); }
.tcw-ladder-price.tcw-bid { color: var(--tcw-green); }
/* Your orders at a price: their quantity, stamped in the side's colour. */
.tcw-ladder-own {
  flex: none;
  padding-inline: var(--tcw-space-2);
  border-radius: 2px;
  color: var(--tcw-bg);
  font-size: var(--tcw-font-size-xs);
  font-weight: var(--tcw-weight-strong);
}
.tcw-ladder-own[data-side='buy'] { background: var(--tcw-green); }
.tcw-ladder-own[data-side='sell'] { background: var(--tcw-red); }
/* The spread, between the asks and the bids, on a torn-paper rule. */
.tcw-ladder-spread {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--tcw-space-6);
  border-block: 1px dashed var(--tcw-border-strong);
  color: var(--tcw-text-muted);
  font-family: var(--tcw-font-mono);
  font-size: var(--tcw-font-size-xs);
  font-variant-numeric: tabular-nums;
}
.tcw-ladder-empty {
  padding: var(--tcw-space-6);
  color: var(--tcw-text-muted);
  font-size: var(--tcw-font-size-sm);
  text-align: center;
}

/* Narrow (a finger, not a pointer): rows a control tall, 26 not 21. */
.tcw-root[data-tcw-narrow] .tcw-ladder-row {
  height: var(--tcw-control-h);
}

/* Forced colours drop the bars' and the marks' fills: the bars show in the system's highlight, the marks framed. */
@media (forced-colors: active) {
  .tcw-ladder-cell::before { forced-color-adjust: none; background: Highlight; opacity: 0.3; }
  .tcw-ladder-cell:focus-visible { outline: 2px solid Highlight; outline-offset: -2px; }
  .tcw-ladder-own { border: 1px solid CanvasText; }
}
`,pe=0,un="tcw-styles";function gr(){if(pe++,pe>1||document.getElementById(un))return;let t=document.createElement("style");t.id=un,t.textContent=`${Ho}
${jo}
${Wo}
${Vo}
${co()}`,document.head.insertBefore(t,document.head.firstChild)}function mr(){if(pe--,pe>0)return;let t=document.getElementById(un);t&&t.remove()}var Oa=class{constructor(t,e={}){c(this,"trigger");c(this,"panel");c(this,"_isOpen",!1);c(this,"onOutsideClick");c(this,"onEscapeKey");c(this,"onTriggerClick");c(this,"layer");c(this,"align");c(this,"onAway",()=>this.close());c(this,"onScroll",t=>{t.target instanceof Node&&this.panel.contains(t.target)||this.close()});this.trigger=t,this.layer=e.layer??null,this.align=e.align??"left",this.panel=document.createElement("div"),this.panel.className="tcw-dropdown",this.panel.style.minWidth=e.width??"200px",this.panel.style.display="none",this.layer?(this.layer().appendChild(this.panel),this.panel.addEventListener("click",()=>this.close())):(this.align==="right"?this.panel.style.insetInlineEnd="0px":this.panel.style.insetInlineStart="0px",t.style.position="relative",t.appendChild(this.panel)),this.onTriggerClick=()=>{this._isOpen?this.close():this.open()},this.onOutsideClick=n=>{let a=n.target;!this.trigger.contains(a)&&!this.panel.contains(a)&&this.close()},this.onEscapeKey=n=>{n.key==="Escape"&&this.close()},t.addEventListener("click",this.onTriggerClick)}setContent(t){this.panel.innerHTML=t}open(){if(!this._isOpen){if(this._isOpen=!0,this.layer){let t=this.layer();this.panel.parentElement!==t&&t.appendChild(this.panel)}this.panel.style.display="",this.layer&&(this.place(),window.addEventListener("resize",this.onAway),document.addEventListener("scroll",this.onScroll,{capture:!0,passive:!0})),document.addEventListener("pointerdown",this.onOutsideClick),document.addEventListener("keydown",this.onEscapeKey)}}close(){this._isOpen&&(this._isOpen=!1,this.panel.style.display="none",document.removeEventListener("pointerdown",this.onOutsideClick),document.removeEventListener("keydown",this.onEscapeKey),window.removeEventListener("resize",this.onAway),document.removeEventListener("scroll",this.onScroll,{capture:!0}))}isOpen(){return this._isOpen}destroy(){this.close(),this.trigger.removeEventListener("click",this.onTriggerClick),this.panel.remove()}place(){Rn(this.panel,this.trigger,this.align)}},qo=["1m","3m","5m","15m","30m","1h","2h","4h","1d","1w","1M"],Uo=["1m","5m","15m","1h","4h","1d"],Ko=6;function Hn(t){let e=t.slice(-1);return e==="h"||e==="d"||e==="w"?t.slice(0,-1)+e.toUpperCase():t}var br=t=>Number.isFinite(A(t))||mt(t)!==null,jn=(t,e)=>{let n=mt(t),a=mt(e);return n!==null||a!==null?n===null?1:a===null?-1:n-a:A(t)-A(e)};function Go(t,e){let n=e!=null&&e.length?e:null,a=t!=null&&t.length?t:n??qo;return[...new Set(a)].filter(i=>br(i)&&(!n||n.includes(i))).sort(jn)}function _o(t,e,n=!1){if(e!=null&&e.length)return t.filter(i=>e.includes(i));if(n)return[...t];let a=t.filter(i=>Uo.includes(i));return a.length>0?a:t.slice(0,Ko)}var Na=9999,Zo={"":"m",s:"s",S:"s",m:"m",h:"h",H:"h",d:"d",D:"d",w:"w",W:"w",M:"M"},Fa={s:["m",60],m:["h",60],h:["d",24]};function pn(t){let e=/^(\d+)([a-zA-Z]?)$/.exec(t.trim());if(!e)return null;if(e[2]==="T"||e[2]==="t"){let r=`${Number(e[1])}T`;return Number(e[1])<=Na&&mt(r)!==null?r:null}let n=Number(e[1]),a=Zo[e[2]];if(!a||!Number.isSafeInteger(n)||n<1)return null;for(let r=Fa[a];r&&n%r[1]===0;r=Fa[a])n/=r[1],a=r[0];if(n>Na)return null;let i=`${n}${a}`;return Ji(i)?i:null}function wn(t,e,n){let a=n!=null&&n.length?n:null,i=e.filter(r=>br(r)&&(!a||a.includes(r)));return[...new Set([...t,...i])].sort(jn)}var $a=["T","s","m","h","d","w","M"];function Jo(t){let e=n=>{let a=n.slice(-1);return $a.includes(a)?a:"m"};return $a.map(n=>({unit:n,timeframes:t.filter(a=>e(a.value)===n)})).filter(n=>n.timeframes.length>0)}var Ra=864e5,Xo=5/7;function Qo(t){let e=A(t.current),n=A(t.chosen);if(!Number.isFinite(e)||!Number.isFinite(n)||!(t.width>0)||!(t.spanMs>0))return t.current;let a=r=>{if(r===e)return t.barsInSpan;if(r<Ra)return t.barsInSpan*e/r;let s=t.spanMs/r;return r===Ra?s*(t.dayShare??Xo):s},i=[...new Set([...t.available,t.current])].filter(r=>{let s=A(r);return Number.isFinite(s)&&s>=n}).sort(jn);for(let r of i)if(a(A(r))*2<=t.width)return r;return i[i.length-1]??t.current}var Yo={ticket:"receipt",long:"trendingUp",short:"trendingDown",ladder:"ladder",account:"layers"},Re=["ladder","account"];function tl(t,e){let n=[];t.onOrderTicket&&n.push({id:"ticket",label:e("chartMenu.orderTicket"),parts:["orderTicket"],run:t.onOrderTicket});let a=t.onBracket;return a&&(n.push({id:"long",label:e("toolbar.longBracket"),parts:["bracketOrders","toolbar.bracketOrders"],run:()=>a("buy")}),n.push({id:"short",label:e("toolbar.shortBracket"),parts:["bracketOrders","toolbar.bracketOrders"],run:()=>a("sell")})),t.onToggleLadder&&n.push({id:"ladder",label:e("toolbar.depthLadder"),parts:["depthLadder","toolbar.depthLadder"],run:t.onToggleLadder}),t.onToggleAccount&&n.push({id:"account",label:e("toolbar.account"),parts:["accountPanel","toolbar.accountPanel"],run:t.onToggleAccount}),n}var el=class fr{constructor(e,n,a,i){c(this,"button");c(this,"menu",null);c(this,"open",new Set);this.items=e,this.t=n,this.root=a;let r=document.createElement("button");r.type="button",r.className="tcw-dropdown-trigger tcw-toolbar-overflow",r.dataset.role="trade",r.dataset.icon="trendingUp",r.title=n("toolbar.trade"),r.setAttribute("aria-haspopup","menu"),r.setAttribute("aria-expanded","false"),f(r,"toolbar.trade"),r.innerHTML=`${m("trendingUp",14)} <span class="tcw-trigger-label">${x(n("toolbar.trade"))}</span> ${m("chevronDown",12)}`,r.addEventListener("click",()=>this.toggle(i(r))),this.button=r}static create(e,n,a,i){let r=tl(e,n);return r.length>0?new fr(r,n,a,i):null}tidy(){this.button.hidden=this.items.every(e=>this.isOff(e.parts))}setOpen(e,n){let a=Re.find(i=>i===e);a&&(n?this.open.add(a):this.open.delete(a))}destroy(){var e;(e=this.menu)==null||e.destroy(),this.button.remove()}isOff(e){let n=new Set((this.root().getAttribute("data-tcw-off")??"").split(/\s+/).filter(Boolean));return e.some(a=>n.has(a))}toggle(e){var o;if((o=this.menu)!=null&&o.isOpen()){this.menu.close();return}let n=this.items.filter(l=>!this.isOff(l.parts));if(n.length===0)return;let a=n.filter(l=>!Re.includes(l.id)),i=n.filter(l=>Re.includes(l.id)),r=[...a.map(l=>({id:l.id,label:l.label,icon:Yo[l.id]})),...a.length>0&&i.length>0?["separator"]:[],...i.map(l=>({id:l.id,label:l.label,checked:this.open.has(l.id)}))],s=this.root();this.menu??(this.menu=new P(s,this.t("toolbar.trade"))),this.menu.openUnder(r,e,l=>{var h;(h=n.find(d=>d.id===l))==null||h.run()})}},nl=0,N="data-tcw-folded",al=1/64,il=["cut"],Ha={T:"toolbar.timeframes.ticks",s:"toolbar.timeframes.seconds",m:"toolbar.timeframes.minutes",h:"toolbar.timeframes.hours",d:"toolbar.timeframes.days",w:"toolbar.timeframes.weeks",M:"toolbar.timeframes.months"};function vr(t,e){var a;let n=((a=t.querySelector(".tcw-host-btn-text"))==null?void 0:a.textContent)??"";n===e?t.removeAttribute("aria-label"):t.setAttribute("aria-label",n?`${e}: ${n}`:e)}var rl=class{constructor(t,e,n,a,i){c(this,"config");c(this,"callbacks");c(this,"t");c(this,"el");c(this,"chartTypeDropdown",null);c(this,"tfGroup",null);c(this,"tfDropdown",null);c(this,"tfFavorites",[]);c(this,"uid",(nl++).toString(36));c(this,"tfRendered","");c(this,"themeBtn",null);c(this,"fullscreenBtn",null);c(this,"hostLeft",null);c(this,"hostRight",null);c(this,"moreMenu",null);c(this,"tfCurrent",null);c(this,"resizeObserver",null);c(this,"hostObserver",null);c(this,"moreBtn",null);c(this,"fitFrame",0);c(this,"destroyed",!1);c(this,"undoBtn",null);c(this,"redoBtn",null);c(this,"trade",null);c(this,"layoutShown","");c(this,"symbolShown",null);var r;if(this.host=t,this.layer=i,this.config=e,this.callbacks=n,this.t=a,this.el=document.createElement("div"),this.el.className="tcw-toolbar",f(this.el,"toolbar"),this.build(),t.appendChild(this.el),typeof ResizeObserver<"u"){this.resizeObserver=new ResizeObserver(()=>this.fit()),this.resizeObserver.observe(this.el),this.hostObserver=new ResizeObserver(()=>this.scheduleFit());for(let s of[this.hostLeft,this.hostRight])s&&this.hostObserver.observe(s)}(r=document.fonts)==null||r.ready.then(()=>this.scheduleFit())}scheduleFit(){this.destroyed||this.fitFrame||typeof requestAnimationFrame>"u"||(this.fitFrame=requestAnimationFrame(()=>{this.fitFrame=0,this.destroyed||this.fit()}))}menuAnchor(t){return(t.hasAttribute(N)||this.el.closest("[data-tcw-narrow]")!==null)&&this.moreBtn?this.moreBtn:t}fit(){let t=this.toolbarFocus(),e=this.foldedState();this.refit(),this.foldedState()!==e&&this.closeStaleMenus(),t&&this.keepFocus(t)}refit(){let{el:t}=this,e=()=>this.fits(),n=[...t.querySelectorAll(".tcw-toolbar-overflow")];for(let a of n)a.removeAttribute(N);if(t.classList.remove("tcw-toolbar--collapsed","tcw-toolbar--icons"),delete t.dataset.tcwSqueeze,!(t.clientWidth===0||e())){t.classList.add("tcw-toolbar--collapsed");for(let a=n.length-1;a>=0;a--)if(n[a].setAttribute(N,""),e())return;t.classList.add("tcw-toolbar--icons");for(let a of n)if(a.removeAttribute(N),!e()){a.setAttribute(N,"");break}for(let a of il){if(e())return;t.dataset.tcwSqueeze=a}}}fits(){let{el:t}=this,e=t.getBoundingClientRect(),n=t.offsetWidth>0&&Math.abs(e.width-t.offsetWidth)>=1?e.width/t.offsetWidth:1,a=getComputedStyle(t),i=a.direction==="rtl",r=l=>parseFloat(l)||0,s=e.width/n-(i?r(a.borderLeftWidth)+r(a.paddingLeft):r(a.borderRightWidth)+r(a.paddingRight)),o=0;for(let l of t.children){if(l.getClientRects().length===0)continue;let h=l.getBoundingClientRect();o=Math.max(o,(i?e.right-h.left:h.right-e.left)/n)}return o-s<=al}foldedState(){let t=[...this.el.querySelectorAll(".tcw-toolbar-overflow")];return`${this.el.classList.contains("tcw-toolbar--collapsed")}:${t.map(e=>Number(e.hasAttribute(N))).join("")}`}closeStaleMenus(){this.moreBtn&&P.closeAnchoredTo(this.moreBtn);for(let t of this.el.querySelectorAll(`[${N}], [${N}] button`))P.closeAnchoredTo(t)}toolbarFocus(){let t=P.focusedAnchor();if(t&&this.el.contains(t))return t;let e=document.activeElement;return e instanceof HTMLElement&&this.el.contains(e)?e:null}keepFocus(t){if(P.focusedAnchor())return;let e=t;this.shows(t)||(e=(this.moreBtn&&t!==this.moreBtn&&this.shows(this.moreBtn)?this.moreBtn:null)??this.overflowButtons().filter(n=>this.shows(n)).at(-1)),e&&document.activeElement!==e&&e.focus({preventScroll:!0})}overflowButtons(){return[...this.el.querySelectorAll("button.tcw-toolbar-overflow, .tcw-toolbar-overflow button")]}shows(t){if(t.closest("[hidden]")||t.closest(`[${N}]`)||this.isOff(t))return!1;let e=this.el.closest("[data-tcw-narrow]")!==null;return t===this.moreBtn?e||this.el.classList.contains("tcw-toolbar--collapsed"):!(e&&t.closest(".tcw-toolbar-overflow"))}isOff(t){let e=new Set((this.rootEl().getAttribute("data-tcw-off")??"").split(/\s+/).filter(Boolean));for(let n=t;n&&n!==this.el;n=n.parentElement)if((n.dataset.tcwPart??"").split(/\s+/).some(a=>e.has(a)))return!0;return!1}build(){let{config:t,callbacks:e,el:n}=this,a=document.createElement("button");if(a.className="tcw-toolbar-symbol",a.dataset.role="symbol",a.dir="ltr",f(a,"toolbar.symbol"),a.addEventListener("click",e.onSymbolClick),n.appendChild(a),e.onSymbolInfo){let d=this.iconBtn("info",this.t("symbolInfo.title"),e.onSymbolInfo);d.classList.remove("tcw-toolbar-overflow"),d.dataset.role="symbolInfo",f(d,"symbolInfo","toolbar.symbolInfo"),n.appendChild(d)}if(n.appendChild(this.sep()),this.tfFavorites=[...t.timeframeFavorites??t.timeframes.map(d=>d.value)],this.tfGroup=document.createElement("div"),this.tfGroup.className="tcw-toolbar-group tcw-tf-group",f(this.tfGroup,"toolbar.timeframes"),n.appendChild(this.tfGroup),e.onToggleTimeframeFavorite&&t.timeframes.length>0){let d=document.createElement("div");d.style.position="relative",d.style.display="inline-flex",f(d,"toolbar.timeframeMenu");let u=document.createElement("button");u.className="tcw-btn tcw-tf-more",u.dataset.role="timeframes",u.title=this.t("toolbar.timeframes"),u.setAttribute("aria-label",this.t("toolbar.timeframes")),this.tfCurrent=document.createElement("span"),this.tfCurrent.className="tcw-tf-current",u.appendChild(this.tfCurrent),u.insertAdjacentHTML("beforeend",m("chevronDown",12)),d.appendChild(u),n.appendChild(d),this.tfDropdown=new Oa(d,{width:"150px",layer:this.layer}),n.classList.add("tcw-toolbar--tf-menu"),this.buildTimeframeMenu()}n.appendChild(this.sep());let i=document.createElement("div");i.style.position="relative",i.style.display="inline-flex",f(i,"toolbar.chartType");let r=document.createElement("button");r.className="tcw-dropdown-trigger",r.dataset.role="charttype",i.appendChild(r),n.appendChild(i),this.chartTypeDropdown=new Oa(i,{width:"160px",layer:this.layer}),this.buildChartTypeMenu(),n.appendChild(this.sep());let s=document.createElement("button");if(s.type="button",s.className="tcw-dropdown-trigger",s.dataset.role="indicators",s.setAttribute("aria-haspopup","dialog"),s.setAttribute("aria-expanded","false"),f(s,"toolbar.indicators"),s.addEventListener("click",()=>e.onIndicators()),n.appendChild(s),e.onCompare){let d=document.createElement("button");d.type="button",d.className="tcw-dropdown-trigger",d.dataset.role="compare",f(d,"compare","toolbar.compare");let u=this.t("objects.compare");d.setAttribute("aria-label",u),d.title=u,d.innerHTML=`${m("plus",14)} <span class="tcw-trigger-label">${x(u)}</span>`,d.addEventListener("click",e.onCompare),n.appendChild(d)}if(this.hostLeft=this.hostGroup(),n.appendChild(this.hostLeft),e.onUndo&&e.onRedo&&(n.appendChild(this.sep()),this.undoBtn=this.iconBtn("undo",this.t("drawing.undo"),e.onUndo),this.undoBtn.dataset.role="undo",f(this.undoBtn,"toolbar.undo","sidebar.undo"),this.redoBtn=this.iconBtn("redo",this.t("drawing.redo"),e.onRedo),this.redoBtn.dataset.role="redo",f(this.redoBtn,"toolbar.redo","sidebar.redo"),n.append(this.undoBtn,this.redoBtn),this.setHistory(!1,!1)),n.appendChild(this.spacer()),e.onLayouts){let d=e.onLayouts,u=document.createElement("button");u.type="button",u.className="tcw-dropdown-trigger tcw-layouts-btn tcw-toolbar-overflow",u.dataset.role="layouts",u.dataset.icon="save",f(u,"layouts","toolbar.layouts"),u.setAttribute("aria-haspopup","menu"),u.addEventListener("click",()=>d(this.menuAnchor(u))),n.appendChild(u),this.setLayout(null,!1)}if(this.hostRight=this.hostGroup(),n.appendChild(this.hostRight),n.appendChild(this.sep()),e.onToggleReplay){let d=this.iconBtn("play",this.t("toolbar.replay"),e.onToggleReplay);d.dataset.role="replay",f(d,"replay","toolbar.replay"),n.appendChild(d)}if(e.onToggleWatchlist){let d=this.iconBtn("list",this.t("watchlist.title"),e.onToggleWatchlist);d.dataset.role="watchlist",d.setAttribute("aria-pressed","false"),f(d,"dock.watchlist"),n.appendChild(d)}if(e.onToggleObjects){let d=this.iconBtn("layers",this.t("toolbar.objects"),e.onToggleObjects);d.dataset.role="objects",d.setAttribute("aria-pressed","false"),f(d,"objectTree","toolbar.objectTree"),n.appendChild(d)}if(e.onToggleAlerts){let d=this.iconBtn("bell",this.t("toolbar.priceAlerts"),e.onToggleAlerts);d.dataset.role="alerts",d.setAttribute("aria-pressed","false"),f(d,"alerts","toolbar.alerts"),n.appendChild(d)}this.trade=el.create(e,this.t,()=>this.rootEl(),d=>this.menuAnchor(d)),this.trade&&n.appendChild(this.trade.button),n.appendChild(this.sep());let o=this.iconBtn("camera",this.t("toolbar.screenshot"),e.onScreenshot);f(o,"screenshot","toolbar.screenshot"),n.appendChild(o);let l=this.iconBtn("settings",this.t("toolbar.settings"),e.onSettings);f(l,"settings","toolbar.settings"),n.appendChild(l),this.themeBtn=this.iconBtn("moon",this.t("toolbar.toggleTheme"),e.onToggleTheme),this.themeBtn.dataset.role="theme",f(this.themeBtn,"themeToggle","toolbar.themeToggle"),n.appendChild(this.themeBtn),e.onToggleFullscreen&&(this.fullscreenBtn=this.iconBtn("maximize",this.t("toolbar.fullscreen"),e.onToggleFullscreen),this.fullscreenBtn.dataset.role="fullscreen",f(this.fullscreenBtn,"fullscreen","toolbar.fullscreen"),this.fullscreenBtn.setAttribute("aria-pressed","false"),n.appendChild(this.fullscreenBtn));let h=document.createElement("button");h.type="button",h.className="tcw-btn-icon tcw-toolbar-more",h.title=this.t("toolbar.more"),h.setAttribute("aria-haspopup","menu"),h.setAttribute("aria-expanded","false"),h.innerHTML=m("more",16),h.addEventListener("click",()=>this.toggleMore(h)),n.appendChild(h),this.moreBtn=h}toggleMore(t){if(P.closeAnchoredTo(t))return;let e=this.rootEl(),n=this.el.closest("[data-tcw-narrow]")!==null,a=[];for(let r of this.el.querySelectorAll(".tcw-toolbar-overflow")){if(this.isOff(r)||!n&&!r.hasAttribute(N))continue;let s=r instanceof HTMLButtonElement?[r]:[...r.querySelectorAll("button")];a.push(...s.filter(o=>!o.hidden&&!o.disabled&&!this.isOff(o)))}if(a.length===0)return;let i=a.map((r,s)=>{var h;let o=r.getAttribute("aria-label")||r.title||((h=r.textContent)==null?void 0:h.trim())||"",l=r.getAttribute("aria-pressed");return l===null?{id:String(s),label:o,icon:r.dataset.icon}:{id:String(s),label:o,icon:r.dataset.icon,checked:l==="true"}});this.moreMenu??(this.moreMenu=new P(e,this.t("toolbar.more"))),this.moreMenu.openUnder(i,t,r=>{var s;return(s=a[Number(r)])==null?void 0:s.click()},"end")}addHostButton(t){var a;let e=document.createElement("button");e.type="button",e.className=`${t.text||!t.icon?"tcw-btn":"tcw-btn-icon"} tcw-host-btn tcw-toolbar-overflow`,e.dataset.hostButton=t.id,typeof t.icon=="string"&&(e.dataset.icon=t.icon),e.title=t.label,t.toggle&&e.setAttribute("aria-pressed","false"),typeof t.icon=="string"?e.innerHTML=m(t.icon,14):t.icon&&e.appendChild(t.icon);let n=t.text??(t.icon?"":t.label);if(n){let i=document.createElement("span");i.className="tcw-host-btn-text",i.textContent=n,e.appendChild(i)}return vr(e,t.label),e.addEventListener("click",()=>t.onClick(e)),(a=t.side==="left"?this.hostLeft:this.hostRight)==null||a.appendChild(e),this.scheduleFit(),e}hostSlot(t){return t==="left"?this.hostLeft:this.hostRight}hostGroup(){let t=document.createElement("div");return t.className="tcw-toolbar-host",t}setSymbolSearch(t){let e=this.el.querySelector('[data-role="symbol"]');e&&(t?e.removeAttribute("aria-disabled"):e.setAttribute("aria-disabled","true"))}tidy(){var t;(t=this.trade)==null||t.tidy(),or(this.el,"tcw-toolbar-sep","tcw-toolbar-spacer"),this.scheduleFit()}setHistory(t,e){this.undoBtn&&(this.undoBtn.disabled=!t),this.redoBtn&&(this.redoBtn.disabled=!e)}rootEl(){return this.el.closest(".tcw-root")??this.host}setActive(t,e){var a;(a=this.trade)==null||a.setOpen(t,e);let n=this.el.querySelector(`[data-role="${t}"]`);n&&(n.classList.toggle("tcw-active",e),n.setAttribute("aria-pressed",String(e)))}setRailed(t,e){let n=this.el.querySelector(`[data-role="${t}"]`);n&&(n.hidden=e)}setLayout(t,e){let n=this.el.querySelector('[data-role="layouts"]');if(!n)return;let a=t??this.t("layouts.unnamed");if(this.layoutShown===`${e}:${a}`)return;this.layoutShown=`${e}:${a}`;let i=`${this.t("toolbar.layouts")}: ${a}${e?` (${this.t("layouts.unsavedChanges")})`:""}`;n.innerHTML=`${m("save",14)}<span class="tcw-layouts-label">${x(a)}</span>`+(e?'<span class="tcw-layouts-dirty" aria-hidden="true"></span>':"")+m("chevronDown",12),n.title=i,n.setAttribute("aria-label",i),this.scheduleFit()}setFullscreen(t){if(!this.fullscreenBtn)return;let e=this.t(t?"toolbar.exitFullscreen":"toolbar.fullscreen");this.fullscreenBtn.innerHTML=m(t?"minimize":"maximize",14),this.fullscreenBtn.title=e,this.fullscreenBtn.setAttribute("aria-pressed",String(t))}chartTypeLabel(t){return rr(t,this.t)}buildChartTypeMenu(){if(!this.chartTypeDropdown)return;let t=this.config.chartTypes.map(e=>`<button class="tcw-dropdown-item tcw-dropdown-item--icon" data-ct="${x(e.value)}">${cn(e.value,16)}<span>${x(this.chartTypeLabel(e))}</span></button>`).join("");this.chartTypeDropdown.setContent(t),this.chartTypeDropdown.panel.querySelectorAll(".tcw-dropdown-item").forEach(e=>{e.addEventListener("click",n=>{var i;let a=n.currentTarget.dataset.ct;this.callbacks.onChartType(a),(i=this.chartTypeDropdown)==null||i.close()})})}setSymbolDescription(t){let e=this.el.querySelector('[data-role="symbol"]');e&&(t?e.title=t:e.removeAttribute("title"))}setTimeframes(t,e){this.config={...this.config,timeframes:t},this.setTimeframeFavorites(e)}setTimeframeFavorites(t){this.tfFavorites=[...t],this.tfRendered="",this.buildTimeframeMenu()}buildTimeframeMenu(){if(!this.tfDropdown)return;let t=x(this.t("toolbar.timeframes.pin")),e=x(this.t("toolbar.timeframes.remove")),n="";for(let{unit:r,timeframes:s}of Jo(this.config.timeframes)){n+=`<div class="tcw-tf-section" data-tf-section="${r}" role="group" aria-label="${x(this.t(Ha[r]))}"><div class="tcw-dropdown-label">${x(this.t(Ha[r]))}</div>`;for(let o of s){let l=this.tfFavorites.includes(o.value),[h,d]=[x(o.value),x(o.label)];n+=`<div class="tcw-tf-row"><button class="tcw-dropdown-item" data-tf-pick="${h}">${d}</button>`+(o.custom&&this.callbacks.onRemoveTimeframe?`<button class="tcw-tf-remove" data-tf-remove="${h}" title="${e}" aria-label="${e}: ${d}">${m("x",12)}</button>`:"")+`<button class="tcw-tf-star${l?" tcw-active":""}" data-tf-star="${h}" aria-pressed="${l}" title="${t}" aria-label="${t}: ${d}">${m("star",12)}</button></div>`}n+="</div>"}if(this.callbacks.onAddTimeframe){let r=x(this.t("toolbar.timeframes.custom")),s=x(this.t("toolbar.timeframes.add"));n+=`<form class="tcw-tf-custom" ${ho("customTimeframes")} novalidate><input class="tcw-tf-custom-input" type="text" autocomplete="off" spellcheck="false" maxlength="6" placeholder="7m, 90m, 2h…" aria-label="${r}" aria-describedby="tcw-tf-hint-${this.uid}"><button type="submit" class="tcw-tf-custom-add" title="${s}" aria-label="${s}">${m("plus",12)}</button><div class="tcw-tf-custom-hint" id="tcw-tf-hint-${this.uid}" role="status"></div></form>`}this.tfDropdown.setContent(n);let a=this.tfDropdown.panel;a.querySelectorAll("[data-tf-pick]").forEach(r=>{r.addEventListener("click",()=>this.callbacks.onTimeframe(r.dataset.tfPick))}),a.querySelectorAll("[data-tf-star]").forEach(r=>{r.addEventListener("click",s=>{var o,l;s.stopPropagation(),(l=(o=this.callbacks).onToggleTimeframeFavorite)==null||l.call(o,r.dataset.tfStar)})}),a.querySelectorAll("[data-tf-remove]").forEach(r=>{r.addEventListener("click",s=>{var o,l;s.stopPropagation(),(l=(o=this.callbacks).onRemoveTimeframe)==null||l.call(o,r.dataset.tfRemove)})});let i=a.querySelector(".tcw-tf-custom");i&&this.wireCustomTimeframe(i)}wireCustomTimeframe(t){let e=t.querySelector(".tcw-tf-custom-input"),n=t.querySelector(".tcw-tf-custom-hint");t.addEventListener("click",a=>a.stopPropagation()),e.addEventListener("input",()=>{e.removeAttribute("aria-invalid"),n.textContent=""}),t.addEventListener("submit",a=>{var i,r,s,o;a.preventDefault(),a.stopPropagation(),(r=(i=this.callbacks).onAddTimeframe)!=null&&r.call(i,e.value)?(e.value="",n.textContent="",(s=this.tfDropdown)==null||s.close(),(o=this.el.querySelector('[data-role="timeframes"]'))==null||o.focus()):(e.setAttribute("aria-invalid","true"),n.textContent=this.t("toolbar.timeframes.invalid"))})}renderTimeframes(t){var a,i,r;if(!this.tfGroup)return;let e=this.config.timeframes.filter(s=>this.tfFavorites.includes(s.value)||s.value===t),n=`${e.map(s=>s.value).join(",")}|${t}`;n!==this.tfRendered&&(this.tfRendered=n,this.tfCurrent&&(this.tfCurrent.textContent=((a=this.config.timeframes.find(s=>s.value===t))==null?void 0:a.label)??t),this.tfGroup.replaceChildren(...e.map(s=>{let o=document.createElement("button");return o.className="tcw-btn",o.textContent=s.label,o.dataset.tf=s.value,o.classList.toggle("tcw-active",s.value===t),o.addEventListener("click",()=>this.callbacks.onTimeframe(s.value)),o})),(r=(i=this.tfDropdown)==null?void 0:i.panel)==null||r.querySelectorAll("[data-tf-pick]").forEach(s=>{s.classList.toggle("tcw-active",s.dataset.tfPick===t)}))}setIndicatorsOpen(t){var e;(e=this.el.querySelector('[data-role="indicators"]'))==null||e.setAttribute("aria-expanded",String(t))}renderSymbol(t){let e=this.el.querySelector('[data-role="symbol"]');if(!e||this.symbolShown===t)return;this.symbolShown=t;let n=document.createElement("span");n.className="tcw-toolbar-ticker",n.textContent=Se(t).ticker,e.replaceChildren(n),e.setAttribute("aria-label",t)}update(t){this.renderSymbol(t.symbol),this.renderTimeframes(t.timeframe);let e=this.el.querySelector('[data-role="charttype"]');if(e){let a=this.config.chartTypes.find(r=>r.value===t.chartType),i=a?this.chartTypeLabel(a):t.chartType;e.innerHTML=cn(t.chartType,16),e.title=i,e.setAttribute("aria-label",i)}let n=this.el.querySelector('[data-role="indicators"]');if(n){let a=[...t.activeIndicators.values()].filter(r=>!ke.has(r.id)).length,i=`${m("trendingUp",14)} <span class="tcw-trigger-label">${x(this.t("toolbar.indicators"))}</span>`;n.setAttribute("aria-label",this.t("toolbar.indicators")),a>0&&(i+=` <span class="tcw-badge-count">${a}</span>`),n.innerHTML=i}if(this.themeBtn){let a=t.isDark?"moon":"sun";this.themeBtn.innerHTML=m(a,14),this.themeBtn.dataset.icon=a}this.scheduleFit()}sep(){let t=document.createElement("span");return t.className="tcw-toolbar-sep",t}spacer(){let t=document.createElement("span");return t.className="tcw-toolbar-spacer",t}iconBtn(t,e,n){let a=document.createElement("button");return a.className="tcw-btn-icon tcw-toolbar-overflow",a.dataset.icon=t,a.title=e,a.innerHTML=m(t,14),a.addEventListener("click",n),a}destroy(){var t,e,n,a,i,r;this.destroyed=!0,(t=this.resizeObserver)==null||t.disconnect(),(e=this.hostObserver)==null||e.disconnect(),this.fitFrame&&cancelAnimationFrame(this.fitFrame),(n=this.chartTypeDropdown)==null||n.destroy(),(a=this.tfDropdown)==null||a.destroy(),(i=this.moreMenu)==null||i.destroy(),(r=this.trade)==null||r.destroy(),this.el.remove()}};function ja(t,e,n){t.classList.toggle("tcw-active",e),n&&t.setAttribute("aria-pressed",String(e))}function Wa(t,e,n){let a=n==null?"":String(n),i=t.querySelector(".tcw-host-btn-text");return((i==null?void 0:i.textContent)??"")===a?!1:(i||(i=document.createElement("span"),i.className="tcw-host-btn-text",t.appendChild(i)),i.textContent=a,vr(t,e),!0)}var sl=100,wt=null,gt=null,He=0,je=!1,ut=new Set;function yr(t){wt&&(wt.sources.set(t,t.version),t.subs.add(wt))}function kr(t){for(let e of[...t.subs])e.mark()}function Wn(t){for(let e of t.sources.keys())e.subs.delete(t),e instanceof ll&&e.subs.size===0&&e.release();t.sources.clear()}function xr(t){for(let[e,n]of t.sources)if(e.refresh(),e.version!==n)return!0;return!1}function Sr(t,e){Wn(t);let n=wt;wt=t;try{return e()}finally{wt=n}}var ol=class{constructor(t){c(this,"version",0);c(this,"subs",new Set);this.value=t}refresh(){}get(){return yr(this),this.value}peek(){return this.value}set(t){Object.is(t,this.value)||(this.value=t,this.version++,Vn(()=>kr(this)))}update(t){this.set(t(this.value))}},ll=class{constructor(t){c(this,"version",0);c(this,"subs",new Set);c(this,"sources",new Map);c(this,"dirty",!0);c(this,"value");c(this,"computed",!1);this.fn=t}mark(){this.dirty||(this.dirty=!0,kr(this))}refresh(){if(!this.dirty)return;if(this.computed&&!xr(this)){this.dirty=!1;return}let t=Sr(this,this.fn);this.dirty=!1,!(this.computed&&Object.is(t,this.value))&&(this.value=t,this.computed=!0,this.version++)}get(){return this.refresh(),yr(this),this.value}peek(){return this.refresh(),this.value}release(){Wn(this),this.dirty=!0,this.computed=!1}},cl=class{constructor(t){c(this,"sources",new Map);c(this,"cleanup");c(this,"disposed",!1);this.fn=t}mark(){this.disposed||ut.add(this)}run(){let t=this.cleanup;this.cleanup=void 0,t==null||t(),this.cleanup=Sr(this,this.fn)}runIfStale(){!this.disposed&&xr(this)&&this.run()}dispose(){var t;this.disposed||(this.disposed=!0,ut.delete(this),Wn(this),(t=this.cleanup)==null||t.call(this),this.cleanup=void 0)}};function hl(){if(je)return;je=!0;let t=0,e=null;try{for(;ut.size>0;){if(++t>sl)throw ut.clear(),Error("signals: an effect did not settle; it keeps changing what it reads");let n=[...ut];ut.clear();for(let a of n)try{a.runIfStale()}catch(i){e??(e={error:i})}}}finally{je=!1}if(e)throw e.error}function gn(t){return new ol(t)}function se(t){let e=new cl(t),n=()=>e.dispose();return gt==null||gt.push(n),Vn(()=>e.run()),n}function Vn(t){He++;try{return t()}finally{He--,He===0&&hl()}}function dl(){let t=[];return{run(e){let n=gt;gt=t;try{return e()}finally{gt=n}},dispose(){for(let e of t.splice(0))e()}}}var Va="--tcw-tool-fit";function ul({button:t,count:e,overflow:n,min:a}){return n<=0||e<=0||t<=a?null:Math.max(a,t-Math.ceil(n/e))}var pl=2;function wl(t){let e=parseFloat(getComputedStyle(t).getPropertyValue("--tcw-icon"));return Number.isFinite(e)?e+2*pl:0}function gl(t){var a;if(t.style.removeProperty(Va),t.clientHeight===0)return;let e=[...t.querySelectorAll(".tcw-sidebar-btn")].filter(i=>i.offsetHeight>0),n=ul({button:((a=e[0])==null?void 0:a.offsetHeight)??0,count:e.length,overflow:t.scrollHeight-t.clientHeight,min:wl(t)});n!==null&&t.style.setProperty(Va,`${n}px`)}function ml(t){let e=0,n=null,a=()=>{e||typeof requestAnimationFrame>"u"||(e=requestAnimationFrame(()=>{e=0,!n&&s&&(n=t.closest(".tcw-root"),n&&s.observe(n,{attributes:!0})),gl(t)}))},i=typeof ResizeObserver>"u"?null:new ResizeObserver(a);i==null||i.observe(t);let r=typeof MutationObserver>"u"?null:new MutationObserver(a);r==null||r.observe(t,{childList:!0,subtree:!0});let s=typeof MutationObserver>"u"?null:new MutationObserver(a),o=t.ownerDocument.defaultView;return o==null||o.addEventListener("resize",a),a(),()=>{o==null||o.removeEventListener("resize",a),e&&cancelAnimationFrame(e),i==null||i.disconnect(),r==null||r.disconnect(),s==null||s.disconnect()}}var It=16,bl=150,fl=120,Q=-2,We=[{kind:"cross",icon:"crosshairCursor",label:"drawing.cursorCross"},{kind:"dot",icon:"dotCursor",label:"drawing.cursorDot"},{kind:"arrow",icon:"cursor",label:"drawing.cursorArrow"}],qa=4;function vl(t){let e=`sidebar.${t}`;return bt.includes(e)?e:null}function Ua(t,e){for(let n of t){let a=n.tools.find(i=>i.value===e);if(a)return a.label}return e}var Ka="--tcw-fab-plot-left",yl=class{constructor(t,e,n,a=D){c(this,"config");c(this,"callbacks");c(this,"el");c(this,"groupWraps",[]);c(this,"groupButtons",[]);c(this,"groupIcons",[]);c(this,"groupTools",[]);c(this,"cursorBtn",null);c(this,"cursorWrap",null);c(this,"cursorKind","cross");c(this,"magnetBtn",null);c(this,"eraserBtn",null);c(this,"zoomBtn",null);c(this,"stayBtn",null);c(this,"lockAllBtn",null);c(this,"hideAllBtn",null);c(this,"drawings",{locked:!1,hidden:!1});c(this,"flyoutEl",null);c(this,"flyoutIdx",-1);c(this,"flyoutHideTimer",null);c(this,"flyoutSwitchTimer",null);c(this,"flyoutByKey",!1);c(this,"hostEl",null);c(this,"favoritesEl",null);c(this,"favoritesDivider",null);c(this,"favorites",[]);c(this,"fab");c(this,"fabShows","");c(this,"stopFit");c(this,"onPressAway",t=>{var n;let e=t.target;e&&(this.el.contains(e)||this.fab.contains(e)||(n=this.flyoutEl)!=null&&n.contains(e))||this.setOpen(!1)});c(this,"onEscape",t=>{t.key==="Escape"&&!this.flyoutEl&&this.setOpen(!1)});this.host=t,this.t=a,this.config=e,this.callbacks=n,this.el=document.createElement("div"),this.el.className="tcw-sidebar",f(this.el,"sidebar"),this.build(),this.el.addEventListener("scroll",()=>this.hideFlyout(),{passive:!0}),t.appendChild(this.el),this.stopFit=ml(this.el),this.fab=document.createElement("button"),this.fab.type="button",this.fab.className="tcw-sidebar-fab",this.fab.setAttribute("aria-label",this.t("drawing.tools")),this.fab.setAttribute("aria-expanded","false"),this.fab.innerHTML=m("penLine",18),f(this.fab,"sidebar"),this.fab.addEventListener("click",()=>this.setOpen(!this.isOpen())),t.appendChild(this.fab)}setPlotLeft(t){let e=`${Math.max(0,Math.round(t))}px`;this.fab.style.getPropertyValue(Ka)!==e&&this.fab.style.setProperty(Ka,e)}isNarrow(){return this.el.closest("[data-tcw-narrow]")!==null}isOpen(){return this.el.classList.contains("tcw-sidebar-open")}setOpen(t){var e;if(t!==this.isOpen())if(this.el.classList.toggle("tcw-sidebar-open",t),this.fab.setAttribute("aria-expanded",String(t)),t)document.addEventListener("pointerdown",this.onPressAway,!0),document.addEventListener("keydown",this.onEscape);else{let n=this.el.contains(document.activeElement)||!!((e=this.flyoutEl)!=null&&e.contains(document.activeElement));this.hideFlyout(),document.removeEventListener("pointerdown",this.onPressAway,!0),document.removeEventListener("keydown",this.onEscape),n&&this.isNarrow()&&this.fab.focus({preventScroll:!0})}}closeOverlay(){this.setOpen(!1)}closeForChart(){this.isNarrow()&&this.setOpen(!1)}pick(t){this.callbacks.onDrawingTool(t),this.closeForChart()}build(){let{config:t,callbacks:e,el:n}=this;this.buildCursorButton(),n.appendChild(this.divider()),e.onToggleFavorite&&(this.favorites=[...t.favorites??[]],this.favoritesEl=document.createElement("div"),this.favoritesEl.className="tcw-sidebar-favorites",f(this.favoritesEl,"sidebar.favorites"),n.appendChild(this.favoritesEl),this.favoritesDivider=this.divider(),f(this.favoritesDivider,"sidebar.favorites"),n.appendChild(this.favoritesDivider),this.renderFavorites());let a;t.drawingToolGroups.forEach((s,o)=>{if(!s.tools[0])return;s.section!==void 0&&a!==void 0&&s.section!==a&&this.appendDivider(),a=s.section;let l=document.createElement("div");l.className="tcw-tool-group-wrap";let h=vl(s.section);h&&f(l,h);let d=document.createElement("button");d.className="tcw-sidebar-btn";let u=s.tools[0].value;s.tools.length>1?d.setAttribute("aria-label",`${s.label}: ${s.tools[0].label}`):d.title=s.label;let p=document.createElement("span");if(p.className="tcw-sidebar-icon",p.innerHTML=ht(u,It),d.appendChild(p),this.groupIcons.push(p),this.groupTools.push(u),s.tools.length>1){let w=document.createElement("span");w.className="tcw-multi-dot",d.appendChild(w)}d.addEventListener("click",()=>{if(this.isNarrow()&&s.tools.length>1){this.flyoutEl&&this.flyoutIdx===o?this.hideFlyout():this.showFlyout(o);return}this.pick(this.groupTools[o])}),l.appendChild(d),l.addEventListener("mouseenter",()=>{this.isNarrow()||this.aimFlyout(o,()=>this.showFlyout(o))}),l.addEventListener("mouseleave",()=>{this.isNarrow()||(this.cancelFlyoutSwitch(),this.scheduleHideFlyout())}),s.tools.length>1&&(d.setAttribute("aria-haspopup","menu"),d.setAttribute("aria-expanded","false"),d.addEventListener("keydown",w=>{w.key==="ArrowRight"||w.key==="ArrowDown"?(w.preventDefault(),this.showFlyout(o),this.flyoutByKey=!0,this.focusFlyoutItem(0)):w.key==="Escape"&&this.flyoutEl&&(w.stopPropagation(),this.hideFlyout())})),l.addEventListener("focusout",w=>{var b;let g=w.relatedTarget;!l.contains(g)&&!((b=this.flyoutEl)!=null&&b.contains(g))&&this.scheduleHideFlyout()}),n.appendChild(l),this.groupWraps.push(l),this.groupButtons.push(d)});let i=document.createElement("div");if(i.className="tcw-sidebar-spacer",n.appendChild(i),n.appendChild(this.divider()),e.onToggleStyle){let s=document.createElement("button");s.className="tcw-sidebar-btn",s.title=this.t("drawing.style"),s.dataset.role="style",f(s,"sidebar.style"),s.innerHTML=m("palette",14);let o=e.onToggleStyle;s.addEventListener("click",()=>{o(),this.closeForChart()}),n.appendChild(s)}if(e.onToggleMagnet&&(this.magnetBtn=document.createElement("button"),this.magnetBtn.className="tcw-sidebar-btn",this.magnetBtn.title=this.t("drawing.magnet"),this.magnetBtn.innerHTML=m("magnet",14),this.magnetBtn.addEventListener("click",e.onToggleMagnet),f(this.magnetBtn,"sidebar.magnet"),n.appendChild(this.magnetBtn)),e.onToggleEraser){let s=e.onToggleEraser;this.eraserBtn=this.toggleButton("eraser",this.t("drawing.eraser"),()=>{s(),this.closeForChart()}),f(this.eraserBtn,"sidebar.eraser"),n.appendChild(this.eraserBtn)}if(e.onToggleZoomArea){let s=e.onToggleZoomArea;this.zoomBtn=this.toggleButton("zoomIn",this.t("drawing.zoomArea"),()=>{s(),this.closeForChart()}),f(this.zoomBtn,"sidebar.zoomArea"),n.appendChild(this.zoomBtn)}if(e.onToggleStayInDrawing&&(this.stayBtn=document.createElement("button"),this.stayBtn.className="tcw-sidebar-btn",this.stayBtn.dataset.role="stay",this.stayBtn.title=this.t("drawing.stay"),this.stayBtn.setAttribute("aria-pressed","false"),this.stayBtn.innerHTML=m("repeat",14),this.stayBtn.addEventListener("click",e.onToggleStayInDrawing),f(this.stayBtn,"sidebar.stayInDrawing"),n.appendChild(this.stayBtn)),this.hostEl=document.createElement("div"),this.hostEl.className="tcw-sidebar-host",n.appendChild(this.hostEl),this.appendDivider(),e.onLockAll){let s=e.onLockAll;this.lockAllBtn=this.toggleButton("lock",this.t("drawing.lockAll"),()=>s(!this.drawings.locked)),this.lockAllBtn.dataset.role="lockAll",f(this.lockAllBtn,"sidebar.lockAll"),n.appendChild(this.lockAllBtn)}if(e.onHideAll){let s=e.onHideAll;this.hideAllBtn=this.toggleButton("eyeOff",this.t("drawing.hideAll"),()=>s(!this.drawings.hidden)),this.hideAllBtn.dataset.role="hideAll",f(this.hideAllBtn,"sidebar.hideAll"),n.appendChild(this.hideAllBtn)}let r=document.createElement("button");r.className="tcw-sidebar-btn tcw-danger",r.title=this.t("drawing.clearAll"),r.innerHTML=m("trash",14),r.setAttribute("aria-haspopup","menu"),r.setAttribute("aria-expanded","false"),r.addEventListener("click",()=>e.onClear(r)),f(r,"sidebar.clear"),n.appendChild(r)}setDrawingsState(t){if(!(t.locked===this.drawings.locked&&t.hidden===this.drawings.hidden)){this.drawings={...t};for(let[e,n]of[[this.lockAllBtn,t.locked],[this.hideAllBtn,t.hidden]])e==null||e.setAttribute("aria-pressed",String(n)),e==null||e.classList.toggle("tcw-active",n)}}setFavorites(t){var e,n;this.favorites=[...t],this.renderFavorites();for(let a of((e=this.flyoutEl)==null?void 0:e.querySelectorAll(".tcw-flyout-row"))??[]){let i=this.favorites.includes(a.dataset.toolValue??"");a.classList.toggle("tcw-flyout-faved",i),(n=a.querySelector("[data-pin]"))==null||n.setAttribute("aria-pressed",String(i))}}renderFavorites(){if(!this.favoritesEl)return;this.favoritesEl.replaceChildren();let t=this.favorites.length>0;this.favoritesEl.style.display=t?"":"none",this.favoritesDivider&&(this.favoritesDivider.style.display=t?"":"none");for(let e of this.favorites){let n=document.createElement("button");n.className="tcw-sidebar-btn",n.title=y(this.t("sidebar.unpinHint"),{tool:Ua(this.config.drawingToolGroups,e)}),n.dataset.toolValue=e,n.innerHTML=ht(e,It),n.addEventListener("click",()=>this.pick(e)),n.addEventListener("contextmenu",a=>{var i,r;a.preventDefault(),(r=(i=this.callbacks).onToggleFavorite)==null||r.call(i,e)}),this.favoritesEl.appendChild(n)}}buildCursorButton(){let{callbacks:t}=this,e=document.createElement("div");e.className="tcw-cursor-wrap";let n=document.createElement("button");n.className="tcw-sidebar-btn",n.addEventListener("click",()=>{if(this.isNarrow()&&t.onCrosshairCursor){this.flyoutEl&&this.flyoutIdx===Q?this.hideFlyout():this.showCursorFlyout();return}t.onCancelDrawing(),this.closeForChart()}),f(e,"sidebar.cursor"),e.appendChild(n),this.cursorBtn=n,this.cursorWrap=e,this.showCrosshairCursor(this.cursorKind),t.onCrosshairCursor&&(n.setAttribute("aria-haspopup","menu"),n.setAttribute("aria-expanded","false"),n.addEventListener("keydown",a=>{if(a.key==="Escape"&&this.flyoutEl){a.stopPropagation(),this.hideFlyout();return}a.key!=="ArrowRight"&&a.key!=="ArrowDown"||(a.preventDefault(),this.showCursorFlyout(),this.flyoutByKey=!0,this.focusFlyoutItem(0))}),e.addEventListener("mouseenter",()=>{this.isNarrow()||this.aimFlyout(Q,()=>this.showCursorFlyout())}),e.addEventListener("mouseleave",()=>{this.isNarrow()||(this.cancelFlyoutSwitch(),this.scheduleHideFlyout())}),e.addEventListener("focusout",a=>{var r;let i=a.relatedTarget;!e.contains(i)&&!((r=this.flyoutEl)!=null&&r.contains(i))&&this.scheduleHideFlyout()})),this.el.appendChild(e)}showCrosshairCursor(t){var a;this.cursorKind=t;let e=this.cursorBtn;if(!e)return;let n=We.find(i=>i.kind===t)??We[0];e.innerHTML=m(n.icon,14),this.callbacks.onCrosshairCursor?(e.removeAttribute("title"),e.setAttribute("aria-label",`${this.t("drawing.cursor")}: ${this.t(n.label)}`)):e.title=this.t("drawing.cursor"),(a=this.flyoutEl)==null||a.querySelectorAll("[data-cursor]").forEach(i=>{let r=i.dataset.cursor===t;i.setAttribute("aria-checked",String(r)),i.classList.toggle("tcw-active",r)})}showCursorFlyout(){if(this.cancelHideFlyout(),this.flyoutEl&&this.flyoutIdx===Q)return;this.hideFlyout();let t=document.createElement("div");t.className="tcw-flyout",t.setAttribute("role","menu"),t.setAttribute("aria-label",this.t("drawing.cursors")),t.addEventListener("keydown",n=>this.onFlyoutKey(n,Q));let e=document.createElement("div");e.className="tcw-flyout-heading",e.setAttribute("role","presentation"),e.textContent=this.t("drawing.cursors"),t.appendChild(e);for(let n of We){let a=document.createElement("div");a.className="tcw-flyout-row",a.setAttribute("role","none");let i=document.createElement("button");i.className="tcw-flyout-item",i.setAttribute("role","menuitemradio"),i.tabIndex=-1,i.dataset.cursor=n.kind,i.innerHTML=m(n.icon,It);let r=document.createElement("span");r.className="tcw-flyout-name",r.textContent=this.t(n.label),i.appendChild(r),i.addEventListener("click",()=>{var s,o;this.hideFlyout(),this.callbacks.onCancelDrawing(),(o=(s=this.callbacks).onCrosshairCursor)==null||o.call(s,n.kind),this.closeForChart()}),a.appendChild(i),t.appendChild(a)}this.openFlyout(t,Q),this.showCrosshairCursor(this.cursorKind)}flyoutButton(t){return t===Q?this.cursorBtn:this.groupButtons[t]??null}flyoutWrap(t){return t===Q?this.cursorWrap:this.groupWraps[t]??null}aimFlyout(t,e){if(this.cancelFlyoutSwitch(),!this.flyoutEl||this.flyoutIdx===t){e();return}this.flyoutSwitchTimer=setTimeout(()=>{this.flyoutSwitchTimer=null,e()},fl)}cancelFlyoutSwitch(){this.flyoutSwitchTimer!==null&&(clearTimeout(this.flyoutSwitchTimer),this.flyoutSwitchTimer=null)}openFlyout(t,e){t.addEventListener("mouseenter",()=>{this.cancelHideFlyout(),this.cancelFlyoutSwitch()}),t.addEventListener("mouseleave",()=>this.scheduleHideFlyout()),t.addEventListener("focusout",a=>{var r;let i=a.relatedTarget;!t.contains(i)&&!((r=this.flyoutWrap(e))!=null&&r.contains(i))&&this.scheduleHideFlyout()}),this.flyoutEl=t,this.flyoutIdx=e,this.flyoutByKey=!1,this.host.appendChild(t);let n=this.flyoutButton(e);n&&this.placeFlyout(t,n),n==null||n.setAttribute("aria-expanded","true")}showFlyout(t){var i,r;if(this.cancelHideFlyout(),this.flyoutEl&&this.flyoutIdx===t)return;let e=this.config.drawingToolGroups[t];if(!e||e.tools.length<=1){this.hideFlyout();return}this.hideFlyout();let n=document.createElement("div");if(n.className="tcw-flyout",n.setAttribute("role","menu"),n.setAttribute("aria-label",e.label),n.addEventListener("keydown",s=>this.onFlyoutKey(s,t)),((i=e.tools[0])==null?void 0:i.heading)===void 0){let s=document.createElement("div");s.className="tcw-flyout-header",s.textContent=e.label,n.appendChild(s)}let a=this.t("drawing.pinFavorite");for(let s of e.tools){if(s.heading!==void 0){let u=document.createElement("div");u.className="tcw-flyout-heading",u.setAttribute("role","presentation"),u.textContent=s.heading,n.appendChild(u)}let o=document.createElement("div");o.className="tcw-flyout-row",o.setAttribute("role","none"),o.dataset.toolValue=s.value;let l=document.createElement("button");l.className="tcw-flyout-item",l.setAttribute("role","menuitem"),l.tabIndex=-1,l.innerHTML=ht(s.value,It);let h=document.createElement("span");h.className="tcw-flyout-name",h.textContent=s.label,l.appendChild(h);let d=(r=this.config.shortcuts)==null?void 0:r[s.value];if(d){let u=document.createElement("kbd");u.className="tcw-flyout-key",u.textContent=d,f(u,"hotkeys","hotkeys.tools"),l.appendChild(u)}if(l.dataset.toolValue=s.value,l.addEventListener("click",()=>{this.hideFlyout(),this.pick(s.value)}),o.appendChild(l),this.callbacks.onToggleFavorite){let u=this.favorites.includes(s.value);o.classList.toggle("tcw-flyout-faved",u);let p=document.createElement("button");p.type="button",p.className="tcw-flyout-pin",p.dataset.pin=s.value,p.tabIndex=-1,p.title=a,p.setAttribute("aria-label",`${a}: ${s.label}`),p.setAttribute("aria-pressed",String(u)),p.innerHTML=m("star",12),p.addEventListener("click",w=>{var g,b;w.stopPropagation(),(b=(g=this.callbacks).onToggleFavorite)==null||b.call(g,s.value)}),o.appendChild(p),l.addEventListener("contextmenu",w=>{var g,b;w.preventDefault(),(b=(g=this.callbacks).onToggleFavorite)==null||b.call(g,s.value)})}n.appendChild(o)}this.openFlyout(n,t)}flyoutItems(){return this.flyoutEl?[...this.flyoutEl.querySelectorAll(".tcw-flyout-item")]:[]}focusFlyoutItem(t){let e=this.flyoutItems();e.length!==0&&e[(t+e.length)%e.length].focus()}onFlyoutKey(t,e){var i,r;let n=this.flyoutItems(),a=n.indexOf(document.activeElement);switch(t.key){case"ArrowDown":this.focusFlyoutItem(a+1);break;case"ArrowUp":this.focusFlyoutItem(a-1);break;case"Home":this.focusFlyoutItem(0);break;case"End":this.focusFlyoutItem(n.length-1);break;case"Escape":case"ArrowLeft":t.stopPropagation(),this.hideFlyout(),(i=this.flyoutButton(e))==null||i.focus();break;case"Tab":this.hideFlyout(),(r=this.flyoutButton(e))==null||r.focus();return;default:return}t.preventDefault()}placeFlyout(t,e){var s;let n=this.host.getBoundingClientRect(),a=e.getBoundingClientRect(),i=this.el.getBoundingClientRect();t.style.maxHeight=`${Math.max(0,this.host.clientHeight-qa*2)}px`;let r=this.host.clientHeight-t.offsetHeight-qa;((s=this.host.closest("[dir]"))==null?void 0:s.getAttribute("dir"))==="rtl"?(t.style.left="",t.style.right=`${n.right-i.left}px`):(t.style.right="",t.style.left=`${i.right-n.left}px`),t.style.top=`${Math.max(0,Math.min(a.top-n.top,r))}px`}scheduleHideFlyout(){this.cancelHideFlyout(),this.flyoutHideTimer=setTimeout(()=>{this.flyoutHideTimer=null,this.hideFlyout()},bl)}cancelHideFlyout(){this.flyoutHideTimer!==null&&(clearTimeout(this.flyoutHideTimer),this.flyoutHideTimer=null)}hideFlyout(){var n;this.cancelHideFlyout(),this.cancelFlyoutSwitch();let t=this.flyoutButton(this.flyoutIdx),e=this.flyoutByKey&&((n=this.flyoutEl)==null?void 0:n.contains(document.activeElement))===!0;this.flyoutEl&&(this.flyoutEl=(this.flyoutEl.remove(),null)),t==null||t.setAttribute("aria-expanded","false"),this.flyoutIdx=-1,this.flyoutByKey=!1,e&&(t==null||t.focus())}update(t){this.cursorBtn&&this.cursorBtn.classList.toggle("tcw-active",t.activeTool===null);let e=t.activeTool??"";e!==this.fabShows&&(this.fabShows=e,this.fab.innerHTML=t.activeTool?ht(t.activeTool,18):m("penLine",18)),this.fab.classList.toggle("tcw-active",t.activeTool!==null||t.eraser||t.zoomArea);let{drawingToolGroups:n}=this.config;for(let a=0;a<n.length;a++){let i=n[a].tools.some(r=>r.value===t.activeTool);this.groupButtons[a].classList.toggle("tcw-active",i),i&&t.activeTool&&t.activeTool!==this.groupTools[a]&&(this.groupTools[a]=t.activeTool,this.groupIcons[a].innerHTML=ht(t.activeTool,It),n[a].tools.length>1&&this.groupButtons[a].setAttribute("aria-label",`${n[a].label}: ${Ua(n,t.activeTool)}`))}if(this.flyoutEl&&this.flyoutEl.querySelectorAll(".tcw-flyout-item").forEach(a=>{let i=a;i.dataset.cursor||i.classList.toggle("tcw-active",i.dataset.toolValue===t.activeTool)}),this.magnetBtn){let a=t.magnetEnabled&&t.magnetStrong;this.magnetBtn.classList.toggle("tcw-active",t.magnetEnabled),this.magnetBtn.innerHTML=m(a?"magnetStrong":"magnet",14),this.magnetBtn.title=a?this.t("drawing.magnetStrong"):t.magnetEnabled?this.t("drawing.magnetOn"):this.t("drawing.magnetOff"),this.magnetBtn.setAttribute("aria-label",this.magnetBtn.title)}for(let[a,i]of[[this.eraserBtn,t.eraser],[this.zoomBtn,t.zoomArea]])a&&(a.classList.toggle("tcw-active",i),a.setAttribute("aria-pressed",String(i)));this.stayBtn&&(this.stayBtn.classList.toggle("tcw-active",t.stayInDrawing),this.stayBtn.setAttribute("aria-pressed",String(t.stayInDrawing)))}addHostButton(t){var n;let e=document.createElement("button");return e.type="button",e.className="tcw-sidebar-btn tcw-host-btn",e.dataset.hostButton=t.id,e.title=t.label,e.setAttribute("aria-label",t.label),t.toggle&&e.setAttribute("aria-pressed","false"),typeof t.icon=="string"?e.innerHTML=m(t.icon,14):e.appendChild(t.icon),e.addEventListener("click",()=>t.onClick(e)),(n=this.hostEl)==null||n.appendChild(e),this.tidy(),e}hostSlot(){return this.hostEl}tidy(){or(this.el,"tcw-sidebar-divider","tcw-sidebar-spacer")}toggleButton(t,e,n){let a=document.createElement("button");return a.className="tcw-sidebar-btn",a.title=e,a.setAttribute("aria-label",e),a.setAttribute("aria-pressed","false"),a.innerHTML=m(t,14),a.addEventListener("click",n),a}appendDivider(){var t;(t=this.el.lastElementChild)!=null&&t.classList.contains("tcw-sidebar-divider")||this.el.appendChild(this.divider())}divider(){let t=document.createElement("div");return t.className="tcw-sidebar-divider",t}destroy(){this.stopFit(),this.setOpen(!1),this.hideFlyout(),this.fab.remove(),this.el.remove()}},Xt="data-tcw-folded",Ga="tcw-statusbar--folded",_a="tcw-statusbar--short-market",Za=1,kl=13,Ja="goto",xl="Alt+G",Xa=t=>t.goToKeys?t.goToKeys():xl;function Qa(t,e){let n=document.createElement("span");return n.className=t,n.textContent=e,n}var Sl=class{constructor(t,e,n={}){c(this,"el");c(this,"dotEl");c(this,"messageEl");c(this,"marketEl");c(this,"hostLeft");c(this,"hostRight");c(this,"clockBtn",null);c(this,"clockMenu",null);c(this,"scaleBtns",null);c(this,"scaleShown","");c(this,"marketShown","");c(this,"rightEl");c(this,"rangeEl",null);c(this,"presetBtns",[]);c(this,"moreBtn",null);c(this,"goToBtn",null);c(this,"rangeMenu",null);c(this,"resizeObserver",null);c(this,"fitFrame",0);c(this,"destroyed",!1);this.host=t,this.extras=n,this.el=document.createElement("div"),this.el.className="tcw-statusbar",f(this.el,"statusBar"),n.label&&(this.el.setAttribute("role","group"),this.el.setAttribute("aria-label",n.label)),e&&this.el.appendChild(this.buildRange(e)),this.hostLeft=this.hostGroup(),this.el.appendChild(this.hostLeft);let a=document.createElement("div");a.className="tcw-status-right",this.rightEl=a,this.hostRight=this.hostGroup(),a.appendChild(this.hostRight);let i=document.createElement("div");i.className="tcw-status-indicator",f(i,"statusBar.connection"),this.dotEl=document.createElement("span"),this.dotEl.className="tcw-status-dot",i.appendChild(this.dotEl),this.messageEl=document.createElement("span"),i.appendChild(this.messageEl),this.marketEl=document.createElement("span"),this.marketEl.className="tcw-status-market",this.marketEl.hidden=!0,f(this.marketEl,"statusBar.market"),a.appendChild(this.marketEl),a.appendChild(i),n.clock&&a.appendChild(this.buildClock(n.clock)),n.scale&&a.appendChild(this.buildScale(n.scale)),this.el.appendChild(a),t.appendChild(this.el),this.watchWidths(a)}watchWidths(t){var e;if(typeof ResizeObserver<"u"){this.resizeObserver=new ResizeObserver(()=>this.scheduleFit());for(let n of[this.el,t,this.hostLeft])this.resizeObserver.observe(n)}(e=document.fonts)==null||e.ready.then(()=>this.scheduleFit())}scheduleFit(){this.destroyed||this.fitFrame||typeof requestAnimationFrame>"u"||(this.fitFrame=requestAnimationFrame(()=>{this.fitFrame=0,this.destroyed||this.fit()}))}fit(){var n;let t=this.foldedCount(),e=this.rangeFocus();this.refit(),this.foldedCount()!==t&&((n=this.rangeMenu)==null||n.close()),this.keepFocus(e)}refit(){let t=this.foldSteps(),e=this.goToBtn?[...this.presetBtns,this.goToBtn]:this.presetBtns,n=i=>{let r=new Set(t.slice(0,i));for(let s of e)s.toggleAttribute(Xt,r.has(s));this.el.classList.toggle(Ga,i>0)};if(n(0),this.el.classList.remove(_a),this.el.clientWidth===0||this.fits())return;let a=0;for(;a<t.length;)if(n(++a),this.fits())return;if(!(this.marketEl.hidden||this.isOff(this.marketEl))){for(this.el.classList.add(_a);a>0;a--)if(n(a-1),!this.fits()){n(a);return}}}fits(){return this.rangeFits()&&this.rightFits()}rangeFits(){let t=this.rangeEl;return!t||t.scrollWidth<=t.clientWidth+Za}rightFits(){if(this.rightEl.offsetParent!==this.el)return!0;let t=getComputedStyle(this.el),e=this.rightEl.offsetLeft;return(t.direction==="rtl"?(parseFloat(t.paddingLeft)||0)-e:e+this.rightEl.offsetWidth-(this.el.clientWidth-(parseFloat(t.paddingRight)||0)))<=Za}foldedCount(){var t;return((t=this.rangeEl)==null?void 0:t.querySelectorAll(`[${Xt}]`).length)??0}rangeFocus(){var e,n;if((e=this.rangeMenu)!=null&&e.hasFocus())return this.moreBtn;let t=document.activeElement;return t instanceof HTMLElement&&((n=this.rangeEl)!=null&&n.contains(t))?t:null}keepFocus(t){var n;if(!t||(n=this.rangeMenu)!=null&&n.isOpen())return;let e=this.focusAfterRefit(t);e===this.el?this.focusBar():document.activeElement!==e&&e.focus({preventScroll:!0})}focusAfterRefit(t){if(this.shows(t))return t;let e=this.presetBtns.filter(n=>this.shows(n)).at(-1);return[t===this.moreBtn?null:this.moreBtn,this.goToBtn,e].find(n=>n!=null&&this.shows(n))??this.firstOtherControl()??this.el}firstOtherControl(){return[...this.el.querySelectorAll("button")].filter(t=>{var e;return!((e=this.rangeEl)!=null&&e.contains(t))}).find(t=>!t.disabled&&t.getClientRects().length>0)??null}focusBar(){if(document.activeElement===this.el)return;let t=()=>this.el.removeAttribute("tabindex");this.el.tabIndex=-1,this.el.addEventListener("blur",t,{once:!0}),this.el.focus({preventScroll:!0}),document.activeElement!==this.el&&(this.el.removeEventListener("blur",t),t())}shows(t){return t===this.moreBtn&&!this.el.classList.contains(Ga)?!1:!t.hasAttribute(Xt)&&!this.isOff(t)}foldSteps(){if(this.presetBtns.length===0||this.isOff(this.presetBtns[0]))return[];let t=[...this.presetBtns].reverse();return this.goToBtn&&t.push(this.goToBtn),t}isOff(t){let e=((this.el.closest(".tcw-root")??this.host).getAttribute("data-tcw-off")??"").split(/\s+/).filter(Boolean);return(t.dataset.tcwPart??"").split(/\s+/).some(n=>e.includes(n))}update(t){this.dotEl.className="tcw-status-dot",t.connectionState==="connected"?this.dotEl.classList.add("tcw-connected"):t.connectionState==="error"&&this.dotEl.classList.add("tcw-error"),this.messageEl.textContent=t.message}tick(){if(!this.clockBtn||!this.extras.clock)return;let{time:t,zone:e}=this.extras.clock.now(),n=`${t} ${e}`;this.clockBtn.textContent!==n&&(this.clockBtn.textContent=n)}setScale(t){var n,a,i;let e=`${t.mode}|${t.auto}`;!this.scaleBtns||e===this.scaleShown||(this.scaleShown=e,(n=this.scaleBtns.percent)==null||n.setAttribute("aria-pressed",String(t.mode==="percentage")),(a=this.scaleBtns.log)==null||a.setAttribute("aria-pressed",String(t.mode==="logarithmic")),(i=this.scaleBtns.auto)==null||i.setAttribute("aria-pressed",String(t.auto)))}setMarket(t,e,n=e){let a=`${t}|${e}|${n}`;if(a===this.marketShown)return;if(this.marketShown=a,this.marketEl.hidden=t==="always",this.marketEl.dataset.state=t,t==="always"){this.marketEl.replaceChildren(),this.marketEl.removeAttribute("title");return}this.marketEl.title=e;let i=Qa("tcw-status-market-short",n);i.setAttribute("aria-hidden","true"),this.marketEl.replaceChildren(Qa("tcw-status-market-text",e),i)}addHostItem(t){let e=t.onClick,n=e?document.createElement("button"):document.createElement("span");return n.className=e?"tcw-status-host-item tcw-status-host-btn":"tcw-status-host-item",n.dataset.hostItem=t.id,n.dir="auto",n.textContent=t.text,t.label&&(n.title=t.label,e||n.setAttribute("role","group"),t.label!==t.text&&n.setAttribute("aria-label",`${t.label}: ${t.text}`)),n instanceof HTMLButtonElement&&e&&(n.type="button",n.addEventListener("click",()=>e(n))),(t.side==="left"?this.hostLeft:this.hostRight).appendChild(n),n}hostSlot(t){return t==="left"?this.hostLeft:this.hostRight}destroy(){var t,e,n;this.destroyed=!0,(t=this.resizeObserver)==null||t.disconnect(),this.fitFrame&&cancelAnimationFrame(this.fitFrame),(e=this.clockMenu)==null||e.destroy(),(n=this.rangeMenu)==null||n.destroy(),this.el.remove()}buildClock(t){let e=document.createElement("button");return e.type="button",e.className="tcw-status-clock",e.dataset.role="clock",e.dir="auto",e.title=t.label,e.setAttribute("aria-haspopup","menu"),f(e,"statusBar.clock"),e.addEventListener("click",()=>this.toggleZones(e,t)),this.clockBtn=e,this.tick(),e}toggleRangeMenu(t,e){var s;if((s=this.rangeMenu)!=null&&s.isOpen()){this.rangeMenu.close();return}let n=o=>o.hasAttribute(Xt)&&!this.isOff(o),a=e.presets.filter((o,l)=>n(this.presetBtns[l])).map(o=>{var l;return{id:o,label:((l=e.presetLabels)==null?void 0:l[o])??o}});if(this.goToBtn&&n(this.goToBtn)&&(a.length>0&&a.push("separator"),a.push({id:Ja,label:e.goToLabel,icon:"calendar",shortcut:Xa(e)})),a.length===0)return;this.rangeMenu??(this.rangeMenu=new P(this.host,e.groupLabel));let i=t.getBoundingClientRect(),r=this.host.getBoundingClientRect();this.rangeMenu.open(a,i.left-r.left,i.top-r.top,o=>o===Ja?e.onGoTo():e.onPreset(o),t,void 0,i.right-r.left)}toggleZones(t,e){var s;if((s=this.clockMenu)!=null&&s.isOpen()){this.clockMenu.close();return}let{current:n,list:a}=e.options();this.clockMenu??(this.clockMenu=new P(this.host,e.label));let i=t.getBoundingClientRect(),r=this.host.getBoundingClientRect();this.clockMenu.open(a.map(o=>({id:o.value,label:o.label,checked:o.value===n})),i.left-r.left,i.top-r.top,o=>e.onPick(o),t,void 0,i.right-r.left)}buildScale(t){var a,i;let e=document.createElement("div");e.className="tcw-status-scale",e.setAttribute("role","group"),t.labels.group&&e.setAttribute("aria-label",t.labels.group),f(e,"statusBar.scale");let n=(r,s,o)=>{let l=document.createElement("button");return l.type="button",l.className="tcw-status-scale-btn",l.dataset.scale=r,l.textContent=s,l.title=t.labels[r],l.setAttribute("aria-label",t.labels[r]),l.setAttribute("aria-pressed","false"),l.addEventListener("click",o),e.appendChild(l),l};return this.scaleBtns={percent:n("percent","%",t.onPercent),...t.onLog?{log:n("log",((a=t.texts)==null?void 0:a.log)??"log",t.onLog)}:{},auto:n("auto",((i=t.texts)==null?void 0:i.auto)??"auto",t.onAuto)},e}hostGroup(){let t=document.createElement("div");return t.className="tcw-status-host",t}buildRange(t){var r;let e=document.createElement("div");e.className="tcw-range-bar",e.setAttribute("role","group"),e.setAttribute("aria-label",t.groupLabel);for(let s of t.presets){let o=document.createElement("button");o.type="button",o.className="tcw-range-btn",o.dataset.range=s,f(o,"statusBar.range"),o.textContent=((r=t.presetLabels)==null?void 0:r[s])??s,o.addEventListener("click",()=>t.onPreset(s)),e.appendChild(o),this.presetBtns.push(o)}let n=this.rangeIconBtn("tcw-range-more","rangeMore","more",t.moreLabel);f(n,"statusBar.range"),n.setAttribute("aria-haspopup","menu"),n.setAttribute("aria-expanded","false"),n.addEventListener("click",()=>this.toggleRangeMenu(n,t)),e.appendChild(n),this.moreBtn=n;let a=this.rangeIconBtn("tcw-range-goto","goto","calendar",t.goToLabel);f(a,"goToDate","statusBar.goToDate");let i=()=>{let s=Xa(t);a.title=s?`${t.goToLabel} (${s})`:t.goToLabel};return i(),a.addEventListener("pointerover",i),a.addEventListener("focusin",i),a.addEventListener("click",t.onGoTo),e.appendChild(a),this.goToBtn=a,this.rangeEl=e,e}rangeIconBtn(t,e,n,a){let i=document.createElement("button");return i.type="button",i.className=`tcw-range-btn ${t}`,i.dataset.role=e,i.title=a,i.setAttribute("aria-label",a),i.innerHTML=m(n,kl),i}},K=[],mn=new Map,_=null,Ya=t=>{let e=t.target instanceof Node?t.target:null;e!==null&&K.some(n=>{var a;return n.contains(e)||((a=mn.get(n))==null?void 0:a.some(i=>i.contains(e)))})||(_=null)};function Cr(t,e=[]){let n=()=>{_=t},a=[t,...e];for(let i of a)i.addEventListener("pointerdown",n,!0);return K.length===0&&document.addEventListener("pointerdown",Ya,!0),K.push(t),mn.set(t,e),()=>{for(let r of a)r.removeEventListener("pointerdown",n,!0);let i=K.indexOf(t);i>=0&&K.splice(i,1),mn.delete(t),K.length===0&&document.removeEventListener("pointerdown",Ya,!0),_===t&&(_=null)}}function it(t,e=!1){let n=_!=null&&_.isConnected?_:null;if(!n){let a=document.activeElement;n=a?K.find(i=>i.contains(a))??null:null}return!n&&!e&&(n=K.find(a=>a.isConnected)??null),n!==null&&t.contains(n)}function H(){let t=document.activeElement;return!!t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable)}function Ht(){let t=document.activeElement;return t instanceof Element&&t.closest('[role="dialog"], [aria-modal="true"], [role="menu"]')!==null}var Cl={selectHint:"Click a bar to start the replay",random:"Random bar",realtime:"Back to realtime",play:"Play",pause:"Pause",stepBack:"Step back (Shift+←)",stepForward:"Step forward (Shift+→)",replay:"Replay",position:"Replay position",speed:"Speed",step:"Step",loading:"Loading chart...",selectBar:"Select bar",cancel:"Cancel",rate:"{rate}×",rateHint:"1× plays one bar a second",playingAt:"Playing at {rate}",pausedAt:"Paused at {time}",endedAt:"Replay ended at {time}"},Tl=[.1,.2,.3,.5,1,2,3,5,10,20,30,50],Ll=["full","compact","stack"],El=300,Al=2,ti=["random","stepBack","stepForward","seek","step","selectBar"],Pl=class{constructor(t,e={}){c(this,"root",null);c(this,"scrubber",null);c(this,"timeLabel",null);c(this,"playBtn",null);c(this,"realtimeBtn",null);c(this,"liveRegion",null);c(this,"hintText",null);c(this,"state","stopped");c(this,"mode","select");c(this,"ended",!1);c(this,"pending",!1);c(this,"total",0);c(this,"rate",1);c(this,"steps",[]);c(this,"step","bar");c(this,"dir","ltr");c(this,"formatRate");c(this,"where","");c(this,"announceTimer",null);c(this,"widths",new Map);c(this,"labels");c(this,"onKeydown",t=>{var n;if(t.key!==" "||this.mode!=="replay"||t.defaultPrevented)return;let e=t.target;e!==this.scrubber&&e!==this.root||(t.preventDefault(),t.stopPropagation(),(n=this.playBtn)!=null&&n.disabled||this.togglePlay())});this.callbacks=t,this.labels={...Cl,...e},this.formatRate=n=>this.labels.rate.replace("{rate}",String(n))}mount(t,e){this.root||(this.total=Math.max(0,e.total),this.rate=e.rate??1,this.steps=e.steps??[],this.step=e.step??"bar",this.dir=e.dir??"ltr",e.formatRate&&(this.formatRate=e.formatRate),this.state="paused",this.mode=e.mode??"select",this.root=document.createElement("div"),this.root.className="tcw-replay-bar",f(this.root,"replay"),this.root.setAttribute("role","group"),this.root.setAttribute("aria-label",this.labels.replay),this.root.dataset.fit="full",this.root.innerHTML=this.markup(),t.appendChild(this.root),this.wireEvents(),this.syncUi())}unmount(){var t;this.announceTimer&&clearTimeout(this.announceTimer),this.announceTimer=null,(t=this.root)==null||t.remove(),this.root=null,this.hintText=null,this.scrubber=null,this.timeLabel=null,this.playBtn=null,this.realtimeBtn=null,this.liveRegion=null,this.state="stopped",this.ended=!1,this.where=""}isMounted(){return this.root!==null}element(){return this.root}getMode(){return this.mode}setMode(t){var n,a,i,r;let e=!!((n=this.root)!=null&&n.contains(document.activeElement));this.mode=t,this.syncUi(),e&&(t==="replay"?(a=this.playBtn&&!this.playBtn.disabled?this.playBtn:this.realtimeBtn)==null||a.focus():(r=(i=this.root)==null?void 0:i.querySelector('[data-act="random"]'))==null||r.focus())}setState(t){t!==this.state&&(this.state=t,this.syncUi(),this.mode==="replay"&&(t==="playing"?this.announce(this.labels.playingAt.replace("{rate}",this.formatRate(this.rate))):t==="paused"&&this.where&&this.announce(this.labels.pausedAt.replace("{time}",this.where))))}setEnded(t){this.ended!==t&&(this.ended=t,this.syncUi(),t&&this.where&&this.announce(this.labels.endedAt.replace("{time}",this.where)))}setPending(t){var n,a;if(this.pending===t)return;this.pending=t;let e=document.activeElement;t&&e&&e!==this.playBtn&&((n=this.root)!=null&&n.contains(e))&&ti.includes(e.dataset.act??"")&&((a=this.playBtn)==null||a.focus()),this.syncUi(),t&&this.mode==="replay"&&this.announce(this.labels.loading)}isPending(){return this.pending}setSteps(t,e){var a;this.steps=t,this.step=e,this.widths.clear();let n=(a=this.root)==null?void 0:a.querySelector('[data-tcw="stepSlot"]');n&&(n.innerHTML=this.stepMarkup(),this.wireStep(),this.syncUi())}setProgress(t,e,n){this.total=e;let a=n??`${Math.min(t+1,e)} / ${e}`,i=a!==this.where;if(this.where=a,this.scrubber){this.scrubber.max=String(Math.max(0,e-1)),this.scrubber.value=String(t),this.scrubber.setAttribute("aria-valuetext",a);let s=e>1?Math.min(t,e-1)/(e-1)*100:0;this.scrubber.style.setProperty("--tcw-replay-done",`${Number(s.toFixed(Al))}%`)}if(this.timeLabel){this.timeLabel.textContent=a;let s=Number.parseFloat(this.timeLabel.style.minInlineSize)||0;a.length>s&&(this.timeLabel.style.minInlineSize=`${a.length}ch`)}let r=this.scrubber!==null&&document.activeElement===this.scrubber;i&&this.mode==="replay"&&this.state!=="playing"&&!r&&this.announce(a)}setRoom(t){let e=this.root;if(e){for(let n of Ll)if(n==="stack"||this.widthIn(n)<=t){e.dataset.fit=n,this.orderFor(n);return}}}orderFor(t){var o,l;let e=this.root,n=e==null?void 0:e.querySelector(".tcw-replay-timeline"),a=e==null?void 0:e.querySelector(".tcw-replay-transport"),i=this.realtimeBtn;if(!e||!n||!a||!i)return;let r=t==="stack";if(r===(n.nextElementSibling===i))return;let s=document.activeElement;r?a.before(n,i):((o=a.nextElementSibling)==null||o.after(n),(l=e.querySelector('[data-act="cancel"]'))==null||l.before(i)),s&&e.contains(s)&&document.activeElement!==s&&s.focus()}getFit(){var t;return((t=this.root)==null?void 0:t.dataset.fit)??"full"}destroy(){this.unmount()}widthIn(t){let e=this.root,n=`${this.mode}|${this.steps.length}|${t}`,a=this.widths.get(n);if(a!==void 0)return a;let i=e.dataset.fit;e.dataset.fit=t,e.dataset.measure="";let r=e.getBoundingClientRect().width;return delete e.dataset.measure,i&&(e.dataset.fit=i),r>0&&this.widths.set(n,r),r}markup(){let t=this.labels,e=`dir="${this.dir}"`,n=Tl.map(i=>`<option value="${i}"${i===this.rate?" selected":""}>${x(this.formatRate(i))}</option>`).join(""),a=(i,r,s,o="tcw-replay-btn",l="")=>`<button type="button" class="${o}" data-act="${i}" title="${x(r)}" aria-label="${x(r)}"${l}>${s}</button>`;return`
      <span class="tcw-replay-group tcw-replay-picking" data-mode="select">
        <span class="tcw-replay-hint" ${e}>${m("cursor",14)}<span data-tcw="hint">${x(t.selectHint)}</span></span>
        <button type="button" class="tcw-replay-text-btn tcw-replay-ghost" data-act="random" ${e}>${x(t.random)}</button>
      </span>
      <span class="tcw-replay-group tcw-replay-transport" data-mode="replay">
        ${a("stepBack",t.stepBack,m("stepBack",14))}
        ${a("play",t.play,m("play",14),"tcw-replay-btn tcw-replay-play",' aria-keyshortcuts="Space"')}
        ${a("stepForward",t.stepForward,m("stepForward",14))}
      </span>
      <span class="tcw-replay-sep" data-mode="replay" aria-hidden="true"></span>
      <span class="tcw-replay-group tcw-replay-timeline" data-mode="replay">
        <output class="tcw-replay-time" data-tcw="time" aria-hidden="true" ${e}></output>
        <input type="range" class="tcw-replay-scrubber" data-act="seek" min="0" max="${Math.max(0,this.total-1)}" value="0" step="1" aria-label="${x(t.position)}" />
      </span>
      <span class="tcw-replay-sep" aria-hidden="true"></span>
      <span class="tcw-replay-group tcw-replay-pace">
        <label class="tcw-replay-chip" data-mode="replay" title="${x(t.rateHint)}">
          <span class="tcw-replay-chip-label" ${e}>${x(t.speed)}</span>
          <select class="tcw-replay-speed" data-act="speed" dir="ltr">${n}</select>
        </label>
        <span class="tcw-replay-slot" data-tcw="stepSlot">${this.stepMarkup()}</span>
      </span>
      <span class="tcw-replay-sep" aria-hidden="true"></span>
      <span class="tcw-replay-group tcw-replay-exits">
        <span data-mode="replay" class="tcw-replay-slot">${a("selectBar",t.selectBar,m("replayPick",14))}</span>
        <button type="button" class="tcw-replay-text-btn tcw-replay-realtime" data-act="realtime" data-mode="replay" aria-label="${x(t.realtime)}" title="${x(t.realtime)}"><span class="tcw-replay-close-icon">${m("x",14)}</span><span class="tcw-replay-text" ${e}>${x(t.realtime)}</span></button>
        <button type="button" class="tcw-replay-text-btn" data-act="cancel" data-mode="select" ${e}>${x(t.cancel)}</button>
      </span>
      <span class="tcw-visually-hidden" role="status" aria-live="polite" data-tcw="announce" ${e}></span>
    `}stepMarkup(){let t=this.labels;if(this.steps.length<=1)return"";let e=this.steps.map(n=>`<option value="${x(n.value)}"${n.value===this.step?" selected":""}>${x(n.label)}</option>`).join("");return`<label class="tcw-replay-chip"><span class="tcw-replay-chip-label" dir="${this.dir}">${x(t.step)}</span><select class="tcw-replay-speed tcw-replay-step" data-act="step" dir="ltr">${e}</select></label>`}wireStep(){var t,e;(e=(t=this.root)==null?void 0:t.querySelector('[data-act="step"]'))==null||e.addEventListener("change",n=>{var a,i;this.step=n.target.value,(i=(a=this.callbacks).onStepChange)==null||i.call(a,this.step)})}wireEvents(){var n,a;let t=this.root;if(!t)return;this.hintText=t.querySelector('[data-tcw="hint"]'),this.scrubber=t.querySelector('input[data-act="seek"]'),this.timeLabel=t.querySelector('[data-tcw="time"]'),this.playBtn=t.querySelector('button[data-act="play"]'),this.realtimeBtn=t.querySelector('button[data-act="realtime"]'),this.liveRegion=t.querySelector('[data-tcw="announce"]');let e=(i,r)=>{var s;return(s=t.querySelector(`[data-act="${i}"]`))==null?void 0:s.addEventListener("click",r)};e("realtime",()=>this.callbacks.onClose()),e("random",()=>this.callbacks.onRandomStart()),e("stepBack",()=>this.callbacks.onStepBack()),e("stepForward",()=>this.callbacks.onStepForward()),e("selectBar",()=>{var i,r;return(r=(i=this.callbacks).onSelectBar)==null?void 0:r.call(i)}),e("cancel",()=>(this.callbacks.onCancelPick??this.callbacks.onClose)()),e("play",()=>this.togglePlay()),(n=this.scrubber)==null||n.addEventListener("input",()=>this.callbacks.onSeek(Number(this.scrubber.value))),(a=t.querySelector('[data-act="speed"]'))==null||a.addEventListener("change",i=>{let r=Number(i.target.value);this.rate=r,this.callbacks.onSpeedChange(r)}),t.addEventListener("keydown",this.onKeydown),this.wireStep()}togglePlay(){this.state==="playing"?this.callbacks.onPause():this.callbacks.onPlay()}announce(t){this.announceTimer&&clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>{this.announceTimer=null,this.liveRegion&&(this.liveRegion.textContent=t)},El)}syncUi(){var e;let t=this.root;if(t){for(let n of t.querySelectorAll("[data-mode]"))n.hidden=n.dataset.mode!==this.mode;if(t.dataset.mode=this.mode,t.classList.toggle("tcw-replay-bar--ended",this.ended),this.syncPending(t),this.playBtn){let n=this.state==="playing";this.playBtn.innerHTML=m(n?"pause":"play",14),this.playBtn.title=n?this.labels.pause:this.labels.play,this.playBtn.setAttribute("aria-label",this.playBtn.title);let a=this.ended&&!n;a&&document.activeElement===this.playBtn&&((e=this.realtimeBtn)==null||e.focus()),this.playBtn.disabled=a}}}syncPending(t){for(let e of t.querySelectorAll(".tcw-replay-group"))this.pending?e.setAttribute("aria-busy","true"):e.removeAttribute("aria-busy");this.hintText&&(this.hintText.textContent=this.pending?this.labels.loading:this.labels.selectHint);for(let e of ti){let n=t.querySelector(`[data-act="${e}"]`);n&&(n.disabled=this.pending)}}},Ml=864e5,Dl=6e4,ei=1e3,Il=150,zl=5e3,Bl=8,Ol=class{constructor(t){c(this,"replayBar",null);c(this,"replayPollInterval",null);c(this,"replaySpeed",1);c(this,"replayBarsTotal",null);c(this,"replayStepTime",null);c(this,"replayStepsKey",null);c(this,"replayStep","auto");c(this,"replayStartSeq",0);c(this,"replayPickTime",null);c(this,"replayStartPending",!1);c(this,"replayPlayWanted",!1);c(this,"replayStepsCache",null);c(this,"replayShade",null);c(this,"hideReplayShade",()=>this.positionReplayShade(null));this.host=t,this.replayStep=t.options.replayStep??"auto"}get chart(){return this.host.chart()}get root(){return this.host.root}get chartContainer(){return this.host.chartContainer}get t(){return this.host.t}isOpen(){var t;return((t=this.replayBar)==null?void 0:t.isMounted())??!1}attach(){this.chart.on("barClick",t=>{var a,i;if(!((a=this.replayBar)!=null&&a.isMounted()))return;let{barIndex:e,bar:n}=t.payload;if(typeof e=="number"){if(this.seriesPending()){let r=(n==null?void 0:n.time)??((i=this.chart.getData()[e])==null?void 0:i.time);this.replayBar.getMode()==="select"&&typeof r=="number"&&(this.replayPickTime=r);return}if(this.replayBar.getMode()==="select"){this.startReplayAt(e,!1,!0);return}this.chart.getReplayState()==="playing"&&this.chart.replayPause(),this.chart.replaySeekToBar(e),this.replayBar.setState("paused")}}),this.chart.on("crosshairMove",t=>{var n;if(((n=this.replayBar)==null?void 0:n.getMode())!=="select"||!this.replayBar.isMounted())return;let e=t.payload.point;this.positionReplayShade(this.seriesPending()?null:(e==null?void 0:e.x)??null)}),this.chart.on("replayStep",t=>{let e=t.payload;this.replayBarsTotal=e.total,this.replayStepTime=typeof e.stepTime=="number"?e.stepTime:e.time,queueMicrotask(()=>{this.host.isDestroyed()||(e.cause==="series"?this.afterReplayCarryOver():this.syncReplayBar())})});for(let t of["resize","paneResize","paneChange"])this.chart.on(t,()=>this.layoutReplayBar());this.chart.on("replayStepsLoad",t=>{t.payload.state==="error"&&this.host.say(this.t("replay.stepsFailed"),"error")}),this.chart.on("timeframeChange",()=>this.refreshReplaySteps())}destroy(){var t,e;this.replayPollInterval&&clearInterval(this.replayPollInterval),(t=this.replayShade)==null||t.remove(),(e=this.replayBar)==null||e.destroy()}toggleReplay(){var t;(t=this.replayBar)!=null&&t.isMounted()?this.exitReplay():this.host.isOn()&&this.enterReplay()}enterReplay(){if(this.replayTotal()<2)return;let t=this.t;this.replayBar=new Pl({onPlay:()=>{var n;if(((n=this.replayBar)==null?void 0:n.getMode())==="select"){this.seriesPending()||this.startReplayAt(Math.max(1,this.replayTotal()-100),!0);return}this.replayStartPending?this.replayPlayWanted=!0:this.chart.getReplayState()==="paused"&&this.chart.replayResume(),this.syncReplayBar()},onPause:()=>{this.replayPlayWanted=!1,this.chart.replayPause(),this.syncReplayBar()},onStepBack:()=>this.stepReplay(-1),onStepForward:()=>this.stepReplay(1),onSeek:n=>{var a;this.seriesPending()||(this.chart.getReplayState()==="playing"&&this.chart.replayPause(),this.chart.replaySeek(n),(a=this.replayBar)==null||a.setState("paused"))},onSpeedChange:n=>{this.replaySpeed=n,this.chart.setReplaySpeed(n)},onRandomStart:()=>{if(this.seriesPending())return;let n=this.replayBarCount(),a=Math.max(1,Math.floor(n*.1)),i=Math.max(a,Math.floor(n*.9));this.startReplayAt(a+Math.floor(Math.random()*(i-a+1)),!1,!0)},onClose:()=>this.exitReplay(),onSelectBar:()=>this.pickReplayBarAgain(),onCancelPick:()=>this.cancelReplayPick(),onStepChange:n=>{var i;if(this.replayStep=n,((i=this.replayBar)==null?void 0:i.getMode())!=="replay")return;let a=this.chart.getReplayState()==="playing";this.startReplayAt(Math.max(0,this.chart.getReplayBarIndex()-1),a)}},{selectHint:t("replay.selectHint"),loading:t("status.loading"),random:t("replay.random"),realtime:t("replay.realtime"),play:t("replay.play"),pause:t("replay.pause"),stepBack:t("replay.stepBack"),stepForward:t("replay.stepForward"),replay:t("replay.label"),position:t("replay.position"),speed:t("replay.speed"),step:t("replay.step"),selectBar:t("replay.selectBar"),cancel:t("common.cancel"),rate:t("replay.rate"),rateHint:t("replay.rateHint"),playingAt:t("replay.playingAt"),pausedAt:t("replay.pausedAt"),endedAt:t("replay.endedAt")});let e=this.replayStepMenu();this.replayBar.mount(this.chartContainer,{total:this.replayTotal(),rate:this.replaySpeed,mode:"select",steps:e,step:this.replayStep,dir:this.root.dir==="rtl"?"rtl":"ltr",formatRate:n=>y(t("replay.rate"),{rate:n.toLocaleString(this.host.intlLocale())})}),this.watchReplayBar(),this.host.markActive(!0),this.root.setAttribute("data-tcw-replay",""),this.showReplayShade(),this.layoutReplayBar()}showReplayShade(){this.replayShade||(this.replayShade=document.createElement("div"),this.replayShade.className="tcw-replay-shade",this.replayShade.hidden=!0,this.chartContainer.appendChild(this.replayShade),this.chartContainer.addEventListener("mouseleave",this.hideReplayShade))}removeReplayShade(){var t;(t=this.replayShade)==null||t.remove(),this.replayShade=null,this.chartContainer.removeEventListener("mouseleave",this.hideReplayShade)}pickReplayBarAgain(){let t=this.replayBar;!(t!=null&&t.isMounted())||this.seriesPending()||(this.replayPlayWanted=!1,this.chart.getReplayState()==="playing"&&this.chart.replayPause(),t.setState("paused"),t.setMode("select"),this.showReplayShade(),this.layoutReplayBar())}cancelReplayPick(){let t=this.replayBar;if(t!=null&&t.isMounted()){if(!this.chart.isReplayActive()&&!this.replayStartPending){this.exitReplay();return}this.removeReplayShade(),t.setMode("replay"),this.syncReplayBar(),this.layoutReplayBar()}}layoutReplayBar(){var i;let t=(i=this.replayBar)==null?void 0:i.element();if(!t||!this.replayBar)return;let e=this.chart.getPlotRect(),n=this.chartContainer,a=r=>`${Math.max(0,Math.round(r))}px`;t.style.setProperty("--tcw-replay-foot",a(n.clientHeight-(e.y+e.height))),t.style.setProperty("--tcw-replay-plot-start",a(e.x)),t.style.setProperty("--tcw-replay-plot-end",a(n.clientWidth-(e.x+e.width))),this.replayBar.setRoom(e.width-2*Bl),this.liftOverReplayBar()}liftOverReplayBar(){var a;let t=(a=this.replayBar)==null?void 0:a.element();if(!t)return;let e=t.getBoundingClientRect().top,n=i=>{if(!i)return;let r=`${Math.max(0,Math.round(i.getBoundingClientRect().bottom-e))}px`;i.style.getPropertyValue("--tcw-replay-lift")!==r&&i.style.setProperty("--tcw-replay-lift",r)};n(this.root),n(this.host.bodyEl())}replayTimeText(){var h,d;let t=this.chart.getReplayProgress(),e=(this.chart.getReplayBarIndex()>t.current?t.time:null)??this.replayStepTime;if(e===null)return;let n=this.host.textLocale(),a=((d=(h=this.chart).getTimeZone)==null?void 0:d.call(h))??null,i=A(this.host.timeframe()),r=ze(n,{year:"numeric"},a),s={month:"short",day:"numeric"};r(e)!==r(Date.now())&&(s.year="numeric");let o=ze(n,s,a)(e);if(Number.isFinite(i)&&i>=Ml)return o;let l={hour:"2-digit",minute:"2-digit",hourCycle:"h23"};return(!Number.isFinite(i)||i<Dl)&&(l.second="2-digit"),`${o} · ${ze(n,l,a)(e)}`}replayBarCount(){return this.chart.isReplayActive()&&this.replayBarsTotal!==null?this.replayBarsTotal:this.chart.getData().length}replayFrom(t,e=!1){var n;this.host.isOn()&&((n=this.replayBar)!=null&&n.isMounted()||this.enterReplay(),this.startReplayAt(t,e))}replayStepMenu(){let t=[{value:"auto",label:this.t("replay.step.auto")},{value:"bar",label:this.t("replay.step.bar")},...this.replayStepOptions().map(e=>({value:e,label:e}))];return t.some(e=>e.value===this.replayStep)||(this.replayStep="auto"),t}refreshReplaySteps(){var e;if(!((e=this.replayBar)!=null&&e.isMounted()))return;let t=this.replayStepMenu();this.replayBar.setSteps(t,this.replayStep)}afterReplayCarryOver(){let t=this.replayBar;!(t!=null&&t.isMounted())||t.getMode()!=="replay"||(this.syncReplayBar(),!(this.replayStep==="bar"||this.chartFetchesReplaySteps())&&this.replayStepsKey!==this.replayStepsKeyNow()&&this.startReplayAt(this.chart.getReplayBarIndex(),this.chart.getReplayState()==="playing"))}startPickedReplay(){var a;let t=this.replayPickTime;if(t===null)return;if(this.host.loading.hasFailed()||((a=this.replayBar)==null?void 0:a.getMode())!=="select"){this.replayPickTime=null;return}if(this.seriesPending())return;this.replayPickTime=null;let e=this.chart.getData();if(!Nl(e,t))return;let n=0;for(;n+1<e.length&&e[n+1].time<=t;)n++;this.startReplayAt(n,!1,!0)}seriesPending(){return this.host.loading.isActive()&&!this.host.loading.hasFailed()}watchReplayBar(){this.replayPollInterval&&clearInterval(this.replayPollInterval),this.replayPollInterval=setInterval(()=>this.syncReplayBar(),Il)}startReplayAt(t,e=!1,n=!1){var p;let a=this.replayBar;if(!a)return;let i=n?this.replayBarCount():this.replayTotal(),r=Math.max(0,Math.min(Number.isFinite(t)?Math.floor(t):0,i-1)),s=(p=this.chart.getData()[r])==null?void 0:p.time;this.removeReplayShade(),a.setMode("replay"),this.layoutReplayBar();let o=++this.replayStartSeq;this.replayPlayWanted=e;let l=this.host.options.replayAnimate!==!1,h=this.chartFetchesReplaySteps(),d=w=>{this.host.isDestroyed()||this.replayBar!==a||!a.isMounted()||o!==this.replayStartSeq||(this.replayStartPending=!1,this.replayStepsKey=w?this.replayStepsKeyNow():null,this.chart.replayStart({speed:this.replaySpeed,interval:l?ei:ei/this.replayStepsPerBar(w?u:null),...s===void 0?{startIndex:r}:{startTime:s},paused:!0,revealMarks:this.host.options.replayRevealMarks!==!1,animate:l,...h?{step:this.replayStep}:{},...w?{steps:w}:{}}),this.replayPlayWanted&&this.chart.replayResume(),this.replayPlayWanted=!1,this.syncReplayBar(),this.watchReplayBar())},u=this.replayStepInterval();if(h||u===null){d(null);return}this.replayStartPending=!0,this.replayStepsFor(u).then(w=>{o===this.replayStartSeq&&(w||this.host.say(this.t("replay.stepsFailed"),"error"),d(w))})}replayStepsKeyNow(){return`${this.host.symbol()}|${this.host.timeframe()}`}replayStepsPerBar(t){if(t===null)return 1;let e=A(this.host.timeframe())/A(t);return Number.isFinite(e)&&e>=1?Math.round(e):1}replayStepOptions(){return fs(this.host.timeframe(),t=>this.hasReplayStep(t))}hasReplayStep(t){let e=this.host.adapter();if(e)return re(e,t);let n=A(t),a=this.host.baseTimeframeMs();return this.host.baseSeries()!==null&&a>0&&n>=a&&n%a===0}replayStepInterval(){return this.replayStep==="bar"||this.replayStep==="auto"&&this.host.options.replayAnimate===!1?null:vs(this.replayStep,this.host.timeframe(),t=>this.hasReplayStep(t))}chartFetchesReplaySteps(){let t=this.host.adapter();return this.host.options.replayAnimate===!1||!t||this.replayStep==="bar"?!1:rt(t).fetchHistoryBefore!==void 0}async replayStepsFor(t){var l;let e=this.chart.getExchangeTimeZone()??null,n=this.host.symbol(),a=this.host.timeframe(),i=()=>`${n}|${a}|${t}|${e}|${this.builtStepsZone(n,t)}`;if(((l=this.replayStepsCache)==null?void 0:l.key)===i())return this.replayStepsCache.steps;let r=null,s=this.host.adapter(),o=this.host.baseSeries();if(s){let h=Math.max(1,Math.round(A(a)/A(t))),d=Math.min(zl,Math.max(this.chart.getData().length,100)*h);try{r=await rt(s).fetchHistory(n,t,d)}catch{r=null}}else o&&(r=A(t)===this.host.baseTimeframeMs()?o:pr(o,t,this.host.resampleOptions(e)));return!r||r.length===0?null:(this.replayStepsCache={key:i(),steps:r},r)}builtStepsZone(t,e){let n=this.host.adapter(),a=n?rt(n):null;if(!(a instanceof ys))return"";let i=a.bucketFor(t,e);return i?String(i.timeZone??"UTC"):""}replayTotal(){return this.chart.isReplayActive()?this.chart.getReplayProgress().total:this.chart.getData().length}syncReplayBar(){let t=this.replayBar;if(!(t!=null&&t.isMounted())||(t.setPending(this.seriesPending()),this.startPickedReplay(),this.liftOverReplayBar(),t.getMode()!=="replay"))return;if(this.replayStartPending){t.setState("paused");return}if(!this.chart.isReplayActive()){this.teardownReplayUi();return}let e=this.chart.getReplayProgress(),n=this.chart.getReplayState();t.setProgress(e.current,e.total,this.replayTimeText()),t.setState(n==="stopped"?"paused":n),t.setEnded(n!=="playing"&&e.total>0&&e.current>=e.total-1)}stepReplay(t){var a;if(((a=this.replayBar)==null?void 0:a.getMode())!=="replay"||this.seriesPending())return;let e=this.chart.getReplayProgress();this.chart.getReplayState()==="playing"&&this.chart.replayPause();let n=this.chart.getReplayBarIndex()>e.current?t>0?this.chart.getReplayBarIndex():e.current:e.current+t;this.chart.replaySeek(Math.max(0,Math.min(e.total-1,n))),this.replayBar.setState("paused"),this.syncReplayBar()}handleReplayKey(t){var a;if(t.defaultPrevented||t.isComposing||t.keyCode===229||H()||Ht()||!it(this.root,!0))return!1;let e=document.activeElement;if(e&&e!==document.body&&!this.root.contains(e)||e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable))return!1;let n=(a=this.replayBar)==null?void 0:a.getMode();return t.shiftKey&&(t.key==="ArrowRight"||t.key==="ArrowLeft")&&n==="replay"?(t.preventDefault(),t.stopPropagation(),this.stepReplay(t.key==="ArrowRight"?1:-1),!0):t.key===" "&&n==="replay"&&this.onChartSurface(e)?(t.preventDefault(),t.stopPropagation(),this.toggleReplayPlay(),!0):t.key==="Escape"&&n==="select"?(this.cancelReplayPick(),!0):!1}onChartSurface(t){return!t||!this.chartContainer.contains(t)?!1:t===this.chartContainer||t.closest('button, [role="button"], a, .tcw-replay-bar')===null}toggleReplayPlay(){if(this.replayStartPending){this.replayPlayWanted=!this.replayPlayWanted;return}this.chart.getReplayState()==="playing"?this.chart.replayPause():this.replayBarAtEnd()||this.chart.replayResume(),this.syncReplayBar()}replayBarAtEnd(){let t=this.chart.getReplayProgress();return t.total>0&&t.current>=t.total-1}positionReplayShade(t){let e=this.replayShade;if(!e)return;let n=this.chart.getPlotRect();if(t===null||t<n.x||t>n.x+n.width){e.hidden=!0;return}e.hidden=!1,e.style.left=`${t}px`,e.style.top=`${n.y}px`,e.style.width=`${n.x+n.width-t}px`,e.style.height=`${n.height}px`}exitReplay(){this.teardownReplayUi(),this.chart.replayStop()}teardownReplayUi(){var e,n,a,i;this.replayStartSeq++,this.replayPickTime=null,this.replayStartPending=!1,this.replayPlayWanted=!1,this.replayPollInterval&&(this.replayPollInterval=(clearInterval(this.replayPollInterval),null)),this.removeReplayShade();let t=!!((n=(e=this.replayBar)==null?void 0:e.element())!=null&&n.contains(document.activeElement));(a=this.replayBar)==null||a.unmount(),this.replayBar=null,this.replayBarsTotal=null,this.replayStepTime=null,this.host.markActive(!1),this.root.removeAttribute("data-tcw-replay"),this.root.style.removeProperty("--tcw-replay-lift"),(i=this.host.bodyEl())==null||i.style.removeProperty("--tcw-replay-lift"),t&&this.focusAfterReplay()}focusAfterReplay(){var a;let t=i=>!!i&&!i.hidden&&!i.closest("[hidden]")&&getComputedStyle(i).display!=="none",e=this.root.querySelector('.tcw-toolbar [data-role="replay"]'),n=this.root.querySelector(".tcw-toolbar .tcw-toolbar-more");(a=t(e)?e:t(n)?n:this.chartContainer)==null||a.focus()}};function Nl(t,e){let n=t.length;if(n===0||e<t[0].time)return!1;let a=t[n-1].time;return e<a+(n>1?a-t[n-2].time:0)||e===a}var oe=()=>typeof document<"u"&&document.hidden;function Kt(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}var Fl=class{constructor(t,e,n,a={}){c(this,"el");c(this,"headerEl");c(this,"nameBtn");c(this,"menuEl");c(this,"listEl");c(this,"headEl");c(this,"rowMap",new Map);c(this,"entries",new Map);c(this,"lists",[]);c(this,"activeList","");c(this,"active",null);c(this,"locale");c(this,"dragging",null);c(this,"onOutside",t=>{this.headerEl.contains(t.target)||this.closeMenu()});this.callbacks=e,this.labels=n,this.options=a,this.el=document.createElement("div"),this.el.className="tcw-watchlist",this.el.setAttribute("aria-label",n.title),this.headerEl=document.createElement("div"),this.headerEl.className="tcw-watchlist-header",this.nameBtn=document.createElement("button"),this.nameBtn.type="button",this.nameBtn.className="tcw-watchlist-name",this.nameBtn.setAttribute("aria-haspopup","menu"),this.nameBtn.setAttribute("aria-expanded","false"),this.nameBtn.title=n.lists,this.nameBtn.addEventListener("click",()=>this.menuEl.hidden?this.openMenu():this.closeMenu());let i=document.createElement("button");i.type="button",i.className="tcw-watchlist-add",i.innerHTML=m("plus",14),i.title=n.add,i.setAttribute("aria-label",n.add),i.hidden=!e.onAdd,i.addEventListener("click",()=>{var o;return(o=e.onAdd)==null?void 0:o.call(e)});let r=document.createElement("button");r.type="button",r.className="tcw-watchlist-close",r.setAttribute("aria-label",n.close??n.title),r.innerHTML=m("x",14),r.hidden=!e.onClose,r.addEventListener("click",()=>{var o;return(o=e.onClose)==null?void 0:o.call(e)}),this.menuEl=document.createElement("div"),this.menuEl.className="tcw-dropdown tcw-watchlist-menu",this.menuEl.setAttribute("role","menu"),this.menuEl.hidden=!0,this.headerEl.append(this.nameBtn,i,r,this.menuEl),this.el.appendChild(this.headerEl),this.listEl=document.createElement("div"),this.listEl.className="tcw-watchlist-list",this.listEl.setAttribute("role","list");let s=["var(--tcw-watchlist-gutter)","minmax(0, 1fr)","auto","auto","auto",...e.onRemove?["var(--tcw-watchlist-remove)"]:[],"var(--tcw-watchlist-gutter)"];this.listEl.style.setProperty("--tcw-watchlist-columns",s.join(" ")),this.el.appendChild(this.listEl),this.headEl=this.makeHead(),t.appendChild(this.el)}get element(){return this.el}setLists(t,e){var a;this.lists=t.map(i=>({...i,symbols:[...i.symbols]})),this.activeList=t.some(i=>i.id===e)?e:((a=t[0])==null?void 0:a.id)??"";let n=this.shownList();this.nameBtn.textContent=(n==null?void 0:n.name)??this.labels.title,this.renderRows((n==null?void 0:n.symbols)??[]),this.menuEl.hidden||this.renderMenu()}redraw(){for(let t of this.rowMap.keys())this.renderRow(t)}setLocale(t){this.locale=t;for(let e of this.rowMap.keys())this.renderRow(e)}setActive(t){this.active=t;for(let[e,n]of this.rowMap){let a=e===t;n.row.classList.toggle("tcw-watchlist-active",a),a?n.row.setAttribute("aria-current","true"):n.row.removeAttribute("aria-current")}}setEntry(t,e){let n=this.entries.get(t)??{symbol:t};this.entries.set(t,{...n,...e,symbol:t}),this.renderRow(t)}destroy(){this.closeMenu(),this.el.remove(),this.rowMap.clear(),this.entries.clear()}shownList(){return this.lists.find(t=>t.id===this.activeList)}renderRows(t){for(let n of[...this.rowMap.keys()])t.includes(n)||(this.rowMap.get(n).row.remove(),this.rowMap.delete(n));for(let n of t)this.rowMap.has(n)||this.makeRow(n);let e=t.map(n=>this.rowMap.get(n).row);if(this.listEl.classList.toggle("tcw-watchlist-logos",e.some(n=>n.querySelector(".tcw-watchlist-symbol-logo"))),this.listEl.replaceChildren(...this.headEl&&e.length?[this.headEl]:[],...e),t.length===0){let n=document.createElement("div");n.className="tcw-watchlist-empty",n.textContent=this.labels.empty,this.listEl.appendChild(n)}this.active&&this.setActive(this.active)}place(t,e){let n=["symbol",...this.options.sparkline?["spark","price"]:["price","move"],"change",...this.callbacks.onRemove?["remove"]:[]];t.style.gridColumnStart=String(n.indexOf(e)+2)}makeHead(){let t=this.labels.columns;if(!t)return null;let e=document.createElement("div");e.className="tcw-watchlist-columns",e.setAttribute("aria-hidden","true");let n=(a,i)=>{let r=document.createElement("span");r.className=`tcw-watchlist-column-${i}`,r.textContent=a,this.place(r,i),e.appendChild(r)};return n(t.symbol,"symbol"),this.options.sparkline&&n("","spark"),n(t.price,"price"),this.options.sparkline||n(t.move,"move"),n(t.change,"change"),this.callbacks.onRemove&&n("","remove"),e}makeRow(t){var h,d;let e=document.createElement("div");e.className="tcw-watchlist-row",e.setAttribute("role","listitem"),e.dataset.symbol=t,e.tabIndex=0,e.draggable=!!this.callbacks.onMove;let n=document.createElement("div");n.className="tcw-watchlist-symbol",n.textContent=$l(t),t.includes(":")&&(n.title=t);let a=Wl((d=(h=this.options).infoOf)==null?void 0:d.call(h,t));a&&(n.prepend(a),n.classList.add("tcw-watchlist-symbol-logo")),this.place(n,"symbol"),e.appendChild(n);let i=null;this.options.sparkline&&(i=document.createElement("canvas"),i.className="tcw-watchlist-spark",i.width=64,i.height=22,this.place(i,"spark"),e.appendChild(i));let r=(u,p="")=>{let w=document.createElement("span");return w.className=`tcw-watchlist-${u}`,w.textContent=p,this.place(w,u),e.appendChild(w),w},s=r("price","—"),o=this.options.sparkline?null:r("move"),l=r("change");if(this.callbacks.onRemove){e.classList.add("tcw-watchlist-removable");let u=document.createElement("button");u.type="button",u.className="tcw-watchlist-remove",u.innerHTML=m("x",12),u.tabIndex=-1;let p=y(this.labels.remove,{symbol:t});u.title=p,u.setAttribute("aria-label",p),u.addEventListener("click",w=>{var g,b;w.stopPropagation(),(b=(g=this.callbacks).onRemove)==null||b.call(g,t)}),this.place(u,"remove"),e.appendChild(u)}e.addEventListener("click",()=>this.callbacks.onSelect(t)),e.addEventListener("keydown",u=>this.onRowKey(u,t)),e.addEventListener("dragstart",u=>{var p;this.dragging=t,(p=u.dataTransfer)==null||p.setData("text/plain",t),u.dataTransfer&&(u.dataTransfer.effectAllowed="move"),e.classList.add("tcw-watchlist-dragging")}),e.addEventListener("dragend",()=>{this.dragging=null,e.classList.remove("tcw-watchlist-dragging")}),e.addEventListener("dragover",u=>{this.dragging&&this.dragging!==t&&u.preventDefault()}),e.addEventListener("drop",u=>{var g,b,v;u.preventDefault();let p=this.dragging;if(this.dragging=null,!p||p===t)return;let w=((g=this.shownList())==null?void 0:g.symbols)??[];(v=(b=this.callbacks).onMove)==null||v.call(b,p,w.indexOf(t))}),this.rowMap.set(t,{row:e,priceEl:s,moveEl:o,changeEl:l,sparkCanvas:i}),this.renderRow(t)}onRowKey(t,e){var i,r,s,o,l,h;let n=((i=this.shownList())==null?void 0:i.symbols)??[],a=n.indexOf(e);if(["Enter"," ","Delete","Backspace","ArrowDown","ArrowUp"].includes(t.key)&&t.stopPropagation(),t.key==="Enter"||t.key===" ")t.preventDefault(),this.callbacks.onSelect(e);else if((t.key==="Delete"||t.key==="Backspace")&&this.callbacks.onRemove){t.preventDefault();let d=n[a+1]??n[a-1];this.callbacks.onRemove(e),d&&((r=this.rowMap.get(d))==null||r.row.focus())}else if(t.key==="ArrowDown"||t.key==="ArrowUp"){t.preventDefault();let d=a+(t.key==="ArrowDown"?1:-1);if(d<0||d>=n.length)return;t.altKey?((o=(s=this.callbacks).onMove)==null||o.call(s,e,d),(l=this.rowMap.get(e))==null||l.row.focus()):(h=this.rowMap.get(n[d]))==null||h.row.focus()}}renderRow(t){let e=this.rowMap.get(t),n=this.entries.get(t);if(!(!e||!n)){if(n.lastPrice!==void 0&&(e.priceEl.textContent=Rl(n.lastPrice,this.locale)),n.lastPrice!==void 0&&n.refPrice!==void 0&&n.refPrice!==0){let a=n.lastPrice-n.refPrice,i=a/n.refPrice*100,r=a>=0?"+":"-",s=a>=0?"tcw-up":"tcw-down",o=Math.abs(i).toLocaleString(this.locale,{minimumFractionDigits:2,maximumFractionDigits:2});e.moveEl&&(e.moveEl.textContent=`${r}${Hl(Math.abs(a),n.lastPrice,this.locale)}`,e.moveEl.className=`tcw-watchlist-move ${s}`),e.changeEl.textContent=`${r}${o}%`,e.changeEl.className=`tcw-watchlist-change ${s}`}else e.moveEl&&(e.moveEl.textContent=""),e.changeEl.textContent="";e.sparkCanvas&&n.sparkline&&n.sparkline.length>=2&&jl(e.sparkCanvas,n.sparkline,n.refPrice??n.sparkline[0])}}openMenu(){this.renderMenu(),this.menuEl.hidden=!1,this.nameBtn.setAttribute("aria-expanded","true"),document.addEventListener("mousedown",this.onOutside)}closeMenu(){this.menuEl.hidden=!0,this.nameBtn.setAttribute("aria-expanded","false"),document.removeEventListener("mousedown",this.onOutside)}renderMenu(){let t=(i,r)=>{let s=document.createElement("button");return s.type="button",s.className="tcw-dropdown-item",s.setAttribute("role","menuitem"),s.textContent=i,s.addEventListener("click",r),s},e=this.lists.map(i=>{let r=t("",()=>{var l,h;this.closeMenu(),(h=(l=this.callbacks).onPickList)==null||h.call(l,i.id)});r.dataset.list=i.id,r.classList.toggle("tcw-active",i.id===this.activeList);let s=document.createElement("span");s.textContent=i.name;let o=document.createElement("span");return o.className="tcw-watchlist-count",o.textContent=String(i.symbols.length),r.append(s,o),r}),n=document.createElement("div");if(n.className="tcw-dropdown-divider",e.push(n),this.callbacks.onCreateList){let i=t(this.labels.newList,()=>this.editName("",r=>{var s,o;return(o=(s=this.callbacks).onCreateList)==null?void 0:o.call(s,r)}));i.dataset.action="new",e.push(i)}let a=this.shownList();if(a&&this.callbacks.onRenameList){let i=t(this.labels.rename,()=>this.editName(a.name,r=>{var s,o;return(o=(s=this.callbacks).onRenameList)==null?void 0:o.call(s,a.id,r)}));i.dataset.action="rename",e.push(i)}if(a&&this.callbacks.onDeleteList&&this.lists.length>1){let i=!1,r=t(this.labels.deleteList,()=>{var s,o;if(!i){i=!0,r.textContent=y(this.labels.confirmDelete,{name:a.name}),r.classList.add("tcw-danger");return}this.closeMenu(),(o=(s=this.callbacks).onDeleteList)==null||o.call(s,a.id)});r.dataset.action="delete",e.push(r)}this.menuEl.replaceChildren(...e)}editName(t,e){this.closeMenu();let n=document.createElement("input");n.className="tcw-watchlist-input",n.type="text",n.maxLength=60,n.value=t,n.placeholder=this.labels.listName,n.setAttribute("aria-label",this.labels.listName),this.nameBtn.hidden=!0,this.headerEl.insertBefore(n,this.nameBtn);let a=!1,i=r=>{if(a)return;a=!0;let s=n.value.trim();n.remove(),this.nameBtn.hidden=!1,r&&s&&s!==t&&e(s),this.nameBtn.focus()};n.addEventListener("keydown",r=>{r.stopPropagation(),r.key==="Enter"?(r.preventDefault(),i(!0)):r.key==="Escape"&&(r.preventDefault(),r.stopPropagation(),i(!1))}),n.addEventListener("blur",()=>i(!1)),n.focus()}};function $l(t){let e=t.slice(t.lastIndexOf(":")+1)||t;if(e.includes("/"))return e;for(let n of["USDT","USD","BTC","ETH","EUR"])if(e.length>n.length&&e.endsWith(n))return e.slice(0,-n.length)+"/"+n;return e}function Rl(t,e){if(t===0)return"0";let n=Math.abs(t);return n>=1e3?t.toLocaleString(e,{minimumFractionDigits:2,maximumFractionDigits:2}):n>=1?t.toLocaleString(e,{minimumFractionDigits:4,maximumFractionDigits:4}):Number(t.toPrecision(4)).toLocaleString(e,{maximumFractionDigits:10})}function Hl(t,e,n){let a=Math.abs(e);if(a>=1e3)return t.toLocaleString(n,{minimumFractionDigits:2,maximumFractionDigits:2});if(a>=1)return t.toLocaleString(n,{minimumFractionDigits:4,maximumFractionDigits:4});let i=a>0?Math.min(10,Math.max(0,3-Math.floor(Math.log10(a)))):4;return t.toLocaleString(n,{maximumFractionDigits:i})}function jl(t,e,n){let a=t.getContext("2d");if(!a)return;let i=window.devicePixelRatio||1;t.width!==t.clientWidth*i&&(t.width=(t.clientWidth||64)*i,t.height=(t.clientHeight||22)*i);let r=t.width,s=t.height,o=1/0,l=-1/0;for(let p of e)p<o&&(o=p),p>l&&(l=p);let h=Math.max(l-o,1e-9),d=e[e.length-1]>=n?"#1fa874":"#e8505b";a.clearRect(0,0,r,s),a.lineWidth=1.4*i,a.strokeStyle=d,a.beginPath();let u=r/(e.length-1);for(let p=0;p<e.length;p++){let w=p*u,g=s-(e[p]-o)/h*(s-4)-2;p===0?a.moveTo(w,g):a.lineTo(w,g)}a.stroke()}function Wl(t){let e=xo(t==null?void 0:t.logo);if(!e)return null;let n=document.createElement("img");return n.className="tcw-watchlist-logo",n.alt="",n.draggable=!1,n.setAttribute("aria-hidden","true"),n.setAttribute("loading","lazy"),n.setAttribute("decoding","async"),n.setAttribute("referrerpolicy","no-referrer"),n.addEventListener("error",()=>{n.style.visibility="hidden"},{once:!0}),n.src=e,n}var bn=50,Tr=200,Lr=500,Vl=60,le=t=>typeof t=="string"&&t.trim().slice(0,Vl)||null;function Er(t){let e=[];for(let n of t){let a=On(n);if(a&&!e.includes(a)&&e.push(a),e.length===Lr)break}return e}function ce(t){if(!t||typeof t!="object")return null;let e=t;if(!Array.isArray(e.lists))return null;let n=[];for(let a of e.lists){if(n.length===bn)break;if(!a||typeof a!="object")continue;let i=a,r=typeof i.id=="string"&&i.id&&i.id.length<=En?i.id:null,s=le(i.name);!r||!s||n.some(o=>o.id===r)||n.push({id:r,name:s,symbols:Array.isArray(i.symbols)?Er(i.symbols):[]})}return n.length===0?null:{lists:n,active:typeof e.active=="string"&&n.some(a=>a.id===e.active)?e.active:n[0].id}}var Ve=t=>({...t,symbols:[...t.symbols]});function ql(t){let e=t==null?void 0:t.offered;return Array.isArray(e)?e.filter(n=>typeof n=="string"&&n.length>0&&n.length<=En).slice(-Tr):null}var Ul=class{constructor(t){c(this,"lists");c(this,"active");c(this,"listeners",new Set);c(this,"storage");c(this,"storageKey");c(this,"offered");this.storage=t.storage??null,this.storageKey=t.storageKey??"tcw:watchlists";let e=this.load(),n=t.lists?ce({lists:t.lists,active:t.activeList}):null,a=n??{lists:[{id:"default",name:le(t.defaultName)??"Watchlist",symbols:Er(t.symbols??[])}],active:"default"};if(this.offered=new Set(n==null?void 0:n.lists.map(i=>i.id)),!e){this.lists=a.lists,this.active=a.active;return}this.keepWithHostLists(e,(n==null?void 0:n.lists)??[])&&this.save()}keepWithHostLists(t,e){let n=new Set(t.offered??t.lists.map(i=>i.id)),a=e.filter(i=>!n.has(i.id)&&!t.lists.some(r=>r.id===i.id));return this.lists=[...t.lists,...a].slice(0,bn),this.active=t.active,this.offered=new Set([...n,...this.lists.map(i=>i.id)]),a.length>0}getLists(){return this.lists.map(Ve)}getActive(){return Ve(this.activeList())}setActive(t){t===this.active||!this.lists.some(e=>e.id===t)||(this.active=t,this.changed())}replace(t,e){let n=ce({lists:t,active:e??this.active});n&&(this.lists=n.lists,this.active=n.active,this.changed())}create(t){let e=le(t);if(!e||this.lists.length>=bn)return null;let n=this.lists.length+1;for(;this.lists.some(i=>i.id===`list-${n}`);)n++;let a={id:`list-${n}`,name:e,symbols:[]};return this.lists=[...this.lists,a],this.active=a.id,this.changed(),Ve(a)}rename(t,e){let n=le(e);n&&this.update(t,a=>({...a,name:n}))}remove(t){this.lists.length<=1||!this.lists.some(e=>e.id===t)||(this.lists=this.lists.filter(e=>e.id!==t),this.active===t&&(this.active=this.lists[0].id),this.changed())}add(t,e=this.active){let n=On(t),a=this.lists.find(i=>i.id===e);return!n||!a||a.symbols.includes(n)||a.symbols.length>=Lr?!1:(this.update(e,i=>({...i,symbols:[...i.symbols,n]})),!0)}removeSymbol(t,e=this.active){var n;(n=this.lists.find(a=>a.id===e))!=null&&n.symbols.includes(t)&&this.update(e,a=>({...a,symbols:a.symbols.filter(i=>i!==t)}))}move(t,e,n=this.active){let a=this.lists.find(o=>o.id===n);if(!a)return;let i=a.symbols.indexOf(t);if(i<0)return;let r=a.symbols.filter(o=>o!==t),s=Math.max(0,Math.min(Math.round(e),r.length));s!==i&&this.update(n,o=>({...o,symbols:[...r.slice(0,s),t,...r.slice(s)]}))}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}activeList(){return this.lists.find(t=>t.id===this.active)??this.lists[0]}update(t,e){this.lists=this.lists.map(n=>n.id===t?e(n):n),this.changed()}changed(){this.save();for(let t of this.listeners)t()}load(){if(!this.storage)return null;try{let t=this.storage.getItem(this.storageKey);if(!t)return null;let e=JSON.parse(t),n=ce(e);return n?{...n,offered:ql(e)}:null}catch{return null}}save(){if(this.storage)try{let t=[...this.offered].slice(-Tr);this.storage.setItem(this.storageKey,JSON.stringify({lists:this.lists,active:this.active,offered:t}))}catch{}}},Kl=class{constructor(t,e=D,n={}){c(this,"el");c(this,"bodyEl");c(this,"newsEl");c(this,"shown",!1);this.t=e,this.callbacks=n,this.el=document.createElement("div"),this.el.className="tcw-syminfo",f(this.el,"symbolInfo"),this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-label",e("symbolInfo.title")),this.el.hidden=!0;let a=document.createElement("div");a.className="tcw-syminfo-header";let i=document.createElement("span");i.textContent=e("symbolInfo.title");let r=document.createElement("button");r.type="button",r.className="tcw-syminfo-close",r.setAttribute("aria-label",e("common.close")),r.innerHTML=m("x",14),r.addEventListener("click",()=>this.callbacks.onClose?this.callbacks.onClose():this.close()),a.append(i,r),this.bodyEl=document.createElement("div"),this.bodyEl.className="tcw-syminfo-body",this.newsEl=document.createElement("div"),this.newsEl.className="tcw-syminfo-news",this.newsEl.hidden=!0,this.el.append(a,this.bodyEl,this.newsEl),t.appendChild(this.el)}get element(){return this.el}isOpen(){return this.shown}toggle(){this.shown?this.close():this.open()}open(){var t,e;this.shown||(this.shown=!0,this.el.hidden=!1,(e=(t=this.callbacks).onToggle)==null||e.call(t,!0))}close(){var t,e;this.shown&&(this.shown=!1,this.el.hidden=!0,(e=(t=this.callbacks).onToggle)==null||e.call(t,!1))}render(t){let e=document.createElement("div");e.className="tcw-syminfo-head";let{venue:n,ticker:a}=Se(t.symbol),i=I("div","tcw-syminfo-symbol",a);n&&(i.title=t.symbol),e.append(i),t.description&&e.append(I("div","tcw-syminfo-desc",t.description)),t.meta&&e.append(I("div","tcw-syminfo-meta",t.meta));let r=document.createElement("div");if(r.className="tcw-syminfo-quote",t.price&&r.append(I("span","tcw-syminfo-price",t.price)),t.change){let l=I("span","tcw-syminfo-change",t.change.text);l.classList.add(t.change.up?"tcw-up":"tcw-down"),r.append(l)}let s=I("div","tcw-syminfo-status",t.status.text);s.dataset.state=t.status.state;let o=document.createElement("dl");o.className="tcw-syminfo-stats";for(let l of t.stats){let h=document.createElement("div");h.className="tcw-syminfo-stat",h.append(I("dt","",l.label),I("dd","",l.value)),o.append(h)}this.bodyEl.replaceChildren(e,r,s,o)}renderNews(t){if(this.newsEl.hidden=t.kind==="none",t.kind==="none"){this.newsEl.replaceChildren();return}let e=I("div","tcw-syminfo-news-title",this.t("symbolInfo.news"));if(t.kind==="loading"||t.kind==="failed"||t.items.length===0){let a=t.kind==="loading"?"symbolInfo.loading":t.kind==="failed"?"symbolInfo.newsFailed":"symbolInfo.noNews";this.newsEl.replaceChildren(I("div","tcw-syminfo-news-note",this.t(a)));return}let n=document.createElement("ul");n.className="tcw-syminfo-news-list";for(let a of t.items){let i=document.createElement("li");if(i.className="tcw-syminfo-news-item",a.url){let r=document.createElement("a");r.href=a.url,r.target="_blank",r.rel="noopener noreferrer",r.textContent=a.title,i.append(r)}else i.append(I("span","",a.title));a.meta&&i.append(I("div","tcw-syminfo-news-meta",a.meta)),n.append(i)}this.newsEl.replaceChildren(e,n)}destroy(){this.el.remove()}};function I(t,e,n){let a=document.createElement(t);return e&&(a.className=e),a.textContent=n,a}var ni=10,Gl=5*6e4,_l=864e5,Zl=2;function Jl(t){let{info:e,quote:n,t:a,textLocale:i}=t,r=Ss(e),s=Ql(t.bars,r),o=t.formatPrice,l=(n==null?void 0:n.last)??(s==null?void 0:s.close),h=(n==null?void 0:n.prevClose)??(s==null?void 0:s.prevClose),d=(n==null?void 0:n.change)??(l!==void 0&&h!==void 0?l-h:void 0),u=l!==void 0&&d!==void 0?l-d:void 0,p=(n==null?void 0:n.changePercent)??(d!==void 0&&u?d/u*100:void 0),w=_i(e,t.now),g=a(w.state==="open"?"symbolInfo.open":w.state==="closed"?"symbolInfo.closed":"symbolInfo.always");if(w.state!=="always"&&w.next!==null){let M=Ar(w.next-t.now,i);g+=` · ${y(a(w.state==="open"?"symbolInfo.closesIn":"symbolInfo.opensIn"),{when:M})}`}let b=[],v=(M,B)=>{B&&b.push({label:M,value:B})},k=M=>M===void 0?void 0:o(M);v(a("dataWindow.open"),k((n==null?void 0:n.open)??(s==null?void 0:s.open))),v(a("dataWindow.high"),k((n==null?void 0:n.high)??(s==null?void 0:s.high))),v(a("dataWindow.low"),k((n==null?void 0:n.low)??(s==null?void 0:s.low))),v(a("symbolInfo.prevClose"),k(h));let S=(n==null?void 0:n.volume)??(s==null?void 0:s.volume);v(a("dataWindow.volume"),S===void 0?void 0:tc(S,t.numberLocale)),v(a("symbolInfo.bid"),k(n==null?void 0:n.bid)),v(a("symbolInfo.ask"),k(n==null?void 0:n.ask)),v(a("symbolInfo.tick"),(e==null?void 0:e.minTick)===void 0?void 0:String(e.minTick)),v(a("symbolInfo.currency"),e==null?void 0:e.currency),v(a("symbolInfo.timezone"),r),v(a("symbolInfo.hours"),ec(e,i));let L=(d??0)>=0?"+":"-",T=t.names===void 0?e:t.names;return{symbol:t.symbol,description:T==null?void 0:T.description,meta:[T==null?void 0:T.exchange,T==null?void 0:T.type].filter(Boolean).join(" · ")||void 0,price:l===void 0?void 0:o(l),change:d===void 0?void 0:{text:`${L}${o(Math.abs(d))}${p===void 0?"":` (${L}${Yl(Math.abs(p),Zl,t.numberLocale)}%)`}`,up:d>=0},status:{state:w.state,text:g},stats:b}}var Xl=class{constructor(){c(this,"request",0);c(this,"cache",new Map)}load(t,e,n,a,i){let r=++this.request;if(!e){n({kind:"none"});return}let s=l=>{let h=Date.now();n({kind:"items",items:l.map(d=>({title:d.title,url:d.url,meta:[d.source,Ar(d.time-h,a)].filter(Boolean).join(" · ")}))})},o=this.cache.get(t);if(o&&Date.now()-o.at<Gl){s(o.items);return}n({kind:"loading"}),Promise.resolve().then(()=>e(t,ni)).then(l=>{if(r!==this.request||i())return;let h=ms(l,ni);this.cache.set(t,{at:Date.now(),items:h}),s(h)}).catch(()=>{r===this.request&&!i()&&n({kind:"failed"})})}};function Ql(t,e){if(t.length===0)return null;let n=e&&he(e)?e:null,a=dt(t),i=u=>{let p=u*a;return Math.floor((p+(n?Bs(n,p)*6e4:0))/_l)},r=t[t.length-1],s=i(r.time),o=t.length-1;for(;o>0&&i(t[o-1].time)===s;)o--;let l=-1/0,h=1/0,d=0;for(let u=o;u<t.length;u++)l=Math.max(l,t[u].high),h=Math.min(h,t[u].low),d+=t[u].volume??0;return{open:t[o].open,high:l,low:h,close:r.close,volume:d,prevClose:o>0?t[o-1].close:void 0}}function Ar(t,e){let n=t/6e4,[a,i]=Math.abs(n)<60?[Math.round(n)||Math.sign(n)||1,"minute"]:Math.abs(n)<1440?[Math.round(n/60),"hour"]:[Math.round(n/1440),"day"];try{return new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(a,i)}catch{return new Intl.RelativeTimeFormat("en",{numeric:"auto"}).format(a,i)}}function Yl(t,e,n){try{return Wt(t,e,n)}catch{return t.toFixed(e)}}function tc(t,e){try{return new Intl.NumberFormat(e,{notation:"compact",maximumFractionDigits:2}).format(t)}catch{return String(t)}}function ec(t,e){let n=(t==null?void 0:t.sessions)??[];if(n.length===0)return;let a;try{let r=new Intl.DateTimeFormat(e,{weekday:"short",timeZone:"UTC"});a=Array.from({length:7},(s,o)=>r.format(Date.UTC(1970,0,4+o)))}catch{a=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}let i=r=>{let s=[...new Set((r??[]).filter(o=>Number.isInteger(o)&&o>=0&&o<=6))].sort((o,l)=>o-l);return s.length===0||s.length===7?"":s.every((o,l)=>l===0||o===s[l-1]+1)&&s.length>2?`${a[s[0]]}–${a[s[s.length-1]]}`:s.map(o=>a[o]).join(", ")};return n.map(r=>[`⁦${r.start}–${r.end}⁩`,i(r.days)].filter(Boolean).join(" ")).join(", ")}var fn={KeyT:"trendLine",KeyH:"horizontalLine",KeyJ:"horizontalRay",KeyV:"verticalLine",KeyC:"crossLine",KeyF:"fibRetracement"};function Pr(){let t={};for(let[e,n]of Object.entries(fn))t[n]=`Alt+${e.replace(/^Key/,"")}`;return t}var nc=300,ac=80,ic=Dn**-3,rc=80,sc=class{constructor(t,e,n=D){c(this,"el");c(this,"holdTimer",null);c(this,"repeatTimer",null);c(this,"pressed",!1);c(this,"keyboardFocus",!1);c(this,"onMove",t=>{if(t.pointerType!=="touch"&&!(this.holdTimer||this.repeatTimer)){if(!this.nearBottom(t)&&!this.keyboardFocus){this.el.classList.remove("tcw-nav-shown"),this.stopHold();return}this.el.classList.contains("tcw-nav-shown")||this.place(),this.el.classList.add("tcw-nav-shown")}});c(this,"onLeave",()=>{this.el.classList.remove("tcw-nav-shown"),this.stopHold()});this.host=t,this.actions=e,this.el=document.createElement("div"),this.el.className="tcw-nav",f(this.el,"navigation"),this.el.setAttribute("role","toolbar"),this.el.setAttribute("aria-label",n("nav.label"));let a=[["zoomOut","minus",n("nav.zoomOut"),"navigation.zoom"],["zoomIn","plus",n("nav.zoomIn"),"navigation.zoom"],["scrollLeft","chevronLeft",n("nav.scrollLeft"),"navigation.scroll"],["scrollRight","chevronRight",n("nav.scrollRight"),"navigation.scroll"],["reset","reset",n("nav.reset"),"navigation.reset"]];for(let[i,r,s,o]of a){let l=document.createElement("button");if(l.type="button",l.className="tcw-nav-btn",l.dataset.nav=i,f(l,o),l.title=s,l.setAttribute("aria-label",s),l.innerHTML=m(r,16),i==="scrollLeft"||i==="scrollRight"){let h=i==="scrollRight"?1:-1;l.addEventListener("pointerdown",d=>{if(d.button===0){d.preventDefault();try{l.setPointerCapture(d.pointerId)}catch{}this.startHold(h)}});for(let d of["pointerup","pointercancel","pointerleave"])l.addEventListener(d,()=>this.stopHold());l.addEventListener("click",d=>{d.detail===0&&e.scroll(h)})}else l.addEventListener("click",()=>{i==="zoomIn"?e.zoomIn():i==="zoomOut"?e.zoomOut():e.reset()});this.el.appendChild(l)}for(let i of["dblclick","contextmenu","pointerdown","mousedown"])this.el.addEventListener(i,r=>r.stopPropagation());this.el.addEventListener("pointerdown",()=>{this.pressed=!0},{capture:!0}),this.el.addEventListener("pointerup",()=>{this.pressed=!1},{capture:!0}),this.el.addEventListener("focusin",()=>{this.keyboardFocus=!this.pressed,this.pressed=!1,this.place(),this.el.classList.add("tcw-nav-shown")}),this.el.addEventListener("focusout",i=>{this.el.contains(i.relatedTarget)||(this.keyboardFocus=!1,this.el.classList.remove("tcw-nav-shown"))}),t.appendChild(this.el),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerleave",this.onLeave)}destroy(){this.stopHold(),this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.el.remove()}nearBottom(t){let e=this.actions.plotRect(),n=this.host.getBoundingClientRect(),a=t.clientX-n.left,i=t.clientY-n.top,r=Math.max(rc,e.height*ic);return a>=e.x&&a<=e.x+e.width&&i<=e.y+e.height&&i>=e.y+e.height-r}place(){let t=this.actions.plotRect();this.el.style.left=`${Math.round(t.x+t.width/2)}px`,this.el.style.top=`${Math.round(t.y+t.height)}px`}startHold(t){this.stopHold(),this.actions.scroll(t),this.holdTimer=setTimeout(()=>{this.repeatTimer=setInterval(()=>this.actions.scroll(t),ac)},nc)}stopHold(){this.holdTimer&&clearTimeout(this.holdTimer),this.repeatTimer&&clearInterval(this.repeatTimer),this.holdTimer=null,this.repeatTimer=null}};function Mr(t,e,n,a=!1){let i=t.label??e("alerts.source.price"),r=lc.get(t.condition),s=r?e(r):t.condition;if(vn.includes(t.condition))return`${i} ${s} ${y(e("alerts.moveSummary"),{percent:t.percent??0,bars:t.bars??0})}`;if(t.target)return`${i} ${s} ${t.targetLabel??t.target}`;let o=t.channel&&t.channel!=="price",l=Number.isFinite(t.price)?o?hc(t.price):n(t.price):"—";return`${(o||t.drawingId)&&t.label?`${t.label} `:a?`${i} `:""}${s} ${l}`}var Dr=[{value:"crossing",key:"alerts.condition.crossing"},{value:"crossingUp",key:"alerts.condition.crossingUp"},{value:"crossingDown",key:"alerts.condition.crossingDown"},{value:"greaterThan",key:"alerts.condition.greaterThan"},{value:"lessThan",key:"alerts.condition.lessThan"},{value:"movesUp",key:"alerts.condition.movesUp"},{value:"movesDown",key:"alerts.condition.movesDown"}],vn=["movesUp","movesDown"],oc={hour:36e5,day:864e5,week:7*864e5,month:30*864e5},Qt="",lc=new Map(Dr.map(t=>[t.value,t.key]));function cc(t){return Math.round(t*1e6)/1e6}function hc(t){let e=Math.abs(t);return e>=1e3||e>=1?t.toFixed(2):t.toPrecision(4)}var dc=class{constructor(t,e,n=D){c(this,"el");c(this,"listEl");c(this,"priceInput");c(this,"conditionSelect");c(this,"sourceSelect");c(this,"targetSelect");c(this,"percentInput");c(this,"barsInput");c(this,"levelRow");c(this,"moveRow");c(this,"closeCheck");c(this,"expirySelect");c(this,"messageInput");c(this,"emptyEl");c(this,"callbacks");c(this,"open",!1);c(this,"alerts",[]);c(this,"sources");this.t=n,this.callbacks=e,this.sources=[{channel:"price",label:this.t("alerts.source.price")}],this.el=document.createElement("div"),this.el.className="tcw-alerts-panel",f(this.el,"alerts"),this.el.hidden=!0;let a=document.createElement("div");a.className="tcw-alerts-header";let i=document.createElement("span");i.textContent=this.t("alerts.title");let r=document.createElement("button");r.className="tcw-alerts-close",r.type="button",r.setAttribute("aria-label",this.t("alerts.close")),r.innerHTML=m("x",14),r.addEventListener("click",()=>this.callbacks.onClose?this.callbacks.onClose():this.close()),a.appendChild(i),a.appendChild(r),this.el.appendChild(a);let s=document.createElement("form");s.className="tcw-alerts-form",s.noValidate=!0,this.sourceSelect=document.createElement("select"),this.sourceSelect.className="tcw-alerts-source",this.sourceSelect.setAttribute("aria-label",this.t("alerts.source")),this.sourceSelect.addEventListener("change",()=>{this.renderTargets(),this.prefillPrice()}),this.conditionSelect=document.createElement("select"),this.conditionSelect.className="tcw-alerts-condition",this.conditionSelect.setAttribute("aria-label",this.t("alerts.conditionLabel"));for(let d of Dr){let u=document.createElement("option");u.value=d.value,u.textContent=this.t(d.key),this.conditionSelect.appendChild(u)}this.conditionSelect.addEventListener("change",()=>this.showFields()),this.levelRow=document.createElement("div"),this.levelRow.className="tcw-alerts-row-fields",this.targetSelect=document.createElement("select"),this.targetSelect.className="tcw-alerts-target",this.targetSelect.setAttribute("aria-label",this.t("alerts.compareWith")),this.targetSelect.addEventListener("change",()=>this.showFields()),this.priceInput=document.createElement("input"),this.priceInput.type="number",this.priceInput.step="any",this.priceInput.placeholder=this.t("alerts.value"),this.priceInput.setAttribute("aria-label",this.t("alerts.value")),this.priceInput.className="tcw-alerts-price",this.levelRow.append(this.targetSelect,this.priceInput),this.moveRow=document.createElement("div"),this.moveRow.className="tcw-alerts-row-fields",this.percentInput=this.numberField("tcw-alerts-percent",this.t("alerts.percent"),"1","0.01"),this.barsInput=this.numberField("tcw-alerts-bars",this.t("alerts.bars"),"10","1"),this.barsInput.min=String(fa),this.barsInput.max=String(va),this.moveRow.append(this.percentInput,this.barsInput);let o=document.createElement("div");o.className="tcw-alerts-row-fields tcw-alerts-options";let l=document.createElement("label");l.className="tcw-alerts-check",this.closeCheck=document.createElement("input"),this.closeCheck.type="checkbox",l.append(this.closeCheck,document.createTextNode(this.t("alerts.onBarClose"))),this.expirySelect=document.createElement("select"),this.expirySelect.className="tcw-alerts-expiry",this.expirySelect.setAttribute("aria-label",this.t("alerts.expires"));for(let d of["never","hour","day","week","month"]){let u=document.createElement("option");u.value=d,u.textContent=this.t(`alerts.expires.${d}`),this.expirySelect.appendChild(u)}o.append(l,this.expirySelect),this.messageInput=document.createElement("input"),this.messageInput.type="text",this.messageInput.placeholder=this.t("alerts.note"),this.messageInput.setAttribute("aria-label",this.t("alerts.note")),this.messageInput.className="tcw-alerts-message";let h=document.createElement("button");h.type="submit",h.className="tcw-alerts-add",h.innerHTML=`${m("plus",14)}<span>${x(this.t("alerts.add"))}</span>`,s.append(this.sourceSelect,this.conditionSelect,this.levelRow,this.moveRow,o,this.messageInput,h),s.addEventListener("submit",d=>{d.preventDefault(),this.submitForm()}),this.el.appendChild(s),this.listEl=document.createElement("div"),this.listEl.className="tcw-alerts-list",this.el.appendChild(this.listEl),this.emptyEl=document.createElement("div"),this.emptyEl.className="tcw-alerts-empty",this.emptyEl.textContent=this.t("alerts.empty"),this.listEl.appendChild(this.emptyEl),this.renderSources(),this.showFields(),t.appendChild(this.el)}numberField(t,e,n,a){let i=document.createElement("input");return i.type="number",i.step=a,i.min="0",i.value=n,i.className=t,i.placeholder=e,i.setAttribute("aria-label",e),i}showFields(){let t=vn.includes(this.conditionSelect.value);this.moveRow.hidden=!t,this.levelRow.hidden=t,this.priceInput.hidden=this.targetSelect.value!==Qt}renderTargets(){let t=this.targetSelect.value,e=this.sourceSelect.value||"price";this.targetSelect.replaceChildren();let n=document.createElement("option");n.value=Qt,n.textContent=this.t("alerts.compare.value"),this.targetSelect.appendChild(n);for(let a of this.sources){if(a.channel===e)continue;let i=document.createElement("option");i.value=a.channel,i.textContent=a.label,this.targetSelect.appendChild(i)}this.targetSelect.value=[...this.targetSelect.options].some(a=>a.value===t)?t:Qt,this.showFields()}setSources(t){this.sources=t.length>0?t:[{channel:"price",label:this.t("alerts.source.price")}],this.renderSources()}renderSources(){let t=this.sourceSelect.value||"price";this.sourceSelect.replaceChildren();for(let e of this.sources){let n=document.createElement("option");n.value=e.channel,n.textContent=e.label,this.sourceSelect.appendChild(n)}this.sourceSelect.value=this.sources.some(e=>e.channel===t)?t:"price",this.renderTargets()}get element(){return this.el}isOpen(){return this.open}toggle(){this.open?this.close():this.openPanel()}openPanel(){this.open=!0,this.el.hidden=!1,this.priceInput.value===""&&this.prefillPrice()}prefillPrice(){let t=this.callbacks.getChannelValue(this.sourceSelect.value||"price");this.priceInput.value=t===null?"":String(cc(t))}close(){this.open=!1,this.el.hidden=!0}setAlerts(t){this.alerts=t,this.renderList()}destroy(){this.el.remove()}submitForm(){var o;let t=this.conditionSelect.value,e=this.messageInput.value.trim()||void 0,n=this.sourceSelect.value||"price",a=((o=this.sources.find(l=>l.channel===n))==null?void 0:o.label)??this.t("alerts.source.price"),i={},r=NaN;if(vn.includes(t)){i.percent=Number(this.percentInput.value),i.bars=Number(this.barsInput.value);let l=Number.isInteger(i.bars)&&i.bars>=fa&&i.bars<=va;if(!(i.percent>0)||!l){this.markInvalid(i.percent>0?this.barsInput:this.percentInput);return}}else if(this.targetSelect.value!==Qt)i.target=this.targetSelect.value;else if(r=Number(this.priceInput.value),this.priceInput.value.trim()===""||!Number.isFinite(r)){this.markInvalid(this.priceInput);return}this.closeCheck.checked&&(i.onBarClose=!0);let s=oc[this.expirySelect.value];s&&(i.expiresAt=(this.callbacks.now??Date.now)()+s),this.callbacks.onAdd({price:r,condition:t,message:e,channel:n,label:a,options:i})!==!1&&(this.messageInput.value="",this.prefillPrice())}markInvalid(t){t.setAttribute("aria-invalid","true"),t.focus(),t.addEventListener("input",()=>t.removeAttribute("aria-invalid"),{once:!0})}describe(t){return Mr(t,this.t,this.callbacks.formatPrice)}renderList(){var t,e;if(this.listEl.replaceChildren(),this.alerts.length===0){this.listEl.appendChild(this.emptyEl);return}for(let n of[...this.alerts].reverse()){let a=document.createElement("div");a.className="tcw-alerts-row"+(n.triggered?" tcw-alerts-triggered":"")+(n.expired?" tcw-alerts-expired":"");let i=document.createElement("div");i.className="tcw-alerts-info";let r=document.createElement("div");r.className="tcw-alerts-row-main",r.textContent=this.describe(n),i.appendChild(r);let s=[];if(n.onBarClose&&s.push(this.t("alerts.onClose")),n.expiresAt!==void 0&&!n.expired){let l=((e=(t=this.callbacks).formatTime)==null?void 0:e.call(t,n.expiresAt))??new Date(n.expiresAt).toISOString();s.push(y(this.t("alerts.until"),{time:l}))}if(s.length>0){let l=document.createElement("div");l.className="tcw-alerts-row-meta",l.textContent=s.join(" · "),i.appendChild(l)}if(n.message){let l=document.createElement("div");l.className="tcw-alerts-row-note",l.textContent=n.message,i.appendChild(l)}if(n.triggered||n.expired){let l=document.createElement("span");l.className="tcw-alerts-badge",l.textContent=this.t(n.expired?"alerts.expired":"alerts.triggered"),r.appendChild(l)}let o=document.createElement("button");o.type="button",o.className="tcw-alerts-del",o.setAttribute("aria-label",this.t("alerts.delete")),o.innerHTML=m("trash",14),o.addEventListener("click",()=>this.callbacks.onRemove(n.id)),a.appendChild(i),a.appendChild(o),this.listEl.appendChild(a)}}},uc="print",pc=3,wc=10,gc=[[3400,1/2],[2560,1/3],[1800,1/6]],ai=Math.sqrt(Dn),mc=3,bc=.5,fc=3,vc=.75,yc=2;function qe(t){let e=gc.find(([n])=>t>=n);return e?Dn**e[1]:1}function kc(t,e){if(e===1)return t;let n=t.sizes,a=i=>Math.round(i*e);return{...t,sizes:{toolbar:a(n.toolbar),control:a(n.control),controlSmall:a(n.controlSmall),icon:a(n.icon),sidebar:a(n.sidebar),menuItem:a(n.menuItem)},font:{...t.font,size:a(t.font.size)}}}function tt(t,e){return Math.max(wc,Cs(t,e,pc))}var Ue="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",ii="'JetBrains Mono', 'SF Mono', 'Cascadia Code', 'Fira Code', 'Consolas', ui-monospace, monospace",Ir=Xi.replace("'Segoe UI'","'Segoe UI Variable Text', 'Segoe UI'"),xc="'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",ri="Tahoma, Verdana, 'Segoe UI', 'DejaVu Sans', sans-serif",Te={print:{radius:{xs:1,sm:2,md:3,lg:5,xl:8},components:{tag:2,toolbar:0,sidebar:0},sizes:{toolbar:42,control:33,controlSmall:26,icon:20,sidebar:42,menuItem:33},density:{compact:{toolbar:33,control:26,controlSmall:20,icon:16,sidebar:32,menuItem:26},spacious:{toolbar:53,control:42,controlSmall:33,icon:26,sidebar:59,menuItem:42}},font:{family:Ir,mono:xc,size:13,weight:400,strongWeight:500,labelCase:"none",labelTracking:0},borders:{width:1,separators:!0},shadows:{menu:"0 0 0 1px var(--tcw-divider), var(--tcw-shadow-lg)",dialog:"0 0 0 1px var(--tcw-divider), var(--tcw-shadow-lg)",tooltip:"var(--tcw-shadow-sm)"},blur:0,active:"solid",toolbar:"docked",sidebar:"docked",intervals:"plain",tagRadius:2,iconStroke:1},studio:{radius:{xs:3,sm:5,md:7,lg:11,xl:16},components:{toolbar:0,sidebar:0},sizes:{toolbar:46,control:30,controlSmall:24,icon:18,sidebar:44,menuItem:30},font:{family:`'Manrope', 'Inter', ${Ue}`,mono:ii,size:13,weight:500,strongWeight:600,labelCase:"none",labelTracking:0},borders:{width:1,separators:!1},shadows:{menu:"var(--tcw-shadow-lg)",dialog:"var(--tcw-shadow-xl)",tooltip:"var(--tcw-shadow-md)"},blur:0,active:"tint",toolbar:"docked",sidebar:"docked",intervals:"segmented",tagRadius:4,iconStroke:0},terminal:{radius:{xs:1,sm:2,md:2,lg:2,xl:3},components:{tag:0,toolbar:0,sidebar:0},sizes:{toolbar:36,control:26,controlSmall:20,icon:16,sidebar:39,menuItem:26},font:{family:`'IBM Plex Sans Condensed', 'Roboto Condensed', 'Arial Narrow', ${Ue}`,mono:"'IBM Plex Mono', ui-monospace, monospace",size:12,weight:500,strongWeight:600,labelCase:"uppercase",labelTracking:.08},borders:{width:1,separators:!0},shadows:{menu:"0 0 0 1px var(--tcw-border-strong)",dialog:"0 0 0 1px var(--tcw-border-strong), var(--tcw-shadow-lg)",tooltip:"none"},blur:0,active:"underline",toolbar:"docked",sidebar:"docked",intervals:"plain",tagRadius:0,iconStroke:0},capsule:{radius:{xs:6,sm:10,md:999,lg:18,xl:24},components:{tooltip:10,toolbar:999,sidebar:999,toast:999,tag:999},sizes:{toolbar:44,control:32,controlSmall:26,icon:18,sidebar:47,menuItem:34},font:{family:`'Sora', 'Manrope', ${Ue}`,mono:ii,size:13,weight:500,strongWeight:600,labelCase:"none",labelTracking:0},borders:{width:1,separators:!1},shadows:{menu:"0 0 0 1px var(--tcw-divider), var(--tcw-shadow-xl)",dialog:"0 0 0 1px var(--tcw-divider), var(--tcw-shadow-xl)",tooltip:"var(--tcw-shadow-lg)"},blur:16,active:"solid",toolbar:"floating",sidebar:"floating",intervals:"segmented",tagRadius:999,iconStroke:0},desk:{radius:{xs:0,sm:1,md:2,lg:2,xl:3},components:{tag:0,toolbar:0,sidebar:0},sizes:{toolbar:34,control:24,controlSmall:20,icon:16,sidebar:37,menuItem:24},font:{family:ri,mono:ri,size:12,weight:400,strongWeight:700,labelCase:"none",labelTracking:0},borders:{width:1,separators:!0},shadows:{menu:"0 0 0 1px var(--tcw-border-strong), var(--tcw-shadow-sm)",dialog:"0 0 0 1px var(--tcw-border-strong), var(--tcw-shadow-md)",tooltip:"0 0 0 1px var(--tcw-border)"},blur:0,active:"tint",toolbar:"docked",sidebar:"docked",intervals:"plain",tagRadius:0,iconStroke:0}},Sc={compact:{toolbar:38,control:26,controlSmall:20,icon:16,sidebar:32,menuItem:26},spacious:{toolbar:52,control:34,controlSmall:28,icon:20,sidebar:49,menuItem:34}};function zr(t,e){return{control:t.md,input:t.md,menu:t.lg,dialog:t.xl,panel:t.lg,tooltip:t.sm,tag:t.sm,toast:t.lg,toolbar:0,sidebar:0,...e}}var Cc=Object.freeze(Object.fromEntries(Object.keys(Te).map(t=>[t,Br(Tc(t))])));function Tc(t){let{density:e,...n}=Te[t];return{...n,preset:t,density:"comfortable",scale:"auto",radius:{...n.radius},components:zr(n.radius,n.components),sizes:{...n.sizes},font:{...n.font},borders:{...n.borders},shadows:{...n.shadows}}}function Br(t){for(let e of Object.values(t))e&&typeof e=="object"&&Br(e);return Object.freeze(t)}var Lc=t=>typeof t=="string"&&Object.prototype.hasOwnProperty.call(Te,t),O=(t,e,n)=>typeof t=="number"&&Number.isFinite(t)&&t>=e&&t<=n,si=t=>typeof t=="string"&&t.trim().length>0&&t.length<=300&&!/[;{}<>\\]|url\s*\(|expression\s*\(|\/\*/i.test(t)&&Ec(t);function Ec(t){let e=0,n="";for(let a of t)if(n)a===n&&(n="");else if(a==='"'||a==="'")n=a;else if(a==="(")e++;else if(a===")"&&--e<0)return!1;return e===0&&!n}var zt=(t,e)=>typeof t=="string"&&e.includes(t);function ot(t,e,n){let a={...t};if(!e||typeof e!="object")return a;for(let i of Object.keys(t)){let r=e[i];r!==void 0&&n(i,r)&&(a[i]=r)}return a}function st(t){var u;let e=typeof t=="string"?{preset:t}:t??{},n=Lc(e.preset)?e.preset:uc,a=Te[n],i=ot(a.radius,e.radius,(p,w)=>O(w,0,999)),r=zt(e.density,["compact","comfortable","spacious","airy"])?e.density:"comfortable",s=r==="airy"?"spacious":r,o=ot(s==="compact"||s==="spacious"?(a.density??Sc)[s]:a.sizes,e.sizes,(p,w)=>p==="icon"?O(w,10,32):O(w,16,80)),l=ot(a.font,e.font,(p,w)=>p==="family"||p==="mono"?si(w):p==="size"?O(w,11,20):p==="weight"||p==="strongWeight"?O(w,100,900):p==="labelCase"?w==="none"||w==="uppercase":O(w,0,.5)),h=l.family===Ir?Xi:l.family,d=r==="airy"&&((u=e.font)==null?void 0:u.mono)===void 0?{...l,mono:h}:l;return{preset:n,density:r,radius:i,components:ot(zr(i,a.components),e.components,(p,w)=>O(w,0,999)),sizes:o,font:d,borders:ot(a.borders,e.borders,(p,w)=>p==="width"?O(w,0,4):typeof w=="boolean"),shadows:ot(a.shadows,e.shadows,(p,w)=>si(w)),blur:O(e.blur,0,40)?e.blur:a.blur,active:zt(e.active,["tint","solid","underline"])?e.active:a.active,toolbar:zt(e.toolbar,["docked","floating"])?e.toolbar:a.toolbar,sidebar:zt(e.sidebar,["docked","floating"])?e.sidebar:a.sidebar,intervals:zt(e.intervals,["plain","segmented"])?e.intervals:a.intervals,tagRadius:O(e.tagRadius,0,999)?e.tagRadius:a.tagRadius,iconStroke:e.iconStroke===0||O(e.iconStroke,bc,fc)?e.iconStroke:a.iconStroke,scale:typeof e.scale=="number"&&Number.isFinite(e.scale)&&e.scale>=vc&&e.scale<=yc?e.scale:"auto"}}function qn(t){let e=h=>`${h}px`,n=t.radius,a=t.components,i=t.sizes,r=t.font,s=t.density==="compact",o=s?1:ai,l=s?i.control:Math.min(Math.round(i.control*ai),i.sidebar-2*mc);return{"--tcw-radius-xs":e(n.xs),"--tcw-radius-sm":e(n.sm),"--tcw-radius":e(n.md),"--tcw-radius-lg":e(n.lg),"--tcw-radius-xl":e(n.xl),"--tcw-control-radius":e(a.control),"--tcw-input-radius":e(a.input),"--tcw-menu-radius":e(a.menu),"--tcw-dialog-radius":e(a.dialog),"--tcw-panel-radius":e(a.panel),"--tcw-tooltip-radius":e(a.tooltip),"--tcw-tag-radius":e(a.tag),"--tcw-toast-radius":e(a.toast),"--tcw-toolbar-radius":e(a.toolbar),"--tcw-sidebar-radius":e(a.sidebar),"--tcw-toolbar-h":e(i.toolbar),"--tcw-control-h":e(i.control),"--tcw-control-h-sm":e(i.controlSmall),"--tcw-icon":e(i.icon),"--tcw-sidebar-w":e(i.sidebar),"--tcw-tool-h":e(l),"--tcw-tool-icon":e(2*Math.round(i.icon*o/2)),"--tcw-menu-item-h":e(i.menuItem),"--tcw-icon-stroke":e(t.iconStroke??0),"--tcw-font":r.family,"--tcw-font-mono":r.mono,"--tcw-font-size":e(r.size),"--tcw-font-size-sm":e(tt(r.size,-1)),"--tcw-font-size-xs":e(tt(r.size,-2)),"--tcw-font-size-lg":e(tt(r.size,1)),"--tcw-font-size-xl":e(tt(r.size,2)),"--tcw-font-size-display":e(tt(r.size,3)),"--tcw-weight":String(r.weight),"--tcw-weight-strong":String(r.strongWeight),"--tcw-label-case":r.labelCase,"--tcw-label-tracking":`${r.labelTracking}em`,"--tcw-label-size":e(tt(r.size,r.labelCase==="uppercase"?-2:-1)),"--tcw-border-w":e(t.borders.width),"--tcw-sep-w":t.borders.separators?e(Math.max(1,t.borders.width)):"0px","--tcw-menu-shadow":t.shadows.menu,"--tcw-dialog-shadow":t.shadows.dialog,"--tcw-tooltip-shadow":t.shadows.tooltip,"--tcw-blur":e(t.blur),"--tcw-surface-opacity":t.blur>0?"82%":"100%"}}function we(t,e,n={}){let a=n.variables!==!1;for(let[i,r]of Object.entries(qn(e)))a?t.style.setProperty(i,r):t.style.removeProperty(i);t.dataset.tcwUi=e.preset,t.dataset.tcwActive=e.active,t.dataset.tcwToolbar=e.toolbar,t.dataset.tcwSidebar=e.sidebar,t.dataset.tcwIntervals=e.intervals,t.dataset.tcwSeparators=e.borders.separators?"on":"off",t.dataset.tcwIconStroke=(e.iconStroke??0)>0?"set":"drawn"}var Ac=class{constructor(t,e,n=D){c(this,"el");c(this,"indicatorsEl");c(this,"drawingsEl");c(this,"compareEl",null);c(this,"callbacks");c(this,"open",!1);c(this,"drawingIndex",new Map);c(this,"loose",[]);c(this,"pending",null);c(this,"renaming",!1);c(this,"dragging",null);var s;this.t=n,this.callbacks=e,this.el=document.createElement("div"),this.el.className="tcw-tree-panel",f(this.el,"objectTree"),this.el.hidden=!0;let a=document.createElement("div");a.className="tcw-tree-header";let i=document.createElement("span");i.textContent=this.t("objects.title");let r=document.createElement("button");if(r.type="button",r.className="tcw-tree-close",r.setAttribute("aria-label",this.t("objects.close")),r.innerHTML=m("x",14),r.addEventListener("click",()=>this.callbacks.onClose?this.callbacks.onClose():this.close()),a.appendChild(i),a.appendChild(r),this.el.appendChild(a),this.indicatorsEl=this.makeSection(this.t("objects.indicators")),this.drawingsEl=this.makeSection(this.t("objects.drawings")),this.callbacks.onAddCompare){this.compareEl=this.makeSection(this.t("objects.compare"),{label:this.t("objects.addCompare"),run:()=>{var l,h;return(h=(l=this.callbacks).onAddCompare)==null?void 0:h.call(l)}});let o=(s=this.compareEl.parentElement)==null?void 0:s.querySelector(".tcw-tree-add");o&&f(o,"compare")}t.appendChild(this.el)}get element(){return this.el}isOpen(){return this.open}toggle(){this.open?this.close():this.openPanel()}openPanel(){this.open=!0,this.el.hidden=!1}close(){this.open=!1,this.el.hidden=!0}destroy(){var t;this.pending=null,(t=this.dragging)==null||t.stop(),this.el.remove()}setObjects(t,e,n=[]){this.renderIndicators(t),this.renderDrawings(e),this.renderCompares(n)}makeSection(t,e){let n=document.createElement("div");n.className="tcw-tree-section";let a=document.createElement("div");a.className="tcw-tree-section-head";let i=document.createElement("span");if(i.textContent=t,a.appendChild(i),e){let s=document.createElement("button");s.type="button",s.className="tcw-tree-add",s.setAttribute("aria-label",e.label),s.title=e.label,s.innerHTML=m("plus",13),s.addEventListener("click",e.run),a.appendChild(s)}let r=document.createElement("div");return r.className="tcw-tree-list",n.appendChild(a),n.appendChild(r),this.el.appendChild(n),r}renderIndicators(t){if(this.indicatorsEl.replaceChildren(),t.length===0){this.indicatorsEl.appendChild(this.emptyRow(this.t("objects.noIndicators")));return}for(let e of t){let n=this.row(e.name,e.title);e.visible||n.classList.add("tcw-tree-hidden");let a=document.createElement("div");if(a.className="tcw-tree-actions",this.callbacks.onToggleIndicatorVisible&&a.appendChild(this.iconButton(e.visible?"eye":"eyeOff",e.visible?this.t("common.hide"):this.t("common.show"),"",()=>{var i,r;return(r=(i=this.callbacks).onToggleIndicatorVisible)==null?void 0:r.call(i,e.instanceId,!e.visible)})),this.callbacks.onConfigureIndicator){let i=this.iconButton("settings",this.t("objects.indicatorSettings"),"",()=>{var r,s;return(s=(r=this.callbacks).onConfigureIndicator)==null?void 0:s.call(r,e.instanceId)});f(i,"indicatorSettings"),a.appendChild(i)}a.appendChild(this.iconButton("trash",this.t("objects.removeIndicator"),"tcw-tree-del",()=>this.callbacks.onRemoveIndicator(e.instanceId))),n.appendChild(a),this.indicatorsEl.appendChild(n)}}renderDrawings(t){var a,i,r,s;if(this.renaming||this.dragging){this.pending=t;return}this.pending=null;let e=(r=(i=(a=document.activeElement)==null?void 0:a.closest(".tcw-tree-grip"))==null?void 0:i.closest("[data-drawing-id]"))==null?void 0:r.dataset.drawingId;this.drawingIndex=new Map(t.map((o,l)=>[o.id,l]));let n=[...t].reverse();this.loose=n.filter(o=>!o.group).map(o=>o.id),this.drawingsEl.replaceChildren(),this.listDrawings(n),e&&((s=this.drawingsEl.querySelector(`[data-drawing-id="${e}"] .tcw-tree-grip`))==null||s.focus())}flushPending(){this.pending&&!this.renaming&&!this.dragging&&this.renderDrawings(this.pending)}listDrawings(t){if(t.length===0){this.drawingsEl.appendChild(this.emptyRow(this.t("objects.noDrawings")));return}let e=new Set;for(let n of t){if(!n.group){this.drawingsEl.appendChild(this.drawingRow(n));continue}if(e.has(n.group.id))continue;e.add(n.group.id);let a=n.group.id,i=t.filter(r=>{var s;return((s=r.group)==null?void 0:s.id)===a});this.drawingsEl.appendChild(this.groupRow(a,n.group.name,i));for(let r of i){let s=this.drawingRow(r);s.classList.add("tcw-tree-member"),this.drawingsEl.appendChild(s)}}}groupRow(t,e,n){let a=this.row(e);a.classList.add("tcw-tree-group");let i=n.some(l=>l.visible),r=n.every(l=>l.locked);i||a.classList.add("tcw-tree-hidden");let s=a.querySelector(".tcw-tree-name");s.innerHTML=m("layers",13),s.append(` ${e}`);let o=document.createElement("div");return o.className="tcw-tree-actions",this.callbacks.onRenameGroup&&(s.addEventListener("dblclick",()=>this.renameGroup(s,t,e)),o.appendChild(this.iconButton("penLine",this.t("objects.renameGroup"),"",()=>this.renameGroup(s,t,e)))),this.callbacks.onToggleGroupVisible&&o.appendChild(this.iconButton(i?"eye":"eyeOff",i?this.t("common.hide"):this.t("common.show"),"",()=>{var l,h;return(h=(l=this.callbacks).onToggleGroupVisible)==null?void 0:h.call(l,t,!i)})),this.callbacks.onToggleGroupLocked&&o.appendChild(this.iconButton(r?"lock":"unlock",r?this.t("common.unlock"):this.t("common.lock"),r?"tcw-tree-on":"",()=>{var l,h;return(h=(l=this.callbacks).onToggleGroupLocked)==null?void 0:h.call(l,t,!r)})),this.callbacks.onUngroup&&o.appendChild(this.iconButton("x",this.t("drawingMenu.ungroup"),"",()=>{var l,h;return(h=(l=this.callbacks).onUngroup)==null?void 0:h.call(l,t)})),a.appendChild(o),a}renameGroup(t,e,n){this.renameInline(t,n,this.t("objects.renameGroup"),a=>{var i,r;a&&a!==n&&((r=(i=this.callbacks).onRenameGroup)==null||r.call(i,e,a))})}renameInline(t,e,n,a){if(!t.isConnected)return;this.renaming=!0;let i=document.createElement("input");i.type="text",i.className="tcw-tree-rename",i.value=e,i.maxLength=Pc,i.setAttribute("aria-label",n);let r=!1,s=o=>{if(r)return;r=!0;let l=i.value.trim();i.isConnected&&i.replaceWith(t),this.renaming=!1,o&&a(l),this.flushPending()};i.addEventListener("keydown",o=>{o.key==="Enter"?s(!0):o.key==="Escape"&&(o.stopPropagation(),s(!1))}),i.addEventListener("blur",()=>s(!0)),t.replaceWith(i),i.focus(),i.select()}drawingRow(t){let e=this.row(t.label);e.dataset.drawingId=t.id,(!t.visible||t.offInterval)&&e.classList.add("tcw-tree-hidden"),t.offInterval&&(e.title=this.t("indicatorSettings.offInterval")),this.callbacks.onMoveDrawing&&!t.group&&(e.dataset.reorder="true",e.insertBefore(this.grip(t.id),e.firstChild));let n=e.querySelector(".tcw-tree-name");this.callbacks.onSelectDrawing&&(n.classList.add("tcw-tree-pick"),n.addEventListener("click",()=>{var i,r;return(r=(i=this.callbacks).onSelectDrawing)==null?void 0:r.call(i,t.id)})),this.callbacks.onRenameDrawing&&n.addEventListener("dblclick",()=>this.renameInline(n,t.label,this.t("objects.renameDrawing"),i=>{var r,s;i!==t.label&&((s=(r=this.callbacks).onRenameDrawing)==null||s.call(r,t.id,i))}));let a=document.createElement("div");if(a.className="tcw-tree-actions",a.appendChild(this.iconButton(t.visible?"eye":"eyeOff",t.visible?this.t("common.hide"):this.t("common.show"),"",()=>this.callbacks.onToggleDrawingVisible(t.id,!t.visible))),a.appendChild(this.iconButton(t.locked?"lock":"unlock",t.locked?this.t("common.unlock"):this.t("common.lock"),t.locked?"tcw-tree-on":"",()=>this.callbacks.onToggleDrawingLocked(t.id,!t.locked))),this.callbacks.onCloneDrawing&&a.appendChild(this.iconButton("copy",this.t("objects.cloneDrawing"),"",()=>{var i,r;return(r=(i=this.callbacks).onCloneDrawing)==null?void 0:r.call(i,t.id)})),this.callbacks.onConfigureDrawing){let i=this.iconButton("settings",this.t("objects.drawingSettings"),"",()=>{var r,s;return(s=(r=this.callbacks).onConfigureDrawing)==null?void 0:s.call(r,t.id)});f(i,"drawingSettings"),a.appendChild(i)}return a.appendChild(this.iconButton("trash",this.t("objects.removeDrawing"),"tcw-tree-del",()=>this.callbacks.onRemoveDrawing(t.id))),e.appendChild(a),e}grip(t){let e=this.iconButton("grip",this.t("objects.dragToReorder"),"tcw-tree-grip",()=>{});return e.setAttribute("aria-keyshortcuts","ArrowUp ArrowDown"),e.addEventListener("pointerdown",n=>{n.button===0&&(n.preventDefault(),this.beginRowDrag(t))}),e.addEventListener("keydown",n=>{var s,o;let a=n.key==="ArrowUp"?-1:+(n.key==="ArrowDown");if(!a)return;n.preventDefault();let i=this.loose[this.loose.indexOf(t)+a],r=i===void 0?void 0:this.drawingIndex.get(i);r!==void 0&&((o=(s=this.callbacks).onMoveDrawing)==null||o.call(s,t,r))}),e}beginRowDrag(t){var h;(h=this.dragging)==null||h.stop();let e=null,n=d=>{e==null||e.classList.remove("tcw-tree-drop"),e=d&&d.dataset.drawingId!==t?d:null,e==null||e.classList.add("tcw-tree-drop")},a=(d,u)=>[...this.drawingsEl.querySelectorAll(".tcw-tree-row[data-reorder]")].find(p=>{let w=p.getBoundingClientRect();return u>=w.top&&u<w.bottom&&d>=w.left&&d<w.right})??null,i=d=>a(d.clientX,d.clientY),r=d=>n(i(d)),s=d=>{d.key==="Escape"&&(d.stopPropagation(),l())},o=d=>{var p,w;n(i(d));let u=e?this.drawingIndex.get(e.dataset.drawingId??""):void 0;l(),u!==void 0&&((w=(p=this.callbacks).onMoveDrawing)==null||w.call(p,t,u))},l=()=>{n(null),document.removeEventListener("pointermove",r),document.removeEventListener("pointerup",o),document.removeEventListener("pointercancel",l),document.removeEventListener("keydown",s,!0),this.dragging=null,this.flushPending()};document.addEventListener("pointermove",r),document.addEventListener("pointerup",o),document.addEventListener("pointercancel",l),document.addEventListener("keydown",s,!0),this.dragging={id:t,stop:l}}renderCompares(t){if(!this.compareEl)return;if(this.compareEl.replaceChildren(),t.length===0){this.compareEl.appendChild(this.emptyRow(this.t("objects.noComparisons")));return}let e=t.some(n=>n.color);for(let n of t){let a=this.row(n.label);if(a.classList.add("tcw-tree-compare"),e){let i=document.createElement("span");i.className="tcw-tree-dot",n.color&&(i.style.background=n.color),a.insertBefore(i,a.firstChild)}if(n.way){let i=document.createElement("span");i.className="tcw-tree-way",i.textContent=n.way,i.title=n.way,a.appendChild(i)}this.callbacks.onRemoveCompare&&a.appendChild(this.iconButton("trash",this.t("objects.removeComparison"),"tcw-tree-del",()=>{var i,r;return(r=(i=this.callbacks).onRemoveCompare)==null?void 0:r.call(i,n.id)})),this.compareEl.appendChild(a)}}row(t,e=t){let n=document.createElement("div");n.className="tcw-tree-row";let a=document.createElement("span");return a.className="tcw-tree-name",a.textContent=t,a.title=e,n.appendChild(a),n}emptyRow(t){let e=document.createElement("div");return e.className="tcw-tree-empty",e.textContent=t,e}iconButton(t,e,n,a){let i=document.createElement("button");return i.type="button",i.className=`tcw-tree-btn ${n}`.trim(),i.setAttribute("aria-label",e),i.title=e,i.innerHTML=m(t,14),i.addEventListener("click",a),i}},Pc=80,Mc={trendLine:"Trend Line",ray:"Ray",extendedLine:"Extended Line",horizontalLine:"Horizontal Line",horizontalRay:"Horizontal Ray",crossLine:"Cross Line",infoLine:"Info Line",trendAngle:"Trend Angle",circle:"Circle",fibChannel:"Fib Channel",fibSpeedResistanceFan:"Fib Speed Resistance Fan",schiffPitchfork:"Schiff Pitchfork",modifiedSchiffPitchfork:"Modified Schiff Pitchfork",xabcdPattern:"XABCD Pattern",abcdPattern:"ABCD Pattern",headAndShoulders:"Head and Shoulders",dateAndPriceRange:"Date and Price Range",cyclicLines:"Cyclic Lines",priceLabel:"Price Label",verticalLine:"Vertical Line",rectangle:"Rectangle",ellipse:"Ellipse",triangle:"Triangle",arrow:"Arrow",parallelChannel:"Parallel Channel",regressionChannel:"Regression Channel",pitchfork:"Pitchfork",fibRetracement:"Fib Retracement",fibExtension:"Fib Extension",fibTimeZones:"Fib Time Zones",gannBox:"Gann Box",gannFan:"Gann Fan",elliottWave:"Elliott Wave",priceRange:"Price Range",dateRange:"Date Range",measure:"Measure",text:"Text",textAnnotation:"Text",anchoredVWAP:"Anchored VWAP",volumeProfileRange:"Volume Profile",riskReward:"Long/Short Position",signpost:"Signpost",balloon:"Balloon",anchoredText:"Anchored Text",anchoredNote:"Anchored Note"};function Dc(t,e){let n=`tool.${t}`,a=e==null?void 0:e(n);return a&&a!==n?a:Mc[t]??t}function Ic(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}var ge=t=>typeof t=="object"&&!!t&&!Array.isArray(t);function oi(t){return ge(t)?Object.fromEntries(Object.entries(t).filter(([,e])=>typeof e=="number"&&Number.isFinite(e)||typeof e=="string"&&!Qi(e)||typeof e=="boolean")):{}}function li(t){if(!ge(t))return{};let e={};if(Array.isArray(t.colors)){let a=t.colors.filter(i=>typeof i=="string"&&i.trim()!=="");a.length>0&&(e.colors=a)}if(Array.isArray(t.lineWidths)){let a=t.lineWidths.filter(i=>typeof i=="number"&&Number.isFinite(i)&&i>0);a.length>0&&(e.lineWidths=a)}let n=Ps(t.plots);return n&&(e.plots=n),e}var zc=class{constructor(t="tcw:indicator-defaults",e=Ic()){this.key=t,this.storage=e}all(){var n;let t=new Map,e;try{e=JSON.parse(((n=this.storage)==null?void 0:n.getItem(this.key))??"{}")}catch{return t}if(!ge(e))return t;for(let[a,i]of Object.entries(e))ge(i)&&t.set(a,{params:oi(i.params),style:li(i.style)});return t}get(t){return this.all().get(t)??null}save(t,e){if(!this.storage)return!1;let n=Object.fromEntries([...this.all(),[t,{params:oi(e.params),style:li(e.style)}]]);try{return this.storage.setItem(this.key,JSON.stringify(n)),!0}catch{return!1}}},ci=1,Un=["logScale","autoScale"],Kn=new Set(["timezone","numberLocale","crosshairCursor"]),hi=new Set([...Un,"chartTypeOptions"]),yn=new Set([...Un,...Kn,"scaleMode","invertScale","chartTypeOptions"]),Gn=new Set([...Un,...Kn,"scaleMode"]),Bc=new Set,Or=["renko","lineBreak","kagi","pointAndFigure","rangeBars"];function Oc(t){return Or.includes(t)}function Nr(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>Le(e)&&Object.keys(e).length>0))}function Nc(){return Object.fromEntries(Or.map(t=>[t,{}]))}var Fc={crosshairMode:["normal","magnet","hidden"],crosshairCursor:["cross","dot","arrow"],scaleMode:["regular","logarithmic","percentage","indexedTo100"],periodLevelsPeriod:["day","week"]},$c={marketProfileBuckets:{min:8,max:200,whole:!0},marketProfileOpacity:{min:.05,max:1},depthHeatmapOpacity:{min:.1,max:1},pivotStrength:{min:2,max:20,whole:!0}},Le=t=>typeof t=="object"&&!!t&&!Array.isArray(t);function Rc(t){return t==="local"||xe(t)!==null}function Hc(t){try{return Intl.NumberFormat.supportedLocalesOf(t).length>0}catch{return!1}}function jc(t,e){let n=Ut[t];if(t==="chartTypeOptions")return Le(e)?Gi(e):void 0;if(typeof e!=typeof n)return;if(typeof e=="number"){if(!Number.isFinite(e))return;let i=$c[t];if(!i)return e;let r=Math.min(i.max,Math.max(i.min,e));return i.whole?Math.round(r):r}if(typeof e!="string")return e;let a=Fc[t];return a?a.includes(e)?e:void 0:t==="timezone"?Rc(e)?e:void 0:t==="numberLocale"?Hc(e)?e:void 0:e}function J(t,e=Bc){if(!Le(t))return{};let n={};for(let a of Object.keys(Ut)){if(e.has(a)||!Object.prototype.hasOwnProperty.call(t,a))continue;let i=jc(a,t[a]);i!==void 0&&(n[a]=i)}return n}function Wc(t,e){return Object.fromEntries(Object.keys(t).filter(n=>!e.has(n)).map(n=>[n,t[n]]))}function Fr(t,e,n){return Object.fromEntries(Object.keys(t).filter(a=>!n.has(a)&&JSON.stringify(t[a])!==JSON.stringify(e[a])).map(a=>[a,t[a]]))}function Vc(t,e){return Fr({...t,chartTypeOptions:Nr(t.chartTypeOptions)},e,Gn)}function $r(t){return t?(t===!0?void 0:t.key)||"tcw:chart-settings":null}function qc(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}var Uc=class{constructor(t,e=qc()){this.key=t,this.storage=e}load(){var e;let t;try{t=JSON.parse(((e=this.storage)==null?void 0:e.getItem(this.key))??"null")}catch{return{}}return!Le(t)||t.v!==ci?{}:J(t.settings,hi)}save(t,e){var n;try{(n=this.storage)==null||n.setItem(this.key,JSON.stringify({v:ci,settings:Fr(t,e,hi)}))}catch{}}};function Rr(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}var di=80;function ui(t){let{text:e,...n}=Ms(t);return n}function pi(t){let e={name:t.name,style:{...t.style}};return t.type&&(e.type=t.type),t.options&&(e.options=structuredClone(t.options)),e}var Kc=class{constructor(t="tcw:draw-templates",e=Rr()){c(this,"templates",[]);this.storageKey=t,this.storage=e,this.load()}list(t){return this.templates.filter(e=>!e.type||e.type===t).map(pi)}get(t,e){let n=this.templates.find(a=>a.name===t&&a.type===e);return n?pi(n):null}save(t,e,n){let a=t.trim().slice(0,di);if(!a)return;let i={name:a,style:ui(e)};n&&(i.type=n.type,i.options=structuredClone(n.options)),this.templates=this.templates.filter(r=>!(r.name===a&&r.type===i.type)),this.templates.push(i),this.persist()}remove(t,e){this.templates=this.templates.filter(n=>!(n.name===t&&n.type===e)),this.persist()}clear(){this.templates=[],this.persist()}load(){if(this.storage)try{let t=this.storage.getItem(this.storageKey);if(!t)return;let e=JSON.parse(t);if(!Array.isArray(e))return;this.templates=e.filter(n=>n&&typeof n.name=="string"&&n.name.trim()!=="").map(n=>{let a={name:n.name.trim().slice(0,di),style:ui(n.style)};return typeof n.type=="string"&&(a.type=n.type),n.options&&typeof n.options=="object"&&!Array.isArray(n.options)&&(a.options=n.options),a})}catch{}}persist(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.templates))}catch{}}},Gc=class{constructor(t="tcw:drawing-defaults",e=Rr()){c(this,"defaults",{});var n;this.storageKey=t,this.storage=e;try{let a=(n=this.storage)==null?void 0:n.getItem(this.storageKey),i=a?JSON.parse(a):null;if(i&&typeof i=="object"&&!Array.isArray(i))for(let[r,s]of Object.entries(i))s&&typeof s=="object"&&!Array.isArray(s)&&(this.defaults[r]=s)}catch{}}all(){return structuredClone(this.defaults)}set(t,e){var n;e&&Object.keys(e).length>0?this.defaults[t]=structuredClone(e):delete this.defaults[t];try{(n=this.storage)==null||n.setItem(this.storageKey,JSON.stringify(this.defaults))}catch{}}},Hr=["#4c8dff","#1fa874","#e8505b","#f2a93b","#a57cff","#1398a8","#ffffff","#7d8696"],jr=[1,2,3,4],_n=["solid","dashed","dotted"],_c=class{constructor(t,e,n,a=D){c(this,"el");c(this,"templatesEl");c(this,"nameInput");c(this,"callbacks");c(this,"store");c(this,"open",!1);this.t=a,this.callbacks=e,this.store=n,this.el=document.createElement("div"),this.el.className="tcw-style-panel",this.el.hidden=!0;let i=document.createElement("div");i.className="tcw-style-header";let r=document.createElement("span");r.textContent=this.t("drawingStyle.title");let s=document.createElement("button");s.type="button",s.className="tcw-style-close",s.setAttribute("aria-label",this.t("common.close")),s.innerHTML=m("x",14),s.addEventListener("click",()=>this.close()),i.appendChild(r),i.appendChild(s),this.el.appendChild(i),this.el.appendChild(this.colorRow()),this.el.appendChild(this.widthRow()),this.el.appendChild(this.lineStyleRow());let o=document.createElement("div");o.className="tcw-style-subhead",o.textContent=this.t("drawingStyle.templates"),this.el.appendChild(o);let l=document.createElement("div");l.className="tcw-style-save",this.nameInput=document.createElement("input"),this.nameInput.type="text",this.nameInput.placeholder=this.t("drawingStyle.templateName"),this.nameInput.className="tcw-style-name";let h=document.createElement("button");h.type="button",h.className="tcw-style-savebtn",h.innerHTML=`${m("plus",13)}<span>${x(this.t("common.save"))}</span>`,h.addEventListener("click",()=>this.saveTemplate()),l.appendChild(this.nameInput),l.appendChild(h),this.el.appendChild(l),this.templatesEl=document.createElement("div"),this.templatesEl.className="tcw-style-templates",this.el.appendChild(this.templatesEl),t.appendChild(this.el),this.renderTemplates()}isOpen(){return this.open}toggle(){this.open?this.close():this.openPanel()}openPanel(){this.open=!0,this.el.hidden=!1,this.syncActiveControls(),this.renderTemplates()}close(){this.open=!1,this.el.hidden=!0}destroy(){this.el.remove()}colorRow(){let t=document.createElement("div");t.className="tcw-style-row tcw-style-colors";for(let n of Hr){let a=document.createElement("button");a.type="button",a.className="tcw-style-swatch",a.style.background=n,a.dataset.color=n,a.setAttribute("aria-label",n),a.addEventListener("click",()=>this.applyStyle({color:n})),t.appendChild(a)}let e=document.createElement("input");return e.type="color",e.className="tcw-style-picker",e.addEventListener("input",()=>this.applyStyle({color:e.value})),t.appendChild(e),t}widthRow(){let t=document.createElement("div");t.className="tcw-style-row tcw-style-widths";for(let e of jr){let n=document.createElement("button");n.type="button",n.className="tcw-style-width",n.dataset.width=String(e);let a=document.createElement("span");a.style.height=`${e}px`,n.appendChild(a),n.addEventListener("click",()=>this.applyStyle({lineWidth:e})),t.appendChild(n)}return t}lineStyleRow(){let t=document.createElement("div");t.className="tcw-style-row tcw-style-dashes";for(let e of _n){let n=document.createElement("button");n.type="button",n.className="tcw-style-dash",n.dataset.linestyle=e,n.textContent=e==="solid"?"──":e==="dashed"?"╌╌":"┄┄",n.title=e,n.addEventListener("click",()=>this.applyStyle({lineStyle:e})),t.appendChild(n)}return t}applyStyle(t){this.callbacks.onStyleChange(t),this.syncActiveControls()}syncActiveControls(){let t=this.callbacks.getStyle();this.el.querySelectorAll(".tcw-style-swatch").forEach(e=>{var n,a;e.classList.toggle("tcw-on",((n=e.dataset.color)==null?void 0:n.toLowerCase())===((a=t.color)==null?void 0:a.toLowerCase()))}),this.el.querySelectorAll(".tcw-style-width").forEach(e=>{e.classList.toggle("tcw-on",Number(e.dataset.width)===t.lineWidth)}),this.el.querySelectorAll(".tcw-style-dash").forEach(e=>{e.classList.toggle("tcw-on",e.dataset.linestyle===t.lineStyle)})}saveTemplate(){let t=this.nameInput.value.trim();t&&(this.store.save(t,this.callbacks.getStyle()),this.nameInput.value="",this.renderTemplates())}renderTemplates(){this.templatesEl.replaceChildren();let t=this.store.list();if(t.length===0){let e=document.createElement("div");e.className="tcw-style-empty",e.textContent=this.t("drawingStyle.noTemplates"),this.templatesEl.appendChild(e);return}for(let e of t){let n=document.createElement("div");n.className="tcw-style-template";let a=document.createElement("button");a.type="button",a.className="tcw-style-apply";let i=document.createElement("span");i.className="tcw-style-tdot",i.style.background=e.style.color??"var(--tcw-text-muted)";let r=document.createElement("span");r.textContent=e.name,a.appendChild(i),a.appendChild(r),a.addEventListener("click",()=>{this.callbacks.onStyleChange({...e.style}),this.syncActiveControls()});let s=document.createElement("button");s.type="button",s.className="tcw-style-tdel",s.setAttribute("aria-label",this.t("drawingStyle.deleteTemplate")),s.innerHTML=m("trash",13),s.addEventListener("click",()=>{this.store.remove(e.name),this.renderTemplates()}),n.appendChild(a),n.appendChild(s),this.templatesEl.appendChild(n)}}},wi={color:"color",fill:"fillColor",textColor:"textColor"},gi=10,F=4,Zc=4,Jc=20,Xc=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d\s.,%/+-]+\)|[a-z]+)$/i;function Bt(t){return typeof t=="string"&&Xc.test(t.trim())?t.trim():"#7d8696"}function Ke(t){let e=Number(t);return Number.isFinite(e)&&e>0?Math.min(e,Jc):1}function Yt(t){return _n.includes(t)?t:"solid"}var Qc=class{constructor(t,e,n=D){c(this,"el");c(this,"pop");c(this,"target",null);c(this,"built","");c(this,"size",null);c(this,"openPop",null);c(this,"pinned",null);c(this,"drag",null);c(this,"onDragMove",t=>{!this.drag||!this.target||t.pointerId!==this.drag.id||(this.pinned={left:this.drag.left+t.clientX-this.drag.x,top:this.drag.top+t.clientY-this.drag.y},this.place(this.target))});c(this,"onDragEnd",t=>{t&&this.drag&&t.pointerId!==this.drag.id||(this.drag=null,document.removeEventListener("pointermove",this.onDragMove),document.removeEventListener("pointerup",this.onDragEnd),document.removeEventListener("pointercancel",this.onDragEnd))});c(this,"onDocDown",t=>{this.openPop&&!this.el.contains(t.target)&&!this.pop.contains(t.target)&&this.closePop()});this.host=t,this.callbacks=e,this.t=n,this.el=document.createElement("div"),this.el.className="tcw-sel-toolbar",this.el.setAttribute("role","toolbar"),this.el.setAttribute("aria-label",n("selectionToolbar.label")),this.el.hidden=!0,this.pop=document.createElement("div"),this.pop.className="tcw-sel-pop",this.pop.setAttribute("role","dialog"),this.pop.hidden=!0,t.append(this.el,this.pop),this.el.addEventListener("click",a=>this.onClick(a)),this.el.addEventListener("keydown",a=>this.onKey(a)),this.pop.addEventListener("click",a=>this.onPick(a)),this.pop.addEventListener("keydown",a=>this.onPopKey(a));for(let a of[this.el,this.pop])a.addEventListener("pointerdown",i=>i.stopPropagation());this.el.addEventListener("pointerdown",a=>{a.target.closest(".tcw-sel-grip")&&(a.preventDefault(),this.closePop(),this.drag={id:a.pointerId,x:a.clientX,y:a.clientY,left:parseFloat(this.el.style.left)||0,top:parseFloat(this.el.style.top)||0},document.addEventListener("pointermove",this.onDragMove),document.addEventListener("pointerup",this.onDragEnd),document.addEventListener("pointercancel",this.onDragEnd))}),this.el.addEventListener("dblclick",a=>{!a.target.closest(".tcw-sel-grip")||!this.target||(this.pinned=null,this.place(this.target))}),document.addEventListener("pointerdown",this.onDocDown,!0)}isOpen(){return!this.el.hidden}show(t){this.target=t;let e=t.style,n=[Bt(e.color),Ke(e.lineWidth),Yt(e.lineStyle),t.locked,t.canDelete,t.canSettings,t.canAlert,t.canFill===!0,t.canText===!0,e.fillColor,e.textColor].join("|");n!==this.built&&(this.built=n,this.render(t),this.size=null),this.el.hidden=!1,this.size||(this.size={w:this.el.offsetWidth,h:this.el.offsetHeight}),this.place(t),this.openPop&&this.placePop()}hide(){this.closePop(),this.el.hidden=!0,this.target=null}destroy(){this.onDragEnd(),document.removeEventListener("pointerdown",this.onDocDown,!0),this.el.remove(),this.pop.remove()}render(t){let e=this.t,n=Bt(t.style.color),a=Ke(t.style.lineWidth),i=Yt(t.style.lineStyle),r=t.locked,s=this.el.contains(document.activeElement)?document.activeElement.dataset.action:void 0,o=(u,p,w,g="")=>`<button type="button" class="tcw-sel-btn${g}" data-action="${u}" aria-label="${x(p)}" title="${x(p)}">${w}</button>`,l=(u,p,w)=>o(u,p,w," tcw-sel-has-pop").replace("<button ",'<button aria-haspopup="dialog" aria-expanded="false" ');this.el.innerHTML=['<span class="tcw-sel-grip" aria-hidden="true"></span>',l("color",e("drawingSettings.color"),`<span class="tcw-sel-color" style="background:${x(n)}"></span>`),l("width",e("drawingSettings.lineWidth"),`<span class="tcw-sel-width" style="--w:${a}px"></span><span class="tcw-sel-num">${a}px</span>`),l("lineStyle",e("drawingSettings.lineStyle"),mi(i)),t.canFill?l("fill",e("drawingSettings.fill"),`<span class="tcw-sel-color tcw-sel-fill" style="background:${x(Bt(ba(t.style)??n))}"></span>`):"",t.canText?l("textColor",e("drawingSettings.textColor"),`<span class="tcw-sel-text" style="--c:${x(Bt(t.style.textColor??n))}">T</span>`):"",'<span class="tcw-sel-sep" aria-hidden="true"></span>',t.canSettings?o("settings",e("legend.settings"),m("settings",15)):"",t.canAlert?o("alert",e("drawingSettings.addAlert"),m("bell",15)):"",o("lock",e(r?"common.unlock":"common.lock"),m(r?"lock":"unlock",15),r?" tcw-sel-on":"").replace("<button ",`<button aria-pressed="${r}" `),o("more",e("legend.more"),m("more",15)),t.canDelete?o("delete",e("drawingMenu.delete"),m("trash",15)," tcw-sel-danger"):""].join("");let h=this.buttons(),d=h.find(u=>u.dataset.action===s)??(s?h.find(u=>u.dataset.action==="lock"):void 0);this.rove(d??h[0],d!==void 0)}buttons(){return[...this.el.querySelectorAll("button")]}rove(t,e){for(let n of this.buttons())n.tabIndex=n===t?0:-1;e&&(t==null||t.focus())}place(t){let{rect:e,bounds:n}=t,{w:a,h:i}=this.size??{w:0,h:0};if(this.pinned){let o=Math.max(n.x+F,Math.min(this.pinned.left,n.x+n.width-a-F)),l=Math.max(n.y+F,Math.min(this.pinned.top,n.y+n.height-i-F));this.el.style.left=`${Math.round(o)}px`,this.el.style.top=`${Math.round(l)}px`;return}let r=e.x+e.width/2-a/2;r=Math.max(n.x+F,Math.min(r,n.x+n.width-a-F));let s=e.y-i-gi;s<n.y+F&&(s=Math.min(e.y+e.height+gi,n.y+n.height-i-F)),s=Math.max(s,n.y+F),this.el.style.left=`${Math.round(r)}px`,this.el.style.top=`${Math.round(s)}px`}onClick(t){var a;let e=t.target.closest("[data-action]");if(!e)return;this.rove(e,!1);let n=e.dataset.action;if(n==="color"||n==="width"||n==="lineStyle"||n==="fill"||n==="textColor"){this.openPop===n?this.closePop():this.openPopover(n,e);return}if(this.closePop(),n==="settings")this.callbacks.onSettings();else if(n==="alert")this.callbacks.onAlert();else if(n==="lock")this.callbacks.onLock(!((a=this.target)!=null&&a.locked));else if(n==="delete")this.callbacks.onDelete();else if(n==="more"){let i=e.getBoundingClientRect(),r=this.host.getBoundingClientRect();this.callbacks.onMore(i.left-r.left,i.bottom-r.top+F)}}onKey(t){if(t.key==="Escape"&&this.openPop){t.stopPropagation(),this.closePop(!0);return}let e=this.buttons(),n=e.indexOf(document.activeElement);if(n<0)return;let a=t.key==="ArrowRight"?(n+1)%e.length:t.key==="ArrowLeft"?(n-1+e.length)%e.length:t.key==="Home"?0:t.key==="End"?e.length-1:-1;a<0||(t.preventDefault(),this.rove(e[a],!0))}openPopover(t,e){var o;let n=this.target.style,a=Bt(t==="fill"?ba(n)??n.color:t==="textColor"?n.textColor??n.color:n.color).toLowerCase(),i=Ke(n.lineWidth),r=Yt(n.lineStyle),s=(l,h,d,u="")=>`<button type="button" class="${l}${h?" tcw-sel-on":""}" aria-pressed="${h}" ${d}>${u}</button>`;this.openPop=t,t==="color"||t==="fill"||t==="textColor"?this.pop.innerHTML=Hr.map(l=>s("tcw-sel-swatch",l.toLowerCase()===a,`data-color="${l}" style="background:${l}" aria-label="${l}"`)).join(""):t==="width"?this.pop.innerHTML=jr.map(l=>s("tcw-sel-option",l===i,`data-width="${l}"`,`<span class="tcw-sel-width" style="--w:${l}px"></span>${l}px`)).join(""):this.pop.innerHTML=_n.map(l=>s("tcw-sel-option",l===r,`data-style="${l}"`,mi(l)+x(this.t(`drawingSettings.lineStyle.${l}`)))).join(""),this.pop.className=`tcw-sel-pop tcw-sel-pop--${t}`,this.pop.setAttribute("aria-label",e.getAttribute("aria-label")??""),this.pop.hidden=!1;for(let l of this.el.querySelectorAll('[aria-expanded="true"]'))l.setAttribute("aria-expanded","false");e.setAttribute("aria-expanded","true"),this.placePop(),(o=this.pop.querySelector(".tcw-sel-on, button"))==null||o.focus()}onPopKey(t){if(t.key==="Escape"){t.stopPropagation(),this.closePop(!0);return}let e=[...this.pop.querySelectorAll("button")],n=e.indexOf(document.activeElement);if(n<0)return;let a=this.openPop==="color"||this.openPop==="fill"||this.openPop==="textColor"?Zc:1,i=t.key==="ArrowRight"?1:t.key==="ArrowLeft"?-1:t.key==="ArrowDown"?a:t.key==="ArrowUp"?-a:0;i&&(t.preventDefault(),e[(n+i+e.length)%e.length].focus())}placePop(){let t=this.el.querySelector(`[data-action="${this.openPop}"]`);t&&(this.pop.style.left=`${this.el.offsetLeft+t.offsetLeft}px`,this.pop.style.top=`${this.el.offsetTop+this.el.offsetHeight+6}px`)}onPick(t){let e=t.target.closest("button");if(!e)return;let n=this.openPop&&this.openPop in wi?wi[this.openPop]:"color";e.dataset.color?this.callbacks.onStyle({[n]:e.dataset.color}):e.dataset.width?this.callbacks.onStyle({lineWidth:Number(e.dataset.width)}):e.dataset.style&&this.callbacks.onStyle({lineStyle:Yt(e.dataset.style)}),this.closePop(!0)}closePop(t=!1){if(!this.openPop)return;let e=this.el.querySelector(`[data-action="${this.openPop}"]`);e==null||e.setAttribute("aria-expanded","false"),this.openPop=null,this.pop.hidden=!0,t&&(e==null||e.focus())}};function mi(t){return`<svg class="tcw-sel-line" width="22" height="10" viewBox="0 0 22 10" aria-hidden="true"><line x1="1" y1="5" x2="21" y2="5" stroke="currentColor" stroke-width="2"${t==="dashed"?' stroke-dasharray="4 3"':t==="dotted"?' stroke-dasharray="1 3" stroke-linecap="round"':""}/></svg>`}var pt={text:{box:!1,border:!1,wrap:0,fontSize:14},note:{box:!0,border:!0,wrap:240,fontSize:14},callout:{box:!0,border:!0,wrap:240,fontSize:14},signpost:{box:!0,border:!0,wrap:200,fontSize:14},balloon:{box:!0,border:!0,wrap:200,fontSize:14},anchoredText:{box:!1,border:!1,wrap:0,fontSize:14},anchoredNote:{box:!0,border:!0,wrap:240,fontSize:14}},Yc=new Set(["trendLine","ray","extendedLine","infoLine","trendAngle","arrow","horizontalLine","horizontalRay","verticalLine","rectangle"]),bi={priceLabel:"#ffffff"},th=8,eh=6,nh=1.3,Ge=120,ah=229,ih=500,Ot=8,rh=400,sh=class{constructor(t){c(this,"wrap",null);c(this,"area",null);c(this,"target",null);c(this,"frame",0);c(this,"done",!0);c(this,"openedAt",0);c(this,"offSince",0);c(this,"onPressAway",t=>{var e;if(!(!this.area||t.target===this.area)){if(this.area.value===((e=this.target)==null?void 0:e.text)&&performance.now()-this.openedAt<ih){t.preventDefault(),t.stopPropagation();return}this.finish(!0,!1)}});this.layer=t}isOpen(){return this.area!==null}open(t){this.area&&this.finish(!0,!1);let e=t.rect();if(!e)return!1;this.target=t,this.done=!1;let n=document.createElement("div");n.className="tcw-inline-text";let a=document.createElement("textarea");a.className="tcw-inline-text-input",a.value=t.text,a.rows=1,a.spellcheck=!1,a.setAttribute("aria-label",t.label);let{size:i,bold:r,italic:s,family:o}=t.font;return Object.assign(a.style,{fontSize:`${i}px`,fontWeight:r?"bold":"normal",fontStyle:s?"italic":"normal",fontFamily:o,lineHeight:String(nh),color:t.color,padding:`${eh}px ${th}px`}),a.addEventListener("input",()=>{var h,d;this.fit(),(h=this.target)==null||h.onInput(a.value);let l=(d=this.target)==null?void 0:d.rect();l&&this.place(l)}),a.addEventListener("keydown",l=>{l.stopPropagation(),!(l.isComposing||l.keyCode===ah)&&(l.key==="Escape"?(l.preventDefault(),this.finish(!1,!0)):l.key==="Enter"&&!l.shiftKey&&(l.preventDefault(),this.finish(!0,!0)))}),a.addEventListener("blur",()=>this.finish(!0,!1)),n.appendChild(a),this.layer().appendChild(n),this.wrap=n,this.area=a,this.place(e),this.fit(),a.focus(),a.select(),this.openedAt=performance.now(),this.offSince=0,document.addEventListener("pointerdown",this.onPressAway,!0),document.addEventListener("mousedown",this.onPressAway,!0),this.follow(),!0}commit(){this.finish(!0,!1)}close(){this.done=!0,this.teardown()}finish(t,e){var i,r;if(this.done||!this.area||!this.target)return;this.done=!0;let n=this.area.value,a=this.target;this.teardown(),t?a.onCommit(n):a.onCancel(),e&&((r=(i=a.returnFocus)==null?void 0:i.call(a))==null||r.focus({preventScroll:!0}))}teardown(){var t;document.removeEventListener("pointerdown",this.onPressAway,!0),document.removeEventListener("mousedown",this.onPressAway,!0),cancelAnimationFrame(this.frame),this.frame=0,(t=this.wrap)==null||t.remove(),this.wrap=null,this.area=null,this.target=null}place(t){let e=this.area;if(!e)return;let n=Math.max(Ge,window.innerWidth-Ot*2);e.style.maxWidth=`${n}px`,e.style.width=`${Math.min(n,Math.max(Ge,t.width))}px`,e.style.minHeight=`${t.height}px`;let a=e.offsetWidth||Math.max(Ge,t.width),i=e.offsetHeight||t.height;e.style.left=`${Math.max(Ot,Math.min(t.x,window.innerWidth-Ot-a))}px`,e.style.top=`${Math.max(Ot,Math.min(t.y,window.innerHeight-Ot-i))}px`}offWindow(t){return t.x>window.innerWidth||t.x+t.width<0||t.y>window.innerHeight||t.y+t.height<0}fit(){let t=this.area;t&&(t.style.height="auto",t.style.height=`${t.scrollHeight}px`)}follow(){this.frame=requestAnimationFrame(()=>{if(!this.target||this.done)return;let t=this.target.rect(),e=t!==null&&this.offWindow(t);if(e?this.offSince===0&&(this.offSince=performance.now()):this.offSince=0,!t||e&&performance.now()-this.offSince>rh){this.finish(!0,!1);return}this.place(t),this.follow()})}},Wr=[{id:"regularScale",mode:"regular",label:"settings.scale.regular"},{id:"logScale",mode:"logarithmic",label:"settings.scale.logarithmic"},{id:"percentScale",mode:"percentage",label:"settings.scale.percentage"},{id:"indexedScale",mode:"indexedTo100",label:"settings.scale.indexedTo100"}],oh=[{action:"resetView",keys:"Alt+R",feature:"hotkeys.resetView"},{action:"invertScale",keys:"Alt+I",feature:"hotkeys.invertScale"},{action:"goToDate",keys:"Alt+G",feature:"hotkeys.goToDate"}];function lh(t){var e;return(e=Wr.find(n=>n.id===t))==null?void 0:e.mode}function Ee(...t){return t.filter(e=>e.length>0).flatMap((e,n)=>n===0?[...e]:["separator",...e])}function Vt(t,e){let n=e.keys[t.id];return n?{...t,shortcut:n}:t}function Zn(t,e){if(t.price===void 0||!Number.isFinite(t.price))return[];let n=t.formatPrice(t.price),a=[];if(t.canAlert&&a.push({id:"alert",label:y(e("chartMenu.addAlert"),{price:n}),icon:"bell"}),t.canTrade){let i=t.lastPrice===null||t.price<=t.lastPrice;a.push(i?{id:"buyLimit",label:y(e("chartMenu.buyLimit"),{price:n}),icon:"trendingUp"}:{id:"buyStop",label:y(e("chartMenu.buyStop"),{price:n}),icon:"trendingUp"},i?{id:"sellStop",label:y(e("chartMenu.sellStop"),{price:n}),icon:"trendingDown"}:{id:"sellLimit",label:y(e("chartMenu.sellLimit"),{price:n}),icon:"trendingDown"}),t.canOrderTicket&&a.push({id:"orderTicket",label:e("chartMenu.orderTicket"),icon:"receipt"})}return t.canDraw&&a.push({id:"horizontalLine",label:y(e("chartMenu.horizontalLine"),{price:n}),icon:"minus"}),a}var Jn=t=>({id:"settings",label:t("chartMenu.settings"),icon:"settings"});function ch(t,e){let n=[Vt({id:"resetView",label:e("chartMenu.resetView")},t)];t.canPaste&&n.push({id:"paste",label:e("chartMenu.paste")});let a=[];t.hasDrawings&&a.push(t.drawingsHidden?{id:"showDrawings",label:e("chartMenu.showDrawings"),icon:"eye"}:{id:"hideDrawings",label:e("chartMenu.hideDrawings"),icon:"eyeOff"},{id:"removeDrawings",label:e("chartMenu.removeDrawings"),icon:"trash",danger:!0}),t.hasIndicators&&a.push({id:"removeIndicators",label:e("chartMenu.removeIndicators"),icon:"trash",danger:!0});let i=t.canExport?[{id:"exportData",label:e("chartMenu.exportData"),icon:"save"}]:[];return Ee(Zn(t,e),n,a,[...i,Jn(e)])}function hh(t,e){let n=[{id:"resetPriceScale",label:e("chartMenu.resetPriceScale")},{id:"autoScale",label:e("settings.autoScale"),checked:t.autoScale},Vt({id:"invertScale",label:e("chartMenu.invertScale"),checked:t.inverted},t),{id:"leftScale",label:e("settings.leftScale"),checked:t.leftScale}],a=Wr.filter(s=>s.mode!=="logarithmic"||t.canLog).map(s=>({id:s.id,label:e(s.label),radio:!0,checked:t.scaleMode===s.mode})),i=[{id:"indicatorValueLabels",label:e("settings.indicatorValues"),checked:t.labels.values},{id:"alignAxisLabels",label:e("settings.alignAxisLabels"),checked:t.labels.aligned}];t.labels.countdown!==void 0&&i.push({id:"barCountdown",label:e("settings.barCountdown"),checked:t.labels.countdown});let r=[{id:"highLowLines",label:e("settings.highLowLines"),checked:t.lines.highLow},{id:"lastPriceLine",label:e("chartMenu.lastPriceLine"),checked:t.lines.lastPrice}];return Ee(n,a,[{id:"labels",label:e("chartMenu.labels"),submenu:i},{id:"lines",label:e("chartMenu.lines"),submenu:r}],Zn({...t,canTrade:!1,canDraw:!1},e),[Jn(e)])}function dh(t,e){let n=[Vt({id:"resetView",label:e("chartMenu.resetTimeScale")},t)];t.canGoToDate&&n.push(Vt({id:"goToDate",label:e("chartMenu.goToDate"),icon:"calendar"},t));let a=t.timezone.options.map(i=>({id:`tz:${i.value}`,label:i.label,radio:!0,checked:i.value===t.timezone.current}));return Ee(n,a.length>0?[{id:"timezone",label:e("settings.timezone"),submenu:a}]:[])}function uh(t,e){let n=t.pane?[{id:"paneLog",label:e("chartMenu.paneLog"),checked:t.pane.log},{id:"paneInvert",label:e("chartMenu.paneInvert"),checked:t.pane.invert},{id:"panePercent",label:e("chartMenu.panePercent"),checked:t.pane.percent}]:[];return Ee([Vt({id:"resetView",label:e("chartMenu.resetView")},t)],n,[Jn(e)])}function ph(t,e,n){switch(t){case"priceAxis":return hh(e,n);case"timeAxis":return dh(e,n);case"pane":return uh(e,n);default:return ch(e,n)}}var fi=/^[-+−]/;function qt(t,e,n){let a=t.replace(fi,"");return a===n.replace(fi,"")?a:e>0?`+${a}`:e<0?`-${a}`:a}function kn(t){return t.startsWith("+")?"up":t.startsWith("-")?"down":null}var Nt=["positions","orders","history"],wh=["order","close","reverse","stopLoss","takeProfit"],gh=["market","limit","stop"],mh=["gtc","day"],lt="—",bh="{pnl}",fh=3;function _e(t,e,n){return t.includes(e??"")?e:n}function Ze(t,e){return t.length===e.length&&t.every((n,a)=>n===e[a])}function Je(t,e){if(e===null)return null;let n=t.quantity-(t.closedQuantity??0),a=t.side==="buy"?1:-1;return{pnl:(e-t.entryPrice)*n*a,pct:t.entryPrice===0?0:(e-t.entryPrice)/t.entryPrice*100*a}}function Xe(t){let e=document.createElement("span");return e.dir="ltr",e.textContent=t,e}function Qe(t){let e=kn(t);return e?`tcw-account-${e}`:""}var vh=class{constructor(t,e,n=D){c(this,"el");c(this,"tabButtons",new Map);c(this,"tabLabels",new Map);c(this,"tabCounts",new Map);c(this,"totalsEl");c(this,"content");c(this,"tab","positions");c(this,"snapshot",{positions:[],orders:[],fills:[],price:null});c(this,"open",!1);c(this,"live",[]);this.callbacks=e,this.t=n,this.el=document.createElement("section"),this.el.className="tcw-account",this.el.hidden=!0,this.el.setAttribute("aria-label",this.t("account.title"));let a=document.createElement("div");a.className="tcw-account-head";let i=document.createElement("div");i.className="tcw-account-tabs",i.setAttribute("role","tablist"),i.addEventListener("keydown",o=>this.onTabKey(o));for(let o of Nt){let l=document.createElement("button");l.type="button",l.className="tcw-account-tab",l.setAttribute("role","tab"),l.id=`tcw-account-tab-${o}`;let h=document.createElement("span");h.className="tcw-account-tab-label",h.textContent=this.t(`account.${o}`);let d=document.createElement("span");d.className="tcw-account-count",l.append(h,d),l.addEventListener("click",()=>this.selectTab(o)),this.tabButtons.set(o,l),this.tabLabels.set(o,h.textContent),this.tabCounts.set(o,d),i.appendChild(l)}this.totalsEl=document.createElement("div"),this.totalsEl.className="tcw-account-totals";let r=document.createElement("button");r.type="button",r.className="tcw-account-new",f(r,"orderTicket"),r.innerHTML=m("plus",13),r.append(this.t("account.newOrder")),r.addEventListener("click",()=>this.callbacks.onNewOrder());let s=document.createElement("button");s.type="button",s.className="tcw-tree-close",s.setAttribute("aria-label",this.t("account.close")),s.innerHTML=m("x",14),s.addEventListener("click",()=>this.closePanel()),a.append(i,this.totalsEl,r,s),this.content=document.createElement("div"),this.content.className="tcw-account-body",this.content.setAttribute("role","tabpanel"),this.el.append(a,this.content),t.appendChild(this.el),this.renderTabs()}isOpen(){return this.open}toggle(){this.open?this.closePanel():this.openPanel()}openPanel(){var t,e;this.open=!0,this.el.hidden=!1,this.render(),(e=(t=this.callbacks).onToggle)==null||e.call(t,!0)}closePanel(){var t,e;this.open&&(this.open=!1,this.el.hidden=!0,(e=(t=this.callbacks).onToggle)==null||e.call(t,!1))}update(t){let e=this.snapshot;if(this.snapshot=t,Ze(e.positions,t.positions)&&Ze(e.orders,t.orders)&&Ze(e.fills,t.fills)&&e.realisedPnl===t.realisedPnl){e.price!==t.price&&(this.renderTotals(),this.open&&this.tab==="positions"&&this.patchPrices());return}this.renderTabs(),this.open&&this.render()}destroy(){this.el.remove()}selectTab(t){this.tab=t,this.renderTabs(),this.render()}onTabKey(t){var i;let e=Nt.indexOf(this.tab),n=t.key==="ArrowRight"?e+1:t.key==="ArrowLeft"?e-1:-2;if(n===-2)return;t.preventDefault();let a=Nt[(n+Nt.length)%Nt.length];this.selectTab(a),(i=this.tabButtons.get(a))==null||i.focus()}renderTabs(){let t={positions:this.snapshot.positions.length,orders:this.snapshot.orders.length,history:this.snapshot.fills.length};for(let[e,n]of this.tabButtons){let a=e===this.tab;this.tabCounts.get(e).textContent=String(t[e]),n.setAttribute("aria-label",`${this.tabLabels.get(e)} (${t[e]})`),n.setAttribute("aria-selected",String(a)),n.tabIndex=a?0:-1,a&&this.content.setAttribute("aria-labelledby",n.id)}this.renderTotals()}renderTotals(){let{positions:t,price:e,fills:n,realisedPnl:a}=this.snapshot,i=[],r=t.reduce((s,o)=>{let l=Je(o,e);return l===null?s:(s??0)+l.pnl},null);r!==null&&i.push(this.total("account.openPnl",r)),(n.length>0||a!==void 0&&a!==0)&&i.push(this.total("account.realised",a??n.reduce((s,o)=>s+(o.pnl??0),0))),this.totalsEl.replaceChildren(...i)}total(t,e){let n=document.createElement("span"),a=this.amount(e);n.className=`tcw-account-total ${Qe(a)}`.trim();let i=this.t(t),r=i.indexOf(bh),s=Xe(a);return r<0?n.append(`${i} `,s):n.append(i.slice(0,r),s,i.slice(r+5)),n}render(){var n;let t=document.activeElement,e=t instanceof HTMLElement&&this.content.contains(t)?t.dataset.focusKey:void 0;this.live=[],this.tab==="positions"?this.renderPositions():this.tab==="orders"?this.renderOrders():this.renderHistory(),e&&((n=[...this.content.querySelectorAll("[data-focus-key]")].find(a=>a.dataset.focusKey===e))==null||n.focus())}patchPrices(){let{price:t}=this.snapshot;for(let e of this.live)e.price.textContent=t===null?lt:this.callbacks.formatPrice(t),this.writePnl(e.pnl,Je(e.position,t))}amount(t){return qt(this.money(Math.abs(t)),t,this.money(0))}money(t){return this.callbacks.formatAmount?this.callbacks.formatAmount(t):t.toFixed(2)}percent(t){let e=n=>this.callbacks.formatNumber?this.callbacks.formatNumber(n,2):n.toFixed(2);return`${qt(e(Math.abs(t)),t,e(0))}%`}writePnl(t,e){if(e===null){t.className="",t.textContent=lt;return}let n=this.amount(e.pnl);t.className=Qe(n),t.textContent=`${n} · ${this.percent(e.pct)}`}table(t,e,n){if(e.length===0){let o=document.createElement("p");return o.className="tcw-account-empty",o.textContent=this.t(n),this.content.replaceChildren(o),null}let a=t.map(o=>o.key?this.t(o.key):""),i=document.createElement("table");i.className="tcw-account-table",i.setAttribute("role","table");let r=i.createTHead().insertRow();r.setAttribute("role","row"),t.forEach((o,l)=>{let h=document.createElement("th");h.scope="col",h.setAttribute("role","columnheader"),h.textContent=a[l],o.num&&(h.className="tcw-num"),r.appendChild(h)});let s=i.createTBody();for(let o of e){let l=s.insertRow();l.setAttribute("role","row"),o.forEach((h,d)=>{let u=l.insertCell();u.setAttribute("role","cell"),u.dataset.label=a[d],t[d].num&&(u.className="tcw-num"),typeof h=="string"?u.textContent=h:u.appendChild(h)})}return this.content.replaceChildren(i),i}sideCell(t,e="position"){let n=document.createElement("span");return n.className=`tcw-account-side tcw-account-${t}`,n.textContent=this.sideText(t,e),n}sideText(t,e){return e==="trade"?this.t(t==="buy"?"ticket.buy":"ticket.sell"):this.t(t==="buy"?"account.long":"account.short")}actions(...t){let e=document.createElement("div");e.className="tcw-account-actions";for(let n of t){let a=document.createElement("button");a.type="button",a.className=`tcw-tree-btn${n.danger?" tcw-tree-del":""}`,a.setAttribute("aria-label",n.label),a.title=n.label,a.dataset.focusKey=n.key,a.innerHTML=m(n.icon,14),a.addEventListener("click",n.run),e.appendChild(a)}return e}price(t){return t===void 0?lt:this.callbacks.formatPrice(t)}renderPositions(){let{formatPrice:t}=this.callbacks,{price:e}=this.snapshot,n=[],a=this.snapshot.positions.map(s=>{let o=s.quantity-(s.closedQuantity??0),l=Xe("");this.writePnl(l,Je(s,e)),n.push(l);let h=`${this.sideText(s.side,"position")} ${o} @ ${t(s.entryPrice)}`;return[this.sideCell(s.side),String(o),t(s.entryPrice),e===null?lt:t(e),l,this.price(s.stopLoss),this.price(s.takeProfit),this.actions({icon:"arrowUpDown",label:`${this.t("account.reverse")}: ${h}`,key:`reverse:${s.id}`,run:()=>this.callbacks.onReversePosition(s.id)},{icon:"x",label:`${this.t("account.closePosition")}: ${h}`,key:`close:${s.id}`,run:()=>this.callbacks.onClosePosition(s.id),danger:!0})]}),i=this.table([{key:"account.side"},{key:"account.quantity",num:!0},{key:"account.entry",num:!0},{key:"account.price",num:!0},{key:"account.pnl",num:!0},{key:"account.stopLoss",num:!0},{key:"account.takeProfit",num:!0},{key:null}],a,"account.noPositions");if(!i)return;let r=[...i.tBodies[0].rows];this.snapshot.positions.forEach((s,o)=>this.live.push({position:s,price:r[o].cells[fh],pnl:n[o]}))}renderOrders(){let{formatPrice:t}=this.callbacks,e=this.snapshot.orders.map(n=>{let a=_e(gh,n.type==="stopLimit"?"stop":n.type,"limit"),i=`${this.sideText(n.side,"trade")} ${n.quantity} @ ${t(n.price)}`;return[this.sideCell(n.side,"trade"),this.t(`ticket.type.${a}`),String(n.quantity),t(n.price),this.price(n.stopLoss),this.price(n.takeProfit),n.timeInForce?this.t(`ticket.tif.${_e(mh,n.timeInForce,"gtc")}`):lt,this.actions({icon:"x",label:`${this.t("account.cancelOrder")}: ${i}`,key:`cancel:${n.id}`,run:()=>this.callbacks.onCancelOrder(n.id),danger:!0})]});this.table([{key:"account.side"},{key:"ticket.type"},{key:"account.quantity",num:!0},{key:"account.price",num:!0},{key:"account.stopLoss",num:!0},{key:"account.takeProfit",num:!0},{key:"ticket.timeInForce"},{key:null}],e,"account.noOrders")}renderHistory(){let{formatPrice:t,formatTime:e}=this.callbacks,n=[...this.snapshot.fills].reverse().map(a=>{let i=Xe("");return a.pnl===void 0?i.textContent=lt:(i.textContent=this.amount(a.pnl),i.className=Qe(i.textContent)),[e(a.time),this.sideCell(a.side,"trade"),String(a.quantity),t(a.price),this.t(`account.reason.${_e(wh,a.reason,"order")}`),i]});this.table([{key:"account.time"},{key:"account.side"},{key:"account.quantity",num:!0},{key:"account.price",num:!0},{key:"account.reason"},{key:"account.pnl",num:!0}],n,"account.noFills")}},Ye=1e-9;function Ae(t,e){return t.type==="market"?e:t.price}function xn(t,e,n={}){let a=[];(!(t.quantity>0)||!Number.isFinite(t.quantity))&&a.push("quantity"),t.type!=="market"&&(!(t.price>0)||!Number.isFinite(t.price))&&a.push("price"),t.type==="market"&&!((e??t.price)>0)&&a.push("market");let i=t.side==="buy";if(e!==null&&t.type!=="market"&&t.price>0){let o=t.price<e;t.type==="limit"&&o!==i&&t.price!==e&&a.push("limitSide"),t.type==="stop"&&o===i&&t.price!==e&&a.push("stopSide")}let r=o=>o===null||Number.isFinite(o)&&o>0;r(t.stopLoss)||a.push("stopLoss"),r(t.takeProfit)||a.push("takeProfit");let s=Ae(t,e);return s!==null&&s>0&&(t.stopLoss!==null&&r(t.stopLoss)&&(i?t.stopLoss>=s:t.stopLoss<=s)&&a.push("stopLossSide"),t.takeProfit!==null&&r(t.takeProfit)&&(i?t.takeProfit<=s:t.takeProfit>=s)&&a.push("takeProfitSide")),[...a,...yh(t,n)]}function yh(t,e){let n=[],a=t.type==="market"?null:t.price,i=[a,t.stopLoss,t.takeProfit].filter(l=>l!==null&&Number.isFinite(l)&&l>0),{roundPrice:r,limits:s,lot:o}=e;return r&&i.some(l=>Math.abs(r(l)-l)>Ye)&&n.push("priceStep"),s&&a!==null&&a>0&&(a>s.ceiling+Ye||a<s.floor-Ye)&&n.push("priceLimits"),o!==void 0&&o>1&&t.quantity>o&&t.quantity%o!==0&&n.push("lot"),n}function kh(t,e){let n={side:t.side,type:t.type,price:t.type==="market"?e??t.price:t.price,quantity:t.quantity};return t.type==="stop"&&(n.stopPrice=t.price),t.type!=="market"&&(n.timeInForce=t.timeInForce),t.stopLoss!==null&&(n.stopLoss=t.stopLoss),t.takeProfit!==null&&(n.takeProfit=t.takeProfit),n}function xh(t,e){let n=Ae(t,e);if(n===null||t.stopLoss===null||t.takeProfit===null)return null;let a=Math.abs(n-t.stopLoss);return a>0?Math.abs(t.takeProfit-n)/a:null}function Vr(t,e,n,a=1){let i=Ae(t,e);if(i===null||!(i>0)||!Number.isFinite(n)||!(t.quantity>0))return null;let r=t.side==="buy"?1:-1;return{pct:(n-i)/i*100*r,amount:(n-i)*t.quantity*r*a}}function Sh(t,e,n={}){let a=n.multiplier!==void 0&&n.multiplier>0?n.multiplier:1,i=Ae(t,e),r=i!==null&&i>0&&t.quantity>0?i*t.quantity*a:null,s=xn(t,e),o=(d,u)=>{var p;return d===null||s.includes(u)?null:((p=Vr(t,e,d,a))==null?void 0:p.amount)??null},l=o(t.stopLoss,"stopLossSide"),h=o(t.takeProfit,"takeProfitSide");return{value:r,risk:l,reward:h,ratio:l!==null&&h!==null?xh(t,e):null}}var Ch=229,Th=2,Lh=.999999999,Eh=0,Ah=class{constructor(t,e,n=D){c(this,"backdrop");c(this,"modal");c(this,"symbolEl");c(this,"body");c(this,"summaryEl");c(this,"problemsEl");c(this,"submit");c(this,"draft",null);c(this,"lastPrice",null);c(this,"rules",{});c(this,"step",tn);c(this,"round",t=>yi(t,t));c(this,"typed",new Map);c(this,"returnFocus",null);c(this,"uid",++Eh);this.callbacks=e,this.t=n,this.backdrop=document.createElement("div"),this.backdrop.className="tcw-modal-backdrop",this.backdrop.hidden=!0;let a=!1;this.backdrop.addEventListener("pointerdown",u=>{a=u.target===this.backdrop}),this.backdrop.addEventListener("click",u=>{u.target===this.backdrop&&a&&this.close(),a=!1}),this.modal=document.createElement("div"),this.modal.className="tcw-modal tcw-order-ticket",this.modal.setAttribute("role","dialog"),this.modal.setAttribute("aria-modal","true"),this.modal.setAttribute("aria-labelledby",`tcw-ticket-title-${this.uid}`),this.modal.addEventListener("keydown",u=>{if(u.key==="Escape"&&!u.isComposing&&u.keyCode!==Ch){u.stopPropagation(),this.close();return}Bn(u,this.modal)});let i=document.createElement("div");i.className="tcw-modal-header";let r=document.createElement("div");r.className="tcw-ticket-heading";let s=document.createElement("h3");s.id=`tcw-ticket-title-${this.uid}`,s.textContent=this.t("ticket.title"),this.symbolEl=document.createElement("span"),this.symbolEl.className="tcw-ticket-symbol",r.append(s,this.symbolEl);let o=document.createElement("button");o.type="button",o.className="tcw-modal-close",o.setAttribute("aria-label",this.t("common.close")),o.innerHTML=m("x",16),o.addEventListener("click",()=>this.close()),i.append(r,o),this.body=document.createElement("div"),this.body.className="tcw-modal-body tcw-ticket-body",this.summaryEl=document.createElement("div"),this.summaryEl.className="tcw-ticket-summary",this.problemsEl=document.createElement("div"),this.problemsEl.className="tcw-ticket-problems",this.problemsEl.setAttribute("aria-live","polite");let l=document.createElement("div");l.className="tcw-modal-footer";let h=document.createElement("button");h.type="button",h.className="tcw-footer-cancel",h.textContent=this.t("common.cancel"),h.addEventListener("click",()=>this.close()),this.submit=document.createElement("button"),this.submit.type="button",this.submit.className="tcw-ticket-place",this.submit.addEventListener("click",()=>this.place());let d=document.createElement("div");d.className="tcw-footer-end",d.append(h,this.submit),l.append(d),this.modal.append(i,this.body,this.summaryEl,this.problemsEl,l),this.backdrop.appendChild(this.modal),t.appendChild(this.backdrop)}open(t){var i;this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.lastPrice=t.lastPrice,this.rules=t.rules??{},this.step=t.step??tn,this.round=t.round??(r=>yi(r,r)),this.typed.clear(),this.symbolEl.textContent=t.symbol?G(t.symbol):"";let e=this.round(t.price??t.lastPrice??0),n=t.side??"buy",a="market";t.price!==void 0&&t.lastPrice!==null&&e!==t.lastPrice&&(a=e<t.lastPrice==(n==="buy")?"limit":"stop"),this.draft={side:n,type:a,quantity:this.lot(),price:e,stopLoss:null,takeProfit:null,timeInForce:"gtc"},this.problemsEl.replaceChildren(),this.render(),this.backdrop.hidden=!1,(i=this.body.querySelector('button[aria-pressed="true"]'))==null||i.focus()}close(){var t;this.backdrop.hidden||(this.backdrop.hidden=!0,this.draft=null,(t=this.returnFocus)!=null&&t.isConnected&&this.returnFocus.focus(),this.returnFocus=null)}isOpen(){return!this.backdrop.hidden}setLastPrice(t){if(!this.draft||t===this.lastPrice)return;this.lastPrice=t;let e=this.body.querySelector(".tcw-ticket-market");e&&(e.textContent=this.marketText()),this.check()}destroy(){this.close(),this.backdrop.remove()}lot(){return this.rules.lot!==void 0&&this.rules.lot>1?this.rules.lot:1}quantityStep(t){if(this.rules.lot!==void 0&&this.rules.lot>1)return this.rules.lot;let e=Number.isFinite(t)?de(t):0;return e>0?Number((10**-e).toFixed(e)):1}priceStep(t,e){return this.step(e>0?t:t*Lh)}writePrice(t){return Number.isFinite(t)?this.step===tn?String(t):t.toFixed(de(this.step(t))):""}place(){let t=this.draft;!t||xn(t,this.lastPrice,this.rules).length>0||(this.callbacks.onSubmit(kh(t,this.lastPrice)),this.close())}set(t,e=!1){this.draft&&(this.draft={...this.draft,...t},e?this.render():this.check())}render(){var n;let t=this.draft;if(!t)return;let e=this.focusedField();if(this.modal.dataset.side=t.side,this.body.replaceChildren(this.sideToggle(t.side),this.row("ticket.type",this.choices("type",["market","limit","stop"],t.type,"ticket.type",a=>this.set({type:a},!0))),this.row("ticket.quantity",this.stepped("quantity",t.quantity,a=>this.quantityStep(a),()=>this.lot(),String,a=>this.set({quantity:a})))),t.type==="market"){let a=document.createElement("span");a.className="tcw-ticket-market",a.textContent=this.marketText(),this.body.append(this.row("ticket.price",a))}else this.body.append(this.row("ticket.price",this.priceField("price",t.price,a=>this.set({price:a}))),this.row("ticket.timeInForce",this.choices("timeInForce",["gtc","day"],t.timeInForce,"ticket.timeInForce",a=>this.set({timeInForce:a}))));this.body.append(this.optionalPrice("stopLoss",t.stopLoss),this.optionalPrice("takeProfit",t.takeProfit)),e&&((n=this.body.querySelector(e))==null||n.focus()),this.check()}focusedField(){let t=document.activeElement;if(!(t instanceof HTMLElement)||!this.body.contains(t))return null;let e=t.dataset.ticketField;return e?`[data-ticket-field="${e}"]`:null}row(t,e){let n=document.createElement("div");n.className="tcw-settings-row tcw-ticket-row";let a=document.createElement("span");return a.className="tcw-settings-label",a.textContent=this.t(t),n.append(a,e),n}choices(t,e,n,a,i){let r=t==="type"?"ticket.type":"ticket.tif",s=vi(t,Mo(e.map(o=>({value:o,label:this.t(`${r}.${o}`)})),n,i,this.t(a)));for(let o of s.querySelectorAll("[role=radio]"))o.dataset.ticketField=`${t}-${o.dataset.value}`;return s}marketText(){let t=this.t("ticket.type.market");return this.lastPrice===null?t:`${t} · ${this.callbacks.formatPrice(this.lastPrice)}`}typeFor(t,e){return t.type==="market"||this.lastPrice===null||!(t.price>0)||t.price===this.lastPrice?t.type:t.price<this.lastPrice==(e==="buy")?"limit":"stop"}sideToggle(t){let e=document.createElement("div");e.className="tcw-ticket-side",e.setAttribute("role","group"),e.setAttribute("aria-label",`${this.t("ticket.buy")} / ${this.t("ticket.sell")}`);for(let n of["buy","sell"]){let a=document.createElement("button");a.type="button",a.className=`tcw-ticket-side-btn tcw-ticket-${n}`,a.textContent=this.t(`ticket.${n}`),a.setAttribute("aria-pressed",String(t===n)),a.dataset.ticketField=`side-${n}`,a.addEventListener("click",()=>{let i=this.draft;!i||i.side===n||this.set({side:n,type:this.typeFor(i,n)},!0)}),e.appendChild(a)}return e}priceField(t,e,n){return this.stepped(t,e,(a,i)=>this.priceStep(a,i),()=>{var a;return this.lastPrice??((a=this.draft)==null?void 0:a.price)??0},a=>this.writePrice(a),n)}stepped(t,e,n,a,i,r){let s=vi(t,document.createElement("input"));s.type="number",s.className="tcw-indi-input",s.step="any",s.min="0",s.value=this.typed.get(t)??i(e);let o=this.t(`ticket.${t}`);s.setAttribute("aria-label",o),s.addEventListener("input",()=>{this.typed.set(t,s.value),r(s.value.trim()===""?NaN:Number(s.value))});let l=Io(s,{step:n,fallback:a,format:i,labels:{down:y(this.t("ticket.stepDown"),{field:o}),up:y(this.t("ticket.stepUp"),{field:o})}});return l.down.dataset.ticketField=`${t}-down`,l.up.dataset.ticketField=`${t}-up`,l.element}optionalPrice(t,e){let n=t==="stopLoss"?"ticket.stopLoss":"ticket.takeProfit",a=document.createElement("div");a.className="tcw-settings-row tcw-ticket-optional";let i=Ao(e!==null,o=>{this.typed.delete(t),this.set({[t]:o?this.startOf(t):null},!0)});i.setAttribute("aria-label",this.t(n)),i.dataset.ticketField=`${t}-switch`;let r=document.createElement("div");r.className="tcw-ticket-optional-name";let s=document.createElement("span");if(s.className="tcw-settings-label",s.textContent=this.t(n),r.appendChild(s),a.append(i,r),e!==null){let o=document.createElement("span");o.className="tcw-ticket-away",o.dataset.for=t,o.dir="ltr",r.appendChild(o),a.appendChild(this.priceField(t,e,l=>this.set({[t]:Number.isFinite(l)?l:NaN})))}return a}startOf(t){let e=this.draft;if(!e)return NaN;let n=e.type==="market"?this.lastPrice??e.price:e.price;if(!(n>0))return NaN;let a=t==="stopLoss"?-1:Th;return this.round(n*(1+(e.side==="buy"?a:-a)/100))}check(){let t=this.draft;if(!t)return;let e=xn(t,this.lastPrice,this.rules),n=e.map(a=>this.problemText(a));n.join(`
`)!==[...this.problemsEl.children].map(a=>a.textContent).join(`
`)&&this.problemsEl.replaceChildren(...n.map(a=>{let i=document.createElement("p");return i.textContent=a,i}));for(let a of["stopLoss","takeProfit"]){let i=this.body.querySelector(`.tcw-ticket-away[data-for="${a}"]`),r=t[a],s=r===null?null:Vr(t,this.lastPrice,r,this.rules.multiplier);i&&(i.textContent=s?`${this.signedNumber(s.pct,2)}% · ${this.amount(s.amount)}`:"")}this.renderSummary(t),this.submit.disabled=e.length>0,this.submit.textContent=this.t(t.side==="buy"?"ticket.placeBuy":"ticket.placeSell")}renderSummary(t){let e=Sh(t,this.lastPrice,this.rules),n=e.risk===null?null:this.amount(e.risk),a=e.reward===null?null:this.amount(e.reward),i=[["value","ticket.value",e.value===null?null:this.money(e.value),null],["risk","ticket.risk",n,n===null?null:kn(n)],["reward","ticket.reward",a,a===null?null:kn(a)],["ratio","ticket.rewardRisk",e.ratio===null?null:this.number(e.ratio,2),null]];this.summaryEl.replaceChildren(...i.filter(([,,r])=>r!==null).map(([r,s,o,l])=>{let h=document.createElement("div");h.className="tcw-ticket-summary-row",h.dataset.row=r;let d=document.createElement("span");d.textContent=this.t(s);let u=document.createElement("span");return u.className=`tcw-ticket-figure${l?` tcw-ticket-${l}`:""}`,u.dir="ltr",u.textContent=o,h.append(d,u),h}))}number(t,e){return this.callbacks.formatNumber?this.callbacks.formatNumber(t,e):t.toFixed(e)}signedNumber(t,e){return qt(this.number(Math.abs(t),e),t,this.number(0,e))}amount(t){return qt(this.money(Math.abs(t)),t,this.money(0))}money(t){return(this.callbacks.formatAmount??this.callbacks.formatPrice)(t)}problemText(t){let e=this.t(`ticket.problem.${t}`),{limits:n,lot:a}=this.rules;return t==="priceLimits"&&n?y(e,{floor:this.callbacks.formatPrice(n.floor),ceiling:this.callbacks.formatPrice(n.ceiling)}):t==="lot"?y(e,{lot:a??1}):e}};function vi(t,e){return e.dataset.ticketField=t,e}function tn(t){let e=Math.abs(t);return e>0?10**Math.floor(Math.log10(e/100)):1}function yi(t,e){let n=Math.abs(e),a=n>=10||n===0?2:n>=1?4:Math.min(10,Math.ceil(-Math.log10(n))+3);return Number(t.toFixed(a))}var Ph=0,Pe=class{constructor(t,e=D){c(this,"backdrop");c(this,"titleEl");c(this,"input");c(this,"submit");c(this,"request",null);c(this,"returnFocus",null);c(this,"busy",!1);c(this,"uid",++Ph);this.t=e,this.backdrop=document.createElement("div"),this.backdrop.className="tcw-modal-backdrop",this.backdrop.hidden=!0;let n=!1;this.backdrop.addEventListener("pointerdown",u=>{n=u.target===this.backdrop}),this.backdrop.addEventListener("click",u=>{u.target===this.backdrop&&n&&this.close(),n=!1});let a=document.createElement("form");a.className="tcw-modal tcw-modal-narrow tcw-name-prompt",a.noValidate=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-labelledby",`tcw-name-title-${this.uid}`),a.addEventListener("keydown",u=>{if(u.key==="Escape"){u.stopPropagation(),this.close();return}Bn(u,a)}),a.addEventListener("submit",u=>{u.preventDefault(),this.done()});let i=document.createElement("div");i.className="tcw-modal-header",this.titleEl=document.createElement("h3"),this.titleEl.id=`tcw-name-title-${this.uid}`;let r=document.createElement("button");r.type="button",r.className="tcw-modal-close",r.setAttribute("aria-label",this.t("common.close")),r.innerHTML=m("x",16),r.addEventListener("click",()=>this.close()),i.append(this.titleEl,r);let s=document.createElement("div");s.className="tcw-modal-body";let o=document.createElement("label");o.className="tcw-name-field";let l=document.createElement("span");l.textContent=this.t("layouts.name"),this.input=document.createElement("input"),this.input.type="text",this.input.className="tcw-indi-input",this.input.maxLength=80,this.input.autocomplete="off",this.input.spellcheck=!1,this.input.placeholder=this.t("layouts.namePlaceholder"),this.input.addEventListener("input",()=>this.check()),o.append(l,this.input),s.appendChild(o);let h=document.createElement("div");h.className="tcw-modal-footer";let d=document.createElement("button");d.type="button",d.className="tcw-reset-link",d.textContent=this.t("common.cancel"),d.addEventListener("click",()=>this.close()),this.submit=document.createElement("button"),this.submit.type="submit",this.submit.className="tcw-done-btn",h.append(d,this.submit),a.append(i,s,h),this.backdrop.appendChild(a),t.appendChild(this.backdrop)}open(t){var e;this.isOpen()||(this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null),this.request=t,this.busy=!1,this.titleEl.textContent=t.title,this.submit.textContent=t.submitLabel,this.input.value=t.value??"",this.input.placeholder=t.placeholder??this.t("layouts.namePlaceholder"),this.check(),(e=this.backdrop.parentElement)==null||e.appendChild(this.backdrop),this.backdrop.hidden=!1,this.input.focus(),this.input.select()}close(){var t;this.backdrop.hidden||(this.backdrop.hidden=!0,this.request=null,(t=this.returnFocus)!=null&&t.isConnected&&this.returnFocus.focus(),this.returnFocus=null)}isOpen(){return!this.backdrop.hidden}destroy(){this.close(),this.backdrop.remove()}check(){this.submit.disabled=this.busy||on(this.input.value)===null}async done(){let t=this.request,e=on(this.input.value);if(!(!t||e===null||this.busy)){this.busy=!0,this.check();try{await t.onSubmit(e),this.request===t&&this.close()}catch{}finally{this.busy=!1,this.check()}}}},Mh=0,Dh=class{constructor(t,e,n){c(this,"el");c(this,"input");c(this,"hint");c(this,"returnFocus",null);this.labels=e,this.onApply=n,this.el=document.createElement("div"),this.el.className="tcw-interval-input",this.el.hidden=!0,this.el.setAttribute("role","dialog"),this.el.setAttribute("aria-label",e.title),this.input=document.createElement("input"),this.input.type="text",this.input.className="tcw-interval-field",this.input.autocomplete="off",this.input.spellcheck=!1,this.input.maxLength=6,this.input.setAttribute("aria-label",e.title),this.hint=document.createElement("div"),this.hint.className="tcw-interval-hint",this.hint.setAttribute("role","status"),this.hint.id=`tcw-interval-hint-${++Mh}`,this.input.setAttribute("aria-describedby",this.hint.id),this.el.append(this.input,this.hint),t.appendChild(this.el),this.input.addEventListener("input",()=>this.check()),this.input.addEventListener("keydown",a=>{a.key==="Enter"?(a.preventDefault(),a.stopPropagation(),this.apply()):a.key==="Escape"&&(a.preventDefault(),a.stopPropagation(),this.close())}),this.input.addEventListener("blur",()=>this.close(!1))}open(t){this.isOpen()||(this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null),this.el.hidden=!1,this.input.value=t,this.check(),this.input.focus(),this.input.setSelectionRange(t.length,t.length)}close(t=!0){if(this.el.hidden)return;this.el.hidden=!0;let e=this.returnFocus;this.returnFocus=null,t&&(e!=null&&e.isConnected)&&e.focus({preventScroll:!0})}isOpen(){return!this.el.hidden}destroy(){this.el.remove()}check(){let t=pn(this.input.value)!==null;!t&&this.input.value.trim()!==""?this.input.setAttribute("aria-invalid","true"):this.input.removeAttribute("aria-invalid"),this.hint.textContent=t||this.input.value.trim()===""?this.labels.hint:this.labels.invalid}apply(){let t=pn(this.input.value);if(t&&this.onApply(t)){this.close();return}this.input.setAttribute("aria-invalid","true"),this.hint.textContent=this.labels.invalid}},Ih=class{constructor(t="tcw:indicator-templates"){this.key=t}list(){let t;try{t=JSON.parse(localStorage.getItem(this.key)??"[]")}catch{return[]}if(!Array.isArray(t))return[];let e=[];for(let n of t){if(typeof n!="object"||!n)continue;let{name:a,indicators:i}=n;if(typeof a!="string"||!a.trim()||!Array.isArray(i))continue;let r=gs.deserialize(JSON.stringify({version:2,indicators:i})).indicators;r.length>0&&e.push({name:a.slice(0,60),indicators:r})}return e.sort((n,a)=>n.name.localeCompare(a.name))}get(t){return this.list().find(e=>e.name===t)??null}save(t,e){let n=t.replace(/\s+/g," ").trim().slice(0,60);if(!n)throw Error("A template needs a name");let a=[...this.list().filter(i=>i.name!==n),{name:n,indicators:[...e]}];localStorage.setItem(this.key,JSON.stringify(a))}remove(t){try{localStorage.setItem(this.key,JSON.stringify(this.list().filter(e=>e.name!==t)))}catch{}}},qr=["regular","logarithmic","percentage","indexedTo100"],en=t=>typeof t=="object"&&!!t&&!Array.isArray(t);function Sn(t){let{theme:e,timestamp:n,...a}=t;return a}function Xn(t){return!en(t)||t.v!==1||typeof t.symbol!="string"||!t.symbol||typeof t.timeframe!="string"||!(Ji(t.timeframe)||mt(t.timeframe)!==null)?null:{v:1,symbol:t.symbol,timeframe:t.timeframe,scaleMode:qr.find(e=>e===t.scaleMode)??"regular",invertScale:t.invertScale===!0,chart:en(t.chart)?Sn(t.chart):null,...en(t.settings)?{settings:J(t.settings,yn)}:{}}}function Cn(t){try{return JSON.parse(t)}catch{return null}}function zh(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}var te=class{constructor(t="tcw:draw-favorites",e=zh()){c(this,"favorites",[]);this.storageKey=t,this.storage=e,this.load()}list(){return[...this.favorites]}has(t){return this.favorites.includes(t)}add(t){!t||this.favorites.includes(t)||(this.favorites=[...this.favorites,t],this.persist())}remove(t){this.favorites.includes(t)&&(this.favorites=this.favorites.filter(e=>e!==t),this.persist())}toggle(t){return this.has(t)?(this.remove(t),!1):(this.add(t),!0)}seedDefaults(t){this.favorites.length>0||(this.favorites=[...new Set(t.filter(Boolean))],this.persist())}load(){if(this.storage)try{let t=this.storage.getItem(this.storageKey);if(!t)return;let e=JSON.parse(t);Array.isArray(e)&&(this.favorites=[...new Set(e.filter(n=>typeof n=="string"))])}catch{}}persist(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.favorites))}catch{}}};function Bh(t){let e=typeof window<"u"?window.visualViewport:null;if(!e)return()=>{};let n=-1,a=()=>{let i=(e.scale??1)>1.01?0:Math.max(0,Math.round(window.innerHeight-e.height-e.offsetTop));if(i!==n){n=i;for(let r of t)r.style.setProperty("--tcw-keyboard-inset",`${i}px`)}};return a(),e.addEventListener("resize",a),e.addEventListener("scroll",a),()=>{e.removeEventListener("resize",a),e.removeEventListener("scroll",a)}}function Ur(t,e){let n=null,a=()=>{let r=t.clientWidth;if(r===0&&n!==null)return;let s=r<641;s!==n&&(n=s,t.toggleAttribute("data-tcw-narrow",s),e==null||e(s))};if(a(),typeof ResizeObserver>"u")return()=>{};let i=new ResizeObserver(a);return i.observe(t),()=>i.disconnect()}function U(t){let e=null,n=null;return{get:()=>e,load(){return e?Promise.resolve(e):(n??(n=t().then(a=>(e=a,n=null,a),a=>{throw n=null,a})),n)}}}var Oh=class{constructor(t,e,n,a=()=>{}){c(this,"part",null);c(this,"loading",null);c(this,"gone",!1);this.module=t,this.build=e,this.dispose=n,this.onError=a}get(){return this.part}now(){let t=this.module.get();return!this.part&&!this.gone&&t&&(this.part=this.build(t)),this.part}isLoading(){return this.loading!==null}load(){if(this.gone)return Promise.resolve(null);let t=this.now();return t?Promise.resolve(t):(this.loading??(this.loading=this.module.load().then(()=>(this.loading=null,this.now()),e=>(this.loading=null,this.gone||this.onError(e instanceof Error?e:Error(String(e))),null))),this.loading)}destroy(){this.gone=!0,this.part&&this.dispose(this.part),this.part=null}},R={settings:U(()=>V(()=>import("./WidgetSettings-9clgY3_1-D0iBtJm1.js"),__vite__mapDeps([0,1]))),indicatorSettings:U(()=>V(()=>import("./WidgetIndicatorSettings-BmIFp19I-Czxy5u9A.js"),__vite__mapDeps([2,3,1]))),drawingSettings:U(()=>V(()=>import("./WidgetDrawingSettings-CSB88SvC-BwfD6b4L.js"),__vite__mapDeps([4,3,1]))),goToDate:U(()=>V(()=>import("./WidgetGoToDate-hcDtezRm-DIXHZLoN.js"),__vite__mapDeps([5,1]))),hotkeySheet:U(()=>V(()=>import("./WidgetHotkeySheet-1lRFSdvt-UkXfPQEg.js"),__vite__mapDeps([6,1]))),indicatorPicker:U(()=>V(()=>import("./WidgetIndicatorPicker-a4rpptDc-BvXhhNKN.js"),__vite__mapDeps([7,1]))),commandPalette:U(()=>V(()=>import("./WidgetCommandPalette-DHGvEl9n-DcaXPJ13.js"),__vite__mapDeps([8,1]))),symbolSearch:U(()=>V(()=>import("./WidgetSymbolSearch-DToOqJoG-CLk4moUS.js"),__vite__mapDeps([9,1])))};async function Nh(){await Promise.all(Object.values(R).map(t=>t.load().catch(()=>null)))}var Fh=/^(\d{4})-(\d{2})-(\d{2})$/,$h=/^(\d{2}):(\d{2})$/;function ee(t,e,n){let a=Fh.exec(t),i=e?$h.exec(e):["","00","00"];if(!a||!i)return null;let[r,s,o,l,h]=[+a[1],+a[2],+a[3],+i[1],+i[2]];if(s<1||s>12||o<1||o>31||l>23||h>59)return null;let d=Date.UTC(r,s-1,o,l,h);return new Date(d).getUTCDate()===o?ks(d,n):null}function j(t,e){let n=i=>String(i).padStart(2,"0"),a=xs(t,e);return{date:`${a.year}-${n(a.month)}-${n(a.day)}`,time:`${n(a.hours)}:${n(a.minutes)}`}}var $={min:233,default:262,max:377},Rh=.382,nn=t=>!t.hidden&&getComputedStyle(t).display!=="none",Hh=class{constructor(t,e){c(this,"element");c(this,"panel");c(this,"rail");c(this,"handle");c(this,"pages",new Map);c(this,"open_",null);c(this,"width");c(this,"drag",null);c(this,"observer",null);c(this,"onMove",t=>{!this.drag||!this.samePointer(t)||this.setWidth(this.drag.width+(this.drag.x-t.clientX)*this.drag.dir)});c(this,"onUp",t=>{var e,n;!this.drag||!this.samePointer(t)||(this.drag=null,this.stopDrag(),(n=(e=this.options).saveWidth)==null||n.call(e,this.width))});var s;this.options=e;let n=document.createElement("div");n.className="tcw-dock";let a=document.createElement("div");a.className="tcw-dock-panel",a.hidden=!0,a.addEventListener("keydown",o=>this.onPanelKey(o));let i=document.createElement("div");i.className="tcw-dock-resize",i.setAttribute("role","separator"),i.setAttribute("aria-orientation","vertical"),i.setAttribute("aria-label",e.labels.resize),i.setAttribute("aria-valuemin",String($.min)),i.tabIndex=0,i.addEventListener("pointerdown",o=>this.startDrag(o)),i.addEventListener("keydown",o=>this.onHandleKey(o)),a.appendChild(i);let r=document.createElement("div");r.className="tcw-dock-rail",r.setAttribute("role","toolbar"),r.setAttribute("aria-orientation","vertical"),r.setAttribute("aria-label",e.labels.rail),f(r,"dock"),r.addEventListener("keydown",o=>this.onRailKey(o)),n.append(a,r),t.appendChild(n),this.element=n,this.panel=a,this.rail=r,this.handle=i,this.width=this.clamp(((s=e.savedWidth)==null?void 0:s.call(e))??$.default,$.max),this.applyWidth(),e.room&&typeof ResizeObserver<"u"&&(this.observer=new ResizeObserver(()=>this.fit()),this.observer.observe(t))}addPage(t){var n;let e=document.createElement("button");e.type="button",e.className="tcw-dock-btn",e.dataset.page=t.id,e.title=t.label,e.setAttribute("aria-label",t.label),e.setAttribute("aria-pressed","false"),e.tabIndex=-1,e.innerHTML=m(t.icon,18),(n=t.parts)!=null&&n.length&&f(e,...t.parts),e.addEventListener("click",()=>{this.toggle(t.id)}),e.addEventListener("focus",()=>this.rove(e)),this.rail.appendChild(e),t.element.hidden=!0,t.element.classList.add("tcw-dock-page"),this.panel.appendChild(t.element),this.pages.set(t.id,{page:t,button:e}),this.syncRail()}open(t){var n,a,i,r;let e=this.pages.get(t);!e||this.open_===t||(this.hideCurrent(),this.open_=t,this.panel.hidden=!1,e.page.element.hidden=!1,e.button.setAttribute("aria-pressed","true"),this.fit(),(a=(n=e.page).onShow)==null||a.call(n),(r=(i=this.options).onChange)==null||r.call(i,t))}close(){var n,a,i,r,s,o,l,h;let t=this.open_;if(t===null)return;let e=this.panel.contains(document.activeElement);if(this.hideCurrent(),this.panel.hidden=!0,e){let d=(n=this.pages.get(t))==null?void 0:n.button;(o=d&&(((i=(a=this.options).railShown)==null?void 0:i.call(a))??!0)&&nn(d)?d:(s=(r=this.options).focusAfterClose)==null?void 0:s.call(r,t))==null||o.focus()}(h=(l=this.options).onChange)==null||h.call(l,null)}toggle(t){this.open_===t?this.close():this.open(t)}closePage(t){this.open_===t&&this.close()}current(){return this.open_}isOpen(t){return this.open_===t}syncRail(){let t=[...this.pages.values()].map(i=>i.button),e=t.filter(nn),n=t.find(i=>i.tabIndex===0);if(n&&e.includes(n))return;let a=e.find(i=>i.getAttribute("aria-pressed")==="true")??e[0];for(let i of t)i.tabIndex=i===a?0:-1}fit(){this.applyWidth()}destroy(){var t;this.drag=null,this.stopDrag(),(t=this.observer)==null||t.disconnect(),this.element.remove()}hideCurrent(){var e,n;let t=this.open_===null?null:this.pages.get(this.open_);this.open_=null,t&&(t.page.element.hidden=!0,t.button.setAttribute("aria-pressed","false"),(n=(e=t.page).onHide)==null||n.call(e))}maxNow(){var e,n;let t=((n=(e=this.options).room)==null?void 0:n.call(e))??0;return t<=0?$.max:Math.max($.min,Math.min($.max,Math.floor(t*Rh)))}clamp(t,e=this.maxNow()){return Math.round(Math.min(e,Math.max($.min,t)))}shownWidth(){return this.clamp(this.width)}setWidth(t){this.width=this.clamp(t),this.applyWidth()}applyWidth(){let t=this.shownWidth();this.element.style.setProperty("--tcw-dock-w",`${t}px`),this.handle.setAttribute("aria-valuemax",String(this.maxNow())),this.handle.setAttribute("aria-valuenow",String(t))}samePointer(t){var n;let e=t.pointerId;return((n=this.drag)==null?void 0:n.pointer)===void 0||e===void 0||e===this.drag.pointer}startDrag(t){var n;if(t.button!==0)return;t.preventDefault();let e=getComputedStyle(this.element).direction==="rtl"||((n=this.element.closest("[dir]"))==null?void 0:n.getAttribute("dir"))==="rtl";this.drag={x:t.clientX,width:this.shownWidth(),dir:e?-1:1,pointer:t.pointerId},document.addEventListener("pointermove",this.onMove),document.addEventListener("pointerup",this.onUp),document.addEventListener("pointercancel",this.onUp)}stopDrag(){document.removeEventListener("pointermove",this.onMove),document.removeEventListener("pointerup",this.onUp),document.removeEventListener("pointercancel",this.onUp)}onHandleKey(t){var r,s,o;let[e,n]=((r=this.element.closest("[dir]"))==null?void 0:r.getAttribute("dir"))==="rtl"?["ArrowRight","ArrowLeft"]:["ArrowLeft","ArrowRight"],a=this.shownWidth(),i=t.key===e?a+13:t.key===n?a-13:t.key==="Home"?$.min:t.key==="End"?$.max:null;i!==null&&(t.preventDefault(),this.setWidth(i),(o=(s=this.options).saveWidth)==null||o.call(s,this.width))}onPanelKey(t){t.key!=="Escape"||t.defaultPrevented||!this.element.closest("[data-tcw-narrow]")||(t.preventDefault(),t.stopPropagation(),this.close())}rove(t){for(let{button:e}of this.pages.values())e.tabIndex=e===t?0:-1}onRailKey(t){let e=[...this.pages.values()].map(i=>i.button).filter(nn),n=e.indexOf(t.target);if(n<0)return;let a=t.key==="ArrowDown"?(n+1)%e.length:t.key==="ArrowUp"?(n-1+e.length)%e.length:t.key==="Home"?0:t.key==="End"?e.length-1:-1;a<0||(t.preventDefault(),e[a].focus())}},Kr=["percent","scale","pane","spread","ratio","correlation","correlationLog"],Tn={percent:"compare.percent",scale:"compare.ownScale",pane:"compare.ownPane",spread:"compare.way.spread",ratio:"compare.way.ratio",correlation:"compare.way.correlation",correlationLog:"compare.way.correlationLog"};function jh(t){return Kr.includes(t)}function Wh(t){return Kr.map(e=>({id:e,label:t(Tn[e])}))}function Vh(t,e){let n=t.findIndex(a=>a.time>=e);return n<0?t.length:n}function qh(t,e){var i;let n=((i=t[0])==null?void 0:i.time)??1/0,a=e.filter(r=>r.time<n);return a.length>0?[...a,...t]:null}function Uh(t,e){switch(t.id){case"compareSymbol":return e?"pane":"scale";case"compareSymbolPane":return"pane";case"spread":return t.params.mode==="ratio"?"ratio":"spread";case"correlation":return"correlation";case"correlationlog":return"correlationLog";default:return null}}function Kh(t,e,n,a){let i=t.map(r=>({id:r.id,symbol:r.symbol,way:a(Tn.percent),color:r.color}));for(let r of e){let s=r.params.symbol,o=Uh(r,n.has(r.instanceId));!o||typeof s!="string"||!s||i.push({id:r.instanceId,symbol:s,way:a(Tn[o])})}return i}var Y=8,ne=4,ae=3,Gh='[title]:not([title=""]), [data-tip]:not([data-tip=""])',_h=class{constructor(t){c(this,"el");c(this,"target",null);c(this,"source",null);c(this,"pressed",null);c(this,"showTimer",null);c(this,"watchFrame",0);c(this,"warmUntil",0);c(this,"observer");c(this,"onOver",t=>{if(t.pointerType==="touch")return;let e=this.tipTarget(t.target);!e||e===this.pressed||e===this.target&&this.source==="pointer"||(an(e),this.schedule(e,"pointer",Date.now()<this.warmUntil||this.isVisible()))});c(this,"onOut",t=>{let e=t.relatedTarget,n=a=>!!a&&!!e&&a.contains(e);this.pressed&&!n(this.pressed)&&(Ft(this.pressed),this.pressed=null),this.source==="pointer"&&!n(this.target)&&this.hide()});c(this,"onPress",()=>{let t=this.target,e=this.source==="pointer";this.warmUntil=0,this.clearTimer(),cancelAnimationFrame(this.watchFrame),this.el.classList.remove("tcw-tooltip--visible"),this.target=null,this.source=null,this.pressed&&this.pressed!==t&&Ft(this.pressed),this.pressed=e?t:null});c(this,"onFocus",t=>{let e=this.tipTarget(t.target);!e||!Jh(e)||e===this.pressed||this.schedule(e,"focus",!0)});c(this,"onBlur",t=>{if(this.source!=="focus")return;let e=t.relatedTarget;this.target&&e&&this.target.contains(e)||this.hide()});c(this,"hide",()=>{this.clearTimer(),cancelAnimationFrame(this.watchFrame),this.isVisible()&&(this.warmUntil=Date.now()+500),this.el.classList.remove("tcw-tooltip--visible"),this.target&&this.source==="pointer"&&Ft(this.target),this.target=null,this.source=null});this.root=t,this.el=document.createElement("div"),this.el.className="tcw-tooltip",this.el.setAttribute("aria-hidden","true"),t.appendChild(this.el),t.addEventListener("pointerover",this.onOver),t.addEventListener("pointerout",this.onOut),t.addEventListener("pointerdown",this.onPress,!0),t.addEventListener("keydown",this.onPress,!0),t.addEventListener("focusin",this.onFocus),t.addEventListener("focusout",this.onBlur),t.addEventListener("wheel",this.hide,{passive:!0}),this.observer=new MutationObserver(()=>{var n;(n=this.pressed)!=null&&n.hasAttribute("title")&&an(this.pressed);let e=this.target;!e||this.source!=="pointer"||!e.hasAttribute("title")||(an(e),this.isVisible()&&this.show(e))}),this.observer.observe(t,{subtree:!0,attributes:!0,attributeFilter:["title"]})}destroy(){this.hide(),this.pressed&&Ft(this.pressed),this.observer.disconnect(),this.root.removeEventListener("pointerover",this.onOver),this.root.removeEventListener("pointerout",this.onOut),this.root.removeEventListener("pointerdown",this.onPress,!0),this.root.removeEventListener("keydown",this.onPress,!0),this.root.removeEventListener("focusin",this.onFocus),this.root.removeEventListener("focusout",this.onBlur),this.root.removeEventListener("wheel",this.hide),this.el.remove()}tipTarget(t){if(!(t instanceof Element))return null;let e=t.closest(Gh);return e&&e!==this.el&&this.root.contains(e)?e:null}schedule(t,e,n){let a=this.target;if(this.clearTimer(),cancelAnimationFrame(this.watchFrame),a&&a!==t&&this.source==="pointer"&&Ft(a),this.target=t,this.source=e,n){this.show(t);return}this.el.classList.remove("tcw-tooltip--visible"),this.showTimer=setTimeout(()=>{this.showTimer=null,this.target===t&&this.show(t)},300)}show(t){if(!ki(t)){this.hide();return}this.el.textContent=Zh(t),this.place(t),this.el.classList.add("tcw-tooltip--visible"),this.watch(t)}watch(t){cancelAnimationFrame(this.watchFrame),this.watchFrame=requestAnimationFrame(()=>{this.target===t&&(ki(t)?this.watch(t):this.hide())})}place(t){let e=this.root.getBoundingClientRect(),n=t.getBoundingClientRect(),a=this.el.offsetWidth,i=this.el.offsetHeight,r=n.left-e.left,s=n.top-e.top,o=Xh(t);o==="bottom"&&s+n.height+Y+i>e.height?o="top":o==="top"&&s-Y-i<0?o="bottom":o==="right"&&r+n.width+Y+a>e.width&&(o="left");let l,h;o==="top"||o==="bottom"?(l=r+n.width/2-a/2,h=o==="bottom"?s+n.height+Y:s-Y-i):(l=o==="right"?r+n.width+Y:r-Y-a,h=s+n.height/2-i/2),l=Math.max(ne,Math.min(e.width-a-ne,l)),h=Math.max(ne,Math.min(e.height-i-ne,h)),this.el.style.left=`${Math.round(l)}px`,this.el.style.top=`${Math.round(h)}px`;let d={top:[0,ae],bottom:[0,-ae],left:[ae,0],right:[-ae,0]}[o];this.el.style.setProperty("--tcw-tip-dx",`${d[0]}px`),this.el.style.setProperty("--tcw-tip-dy",`${d[1]}px`),this.el.dataset.side=o}isVisible(){return this.el.classList.contains("tcw-tooltip--visible")}clearTimer(){this.showTimer!==null&&(clearTimeout(this.showTimer),this.showTimer=null)}};function an(t){let e=t.getAttribute("title");e!==null&&(t.dataset.tip=e,t.removeAttribute("title"))}function Ft(t){t.dataset.tip!==void 0&&!t.hasAttribute("title")&&(t.setAttribute("title",t.dataset.tip),delete t.dataset.tip)}function Zh(t){return t.dataset.tip??t.getAttribute("title")??""}function ki(t){return t.isConnected&&t.getClientRects().length>0&&!t.disabled}function Jh(t){try{return t.matches(":focus-visible")}catch{return!1}}function Xh(t){return t.dataset.tipSide||(t.closest(".tcw-sidebar")?"right":t.closest(".tcw-statusbar, .tcw-replay-bar")?"top":"bottom")}var Qh=2,Yh=1.5,td="tcw-ind-legend-values--no-room",ed=0,nd=class{constructor(t,e,n){c(this,"stack");c(this,"toggle");c(this,"rows",new Map);c(this,"panes",new Map);c(this,"collapsed",!1);c(this,"toggleKey","");c(this,"stackKey","");c(this,"valuesObserver");c(this,"stackObserver");var a;this.host=t,this.callbacks=e,this.labels=n,this.stack=document.createElement("div"),this.stack.className="tcw-ind-legend",f(this.stack,"indicatorLegend"),this.toggle=document.createElement("button"),this.toggle.type="button",this.toggle.className="tcw-ind-legend-toggle",this.toggle.addEventListener("click",()=>{this.setCollapsed(!this.collapsed),this.renderToggle(this.overlayCount())}),this.stack.appendChild(this.toggle),t.appendChild(this.stack),this.stackObserver=typeof ResizeObserver>"u"||!e.onStackResize?null:new ResizeObserver(()=>this.reportStackSize()),(a=this.stackObserver)==null||a.observe(this.stack),this.valuesObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(i=>{for(let r of i)ad(r.target,r.contentRect.width)})}update(t,e,n=[]){var o;this.updatePanes(n);let a=`${Math.round(e.left)},${Math.round(e.top)}`;a!==this.stackKey&&(this.stackKey=a,this.stack.style.left=`${Math.round(e.left)}px`,this.stack.style.top=`${Math.round(e.top)}px`);let i=new Set(t.map(l=>l.instanceId));for(let[l,h]of this.rows)i.has(l)||((o=this.valuesObserver)==null||o.unobserve(h.values),h.el.remove(),this.rows.delete(l));let r=!1,s=null;for(let l of t){let h=this.rows.get(l.instanceId)??this.createRow(l.instanceId,l.kind);if(this.fill(h,l),l.pane)h.el.parentElement!==this.host&&this.host.appendChild(h.el);else{let d=s?s.nextElementSibling:this.stack.firstElementChild;h.el.parentElement!==this.stack&&(r=!0),h.el!==d&&this.stack.insertBefore(h.el,d),s=h.el}this.place(h,l.pane)}r&&this.collapsed&&this.setCollapsed(!1),this.renderToggle(t.filter(l=>!l.pane).length)}destroy(){var t,e;(t=this.valuesObserver)==null||t.disconnect(),(e=this.stackObserver)==null||e.disconnect();for(let n of this.rows.values())n.el.remove();this.rows.clear();for(let n of this.panes.values())n.el.remove();this.panes.clear(),this.stack.remove()}reportStackSize(){var n,a;let t=this.stack.offsetWidth,e=this.stack.offsetHeight;(a=(n=this.callbacks).onStackResize)==null||a.call(n,t>0&&e>0?{width:t,height:e}:null)}updatePanes(t){if(!this.callbacks.onPaneAction)return;let e=new Set;for(let n of t){e.add(n.instanceId);let a=this.panes.get(n.instanceId)??this.createPane(n.instanceId),i=`${Math.round(n.x)},${Math.round(n.y)}|${n.label}|${n.collapsed}|${n.maximized}|${n.canMoveUp}|${n.canMoveDown}`;if(i===a.key)continue;a.key=i,a.el.style.left=`${Math.round(n.x)}px`,a.el.style.top=`${Math.round(n.y)}px`;let r=this.labels,s=(o,l,h,d)=>{let u=a.buttons.get(o);!l&&document.activeElement===u&&a.buttons.get("max").focus(),u.hidden=!l,u.innerHTML=m(h,12),ct(u,d??o,n.label)};s("up",n.canMoveUp&&!n.maximized,"arrowUp",r.paneUp),s("down",n.canMoveDown&&!n.maximized,"arrowDown",r.paneDown),s("fold",!n.maximized,n.collapsed?"chevronDown":"chevronUp",n.collapsed?r.paneExpand:r.paneCollapse),s("max",!0,n.maximized?"minimize":"maximize",n.maximized?r.paneRestore:r.paneMaximize),a.el.dataset.collapsed=String(n.collapsed),a.el.dataset.maximized=String(n.maximized)}for(let[n,a]of this.panes)e.has(n)||(a.el.remove(),this.panes.delete(n))}createPane(t){let e=document.createElement("div");e.className="tcw-pane-controls",f(e,"indicatorLegend"),e.dataset.instance=t;let n=new Map,a=s=>s==="up"||s==="down"?s:s==="fold"?e.dataset.collapsed==="true"?"expand":"collapse":e.dataset.maximized==="true"?"restore":"maximize",i={up:"pane.move",down:"pane.move",fold:"pane.collapse",max:"pane.maximize"};for(let s of["up","down","fold","max"]){let o=document.createElement("button");o.type="button",o.className="tcw-pane-btn",o.dataset.act=s,f(o,i[s]),o.addEventListener("click",()=>{var l,h;return(h=(l=this.callbacks).onPaneAction)==null?void 0:h.call(l,t,a(s))}),n.set(s,o),e.appendChild(o)}this.host.appendChild(e);let r={el:e,buttons:n,key:""};return this.panes.set(t,r),r}createRow(t,e){var b;let n=e==="compare",a=document.createElement("div");a.className=n?"tcw-ind-legend-row tcw-ind-legend-row--compare":"tcw-ind-legend-row",f(a,"indicatorLegend"),a.dataset.instance=t;let i=document.createElement(n?"span":"button");i.className="tcw-ind-legend-name",i instanceof HTMLButtonElement&&(i.type="button",i.addEventListener("click",()=>this.callbacks.onSettings(t)));let r=document.createElement("span");r.className="tcw-ind-legend-values",f(r,"indicatorLegend.values"),(b=this.valuesObserver)==null||b.observe(r);let s=document.createElement("span");s.className="tcw-ind-legend-actions";let o=(v,k,S,...L)=>{let T=document.createElement("button");return T.type="button",T.className="tcw-ind-legend-act",T.dataset.act=v,f(T,...L),T.innerHTML=m(k,13),T.addEventListener("click",S),s.appendChild(T),T},l=o("visible","eye",()=>{this.callbacks.onToggleVisible(t,!g.visible,e)},"indicatorLegend.visibility"),h=n?null:o("settings","settings",()=>this.callbacks.onSettings(t),"indicatorSettings","indicatorLegend.settings"),d=this.callbacks.onMore&&!n?o("more","more",()=>{var v,k;return(k=(v=this.callbacks).onMore)==null?void 0:k.call(v,t,d)},"indicatorLegend.more"):null,u=o("remove","x",()=>this.callbacks.onRemove(t,e),"indicatorLegend.remove"),p=document.createElement("span");p.className="tcw-visually-hidden",p.id=`tcw-ind-note-${++ed}`;let w=n?document.createElement("span"):null;w&&(w.className="tcw-ind-legend-swatch",w.setAttribute("aria-hidden","true"),a.append(w)),a.append(i,r,s,p);let g={el:a,name:i,swatch:w,values:r,eye:l,settings:h,more:d,remove:u,note:p,visible:!0,valuesKey:"",state:"",placeKey:""};return this.rows.set(t,g),g}fill(t,e){let n=this.offNote(e),a=`${e.label}|${e.visible}|${n}|${e.swatch??""}`;a!==t.state&&(t.state=a,t.swatch&&(t.swatch.style.backgroundColor=e.swatch??""),t.visible=e.visible,t.name.textContent=e.label,t.settings&&(t.name.title=this.labels.settings),t.el.classList.toggle("tcw-ind-legend-row--hidden",!e.visible||n!==null),n?t.el.title=n:t.el.removeAttribute("title"),this.describe(t,n),t.eye.innerHTML=m(e.visible?"eye":"eyeOff",13),ct(t.eye,e.visible?this.labels.hide:this.labels.show,e.label),t.settings&&ct(t.settings,this.labels.settings,e.label),t.more&&(ct(t.more,this.labels.more??"More",e.label),t.more.setAttribute("aria-haspopup","menu")),ct(t.remove,this.labels.remove,e.label));let i=e.values.map(r=>`${r.text}${r.color??""}`).join("");i!==t.valuesKey&&(t.valuesKey=i,t.values.replaceChildren(...e.values.map(r=>{let s=document.createElement("span");return s.textContent=r.text,r.color&&(s.style.color=r.color),s})))}describe(t,e){t.note.textContent=e??"";let n=[t.name,t.eye,t.settings,t.more,t.remove].filter(a=>a instanceof HTMLButtonElement);for(let a of n)e?a.setAttribute("aria-describedby",t.note.id):a.removeAttribute("aria-describedby")}offNote(t){return t.offInterval?this.labels.offInterval??"":t.offChartType?this.labels.offChartType??"":null}place(t,e){let n=e?`${Math.round(e.x)},${Math.round(e.y)},${Math.round(e.width)}`:"";n!==t.placeKey&&(t.placeKey=n,t.el.classList.toggle("tcw-ind-legend-row--pane",e!==null),t.el.style.left=e?`${Math.round(e.x)}px`:"",t.el.style.top=e?`${Math.round(e.y)}px`:"",t.el.style.maxWidth=e?`${Math.max(0,Math.round(e.width))}px`:"")}setCollapsed(t){this.collapsed=t,this.stack.classList.toggle("tcw-ind-legend--collapsed",t)}overlayCount(){return this.stack.querySelectorAll(":scope > .tcw-ind-legend-row").length}renderToggle(t){let e=t>=Qh;!e&&this.collapsed&&this.setCollapsed(!1);let n=`${e}|${this.collapsed}|${t}`;if(n===this.toggleKey||(this.toggleKey=n,this.toggle.hidden=!e,!e))return;let a=this.collapsed?this.labels.expand:this.labels.collapse;ct(this.toggle,a,this.collapsed?`(${t})`:void 0),this.toggle.setAttribute("aria-expanded",String(!this.collapsed));let i=m(this.collapsed?"chevronDown":"chevronUp",12);this.toggle.innerHTML=this.collapsed?`${i}<span>${t}</span>`:i}};function ad(t,e){let n=(parseFloat(getComputedStyle(t).fontSize)||0)*Yh;t.classList.toggle(td,e<n)}function ct(t,e,n){t.title=e,t.setAttribute("aria-label",n?`${e} ${n}`:e)}function Gr(t,e){return!t||t.length===0?null:t[e===null?t.length-1:Math.min(Math.max(e,0),t.length-1)]??null}function id(t,e,n,a){if(!e)return[];let i=t.plots;if(!i){let o=[];for(let h in e){let d=e[h];typeof d=="number"&&Number.isFinite(d)&&o.push(d)}let l=o.length===1?n[0]??null:null;return o.map(h=>({value:h,color:l}))}let r={colors:[...n]},s=[];for(let o of i){if(!Es(o,{plots:a}))continue;let l=e[o.key];typeof l!="number"||!Number.isFinite(l)||s.push({value:l,color:n.length?As(o,r,e):null})}return s}var xi=new Map;function rd(t){let e=xi.get(t);return e||(e=new Intl.NumberFormat(t,{notation:"compact",maximumFractionDigits:2}),xi.set(t,e)),e}function sd(t,e="en-US"){return Math.abs(t)>=1e6?rd(e).format(t):Wt(t,Yi(t),e)}var od=class{constructor(t,e,n=D){c(this,"el");c(this,"labelEl");c(this,"callbacks");c(this,"visible",!1);this.t=n,this.callbacks=e,this.el=document.createElement("div"),this.el.className="tcw-bracket-bar",this.el.setAttribute("role","group"),this.el.hidden=!0,this.labelEl=document.createElement("span"),this.labelEl.className="tcw-bracket-label",this.el.appendChild(this.labelEl);let a=document.createElement("span");a.className="tcw-bracket-hint",a.textContent=this.t("bracket.hint"),this.el.appendChild(a);let i=document.createElement("button");i.type="button",i.className="tcw-bracket-cancel",i.innerHTML=`${m("x",14)}<span>${x(this.t("common.cancel"))}</span>`,i.addEventListener("click",()=>this.callbacks.onCancel());let r=document.createElement("button");r.type="button",r.className="tcw-bracket-confirm",r.innerHTML=`${m("check",14)}<span>${x(this.t("bracket.place"))}</span>`,r.addEventListener("click",()=>this.callbacks.onConfirm()),this.el.appendChild(i),this.el.appendChild(r),t.appendChild(this.el)}show(t){var n;this.visible=!0;let e=t==="buy"?this.t("toolbar.longBracket"):this.t("toolbar.shortBracket");this.labelEl.textContent=e,this.el.setAttribute("aria-label",e),this.el.dataset.side=t,this.el.dir=((n=this.el.closest(".tcw-root"))==null?void 0:n.dir)||"auto",this.el.hidden=!1}hide(){this.visible=!1,this.el.hidden=!0}isVisible(){return this.visible}destroy(){this.el.remove()}},ld=class{constructor(t={}){c(this,"options");c(this,"audioCtx",null);c(this,"audioEl",null);c(this,"permissionAsked",!1);if(this.options=t,typeof t.sound=="string")try{this.audioEl=new Audio(t.sound),this.audioEl.preload="auto"}catch{this.audioEl=null}t.desktop&&this.ensurePermission()}setOptions(t){this.options={...this.options,...t}}notify(t){this.options.sound&&this.playSound(),this.options.desktop&&this.showDesktop(t)}playSound(){if(this.audioEl){this.audioEl.currentTime=0,this.audioEl.play().catch(()=>{});return}this.beep()}beep(){try{let t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.audioCtx||(this.audioCtx=new t);let e=this.audioCtx,n=e.currentTime,a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.2,n+.01),a.gain.exponentialRampToValueAtTime(1e-4,n+.35),a.connect(e.destination);let i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(880,n),i.frequency.setValueAtTime(1320,n+.16),i.connect(a),i.start(n),i.stop(n+.36)}catch{}}ensurePermission(){this.permissionAsked||(this.permissionAsked=!0,!(typeof Notification>"u")&&Notification.permission==="default"&&Notification.requestPermission().catch(()=>{}))}showDesktop(t){if(!(typeof Notification>"u")){if(Notification.permission!=="granted"){this.ensurePermission();return}try{new Notification(this.options.title??"Price alert",{body:t})}catch{}}}destroy(){var t;try{(t=this.audioCtx)==null||t.close()}catch{}this.audioCtx=null,this.audioEl=null}};function cd(t,e=12){let n=[...t.asks].sort((u,p)=>u.price-p.price).slice(0,e),a=[...t.bids].sort((u,p)=>p.price-u.price).slice(0,e),i=n.length>0?n[0].price:null,r=a.length>0?a[0].price:null,s=i!==null&&r!==null?(i+r)/2:null,o=new Map,l=u=>{let p=o.get(u);return p||(p={price:u,bidVolume:0,askVolume:0},o.set(u,p)),p};for(let u of n)l(u.price).askVolume+=u.volume;for(let u of a)l(u.price).bidVolume+=u.volume;let h=[...o.values()].sort((u,p)=>p.price-u.price),d=0;for(let u of h)d=Math.max(d,u.bidVolume,u.askVolume);return{rows:h,maxVolume:d,mid:s,spread:i!==null&&r!==null?i-r:null,bestBid:r}}var hd=1e-9,dd=class{constructor(t,e,n=12,a=D){c(this,"el");c(this,"colsEl");c(this,"bodyEl");c(this,"callbacks");c(this,"open",!1);c(this,"levels");c(this,"model",null);c(this,"orders",[]);c(this,"drawn",[]);c(this,"spreadEl");c(this,"placed",!1);this.t=a,this.callbacks=e,this.levels=n,this.el=document.createElement("section"),this.el.className="tcw-ladder",this.el.setAttribute("aria-label",this.t("ladder.title")),f(this.el,"depthLadder"),this.el.hidden=!0;let i=document.createElement("div");i.className="tcw-ladder-header";let r=document.createElement("h3");r.className="tcw-ladder-title",r.textContent=this.t("ladder.title");let s=document.createElement("button");s.type="button",s.className="tcw-ladder-close",s.setAttribute("aria-label",this.t("common.close")),s.innerHTML=m("x",14),s.addEventListener("click",()=>this.callbacks.onClose?this.callbacks.onClose():this.close()),i.append(r,s),this.colsEl=document.createElement("div"),this.colsEl.className="tcw-ladder-cols";for(let o of["ladder.bid","ladder.price","ladder.ask"]){let l=document.createElement("span");l.textContent=this.t(o),this.colsEl.appendChild(l)}this.bodyEl=document.createElement("div"),this.bodyEl.className="tcw-ladder-body",this.spreadEl=document.createElement("div"),this.spreadEl.className="tcw-ladder-spread",this.el.append(i,this.colsEl,this.bodyEl),t.appendChild(this.el)}get element(){return this.el}isOpen(){return this.open}toggle(){this.open?this.close():this.openPanel()}openPanel(){var t,e;this.open=!0,this.placed=!1,this.el.hidden=!1,this.render(),(e=(t=this.callbacks).onToggle)==null||e.call(t,!0)}close(){var t,e;this.open&&(this.open=!1,this.el.hidden=!0,(e=(t=this.callbacks).onToggle)==null||e.call(t,!1))}setData(t){this.model=t?cd(t,this.levels):null,this.render()}setOrders(t){this.orders=t,this.render()}destroy(){this.el.remove()}render(){if(!this.open)return;let t=this.model;if(!t||t.rows.length===0){let a=document.createElement("div");a.className="tcw-ladder-empty",a.textContent=this.t("ladder.empty"),this.bodyEl.replaceChildren(a),this.drawn=[];return}let e=ud(t.rows);t.rows.length===this.drawn.length&&t.rows.every((a,i)=>a.price===this.drawn[i].price)||(this.drawn=t.rows.map(a=>this.newRow(a.price)),this.bodyEl.replaceChildren(...this.drawn.map(a=>a.row)));let n=t.maxVolume>0?100/t.maxVolume:0;t.rows.forEach((a,i)=>this.fillRow(this.drawn[i],a,n,this.nearness(a.price,e))),this.putSpread(t,e),this.placeSpread()}putSpread(t,e){let{spread:n,bestBid:a}=t,i=n===null||a===null?-1:t.rows.findIndex(s=>s.price<a+e);if(n===null||i<0){this.spreadEl.remove();return}this.spreadEl.textContent=y(this.t("ladder.spread"),{spread:this.callbacks.formatPrice(n)});let r=this.drawn[i].row;this.spreadEl.nextElementSibling!==r&&this.bodyEl.insertBefore(this.spreadEl,r)}nearness(t,e){var a,i;let n=((i=(a=this.callbacks).priceStep)==null?void 0:i.call(a,t))??0;return n>0?Math.min(n/2,e):e}newRow(t){let e=document.createElement("div");e.className="tcw-ladder-row";let n=document.createElement("div");n.className="tcw-ladder-price";let a=document.createElement("span");a.className="tcw-ladder-figure",n.appendChild(a);let i=this.newCell("sell",t),r=this.newCell("buy",t);return e.append(i,n,r),{price:t,row:e,bid:i,ask:r,cell:n,figure:a}}newCell(t,e){let n=document.createElement("button");return n.type="button",n.className=`tcw-ladder-cell ${t==="sell"?"tcw-ladder-bid":"tcw-ladder-ask"}`,n.addEventListener("click",()=>this.callbacks.onTrade(t,e)),n}fillRow(t,e,n,a){t.cell.className=`tcw-ladder-price ${e.askVolume>0?"tcw-ask":"tcw-bid"}`,t.figure.textContent=this.callbacks.formatPrice(e.price),this.fillCell(t.bid,"sell",e.bidVolume,e.price,n),this.fillCell(t.ask,"buy",e.askVolume,e.price,n);for(let i of t.cell.querySelectorAll(".tcw-ladder-own"))i.remove();for(let i of["buy","sell"]){let r=this.orders.filter(l=>l.side===i&&Math.abs(l.price-e.price)<a).reduce((l,h)=>l+h.quantity,0);if(r<=0)continue;let s=document.createElement("span");s.className="tcw-ladder-own",s.dataset.side=i,s.textContent=String(r);let o=`${this.t(i==="buy"?"ticket.buy":"ticket.sell")} ${r}`;s.setAttribute("aria-label",o),s.title=o,i==="buy"?t.cell.insertBefore(s,t.figure):t.cell.appendChild(s)}}fillCell(t,e,n,a,i){if(!(n>0)){t.disabled=!0,t.textContent="",t.removeAttribute("aria-label"),t.title="",t.style.removeProperty("--w");return}t.disabled=!1;let r=pd(n);t.textContent=r,t.style.setProperty("--w",`${(n*i).toFixed(1)}%`);let s=y(this.t(e==="sell"?"ladder.sellAt":"ladder.buyAt"),{price:this.callbacks.formatPrice(a)});t.setAttribute("aria-label",`${r}, ${s}`),t.title=s}placeSpread(){let t=this.el;if(this.placed||!this.spreadEl.isConnected||t.clientHeight===0)return;let e=t.getBoundingClientRect().top,n=this.colsEl.getBoundingClientRect().bottom-e,a=this.spreadEl.getBoundingClientRect().top-e;t.scrollTop+=a-n-(t.clientHeight-n-this.spreadEl.offsetHeight)/2,this.placed=!0}};function ud(t){let e=1/0;for(let n=1;n<t.length;n++)e=Math.min(e,Math.abs(t[n-1].price-t[n].price));return Number.isFinite(e)&&e>0?e/2:hd}function pd(t){return t>=1e3?`${Number((t/1e3).toFixed(1))}k`:String(Number(t>=1?t.toFixed(2):t.toPrecision(2)))}var wd=class{constructor(t,e,n=D){c(this,"el");c(this,"bodyEl");c(this,"callbacks");c(this,"open",!1);this.t=n,this.callbacks=e,this.el=document.createElement("div"),this.el.className="tcw-datawin",f(this.el,"dataWindow"),this.el.hidden=!0;let a=document.createElement("div");a.className="tcw-datawin-header";let i=document.createElement("span");i.textContent=this.t("dataWindow.title");let r=document.createElement("button");r.type="button",r.className="tcw-datawin-close",r.setAttribute("aria-label",this.t("common.close")),r.innerHTML=m("x",14),r.addEventListener("click",()=>this.callbacks.onClose?this.callbacks.onClose():this.close()),a.appendChild(i),a.appendChild(r),this.el.appendChild(a),this.bodyEl=document.createElement("div"),this.bodyEl.className="tcw-datawin-body",this.el.appendChild(this.bodyEl),t.appendChild(this.el)}get element(){return this.el}isOpen(){return this.open}toggle(){this.open?this.close():this.openPanel()}openPanel(){this.open=!0,this.el.hidden=!1}close(){this.open=!1,this.el.hidden=!0}destroy(){this.el.remove()}render(t){var o,l;if(!this.open)return;if(this.bodyEl.replaceChildren(),!t.ohlc){let h=document.createElement("div");h.className="tcw-datawin-empty",h.textContent=this.t(wr()?"dataWindow.touch":"dataWindow.hover"),this.bodyEl.appendChild(h);return}let e=this.callbacks.formatPrice,n=t.ohlc;this.bodyEl.appendChild(this.row(this.t("dataWindow.open"),e(n.open))),this.bodyEl.appendChild(this.row(this.t("dataWindow.high"),e(n.high))),this.bodyEl.appendChild(this.row(this.t("dataWindow.low"),e(n.low))),this.bodyEl.appendChild(this.row(this.t("dataWindow.close"),e(n.close)));let a=t.change>0?"up":t.change<0?"down":"",i=t.change>0?"+":"",r=((l=(o=this.callbacks).formatPercent)==null?void 0:l.call(o,t.changePct))??t.changePct.toFixed(2),s=t.changeText??e(t.change);this.bodyEl.appendChild(this.row(this.t("dataWindow.change"),`${i}${s} (${i}${r}%)`,a)),this.bodyEl.appendChild(this.row(this.t("dataWindow.volume"),(this.callbacks.formatVolume??md)(n.volume)));for(let h of t.indicators){let d=document.createElement("div");d.className="tcw-datawin-sub",d.textContent=h.name,this.bodyEl.appendChild(d);for(let u of h.values)this.bodyEl.appendChild(this.row(u.key,u.text??gd(u.value)))}}row(t,e,n=""){let a=document.createElement("div");a.className="tcw-datawin-row";let i=document.createElement("span");i.className="tcw-datawin-label",i.textContent=t;let r=document.createElement("span");return r.className=`tcw-datawin-value${n?` tcw-${n}`:""}`,r.textContent=e,a.appendChild(i),a.appendChild(r),a}};function gd(t){if(!Number.isFinite(t))return"—";let e=Math.abs(t);return e>=1e3?t.toFixed(2):e>=1?t.toFixed(4):t.toPrecision(4)}function md(t){return t>=1e9?(t/1e9).toFixed(2)+"B":t>=1e6?(t/1e6).toFixed(2)+"M":t>=1e3?(t/1e3).toFixed(2)+"K":t.toFixed(0)}var bd=[[34,16,28,26,!1],[30,14,24,26,!0],[26,18,20,30,!0],[30,10,24,22,!1],[20,16,14,28,!0],[14,18,8,30,!0],[18,10,12,20,!1],[8,18,2,30,!0]],fd=class{constructor(t,e){c(this,"el");c(this,"label");c(this,"showTimer",null);c(this,"phase","loading");this.loadingText=e,this.el=document.createElement("div"),this.el.className="tcw-loading-overlay",this.el.setAttribute("role","status"),this.el.setAttribute("aria-live","polite");let n=document.createElement("div");n.className="tcw-loading-candles",n.setAttribute("aria-hidden","true"),bd.forEach(([a,i,r,s,o],l)=>{let h=document.createElement("span");h.className=o?"tcw-loading-candle tcw-loading-candle--up":"tcw-loading-candle",h.style.setProperty("--tcw-body-top",`${a}px`),h.style.setProperty("--tcw-body-h",`${i}px`),h.style.setProperty("--tcw-wick-top",`${r}px`),h.style.setProperty("--tcw-wick-h",`${s}px`),h.style.setProperty("--tcw-delay",`${l*110}ms`),n.appendChild(h)}),this.el.appendChild(n),this.label=document.createElement("div"),this.label.className="tcw-loading-label",this.label.textContent=e,this.el.appendChild(this.label),t.appendChild(this.el)}begin(t,e=!1){if(this.phase="loading",this.clearTimer(),this.label.textContent=this.loadingText,this.el.classList.remove("tcw-loading-overlay--error"),this.el.classList.toggle("tcw-loading-overlay--veil",t),!t||e||this.isShown()){this.el.classList.remove("tcw-loading-overlay--hidden");return}this.showTimer=setTimeout(()=>{this.showTimer=null,this.el.classList.remove("tcw-loading-overlay--hidden")},200)}end(){this.phase="idle",this.clearTimer(),this.el.classList.add("tcw-loading-overlay--hidden")}fail(t){this.phase!=="idle"&&(this.phase="failed",this.clearTimer(),this.label.textContent=t,this.el.classList.add("tcw-loading-overlay--error"),this.el.classList.remove("tcw-loading-overlay--hidden"))}isActive(){return this.phase!=="idle"}hasFailed(){return this.phase==="failed"}isShown(){return!this.el.classList.contains("tcw-loading-overlay--hidden")}destroy(){this.clearTimer(),this.el.remove()}clearTimer(){this.showTimer!==null&&(clearTimeout(this.showTimer),this.showTimer=null)}},vd=4e3,yd=class{constructor(t,e){c(this,"el");c(this,"text");c(this,"hideTimer",null);this.texts=e,this.el=document.createElement("div"),this.el.className="tcw-history-pill tcw-history-pill--hidden",this.el.setAttribute("aria-hidden","true"),this.el.setAttribute("role","status"),this.el.setAttribute("aria-live","polite");let n=document.createElement("span");n.className="tcw-history-spinner",n.setAttribute("aria-hidden","true"),this.text=document.createElement("span"),this.el.append(n,this.text),t.appendChild(this.el)}update(t){this.clearTimer(),t.state==="loading"?this.show(this.texts.loading,!1):t.state==="error"?(this.show(this.texts.failed,!0),this.hideTimer=setTimeout(()=>this.hide(),vd)):this.hide()}destroy(){this.clearTimer(),this.el.remove()}show(t,e){this.text.textContent=t,this.el.classList.toggle("tcw-history-pill--error",e),this.el.classList.remove("tcw-history-pill--hidden"),this.el.removeAttribute("aria-hidden")}hide(){this.hideTimer=null,this.el.classList.add("tcw-history-pill--hidden"),this.el.setAttribute("aria-hidden","true"),this.text.textContent=""}clearTimer(){this.hideTimer!==null&&clearTimeout(this.hideTimer),this.hideTimer=null}},_r="host:";function me(t,e){return[...t,...t.length>0&&e.length>0?["separator"]:[],...e.map((n,a)=>({id:`${_r}${a}`,label:n.label,icon:n.icon,danger:n.danger,checked:n.checked}))]}function be(t,e){var n;return t.startsWith(_r)?((n=e[Number(t.slice(5))])==null||n.onSelect(),!0):!1}var kd=typeof navigator<"u"&&/mac|iphone|ipad|ipod/i.test(navigator.platform||navigator.userAgent),Si={ctrl:"ctrl",control:"ctrl",cmd:"ctrl",command:"ctrl",meta:"ctrl",mod:"ctrl",alt:"alt",option:"alt",opt:"alt",shift:"shift"},xd={esc:"escape",space:" ",spacebar:" ",up:"arrowup",down:"arrowdown",left:"arrowleft",right:"arrowright",del:"delete",return:"enter",plus:"+"};function Sd(t){let e=t.split("+").map(r=>r.trim()),n=e.pop();if(!n)return null;let a={ctrl:!1,alt:!1,shift:!1,display:[]};for(let r of e){let s=Si[r.toLowerCase()];if(!s)return null;a[s]=!0}let i=n.toLowerCase();if(Si[i])return null;if(/^[a-z]$/.test(i))a.code=`Key${i.toUpperCase()}`,a.char=i;else if(/^[0-9]$/.test(i))a.code=`Digit${i}`,a.char=i;else if(a.key=xd[i]??i,a.shift&&a.key.length===1)return null;return a.display=[...a.ctrl?[kd?"⌘":"Ctrl"]:[],...a.alt?["Alt"]:[],...a.shift?["Shift"]:[],a.key===" "?"Space":n.length===1?n.toUpperCase():n],a}function Cd(t,e){if((t.ctrlKey||t.metaKey)!==e.ctrl||t.altKey!==e.alt)return!1;if(e.code!==void 0){if(t.shiftKey!==e.shift)return!1;if(e.alt)return t.code===e.code;let n=t.key.length===1&&/^[a-z0-9]$/i.test(t.key)?t.key.toLowerCase():null;return n===null?t.code===e.code:n===e.char}return e.shift&&!t.shiftKey?!1:t.key.toLowerCase()===e.key}var Td=new Set("escape(enter(delete(backspace(arrowleft(arrowright(arrowup(arrowdown(home(end(+(-(=( (,(.(ctrl+z(ctrl+shift+z(ctrl+y(ctrl+c(ctrl+v(ctrl+d(ctrl+g(ctrl+shift+g(ctrl+[(ctrl+]".split("("));function Ld(t){let e=`${t.ctrl?"ctrl+":""}${t.alt?"alt+":""}${t.shift?"shift+":""}${t.char??t.key}`;return Td.has(e)}function Ed(t){let e=typeof t.composedPath=="function"?t.composedPath()[0]:t.target;return e instanceof HTMLElement?e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName):!1}var Ci=["#b552c9","#1398a8","#d4622b","#e25592","#6f7a8c","#3e9a4f"],Ad=class{constructor(t){c(this,"compares",[]);c(this,"compareWay","percent");c(this,"comparesLoading",new Set);c(this,"compareScaleHeld",!1);c(this,"compareFetchSeq",0);c(this,"compareOlderBusy",!1);c(this,"compareOlderAgain",!1);c(this,"compareOlderPassed",!1);this.host=t}async handleAddCompare(){if(this.host.featureState.compare){if(!this.host.adapter){this.host.say(this.host.t("toast.compareNeedsAdapter"),"error");return}this.host.withSymbolSearch(()=>this.host.featureState.compare,t=>t.openCompare({symbols:this.host.symbolEntries(),current:this.host.state.symbol,search:this.host.symbolSearchFn(),ways:Wh(this.host.t),way:this.compareWay,compared:this.comparedNow(),onAdd:(e,n)=>{jh(n)&&(this.compareWay=n,this.addCompareSymbol(e,n))},onRemove:e=>this.removeCompared(e)}))}}comparedNow(){let t=new Set(this.host.chart.getIndicatorPanes().flatMap(e=>e.instanceIds));return Kh(this.compares,this.host.chart.getActiveIndicators(),t,this.host.t)}refreshCompareDialog(){var t;(t=this.host.symbolSearch)!=null&&t.isComparing()&&this.host.symbolSearch.setCompared(this.comparedNow())}async addCompareSymbol(t,e="percent"){var a;if(!this.host.adapter){this.host.say(this.host.t("toast.compareNeedsAdapter"),"error");return}if(e!=="percent"){await this.addCompareIndicator(this.host.adapter,t,e);return}if(((a=this.host.chart.getFeatures())==null?void 0:a.compareSymbols)===!1||this.compares.some(i=>i.symbol===t)||this.comparesLoading.has(t))return;let n=`cmp_${t}`;this.comparesLoading.add(t);try{let i=await this.fetchCompareBars(this.host.adapter,t);if(!i||this.compares.some(o=>o.symbol===t))return;let r=this.host.state.timeframe,s=Ci[this.compares.length%Ci.length];this.compares.length===0&&this.host.chart.setCompareMode("percent"),this.host.chart.addCompareSymbol(n,G(t),i,s),this.compares=[...this.compares,{id:n,symbol:t,color:s,bars:i,timeframe:r}],this.compares.length===1&&this.holdCompareScale(!0),this.host.scheduleLegend(),this.host.refreshObjects(),this.refreshCompareDialog(),this.host.say(y(this.host.t("toast.comparing"),{symbol:G(t)}))}finally{this.comparesLoading.delete(t)}}async addCompareIndicator(t,e,n){let a=await this.fetchCompareBars(t,e);a&&(this.host.chart.setSymbolSeries(e,a),n==="scale"?this.host.chart.addIndicator("compareSymbol",{symbol:e},"bottom",{scale:"left"}):n==="pane"?this.host.chart.addIndicator("compareSymbolPane",{symbol:e}):n==="correlation"?this.host.chart.addIndicator("correlation",{symbol:e}):n==="correlationLog"?this.host.chart.addIndicator("correlationlog",{symbol:e}):this.host.chart.addIndicator("spread",{symbol:e,mode:n}))}async fetchCompareBars(t,e){for(;;){let n=this.host.state.timeframe,a=null,i=null;try{a=await rt(t).fetchHistory(e,n,this.compareDepth())}catch(r){i=r}if(this.host.destroyed)return null;if(n===this.host.state.timeframe)return a&&a.length>0?a:(i===null?this.host.say(y(this.host.t("toast.compareNoBars"),{symbol:G(e),interval:Hn(n)}),"error"):this.sayCompareFailed(e,i),null)}}sayCompareFailed(t,e){this.host.say(`${G(t)}: ${e instanceof Error?e.message:this.host.t("toast.loadFailed")}`,"error")}removeCompared(t){this.compares.some(e=>e.id===t)?this.handleRemoveCompare(t):this.host.chart.removeIndicator(t)}handleRemoveCompare(t){this.host.chart.removeCompareSymbol(t),this.compares=this.compares.filter(e=>e.id!==t),this.compares.length===0&&this.holdCompareScale(!1),this.host.scheduleLegend(),this.host.refreshObjects(),this.refreshCompareDialog()}removeHostCompare(t){this.host.chart.removeCompareSymbol(t),this.host.scheduleLegend()}isPercentCompare(t){return this.compares.some(e=>e.id===t)}compareDepth(){return Math.max(this.host.chart.getData().length,this.host.options.historyLimit??500)}holdsPercentScale(){return this.compareScaleHeld&&this.compares.length>0&&this.host.settingsState.scaleMode==="regular"&&this.host.chart.isTimeAligned()}holdCompareScale(t){t!==this.compareScaleHeld&&(this.compareScaleHeld=t,this.showHeldScale())}showHeldScale(){var t;this.host.showScaleMode(),this.host.refreshScaleSwitches(),(t=this.host.settings)==null||t.refresh(this.host.shownSettings())}async loadSymbolSeries(t){if(!this.host.adapter){this.host.say(this.host.t("toast.compareNeedsAdapter"),"error");return}let e=this.host.state.timeframe,n=(this.host.symbolLoads.get(t)??0)+1;this.host.symbolLoads.set(t,n);let a=()=>this.host.destroyed||e!==this.host.state.timeframe||this.host.symbolLoads.get(t)!==n;try{let i=await rt(this.host.adapter).fetchHistory(t,e,this.compareDepth());if(a())return;this.host.chart.setSymbolSeries(t,i)}catch(i){if(a())return;this.host.chart.setSymbolSeries(t,this.host.chart.getSymbolSeries(t)),this.sayCompareFailed(t,i)}}async refetchCompares(){var e,n;for(let a of((n=(e=this.host.chart).getRequiredSymbols)==null?void 0:n.call(e))??[])this.loadSymbolSeries(a);if(!this.host.adapter||this.compares.length===0)return;let t=this.compares.filter(a=>a.symbol===this.host.state.symbol);for(let a of t)this.handleRemoveCompare(a.id);await this.refetchPercentCompares()}async refetchPercentCompares(){if(!this.host.adapter||this.compares.length===0)return;let t=++this.compareFetchSeq,e=rt(this.host.adapter);this.compares=this.compares.map(n=>({...n,failedAt:void 0}));for(let n of this.compares){let a=this.host.state.timeframe;try{let i=await e.fetchHistory(n.symbol,a,this.compareDepth());if(this.host.destroyed||t!==this.compareFetchSeq)return;this.isPercentCompare(n.id)&&this.setCompareBars(n.id,i,a)}catch{!this.host.destroyed&&t===this.compareFetchSeq&&this.compareFailedAt(n.id,a)}}this.compareOlderPassed&&(this.compareOlderPassed=!1,this.extendPercentCompares())}async extendPercentCompares(){if(this.compareOlderBusy){this.compareOlderAgain=!0;return}this.compareOlderBusy=!0;try{do this.compareOlderAgain=!1,await this.fetchOlderCompares();while(this.compareOlderAgain&&!this.host.destroyed)}finally{this.compareOlderBusy=!1}}async fetchOlderCompares(){var a;if(!this.host.adapter||this.compares.length===0)return;let t=rt(this.host.adapter),e=this.compareFetchSeq,n=this.host.state.timeframe;for(let i of this.compares){if(i.timeframe!==n){i.failedAt!==n&&(this.compareOlderPassed=!0);continue}let r=(a=i.bars[0])==null?void 0:a.time;if(r===void 0||i.atStart)continue;let s=Vh(this.host.chart.getData(),r);if(s!==0)try{if(t.fetchHistoryBefore){let o=await t.fetchHistoryBefore(i.symbol,n,r,s);if(this.host.destroyed||e!==this.compareFetchSeq)return;this.prependCompareBars(i.id,o,n)}else{let o=this.compareDepth(),l=await t.fetchHistory(i.symbol,n,o);if(this.host.destroyed||e!==this.compareFetchSeq)return;this.deepenCompareBars(i.id,l,o,r,n)}}catch{}}}deepenCompareBars(t,e,n,a,i){this.isPercentCompare(t)&&(this.setCompareBars(t,e,i),(e.length<n||!(e[0].time<a))&&(this.compares=this.compares.map(r=>r.id===t?{...r,atStart:!0}:r)))}prependCompareBars(t,e,n){let a=this.compares.find(r=>r.id===t);if(!a)return;let i=qh(a.bars,e);i?this.setCompareBars(t,i,n):this.compares=this.compares.map(r=>r.id===t?{...r,atStart:!0}:r)}setCompareBars(t,e,n){this.host.chart.updateCompareData(t,e),this.compares=this.compares.map(a=>a.id===t?{...a,bars:e,timeframe:n,atStart:!1,failedAt:void 0}:a)}compareFailedAt(t,e){this.compares=this.compares.map(n=>n.id===t?{...n,failedAt:e}:n)}},Pd=class{constructor(t){c(this,"watchlist",null);c(this,"watchlistSparkBuffer",new Map);c(this,"hostWatchlistRefPrice",new Map);c(this,"watchlistInterval",null);c(this,"watchlistStore",null);c(this,"watchlistFromSymbols",!1);c(this,"quoteSource",null);c(this,"stopQuotes",null);c(this,"quotedKey","");c(this,"quotes",new Map);this.host=t}getWatchlists(){var t;return((t=this.watchlistStore)==null?void 0:t.getLists())??[]}getActiveWatchlist(){var t;return((t=this.watchlistStore)==null?void 0:t.getActive().id)??null}setWatchlists(t,e){var n;this.watchlistFromSymbols=!1,(n=this.watchlistStore)==null||n.replace(t,e)}setActiveWatchlist(t){var e;(e=this.watchlistStore)==null||e.setActive(t)}addToWatchlist(t,e){var n;(n=this.watchlistStore)==null||n.add(t,e)}removeFromWatchlist(t,e){var n;(n=this.watchlistStore)==null||n.removeSymbol(t,e)}setQuotes(t){let e=t.map(ma).filter(n=>n!==null);e.length>0&&this.takeQuotes(e)}getQuote(t){let e=this.quotes.get(t);return e?{...e}:null}createWatchlist(t,e){var s;let n=e.persist?Kt():null,a=new Ul({lists:e.lists,activeList:e.activeList,symbols:this.host.symbols,defaultName:this.host.t("watchlist.title"),storage:n,storageKey:e.storageKey});this.watchlistStore=a,this.watchlistFromSymbols=!e.lists&&!e.persist,this.quoteSource=e.quotes===!1?null:e.quotes??((s=this.host.options.adapter)!=null&&s.subscribeQuotes?this.host.options.adapter:null);let i=o=>this.host.t(o);this.watchlist=new Fl(t,{onSelect:o=>{this.host.setSymbol(o)},onAdd:()=>this.host.withSymbolSearch(()=>!0,o=>o.open({symbols:this.host.symbolEntries(),current:this.host.state.symbol,currentInfo:this.host.chartSymbolInfo(),onPick:l=>a.add(l),search:this.host.symbolSearchFn()})),onRemove:o=>a.removeSymbol(o),onMove:(o,l)=>a.move(o,l),onPickList:o=>a.setActive(o),onCreateList:o=>a.create(o),onRenameList:(o,l)=>a.rename(o,l),onDeleteList:o=>a.remove(o),onClose:()=>this.host.closePanelByHand("watchlist")},{close:i("common.close"),title:i("watchlist.title"),lists:i("watchlist.lists"),newList:i("watchlist.newList"),rename:i("watchlist.rename"),deleteList:i("watchlist.deleteList"),confirmDelete:i("watchlist.confirmDelete"),add:i("watchlist.add"),remove:i("watchlist.remove"),empty:i("watchlist.empty"),listName:i("watchlist.listName"),columns:{symbol:i("watchlist.columnSymbol"),price:i("watchlist.columnPrice"),move:i("watchlist.columnMove"),change:i("watchlist.columnChange")}},{sparkline:e.sparkline===!0,infoOf:o=>this.host.symbolInfoOf(o)}),this.watchlist.setActive(this.host.state.symbol),this.watchlist.setLocale(this.host.settingsState.numberLocale||void 0);let r=()=>{var o;(o=this.watchlist)==null||o.setLists(a.getLists(),a.getActive().id),this.followQuotes()};a.subscribe(()=>{var o;r(),(o=e.onChange)==null||o.call(e,a.getLists(),a.getActive().id)}),r()}followQuotes(){var n;if(!this.quoteSource||!this.watchlistStore||this.host.destroyed)return;let t=this.watchlistStore.getActive().symbols,e=[...t].sort().join("\0");if(e!==this.quotedKey&&(this.quotedKey=e,(n=this.stopQuotes)==null||n.call(this),this.stopQuotes=null,t.length!==0))try{this.stopQuotes=this.quoteSource.subscribeQuotes(t,a=>{if(this.host.destroyed||!Array.isArray(a))return;let i=a.map(ma).filter(r=>r!==null);i.length>0&&this.takeQuotes(i)})}catch{this.stopQuotes=null}}takeQuotes(t){var e;for(let n of t){let a={...this.quotes.get(n.symbol),...n};this.quotes.set(a.symbol,a);let i=this.watchlistSparkBuffer.get(a.symbol)??[];i.push(a.last),i.length>40&&i.shift(),this.watchlistSparkBuffer.set(a.symbol,i);let r=this.hostWatchlistRefPrice.get(a.symbol);(e=this.watchlist)==null||e.setEntry(a.symbol,{lastPrice:a.last,refPrice:r??(a.change===void 0?void 0:a.last-a.change),sparkline:i.slice()})}t.some(n=>n.symbol===this.host.state.symbol)&&this.host.refreshSymbolInfo()}setWatchlistEntry(t,e){var n;e.refPrice!==void 0&&this.hostWatchlistRefPrice.set(t,e.refPrice),(n=this.watchlist)==null||n.setEntry(t,e)}tickWatchlist(){if(!this.watchlist||this.quotes.has(this.host.state.symbol)||oe())return;let t=this.host.chart.getData();if(t.length===0)return;let e=t[t.length-1],n=this.hostWatchlistRefPrice.get(this.host.state.symbol);n===void 0&&this.host.sessionRefPrice===null&&(this.host.sessionRefPrice=t[0].open);let a=this.watchlistSparkBuffer.get(this.host.state.symbol)??[];a.push(e.close),a.length>40&&a.shift(),this.watchlistSparkBuffer.set(this.host.state.symbol,a),this.watchlist.setEntry(this.host.state.symbol,{lastPrice:e.close,refPrice:n??this.host.sessionRefPrice??t[0].open,sparkline:a.slice()})}},Md=class{constructor(t){c(this,"alertsPanel",null);c(this,"alertNotifier",null);this.host=t}addDrawingAlert(t){if(!this.host.featureState.alerts)return;let e=this.host.chart.getDrawings().find(a=>a.id===t),n=e?this.host.drawingToolName(e.type):"";this.host.chart.addDrawingAlert(t,{label:n})&&this.host.say(y(this.host.t("drawingSettings.alertAdded"),{name:n}))}toggleAlerts(){var t;!this.alertsPanel||!this.host.featureState.alerts||((t=this.host.dock)==null||t.toggle("alerts"))}refreshAlerts(){if(!this.alertsPanel)return;let t=this.buildAlertSources();this.alertsPanel.setSources(t),this.alertsPanel.setAlerts(this.host.chart.getAlerts().map(e=>this.alertListItem(e,t)))}alertListItem(t,e){var n;return{id:t.id,price:t.price,condition:t.condition,message:t.message,triggered:t.triggered,channel:t.channel,label:t.label,drawingId:t.drawingId,target:t.target,targetLabel:t.target?(n=e.find(a=>a.channel===t.target))==null?void 0:n.label:void 0,percent:t.percent,bars:t.bars,onBarClose:t.onBarClose,expiresAt:t.expiresAt,expired:t.expired}}alertText(t){return Mr(this.alertListItem(t,this.buildAlertSources()),this.host.t,e=>this.host.formatAlertPrice(e),!0)}buildAlertSources(){var e;let t=[{channel:"price",label:this.host.t("alerts.source.price")}];for(let n of this.host.chart.getActiveIndicators()){let a=(e=this.host.chart.getIndicatorOutput(n.instanceId))==null?void 0:e.series,i=a&&a.length>0?a[a.length-1]:null,r=i?Object.keys(i).filter(s=>typeof i[s]=="number"):[];for(let s of r){let o=r.length>1?`${n.descriptor.name} ${s}`:n.descriptor.name;t.push({channel:`${n.instanceId}:${s}`,label:o})}}return t}getAlertChannelValue(t){var s,o;let e=this.host.chart.getData();if(t==="price")return e.length>0?this.host.chart.roundPrice(e[e.length-1].close):null;let n=t.indexOf(":");if(n<0||e.length===0)return null;let a=t.slice(0,n),i=t.slice(n+1),r=(o=Gr((s=this.host.chart.getIndicatorOutput(a))==null?void 0:s.series,null))==null?void 0:o[i];return typeof r=="number"&&Number.isFinite(r)?r:null}},Dd=class{constructor(t){c(this,"accountPanel",null);c(this,"orderTicket",null);c(this,"accountFrame",0);c(this,"bracketBar",null);c(this,"depthLadder",null);this.host=t}toggleAccountPanel(t){let e=this.accountPanel;!e||t===e.isOpen()||!e.isOpen()&&!this.host.featureState.accountPanel||e.toggle()}openOrderTicket(t){var n;if(!this.host.featureState.orderTicket)return;let e=this.host.chart.getData();(n=this.orderTicket)==null||n.open({price:t,lastPrice:e.length>0?e[e.length-1].close:null,rules:this.orderRules(),symbol:this.host.state.symbol,step:a=>this.host.chart.getPriceStep(a),round:a=>this.host.chart.roundPrice(a)})}orderRules(){var e;let t=this.host.chart.getMarket();return t?{roundPrice:t.priceStep!==void 0||(((e=t.priceSteps)==null?void 0:e.length)??0)>0?n=>this.host.chart.roundPrice(n):void 0,limits:this.host.chart.getPriceLimits(),lot:t.volumeUnit,multiplier:t.contractMultiplier}:{}}refreshAccountSoon(){this.accountFrame||!this.accountPanel||(this.accountFrame=requestAnimationFrame(()=>{this.accountFrame=0,this.host.destroyed||this.refreshAccount()}))}refreshAccount(){var n;if(!this.accountPanel)return;let t=this.host.chart.getData(),e=t.length>0?t[t.length-1].close:null;this.accountPanel.update({positions:this.host.chart.getPositions(),orders:this.host.chart.getOrders(),fills:this.host.chart.getFills(),price:e,realisedPnl:this.host.chart.getRealisedPnl()}),(n=this.orderTicket)==null||n.setLastPrice(e)}placeOrderAt(t,e){let n=t.startsWith("buy")?"buy":"sell",a=t.endsWith("Stop");this.host.chart.placeOrderIntent(a?{side:n,type:"stop",price:e,stopPrice:e,quantity:1}:{side:n,type:"limit",price:e,quantity:1}),this.host.say(y(this.host.t(`order.${t}`),{price:this.host.formatAlertPrice(e)}))}toggleLadder(){var t;!this.depthLadder||!this.host.featureState.depthLadder||((t=this.host.dock)==null||t.toggle("depthLadder"))}setDepth(t){var e;this.host.chart.setDepthData(t),(e=this.depthLadder)==null||e.setData(t),t&&this.host.chart.pushDepthSnapshot(t)}startBracket(t){var e;this.host.chart.startBracket(t)&&((e=this.bracketBar)==null||e.show(t))}};function Id(t,e){let{selected:n}=t,a=n.length===1,i=new Set(n.map(l=>l.groupId)),r=i.size===1&&!i.has(null),s=[];a&&s.push({id:"settings",label:e("drawingMenu.settings"),icon:"settings"}),t.canAlert&&a&&s.push({id:"alert",label:e("drawingSettings.addAlert"),icon:"bell"}),s.length>0&&s.push("separator"),a&&s.push({id:"front",label:e("drawingMenu.front")},{id:"forward",label:e("drawingMenu.forward")},{id:"backward",label:e("drawingMenu.backward")},{id:"back",label:e("drawingMenu.back")},"separator"),n.length>1&&!r&&s.push({id:"group",label:e("drawingMenu.group"),icon:"layers"}),n.some(l=>l.groupId)&&s.push({id:"ungroup",label:e("drawingMenu.ungroup"),icon:"layers"});let o=n.every(l=>l.locked);return s.push(o?{id:"unlock",label:e("common.unlock"),icon:"unlock"}:{id:"lock",label:e("common.lock"),icon:"lock"},{id:"hide",label:e("common.hide"),icon:"eyeOff"}),a&&s.push({id:"duplicate",label:e("drawingMenu.duplicate"),icon:"plus"}),o||s.push("separator",{id:"delete",label:e("drawingMenu.delete"),icon:"trash",danger:!0}),s}var zd=class{constructor(t){c(this,"drawingMenu",null);c(this,"clearMenu",null);c(this,"chartMenu",null);c(this,"menuPane",null);this.host=t}openDrawingMenu(t,e,n){var p,w;if(!this.drawingMenu||!this.host.featureState["menu.drawing"])return;let a=new Map(this.host.chart.getDrawings().map(g=>[g.id,g])),i=this.host.chart.getSelectedDrawingIds().flatMap(g=>{var v;let b=a.get(g);return b?[{id:b.id,locked:b.locked,groupId:((v=b.group)==null?void 0:v.id)??null}]:[]});if(i.length===0)return;let r=ue(Id({selected:i,canAlert:this.host.chart.canAddDrawingAlert(t)},this.host.t),ro,this.host.featureState),s=i.map(g=>g.id),o=a.get(t),l=o?((w=(p=this.host.options).drawingMenuItems)==null?void 0:w.call(p,{id:t,type:o.type,selected:s}))??[]:[],h=me(r,l);if(h.length===0)return;let d=this.host.chartContainer.getBoundingClientRect(),u=this.host.root.getBoundingClientRect();this.drawingMenu.open(h,d.left-u.left+e,d.top-u.top+n,g=>{be(g,l)||this.runDrawingMenuAction(t,s,g)})}runDrawingMenuAction(t,e,n){var a,i,r;switch(n){case"settings":this.host.openDrawingSettings(t);return;case"alert":this.host.alerting.addDrawingAlert(t);return;case"front":case"forward":case"backward":case"back":this.host.chart.moveDrawing(t,n);break;case"group":this.host.chart.groupDrawings(e);break;case"ungroup":{let s=new Set(this.host.chart.getDrawings().filter(o=>e.includes(o.id)).map(o=>{var l;return(l=o.group)==null?void 0:l.id}));for(let o of s)o&&this.host.chart.ungroupDrawings(o);break}case"lock":case"unlock":this.host.chart.setDrawingsLocked(e,n==="lock");break;case"hide":this.host.chart.setDrawingsVisible(e,!1);break;case"duplicate":this.host.chart.duplicateDrawing(t);break;case"delete":{let s=(a=this.host.drawingSettings)==null?void 0:a.editing();s&&e.includes(s)&&((i=this.host.drawingSettings)==null||i.close(!0)),this.host.chart.removeDrawings(e);break}}(r=this.host.objectTree)!=null&&r.isOpen()&&this.host.refreshObjects()}chartMenuContext(t){let e=this.host.chart.getDrawings(),n=this.host.chart.getData(),a=this.host.settingsState,i=this.host.chart.getFeatures();return{price:t,lastPrice:n.length>0?n[n.length-1].close:null,formatPrice:r=>this.host.formatAlertPrice(r),canAlert:this.host.alerting.alertsPanel!==null,canTrade:this.host.options.trading!==!1,canOrderTicket:this.host.trading.orderTicket!==null,canDraw:!0,hasDrawings:e.length>0,drawingsHidden:e.length>0&&e.every(r=>!r.visible),canPaste:this.host.chart.canPasteDrawings(),hasIndicators:i.indicators!==!1&&this.removableIndicators().length>0,canGoToDate:!0,canExport:this.host.canExport,autoScale:this.host.chart.isAutoScale(),scaleMode:this.host.effectiveScaleMode(),canLog:i.logScale!==!1,inverted:this.host.chart.isInvertScale(),leftScale:a.leftPriceScale,labels:{values:a.indicatorValueLabels,aligned:a.alignAxisLabels,...i.barCountdown===!1?{}:{countdown:a.barCountdown}},lines:{highLow:a.highLowLines,lastPrice:this.host.chart.getStyleValue("lastPrice.visible")!==!1},timezone:{current:a.timezone,options:this.timezoneChoices()},keys:Object.fromEntries(oh.filter(r=>this.host.featureState.hotkeys&&this.host.featureState[r.feature]).map(r=>[r.action,r.keys]))}}removableIndicators(){return this.host.chart.getActiveIndicators().filter(t=>!ke.has(t.id)).map(t=>t.instanceId)}exchangeChoice(){var e;let t=this.host.chart.getExchangeTimeZone()??null;if(!(t===null&&!((e=this.host.adapter)!=null&&e.resolveSymbol)))return{label:this.host.t("settings.timezone.exchange"),zone:t}}timezoneChoices(){return nr(this.host.settingsState.timezone,Date.now(),this.host.t("settings.timezone.local"),this.exchangeChoice()).map(({value:t,label:e})=>({value:t,label:e}))}openChartMenu(t,e,n,a){var l,h;if(!this.chartMenu)return;let i=((h=(l=this.host.options).chartMenuItems)==null?void 0:h.call(l,a))??[],r=me(t,i);if(r.length===0)return;let s=this.host.chartContainer.getBoundingClientRect(),o=this.host.root.getBoundingClientRect();this.chartMenu.open(r,s.left-o.left+e,s.top-o.top+n,d=>{be(d,i)||(d.startsWith("tz:")?this.host.changeSettings({timezone:d.slice(3)}):this.runChartMenuAction(d,a))})}runChartMenuAction(t,e){var s;let{price:n}=e,a=n??NaN,i=this.host.settingsState,r=lh(t);if(r){this.host.changeSettings({scaleMode:r});return}switch(t){case"alert":this.host.chart.addAlert(a,"crossing"),this.host.say(y(this.host.t("chartMenu.alertAdded"),{price:this.host.formatAlertPrice(a)}));break;case"buyLimit":case"sellLimit":case"buyStop":case"sellStop":this.host.trading.placeOrderAt(t,a);break;case"orderTicket":this.host.trading.openOrderTicket(n);break;case"exportData":this.host.chart.exportAllData("csv",`${this.host.state.symbol}-${this.host.state.timeframe}.csv`.replace(/[^\w.-]+/g,"_"));break;case"paneLog":case"paneInvert":case"panePercent":{let o=this.menuPane;if(!o)break;let l=this.host.chart.getPaneScale(o);this.host.chart.setPaneScale(o,t==="paneLog"?{log:!l.log}:t==="paneInvert"?{invert:!l.invert}:{percent:!l.percent});break}case"horizontalLine":{let o=this.host.chart.getData();o.length>0&&this.host.chart.addDrawing({type:"horizontalLine",anchors:[{time:o[o.length-1].time,price:a}]});break}case"resetView":this.host.resetView();break;case"resetPriceScale":this.host.changeSettings({autoScale:!0});break;case"paste":this.host.chart.pasteDrawings();break;case"removeIndicators":this.host.chart.removeIndicators(this.removableIndicators());break;case"hideDrawings":this.host.chart.setDrawingsVisible(this.host.chart.getDrawings().map(o=>o.id),!1);break;case"showDrawings":this.host.chart.setDrawingsVisible(this.host.chart.getDrawings().map(o=>o.id),!0);break;case"removeDrawings":this.host.chart.removeDrawings(this.host.chart.getDrawings().map(o=>o.id));break;case"settings":this.host.openSettings(e.area==="priceAxis"?"scales":void 0);break;case"autoScale":this.host.changeSettings({autoScale:!this.host.chart.isAutoScale()});break;case"invertScale":this.host.changeSettings({invertScale:!this.host.chart.isInvertScale()});break;case"leftScale":this.host.changeSettings({leftPriceScale:!i.leftPriceScale});break;case"indicatorValueLabels":this.host.changeSettings({indicatorValueLabels:!i.indicatorValueLabels});break;case"alignAxisLabels":this.host.changeSettings({alignAxisLabels:!i.alignAxisLabels});break;case"barCountdown":this.host.changeSettings({barCountdown:!i.barCountdown});break;case"highLowLines":this.host.changeSettings({highLowLines:!i.highLowLines});break;case"lastPriceLine":this.host.changeStyle({"lastPrice.visible":this.host.chart.getStyleValue("lastPrice.visible")===!1});break;case"goToDate":this.host.toggleGoToDate();break}(s=this.host.objectTree)!=null&&s.isOpen()&&this.host.refreshObjects()}openClearMenu(t){if(P.closeAnchoredTo(t))return;let e=this.host.chart.getDrawings().filter(i=>!i.locked).length,n=this.host.chart.getActiveIndicators().length,a=[];e>0&&a.push({id:"drawings",label:this.host.t("clear.drawings"),icon:"penLine",count:e}),n>0&&a.push({id:"indicators",label:this.host.t("clear.indicators"),icon:"trendingUp",count:n}),e>0&&n>0&&a.push("separator",{id:"all",label:this.host.t("clear.all"),icon:"trash",danger:!0}),a.length!==0&&(this.clearMenu??(this.clearMenu=new P(this.host.root,this.host.t("drawing.clearAll"))),this.clearMenu.openBeside(a,t,i=>this.removeAll(i)))}removeAll(t){this.host.chart.removeAll(t),this.host.state={...this.host.state,activeTool:null},this.host.updateUI(),this.host.refreshDrawingsState(),this.host.refreshObjects()}},Bd=2,Ti=2;function Od(t,e="en-US"){return Wt(t,Math.max(Bd,Yi(t)),e)}function Nd(t,e="en-US"){return`${qt(Wt(Math.abs(t),Ti,e),t,Wt(0,Ti,e))}%`}function Fd(t,e="en-US",n=!0){return t.map(a=>({instanceId:a.id,kind:"compare",label:a.label,swatch:a.color,visible:a.visible,...n?{values:$d(a,e)}:{values:[],offChartType:!0},pane:null}))}function $d(t,e){return[...t.close===null?[]:[{text:Od(t.close,e),color:null}],...t.change===null?[]:[{text:Nd(t.change,e),color:null}]]}var Li=7,Ei=17,Rd=3;function Zr(t){return!ke.has(t.id)&&t.scale!=="left"}var Hd=class{constructor(t){c(this,"legendFrame",0);c(this,"legendMenu",null);this.host=t}scheduleLegend(){!this.host.indicatorLegend||this.legendFrame||!this.host.featureState.indicatorLegend||(this.legendFrame=requestAnimationFrame(()=>{this.legendFrame=0,this.renderLegend()}))}renderLegend(){var w,g;if(!this.host.indicatorLegend||this.host.destroyed)return;let t=this.host.chart.getData().length-1,e=this.host.chart.isTimeAligned(),n=this.host.legendHoverIndex,a=n===null?t:Math.min(Math.max(n,0),t),i=new Map;for(let b of this.host.chart.getIndicatorPanes())(b.instanceIds??[b.instanceId]).forEach((v,k)=>i.set(v,{...b.rect,row:k}));let r=this.host.settingsState.numberLocale||"en-US",s=Fd(a>=0?((g=(w=this.host.chart).getCompareValues)==null?void 0:g.call(w,n===null||!e?void 0:a))??[]:[],r,e),o=this.host.chart.getActiveIndicators().map(b=>{var B;let v=i.get(b.instanceId)??null,k=Gr((B=this.host.chart.getIndicatorOutput(b.instanceId,{drawn:!0}))==null?void 0:B.series,n),S=this.host.chart.getIndicatorStyle(b.instanceId),L=b.visible&&b.offChartType===!0,T=b.visible&&b.shown===!1&&!L,M=T||L?[]:id(b.descriptor,k,(S==null?void 0:S.colors)??[],S==null?void 0:S.plots);return{instanceId:b.instanceId,label:Ce(b,this.host.t),visible:b.visible,offInterval:T,offChartType:L,values:M.map(W=>({text:this.host.indicatorValueText(W.value,v===null&&Zr(b),r),color:W.color})),pane:v?{x:v.x+4,y:v.y+Math.min(Li+v.row*Ei,Math.max(Li,v.height-Ei)),width:v.width-8}:null}}),l=[...s,...o],h=this.host.chart.getPlotRect(),d=this.host.chart.getMaximizedPane(),u=b=>{var v;return((v=l.find(k=>k.instanceId===b))==null?void 0:v.label)??""},p=this.host.chart.getIndicatorPanes().map(b=>({instanceId:b.instanceId,x:b.rect.x+b.rect.width-4,y:b.rect.y+Rd,label:u(b.instanceId),collapsed:this.host.chart.isPaneCollapsed(b.instanceId),maximized:d===b.instanceId,canMoveUp:this.host.chart.canMovePane(b.instanceId,-1),canMoveDown:this.host.chart.canMovePane(b.instanceId,1)}));this.host.indicatorLegend.update(l,{left:h.x+4,top:this.host.chart.getLegendBottom()+1},p)}runPaneAction(t,e){e==="up"||e==="down"?this.host.chart.movePane(t,e==="up"?-1:1):e==="collapse"||e==="expand"?this.host.chart.setPaneCollapsed(t,e==="collapse"):this.host.chart.setMaximizedPane(e==="maximize"?t:null),this.scheduleLegend()}openLegendMenu(t,e){var b,v,k;let n=this.legendMenu;if(!n)return;if(n.isOpen()){n.close();return}let a=["price",...this.host.chart.getIndicatorPanes().map(S=>S.instanceId)],i=1+this.host.chart.getIndicatorPanes().findIndex(S=>S.instanceIds.includes(t)),r=a[i-1],s=a[i+1],o=S=>S!==void 0&&this.host.chart.canMoveIndicatorToPane(t,S),l=[];o(r)&&l.push({id:`move:${r}`,label:this.host.t(r==="price"?"legend.movePrice":"legend.moveUp"),icon:"arrowUp"}),o(s)&&l.push({id:`move:${s}`,label:this.host.t("legend.moveDown"),icon:"arrowDown"}),o("new")&&l.push({id:"move:new",label:this.host.t("legend.moveNew"),icon:"plus"}),r!=="price"&&o("price")&&l.push({id:"move:price",label:this.host.t("legend.movePrice"),icon:"trendingUp"});let h=[];this.host.featureState.indicatorSettings&&this.host.featureState["indicatorLegend.settings"]&&h.push({id:"settings",label:this.host.t("legend.settings"),icon:"settings"}),this.host.featureState["indicatorLegend.remove"]&&h.push({id:"remove",label:this.host.t("legend.remove"),icon:"trash",danger:!0}),l.length>0&&h.length>0&&l.push("separator"),l.push(...h);let d=((b=this.host.chart.getActiveIndicators().find(S=>S.instanceId===t))==null?void 0:b.id)??"",u=((k=(v=this.host.options).indicatorMenuItems)==null?void 0:k.call(v,{instanceId:t,indicatorId:d}))??[],p=me(l,u);if(p.length===0)return;let w=e.getBoundingClientRect(),g=this.host.root.getBoundingClientRect();n.open(p,w.left-g.left,w.bottom-g.top+2,S=>{be(S,u)||(S==="settings"?this.host.openIndicatorSettings(t):S==="remove"?this.host.handleRemoveIndicator(t):S.startsWith("move:")&&this.host.chart.moveIndicatorToPane(t,S.slice(5)),this.scheduleLegend())},e)}},jd=class{constructor(t){this.host=t}toggleCommandPalette(){var t;if((t=this.host.commandPalette)!=null&&t.isOpen()){this.host.commandPalette.close();return}this.host.cancelWaiting(this.host.commandPalettePart)||this.host.whenLoaded(this.host.commandPalettePart,()=>this.host.featureState.commandPalette,e=>{e.isOpen()||e.open(this.buildCommandItems())})}buildCommandItems(){let t=[];for(let n of this.host.indicatorPickerItems())t.push({id:n.id,label:n.name,category:"indicator",active:[...this.host.state.activeIndicators.values()].some(a=>a.id===n.id)});for(let n of ln)t.push({id:n.value,label:rr(n,this.host.t),category:"chartType",active:this.host.state.chartType===n.value});let e=Pr();for(let n of sr(ar,this.host.t))for(let a of n.tools)t.push({id:a.value,label:a.label,category:"drawing",shortcut:e[a.value]?this.host.keysShown("hotkeys.tools",e[a.value]):void 0,active:this.host.state.activeTool===a.value});for(let n of this.host.timeframes)t.push({id:n,label:Hn(n),category:"timeframe",active:this.host.state.timeframe===n});return t.push({id:"symbolSearch",label:this.host.t("hotkeys.symbolSearch"),category:"action",shortcut:this.host.keysShown("hotkeys.symbolSearch",`${hn}+P`)},{id:"compare",label:this.host.t("compare.title"),category:"action"},{id:"goToDate",label:this.host.t("hotkeys.goToDate"),category:"action",shortcut:this.host.keysShown("hotkeys.goToDate","Alt+G")},{id:"resetView",label:this.host.t("chartMenu.resetView"),category:"action",shortcut:this.host.keysShown("hotkeys.resetView","Alt+R")},{id:"invertScale",label:this.host.t("hotkeys.invertScale"),category:"action",shortcut:this.host.keysShown("hotkeys.invertScale","Alt+I")},{id:"saveLayout",label:this.host.t("hotkeys.saveLayout"),category:"action",shortcut:this.host.keysShown("hotkeys.save",`${hn}+S`)},{id:"watchlist",label:this.host.t("watchlist.title"),category:"action"},{id:"alerts",label:this.host.t("alerts.title"),category:"action"},{id:"objectTree",label:this.host.t("objects.title"),category:"action"},{id:"dataWindow",label:this.host.t("action.dataWindow"),category:"action"},{id:"symbolInfo",label:this.host.t("action.symbolInfo"),category:"action"},{id:"screenshot",label:this.host.t("action.screenshot"),category:"action"},{id:"copyImage",label:this.host.t("action.copyImage"),category:"action"},{id:"shareView",label:this.host.t("action.shareView"),category:"action"},{id:"toggleTheme",label:this.host.t("action.toggleTheme"),category:"action"},{id:"settings",label:this.host.t("action.settings"),category:"action"},{id:"autoFib",label:this.host.t("action.autoFib"),category:"action"},{id:"clearDrawings",label:this.host.t("action.clearDrawings"),category:"action"},{id:"clearIndicators",label:this.host.t("clear.indicators"),category:"action"},{id:"clearAll",label:this.host.t("clear.all"),category:"action"},{id:"hotkeys",label:this.host.t("hotkeys.title"),category:"action",shortcut:this.host.keysShown("hotkeys.help","?")}),t.filter(n=>n.category!=="action"||this.commandOn(n.id)&&this.commandThere(n.id))}commandThere(t){var e,n;return t==="watchlist"?this.host.watching.watchlist!==null:t==="compare"?this.host.adapter!==null&&((n=(e=this.host.options.chartOptions)==null?void 0:e.features)==null?void 0:n.compareSymbols)!==!1:t==="saveLayout"?this.host.layoutSession!==null:!0}commandOn(t){let e=uo(t);return e===void 0||this.host.featureState[e]}handleAction(t){if(this.commandOn(t))switch(t){case"symbolSearch":this.host.openSymbolSearch();break;case"compare":this.host.comparing.handleAddCompare();break;case"goToDate":this.host.toggleGoToDate();break;case"resetView":this.host.resetView();break;case"invertScale":this.host.changeSettings({invertScale:!this.host.settingsState.invertScale});break;case"saveLayout":this.host.saveLayout();break;case"watchlist":case"alerts":case"objectTree":this.host.openPanel(t);break;case"hotkeys":this.host.openHotkeySheet();break;case"screenshot":this.host.chart.screenshot();break;case"toggleTheme":this.host.handleToggleTheme();break;case"settings":this.host.openSettings();break;case"copyImage":this.host.copyChartImage();break;case"shareView":this.host.copyShareLink();break;case"autoFib":{let e=this.host.chart.autoFib();this.host.say(e?this.host.t("toast.autoFibAdded"):this.host.t("toast.noSwing"));break}case"dataWindow":this.host.toggleDataWindow();break;case"symbolInfo":this.host.toggleSymbolInfo();break;case"clearDrawings":this.host.menus.removeAll("drawings");break;case"clearIndicators":this.host.menus.removeAll("indicators");break;case"clearAll":this.host.menus.removeAll("all");break}}},Wd=0,Vd=class{constructor(t,e,n=D){c(this,"backdrop");c(this,"search");c(this,"listEl");c(this,"layouts",[]);c(this,"confirming",null);c(this,"returnFocus",null);c(this,"loadSeq",0);c(this,"uid",++Wd);this.callbacks=e,this.t=n,this.backdrop=document.createElement("div"),this.backdrop.className="tcw-modal-backdrop",this.backdrop.hidden=!0;let a=!1;this.backdrop.addEventListener("pointerdown",d=>{a=d.target===this.backdrop}),this.backdrop.addEventListener("click",d=>{d.target===this.backdrop&&a&&this.close(),a=!1});let i=document.createElement("div");i.className="tcw-modal tcw-layouts-dialog",i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-labelledby",`tcw-layouts-title-${this.uid}`),i.addEventListener("keydown",d=>{if(d.key!=="Escape"){Bn(d,i);return}d.stopPropagation(),this.confirming?this.setConfirming(null):this.close()});let r=document.createElement("div");r.className="tcw-modal-header";let s=document.createElement("h3");s.id=`tcw-layouts-title-${this.uid}`,s.textContent=this.t("layouts.dialogTitle");let o=document.createElement("button");o.type="button",o.className="tcw-modal-close",o.setAttribute("aria-label",this.t("common.close")),o.innerHTML=m("x",16),o.addEventListener("click",()=>this.close()),r.append(s,o);let l=document.createElement("label");l.className="tcw-ss-search tcw-layouts-search-row",l.innerHTML=m("search",16),this.search=document.createElement("input"),this.search.type="search",this.search.className="tcw-layouts-search",this.search.placeholder=this.t("layouts.search"),this.search.setAttribute("aria-label",this.t("layouts.search")),this.search.autocomplete="off",this.search.addEventListener("input",()=>this.render()),l.appendChild(this.search),this.listEl=document.createElement("div"),this.listEl.className="tcw-layouts-list",this.listEl.setAttribute("role","list");let h=document.createElement("div");h.className="tcw-layouts-body",h.appendChild(this.listEl),i.append(r,l,h),this.backdrop.appendChild(i),t.appendChild(this.backdrop)}async open(){this.isOpen()||(this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null),this.search.value="",this.confirming=null,this.backdrop.hidden=!1,this.search.focus(),await this.refresh()}async refresh(){let t=++this.loadSeq,e;try{e=await this.callbacks.list()}catch{e=[]}t===this.loadSeq&&(this.layouts=e,this.render())}close(){var t;this.backdrop.hidden||(this.backdrop.hidden=!0,this.confirming=null,(t=this.returnFocus)!=null&&t.isConnected&&this.returnFocus.focus(),this.returnFocus=null)}isOpen(){return!this.backdrop.hidden}destroy(){this.close(),this.backdrop.remove()}shown(){let t=this.search.value.trim().toLowerCase();return t?this.layouts.filter(e=>e.name.toLowerCase().includes(t)||(e.symbol??"").toLowerCase().includes(t)):this.layouts}render(){let t=this.shown();if(t.length===0){let n=document.createElement("p");n.className="tcw-account-empty",n.textContent=this.t(this.layouts.length===0?"layouts.empty":"layouts.noMatch"),this.listEl.replaceChildren(n);return}let e=this.callbacks.currentId();this.listEl.replaceChildren(...t.map(n=>this.row(n,n.id===e)))}row(t,e){let n=document.createElement("div");n.className="tcw-layouts-row",n.setAttribute("role","listitem"),n.dataset.id=t.id;let a=document.createElement("button");a.type="button",a.className="tcw-layouts-open",e&&a.setAttribute("aria-current","true");let i=document.createElement("span");i.className="tcw-layouts-name",i.textContent=t.name;let r=document.createElement("span");if(r.className="tcw-layouts-meta",r.textContent=[[t.symbol?G(t.symbol):"",t.timeframe].filter(Boolean).join(" · "),y(this.t("layouts.updated"),{time:this.callbacks.formatTime(t.updatedAt)})].filter(Boolean).join(" — "),a.append(i,r),e){let o=document.createElement("span");o.className="tcw-layouts-check",o.innerHTML=m("check",14);let l=document.createElement("span");l.className="tcw-visually-hidden",l.textContent=this.t("layouts.current"),a.prepend(o),a.appendChild(l)}a.addEventListener("click",()=>{this.callbacks.onOpen(t.id),this.close()});let s=document.createElement("div");if(s.className="tcw-account-actions",this.confirming===t.id){let o=document.createElement("button");o.type="button",o.className="tcw-layouts-confirm",o.textContent=this.t("layouts.deleteConfirm"),o.setAttribute("aria-label",y(this.t("layouts.deleteNamed"),{name:t.name})),o.addEventListener("click",()=>void this.remove(t.id));let l=this.iconButton("x",this.t("common.cancel"),()=>this.setConfirming(null));s.append(o,l)}else s.append(this.iconButton("penLine",y(this.t("layouts.renameNamed"),{name:t.name}),()=>this.callbacks.onRename(t)),this.iconButton("trash",y(this.t("layouts.deleteNamed"),{name:t.name}),()=>this.setConfirming(t.id),!0));return n.append(a,s),n}iconButton(t,e,n,a=!1){let i=document.createElement("button");return i.type="button",i.className=`tcw-tree-btn${a?" tcw-tree-del":""}`,i.setAttribute("aria-label",e),i.title=e,i.innerHTML=m(t,14),i.addEventListener("click",n),i}setConfirming(t){var a,i;let e=this.confirming;this.confirming=t,this.render();let n=t??e;n&&((i=(a=[...this.listEl.querySelectorAll(".tcw-layouts-row")].find(r=>r.dataset.id===n))==null?void 0:a.querySelector(t?".tcw-layouts-confirm":".tcw-tree-del"))==null||i.focus())}async remove(t){try{await this.callbacks.onDelete(t)}finally{this.confirming=null,await this.refresh(),this.isOpen()&&this.search.focus()}}},qd=5,Jr=class{constructor(t,e){c(this,"menu");c(this,"prompt");c(this,"dialog");c(this,"destroyed",!1);this.session=t,this.host=e;let{root:n,t:a}=e;this.menu=new P(n,a("toolbar.layouts")),this.prompt=new Pe(n,a),this.dialog=new Vd(n,{list:()=>t.list(),currentId:()=>{var i;return((i=t.current())==null?void 0:i.id)??null},onOpen:i=>void this.open(i),onRename:i=>this.promptRename(i),onDelete:async i=>{try{await t.remove(i)}catch{this.host.toast(a("layouts.deleteFailed"),"error")}},formatTime:e.formatTime},a)}async save(){if(this.prompt.isOpen())return;if(!this.session.current()){this.promptSaveAs();return}let{t,toast:e}=this.host;try{let n=await this.session.save();n&&e(y(t("layouts.saved"),{name:n.name}))}catch{e(t("layouts.saveFailed"),"error")}}async open(t){try{if(await this.session.open(t))return!0}catch{}return this.destroyed||this.host.toast(this.host.t("layouts.openFailed"),"error"),!1}promptSaveAs(){let{t,toast:e}=this.host,n=this.session.current();this.prompt.open({title:t("layouts.saveAsTitle"),value:n?y(t("layouts.copyName"),{name:n.name}):"",submitLabel:t("common.save"),onSubmit:async a=>{try{let i=await this.session.saveAs(a);e(y(t("layouts.saved"),{name:i.name}))}catch(i){throw e(t("layouts.saveFailed"),"error"),i}}})}promptRename(t=this.session.current()){if(!t)return;let{t:e,toast:n}=this.host;this.prompt.open({title:e("layouts.renameTitle"),value:t.name,submitLabel:e("layouts.renameSubmit"),onSubmit:async a=>{try{await this.session.rename(t.id,a)}catch(i){throw n(e("layouts.saveFailed"),"error"),i}this.dialog.isOpen()&&this.dialog.refresh()}})}openDialog(){return this.dialog.open()}async openMenu(t){var s,o;if(this.menu.isOpen()){this.menu.close();return}let{session:e}=this,{t:n}=this.host,a=[];try{a=(await e.list()).slice(0,qd)}catch{}if(this.destroyed)return;let i=e.current(),r=[{id:"save",label:n("layouts.save"),icon:"save",shortcut:(o=(s=this.host).saveKeys)==null?void 0:o.call(s)},{id:"saveAs",label:n("layouts.saveAs"),icon:"plus"}];i&&r.push({id:"rename",label:n("layouts.rename"),icon:"penLine"}),r.push({id:"autoSave",label:n("layouts.autoSave"),checked:e.isAutoSave()}),a.length>0&&r.push("separator",...a.map(l=>({id:`open:${l.id}`,label:l.name,checked:l.id===(i==null?void 0:i.id)}))),r.push("separator",{id:"manage",label:n("layouts.open"),icon:"folder"}),this.menu.openUnder(r,t,l=>{l==="save"?this.save():l==="saveAs"?this.promptSaveAs():l==="rename"?this.promptRename():l==="autoSave"?e.setAutoSave(!e.isAutoSave()):l==="manage"?this.openDialog():l.startsWith("open:")&&this.open(l.slice(5))})}destroy(){this.destroyed=!0,this.menu.destroy(),this.prompt.destroy(),this.dialog.destroy()}},Ud=t=>typeof t=="object"&&!!t&&!Array.isArray(t),fe=globalThis.Buffer;function Kd(t){if(fe)return fe.from(t,"utf8").toString("base64");let e=new TextEncoder().encode(t),n="";for(let a of e)n+=String.fromCharCode(a);return btoa(n)}function Gd(t){if(fe)return fe.from(t,"base64").toString("utf8");let e=atob(t),n=new Uint8Array(e.length);for(let a=0;a<e.length;a++)n[a]=e.charCodeAt(a);return new TextDecoder().decode(n)}function _d(t){return t.replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Zd(t){let e=t.replace(/-/g,"+").replace(/_/g,"/");return e+(e.length%4==0?"":"=".repeat(4-e.length%4))}function Jd(t){return _d(Kd(JSON.stringify(t)))}function Xd(t){if(!t)return null;try{let e=Gd(Zd(t)),n=JSON.parse(e);return!n||n.v!==1||typeof n.symbol!="string"?null:{v:1,symbol:n.symbol,timeframe:n.timeframe,chartType:n.chartType,scaleMode:qr.find(a=>a===n.scaleMode)??"regular",indicators:Array.isArray(n.indicators)?n.indicators:[],drawings:Array.isArray(n.drawings)?n.drawings:[],...Ud(n.settings)?{settings:J(n.settings,Gn)}:{}}}catch{return null}}var Xr="tcw";function Qd(t){let e=t.startsWith("#")?t.slice(1):t;for(let n of e.split("&")){let a=n.indexOf("=");if(!(a<=0||n.slice(0,a)!==Xr))try{return decodeURIComponent(n.slice(a+1))}catch{return null}}return null}function Yd(t,e){let[n]=t.split("#");return`${n}#${Xr}=${e}`}var tu=["legendVisible","volumeVisible","barCountdown","indicatorValueLabels","alignAxisLabels"],eu=class{constructor(t){c(this,"layoutSession",null);c(this,"layoutsUI",null);c(this,"layoutKeyPrefix",null);c(this,"layoutDebounceMs",1500);c(this,"activeLayoutKey",null);this.host=t}restoreSharedView(){if(!this.host.options.shareUrl||typeof location>"u")return;let t=Qd(location.hash);t&&this.importState(t)}exportState(){let t=this.host.chart.getActiveIndicators().map(a=>({id:a.id,params:a.params})),e=this.host.getSettings(),n=Vc(e,{...Ut,...Object.fromEntries(tu.map(a=>[a,this.host.settingsDefaults[a]]))});return Jd({v:1,symbol:this.host.state.symbol,timeframe:this.host.state.timeframe,chartType:this.host.state.chartType,scaleMode:e.scaleMode,indicators:t,drawings:this.host.chart.getDrawings(),...Object.keys(n).length>0?{settings:n}:{}})}async importState(t){let e=Xd(t);if(!e)return!1;e.symbol&&e.symbol!==this.host.state.symbol&&await this.host.setSymbol(e.symbol),e.timeframe&&e.timeframe!==this.host.state.timeframe&&await this.host.setTimeframe(e.timeframe),e.chartType&&this.host.applyChartType(e.chartType);let{chartTypeOptions:n,...a}=this.host.allowedSettings({scaleMode:e.scaleMode,...J(e.settings,Gn)}),i=this.host.overViewerTypeOptions(e.chartType,n);return this.host.showLinkSettings(i?{...a,chartTypeOptions:i}:a),this.host.chart.applyIndicatorSetup(e.indicators.map((r,s)=>({id:r.id,instanceId:`shared_${s}`,params:r.params}))),this.host.chart.setDrawings(e.drawings),this.host.updateUI(),!0}async copyShareLink(){let t=Yd(typeof location<"u"?location.href:"",this.exportState());try{await navigator.clipboard.writeText(t),this.host.say(this.host.t("toast.linkCopied"))}catch{this.host.say(this.host.t("toast.copyFailed"),"error")}}getLayoutSession(){return this.layoutSession}captureLayout(){let t=this.host.getSettings(),e=this.host.chart.saveState(),n=e?Cn(e):null,a=n&&typeof n=="object"?Sn(n):null;return{v:1,symbol:this.host.state.symbol,timeframe:this.host.chosenTimeframe??this.host.state.timeframe,scaleMode:t.scaleMode,invertScale:t.invertScale,chart:a,settings:Wc(t,yn)}}async restoreLayout(t){var n;if(t.symbol!==this.host.state.symbol&&await this.host.setSymbol(t.symbol),t.timeframe!==this.host.state.timeframe&&await this.host.setTimeframe(t.timeframe),this.host.destroyed)return;if(t.chart){this.host.chart.loadState(JSON.stringify(Sn(t.chart)));let a=t.chart.chartType;typeof a=="string"&&(this.host.state={...this.host.state,chartType:a})}let e=this.host.allowedSettings({scaleMode:t.scaleMode,invertScale:t.invertScale,...J(t.settings,yn)});this.host.claimSettings(Object.keys(e)),this.host.applySettings(e),this.host.syncIndicatorsFromChart(),this.host.updateUI(),(n=this.host.settings)==null||n.refresh(this.host.shownSettings(),this.host.state.chartType)}getLayoutContent(){return JSON.stringify(this.captureLayout())}async applyLayoutContent(t){let e=Xn(Cn(t));return e?(await this.restoreLayout(e),!0):!1}setupLayouts(t){let e=new Pn(t.storage??Mn(),{capture:()=>({content:this.getLayoutContent(),symbol:this.host.state.symbol,timeframe:this.host.chosenTimeframe??this.host.state.timeframe}),apply:async n=>{if(!await this.applyLayoutContent(n.content))throw Error("Not a widget layout")}},{autoSave:t.autoSave,debounceMs:t.debounceMs,onChange:()=>{var n,a;return(a=this.host.toolbar)==null?void 0:a.setLayout(((n=e.current())==null?void 0:n.name)??null,e.isDirty())},onError:()=>this.host.say(this.host.t("layouts.saveFailed"),"error")});this.layoutSession=e,this.layoutsUI=new Jr(e,{root:this.host.root,t:this.host.t,saveKeys:()=>this.host.keysShown("hotkeys.save",`${hn}+S`),toast:(n,a)=>this.host.say(n,a),formatTime:n=>{let{date:a,time:i}=j(n,this.host.displayTimezone());return`${a} ${i}`}}),this.host.chart.on("stateChange",()=>e.changed()),t.openLast&&e.list().then(([n])=>n&&!this.host.destroyed?this.openLayout(n.id):void 0,()=>{})}async saveLayout(){var t;await((t=this.layoutsUI)==null?void 0:t.save())}async openLayout(t){var e;return await((e=this.layoutsUI)==null?void 0:e.open(t))??!1}clearSavedLayout(t){if(!this.layoutKeyPrefix)return;let e=t??this.host.state.symbol;try{localStorage.removeItem(this.layoutKeyPrefix+e)}catch{}}applySymbolLayout(t){if(!this.layoutKeyPrefix)return;let e=this.layoutKeyPrefix+t;this.activeLayoutKey=e;try{this.host.chart.loadStateFromStorage(e)&&this.host.syncIndicatorsFromChart()}catch{}this.host.chart.setAutoSave(e,this.layoutDebounceMs)}flushActiveLayout(){if(this.activeLayoutKey){try{this.host.chart.saveState(this.activeLayoutKey)}catch{}this.host.chart.disableAutoSave(),this.activeLayoutKey=null}}},nu={alerts:"alerts",objectTree:"objectTree",dataWindow:"dataWindow",symbolInfo:"symbolInfo",depthLadder:"depthLadder"},au={watchlist:"watchlist",alerts:"alerts",objectTree:"objects",symbolInfo:"symbolInfo",depthLadder:"trade"},iu=class{constructor(t){c(this,"dataWindowFrame",0);c(this,"dock",null);c(this,"dockNarrow",null);c(this,"dockObserver",null);this.host=t}scheduleDataWindow(){var t;this.dataWindowFrame||!((t=this.host.dataWindow)!=null&&t.isOpen())||(this.dataWindowFrame=requestAnimationFrame(()=>{var e;this.dataWindowFrame=0,(e=this.host.dataWindow)!=null&&e.isOpen()&&this.host.dataWindow.render(this.buildDataWindowModel())}))}openPanel(t){return!this.hasPanel(t)||!this.dock?!1:(this.dock.open(t),this.dock.current()===t)}hasPanel(t){return t==="watchlist"?this.host.watching.watchlist!==null:t==="depthLadder"&&this.host.trading.depthLadder===null?!1:this.host.featureState[nu[t]]}closePanel(){var t;(t=this.dock)==null||t.close()}getOpenPanel(){var t;return((t=this.dock)==null?void 0:t.current())??null}hoveredBar(){let t=this.host.lastHoverIndex;if(t===null||t<0)return null;if(!this.host.chart.isTimeAligned()){let n=this.host.lastHoverBar;return n?{bar:n,prevClose:this.host.lastHoverPrevClose??n.open}:null}let e=this.host.chart.getData();return t>=e.length?null:{bar:e[t],prevClose:t>0?e[t-1].close:e[t].open}}buildDataWindowModel(){let t=this.host.lastHoverIndex,e=this.hoveredBar();if(t===null||!e)return{ohlc:null,change:0,changePct:0,indicators:[]};let{bar:n,prevClose:a}=e,i=n.close-a,r=a===0?0:i/a*100,s=new Set(this.host.chart.getIndicatorPanes().flatMap(h=>h.instanceIds??[h.instanceId])),o=this.host.settingsState.numberLocale||"en-US",l=this.host.chart.getActiveIndicators().map(h=>{var g,b,v;let d=((b=(g=this.host.chart.getIndicatorOutput(h.instanceId,{drawn:!0}))==null?void 0:g.series)==null?void 0:b[t])??null,u=!s.has(h.instanceId)&&Zr(h),p=((v=h.descriptor.plots)==null?void 0:v.map(k=>[k.key,k.title]))??Object.keys(d??{}).map(k=>[k,k]),w=d?p.filter(([k])=>typeof d[k]=="number"&&Number.isFinite(d[k])).map(([k,S])=>{let L=d[k];return{key:S,value:L,text:this.host.indicatorValueText(L,u,o)}}):[];return{name:h.descriptor.name,values:w}}).filter(h=>h.values.length>0);return{ohlc:{open:n.open,high:n.high,low:n.low,close:n.close,volume:n.volume},change:i,changeText:this.host.formatAlertPrice(i,n.close),changePct:r,indicators:l}}toggleDataWindow(){var t;!this.host.dataWindow||!this.host.featureState.dataWindow||((t=this.dock)==null||t.toggle("dataWindow"))}toggleWatchlist(){var t;this.host.watching.watchlist&&((t=this.dock)==null||t.toggle("watchlist"))}toggleObjects(){var t;!this.host.objectTree||!this.host.featureState.objectTree||((t=this.dock)==null||t.toggle("objectTree"))}setupDock(){let t=this.dock;if(!t)return;if(this.host.watching.watchlist){let s=this.host.watching.watchlist;t.addPage({id:"watchlist",label:this.host.t("watchlist.title"),icon:"list",element:s.element,parts:["dock.watchlist"],onShow:()=>{s.redraw(),this.host.markOpen("watchlist",!0)},onHide:()=>this.host.markOpen("watchlist",!1)})}let e=this.host.alerting.alertsPanel;e&&t.addPage({id:"alerts",label:this.host.t("alerts.title"),icon:"bell",element:e.element,parts:["dock.alerts","alerts"],onShow:()=>{e.openPanel(),this.host.alerting.refreshAlerts(),this.host.markOpen("alerts",!0)},onHide:()=>{e.close(),this.host.markOpen("alerts",!1)}});let n=this.host.objectTree;n&&t.addPage({id:"objectTree",label:this.host.t("objects.title"),icon:"layers",element:n.element,parts:["dock.objectTree","objectTree"],onShow:()=>{n.openPanel(),this.refreshObjects(),this.host.markOpen("objects",!0)},onHide:()=>{n.close(),this.host.markOpen("objects",!1)}});let a=this.host.dataWindow;a&&t.addPage({id:"dataWindow",label:this.host.t("dataWindow.title"),icon:"table",element:a.element,parts:["dock.dataWindow","dataWindow"],onShow:()=>{a.openPanel(),a.render(this.buildDataWindowModel())},onHide:()=>a.close()});let i=this.host.symbolInfoPanel;i&&t.addPage({id:"symbolInfo",label:this.host.t("symbolInfo.title"),icon:"info",element:i.element,parts:["dock.symbolInfo","symbolInfo"],onShow:()=>i.open(),onHide:()=>i.close()});let r=this.host.trading.depthLadder;r&&t.addPage({id:"depthLadder",label:this.host.t("ladder.title"),icon:"ladder",element:r.element,parts:["dock.depthLadder","depthLadder"],onShow:()=>r.openPanel(),onHide:()=>r.close()}),this.syncRail(),this.fitDockToWidth(),typeof ResizeObserver<"u"&&(this.dockObserver=new ResizeObserver(()=>this.fitDockToWidth()),this.dockObserver.observe(this.host.root))}fitDockToWidth(){let t=this.dock,e=this.host.root.clientWidth;if(!t||e===0)return;let n=e<641,a=this.dockNarrow;this.dockNarrow=n,n&&a!==!0&&t.close()}railShown(){return this.host.featureState.dock&&!this.host.root.hasAttribute("data-tcw-narrow")}syncRail(){var e,n,a,i,r;(e=this.dock)==null||e.syncRail();let t=this.railShown();(n=this.host.toolbar)==null||n.setRailed("watchlist",t&&this.host.featureState["dock.watchlist"]),(a=this.host.toolbar)==null||a.setRailed("alerts",t&&this.host.featureState["dock.alerts"]),(i=this.host.toolbar)==null||i.setRailed("objects",t&&this.host.featureState["dock.objectTree"]),(r=this.host.toolbar)==null||r.fit()}panelFocusTarget(t){let e=au[t],n=e?this.host.root.querySelector(`.tcw-toolbar [data-role="${e}"]`):null,a=this.host.root.hasAttribute("data-tcw-narrow");return n&&!n.hidden&&!(a&&n.classList.contains("tcw-toolbar-overflow"))?n:this.host.root.querySelector(".tcw-toolbar-more")??this.host.chartContainer}closePanelByHand(t){var e;(e=this.dock)==null||e.closePage(t)}refreshObjects(){if(this.host.refreshDrawingsState(),!this.host.objectTree)return;let t=this.host.chart.getActiveIndicators().map(a=>({instanceId:a.instanceId,name:Ce(a,this.host.t),title:a.descriptor.name,visible:a.visible})),e=this.host.chart.getDrawings().map(a=>({id:a.id,label:a.name||Dc(a.type,this.host.t),visible:a.visible,offInterval:a.visible&&!this.host.chart.isDrawingShown(a.id),locked:a.locked,group:a.group})),n=this.host.comparing.comparedNow().map(a=>({id:a.id,label:G(a.symbol),color:a.color,way:a.way}));this.host.objectTree.setObjects(t,e,n)}},ru=new Set(["timezone","numberLocale","chartTypeOptions","logScale","autoScale"]),Ai=80,su=t=>typeof t=="object"&&!!t&&!Array.isArray(t);function Pi(t){return J(t,ru)}function Mi(t){let{overrides:e}=zs(t);return Object.fromEntries(Object.entries(e).filter(([n,a])=>a!==null&&et.includes(n)))}function ou(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}var lu=class{constructor(t="tcw:chart-templates",e=ou()){this.key=t,this.storage=e}list(){var n;let t;try{t=JSON.parse(((n=this.storage)==null?void 0:n.getItem(this.key))??"[]")}catch{return[]}if(!Array.isArray(t))return[];let e=[];for(let a of t)!su(a)||typeof a.name!="string"||!a.name.trim()||e.push({name:a.name.slice(0,Ai).trim(),settings:Pi(a.settings),style:Mi(a.style)});return e.sort((a,i)=>a.name.localeCompare(i.name))}get(t){return this.list().find(e=>e.name===t)??null}save(t,e,n){let a=t.replace(/\s+/g," ").slice(0,Ai).trim();if(!a||!this.storage)return!1;let i=[...this.list().filter(r=>r.name!==a),{name:a,settings:Pi(e),style:Mi(n)}];try{return this.storage.setItem(this.key,JSON.stringify(i)),!0}catch{return!1}}remove(t){var e;try{(e=this.storage)==null||e.setItem(this.key,JSON.stringify(this.list().filter(n=>n.name!==t)))}catch{}}},cu=new Set([...Kn,"autoScale"]),hu=class{constructor(t){c(this,"chartTemplates",new lu);c(this,"chartTemplatePrompt",null);c(this,"settingsEdit",null);c(this,"state",gn(Ut));c(this,"dialogChanging",0);c(this,"settingsDefaults");c(this,"settingsStore",null);c(this,"settingsPublished",null);c(this,"linkSettings",null);c(this,"settingsListeners",new Set);c(this,"settingsLocked",new Set);this.host=t}get settingsState(){return this.state.peek()}set settingsState(t){this.state.set(t)}followCrosshairCursor(){return this.state.get().crosshairCursor}refreshScaleSwitches(){var t;(t=this.host.statusBar)==null||t.setScale({mode:this.host.chart.getScaleMode(),auto:this.host.chart.isAutoScale()})}toggleScaleMode(t){this.changeSettings({scaleMode:this.host.chart.getScaleMode()===t?"regular":t})}showLinkSettings(t){let e=this.getSettings(),n=Object.keys(t),a=this.linkSettings,i={...Object.fromEntries(n.map(r=>[r,e[r]])),...a==null?void 0:a.own};this.applySettings(t,!1),this.linkSettings={shown:{...a==null?void 0:a.shown,...t},own:i},this.markSettingsTold()}ownSettings(t){let e=this.linkSettings;if(!e)return t;let n=Object.keys(e.shown).filter(a=>JSON.stringify(t[a])===JSON.stringify(e.shown[a]));return{...t,...Object.fromEntries(n.map(a=>[a,e.own[a]]))}}claimSettings(t){var r;let e=this.linkSettings;if(!e)return;let n=new Set(t),a=s=>Object.fromEntries(Object.entries(s).filter(([o])=>!n.has(o))),i=a(e.shown);Object.keys(i).length!==Object.keys(e.shown).length&&(this.linkSettings=Object.keys(i).length>0?{shown:i,own:a(e.own)}:null,this.settingsPublished!==null&&!this.host.destroyed&&((r=this.settingsStore)==null||r.save(this.ownSettings(this.getSettings()),this.settingsDefaults)))}effectiveScaleMode(){return this.host.comparing.holdsPercentScale()?"percentage":this.settingsState.scaleMode}userScaleMode(){return this.host.comparing.holdsPercentScale()?this.settingsState.scaleMode:this.host.chart.getScaleMode()}shownSettings(){return{...this.settingsState,scaleMode:this.effectiveScaleMode()}}showScaleMode(){let t=this.effectiveScaleMode();this.host.chart.getScaleMode()!==t&&this.host.chart.setScaleMode(t)}openSettings(t){this.host.whenLoaded(this.host.settingsPart,()=>this.host.featureState.settings,e=>this.showSettings(e,t))}showSettings(t,e){t.isOpen()||(this.syncSettingsFromChart(),this.markSettingsTold(),this.settingsEdit={settings:{...this.settingsState},style:this.settingsStyle(),keys:new Set,styleKeys:new Set,held:this.host.comparing.compareScaleHeld},t.open(this.shownSettings(),this.host.state.chartType,e))}endSettingsEdit(t){let e=this.settingsEdit;if(this.settingsEdit=null,!e)return;let n=[...e.keys],a=u=>Object.fromEntries(n.map(p=>[p,u[p]])),i=[...e.styleKeys],r=a(e.settings),s=i.length>0?{theme:e.style.theme,overrides:Object.fromEntries(i.map(u=>[u,e.style.overrides[u]??null]))}:null,o=e.keys.has("scaleMode"),l=this.host.comparing.compareScaleHeld;if(!t){this.restoreSettings(r,s,o?e.held:void 0);return}let h=a(this.getSettings()),d=i.length>0?this.settingsStyle(i):null;(JSON.stringify([r,s])!==JSON.stringify([h,d])||o&&e.held!==l)&&this.host.chart.recordUndo({undo:()=>this.restoreSettings(r,s,o?e.held:void 0),redo:()=>this.restoreSettings(h,d,o?l:void 0)}),this.claimSettings(n),this.publishSettings()}touchSettings(t,e=[]){if(!this.settingsEdit){this.claimSettings(t);return}for(let n of t)this.settingsEdit.keys.add(n);for(let n of e)this.settingsEdit.styleKeys.add(n)}applyChartTemplate(t){var a;let e=this.chartTemplates.get(t);if(!e)return;let n=this.allowedSettings(e.settings);this.touchSettings(Object.keys(n),et),this.applySettings(n),this.host.chart.resetOverrides([...et],{layer:"user"}),this.host.chart.applyOverrides(e.style,{layer:"user"}),(a=this.host.settings)==null||a.refresh(this.shownSettings()),this.host.say(y(this.host.t("templates.applied"),{name:t}))}promptSaveChartTemplate(){this.chartTemplatePrompt??(this.chartTemplatePrompt=new Pe(this.host.overlayHost(),this.host.t)),this.chartTemplatePrompt.open({title:this.host.t("settings.saveTemplateTitle"),submitLabel:this.host.t("common.save"),placeholder:this.host.t("settings.templatePlaceholder"),onSubmit:t=>{if(!this.chartTemplates.save(t,this.settingsState,this.settingsStyle().overrides))throw this.host.say(this.host.t("templates.saveFailed"),"error"),Error("The template could not be saved");this.host.say(y(this.host.t("templates.saved"),{name:t}))}})}getSettings(){return this.syncSettingsFromChart(),JSON.parse(JSON.stringify(this.settingsState))}setSettings(t){let e=this.allowedSettings(this.withoutEarlyFreeze(J(t)));this.claimSettings(Object.keys(e)),this.applySettings(e)}withoutEarlyFreeze(t){return t.autoScale!==!1||this.host.chart.getData().length>0?t:Object.fromEntries(Object.entries(t).filter(([e])=>e!=="autoScale"))}onSettingsChange(t){return this.settingsListeners.add(t),()=>{this.settingsListeners.delete(t)}}syncSettingsFromChart(){var o,l,h,d,u,p,w,g,b,v,k,S,L,T,M,B,W,vt,yt,kt,xt,St,Ct,Tt,Lt,Et,At,Pt;let t=this.host.chart,e=(o=t.getTimeZone)==null?void 0:o.call(t),n=(l=t.getMarketProfileConfig)==null?void 0:l.call(t),a=(h=t.getPivotMarkersConfig)==null?void 0:h.call(t),i=this.allowedSettings(J({gridVisible:(d=t.isGridVisible)==null?void 0:d.call(t),volumeVisible:(u=t.isVolumeVisible)==null?void 0:u.call(t),legendVisible:(p=t.isLegendVisible)==null?void 0:p.call(t),barCountdown:(w=t.isBarCountdownVisible)==null?void 0:w.call(t),indicatorValueLabels:(g=t.isIndicatorValueLabelsVisible)==null?void 0:g.call(t),alignAxisLabels:(b=t.isAxisLabelsAligned)==null?void 0:b.call(t),leftPriceScale:(v=t.isLeftPriceScaleVisible)==null?void 0:v.call(t),volumeProfileVisible:(k=t.isVolumeProfileVisible)==null?void 0:k.call(t),marketProfileVisible:(S=t.isMarketProfileVisible)==null?void 0:S.call(t),marketProfileSplit:n==null?void 0:n.splitBySession,marketProfileLetters:n==null?void 0:n.letters,marketProfileBuckets:n==null?void 0:n.buckets,marketProfileOpacity:n==null?void 0:n.opacity,depthHeatmapVisible:(L=t.isDepthHeatmapVisible)==null?void 0:L.call(t),depthHeatmapOpacity:(M=(T=t.getDepthHeatmapConfig)==null?void 0:T.call(t))==null?void 0:M.opacity,pivotMarkersVisible:(B=t.isPivotMarkersVisible)==null?void 0:B.call(t),pivotStrength:a==null?void 0:a.left,pivotStructureLabels:a==null?void 0:a.structureLabels,sessionShadingVisible:(W=t.isSessionShadingVisible)==null?void 0:W.call(t),periodLevelsVisible:(vt=t.isPeriodLevelsVisible)==null?void 0:vt.call(t),periodLevelsPeriod:(yt=t.getPeriodLevelsPeriod)==null?void 0:yt.call(t),crosshairMode:(kt=t.getCrosshairMode)==null?void 0:kt.call(t),crosshairCursor:(xt=t.getCrosshairCursor)==null?void 0:xt.call(t),scaleMode:this.userScaleMode(),autoScale:(St=t.isAutoScale)==null?void 0:St.call(t),invertScale:(Ct=t.isInvertScale)==null?void 0:Ct.call(t),timezone:e===void 0?void 0:er(e),numberLocale:(Tt=t.getNumberLocale)==null?void 0:Tt.call(t),highLowLines:(Lt=t.isHighLowLinesVisible)==null?void 0:Lt.call(t),extendedHours:(Et=t.isExtendedHoursVisible)==null?void 0:Et.call(t),mainSeriesVisible:(At=t.isMainSeriesVisible)==null?void 0:At.call(t),chartTypeOptions:(Pt=t.getChartTypeOptions)==null?void 0:Pt.call(t)})),r=i.scaleMode?{logScale:i.scaleMode==="logarithmic"}:{},s=i.chartTypeOptions?{chartTypeOptions:Nr(i.chartTypeOptions)}:{};this.settingsState={...this.settingsState,...i,...r,...s}}allowedSettings(t){let e=this.settingsLocked,n=(a,i)=>a==="scaleMode"?i==="logarithmic"&&e.has("logScale"):i===!0&&e.has(a);return Object.fromEntries(Object.entries(t).filter(([a,i])=>i!==void 0&&!n(a,i)))}restoreKeptSettings(){var e;let t=this.allowedSettings(((e=this.settingsStore)==null?void 0:e.load())??{});Object.keys(t).length>0&&this.applySettings(t),this.settingsPublished=JSON.stringify(this.getSettings())}markSettingsTold(){this.settingsPublished!==null&&(this.settingsPublished=JSON.stringify(this.getSettings()))}publishSettings(){var n;if(this.settingsPublished===null||this.host.destroyed)return;let t=this.getSettings(),e=JSON.stringify(t);if(e!==this.settingsPublished){this.settingsPublished=e,(n=this.settingsStore)==null||n.save(this.ownSettings(t),this.settingsDefaults);for(let a of[...this.settingsListeners])try{a(JSON.parse(e))}catch(i){console.error("[TradeCanvas] An onSettingsChange listener threw:",i)}}}followSettings(){return se(()=>{var t;this.state.get(),!(this.dialogChanging>0)&&((t=this.host.settings)==null||t.follow(this.shownSettings()))})}changeFromDialog(t){this.dialogChanging++;try{this.changeSettings(t)}finally{this.dialogChanging--}}applySettings(t,e=!0){Vn(()=>this.applySettingsNow(t,e))}applySettingsNow(t,e){var n,a;this.settingsState={...this.settingsState,...t},Object.keys(t).some(i=>!cu.has(i))&&((n=this.host.layouts.layoutSession)==null||n.changed()),this.host.legend.scheduleLegend(),t.gridVisible!==void 0&&this.host.chart.setGridVisible(t.gridVisible),t.volumeVisible!==void 0&&this.host.chart.setVolumeVisible(t.volumeVisible),t.volumeProfileVisible!==void 0&&this.host.chart.setVolumeProfileVisible(t.volumeProfileVisible),t.marketProfileVisible!==void 0&&this.host.chart.setMarketProfileVisible(t.marketProfileVisible),t.marketProfileSplit!==void 0&&this.host.chart.setMarketProfileConfig({splitBySession:t.marketProfileSplit}),t.marketProfileLetters!==void 0&&this.host.chart.setMarketProfileConfig({letters:t.marketProfileLetters}),t.marketProfileBuckets!==void 0&&this.host.chart.setMarketProfileConfig({buckets:t.marketProfileBuckets}),t.marketProfileOpacity!==void 0&&this.host.chart.setMarketProfileConfig({opacity:t.marketProfileOpacity}),t.depthHeatmapVisible!==void 0&&this.host.chart.setDepthHeatmapVisible(t.depthHeatmapVisible),t.depthHeatmapOpacity!==void 0&&this.host.chart.setDepthHeatmapConfig({opacity:t.depthHeatmapOpacity}),t.sessionShadingVisible!==void 0&&this.host.chart.setSessionShadingVisible(t.sessionShadingVisible),t.pivotMarkersVisible!==void 0&&this.host.chart.setPivotMarkersVisible(t.pivotMarkersVisible),t.pivotStrength!==void 0&&this.host.chart.setPivotMarkersConfig({left:t.pivotStrength,right:t.pivotStrength}),t.pivotStructureLabels!==void 0&&this.host.chart.setPivotMarkersConfig({structureLabels:t.pivotStructureLabels}),t.periodLevelsVisible!==void 0&&this.host.chart.setPeriodLevelsVisible(t.periodLevelsVisible),t.periodLevelsPeriod!==void 0&&this.host.chart.setPeriodLevelsPeriod(t.periodLevelsPeriod),t.legendVisible!==void 0&&this.host.chart.setLegend({visible:t.legendVisible}),t.barCountdown!==void 0&&this.host.chart.setBarCountdownVisible(t.barCountdown),t.indicatorValueLabels!==void 0&&this.host.chart.setIndicatorValueLabelsVisible(t.indicatorValueLabels),t.alignAxisLabels!==void 0&&this.host.chart.setAxisLabelsAligned(t.alignAxisLabels),t.crosshairMode!==void 0&&this.host.chart.setCrosshairMode(t.crosshairMode),t.crosshairCursor!==void 0&&this.host.chart.setCrosshairCursor(t.crosshairCursor),t.autoScale!==void 0&&this.host.chart.setAutoScale(t.autoScale),t.invertScale!==void 0&&this.host.chart.setInvertScale(t.invertScale),t.leftPriceScale!==void 0&&(this.host.chart.setLeftPriceScaleVisible(t.leftPriceScale),this.host.placeDrawingButton()),(t.scaleMode!==void 0||t.autoScale!==void 0)&&queueMicrotask(()=>this.refreshScaleSwitches()),t.timezone!==void 0&&queueMicrotask(()=>{var i;return(i=this.host.statusBar)==null?void 0:i.tick()}),t.scaleMode===void 0?t.logScale!==void 0&&(this.settingsState={...this.settingsState,scaleMode:t.logScale?"logarithmic":"regular"},this.showScaleMode()):(this.settingsState={...this.settingsState,logScale:t.scaleMode==="logarithmic"},this.showScaleMode()),t.numberLocale!==void 0&&(this.host.chart.setNumberLocale(t.numberLocale),(a=this.host.watching.watchlist)==null||a.setLocale(t.numberLocale||void 0)),t.timezone!==void 0&&this.host.chart.setTimeZone(xe(t.timezone)),t.highLowLines!==void 0&&this.host.chart.setHighLowLines(t.highLowLines),t.extendedHours!==void 0&&this.host.chart.setExtendedHours(t.extendedHours),t.mainSeriesVisible!==void 0&&this.host.chart.setMainSeriesVisible(t.mainSeriesVisible),t.chartTypeOptions!==void 0&&this.host.chart.setChartTypeOptions({...Nc(),...t.chartTypeOptions}),e&&!this.settingsEdit&&this.publishSettings()}resetSettings(){var r;let t={...this.settingsState},e=this.settingsStyle(),n={...this.settingsDefaults};this.touchSettings(Object.keys(n),et),this.applySettings(n),this.host.chart.resetOverrides([...et],{layer:"user"});let a={...this.settingsState},i=this.settingsStyle();(r=this.host.settings)==null||r.refresh(this.shownSettings()),!(this.settingsEdit||JSON.stringify([t,e])===JSON.stringify([a,i]))&&this.host.chart.recordUndo({undo:()=>this.restoreSettings(t,e),redo:()=>this.restoreSettings(a,i)})}changeStyle(t){let e=Object.keys(t);this.touchSettings([],e);let n=this.settingsStyle(e);this.host.chart.applyOverrides(t,{layer:"user"});let a=this.settingsStyle(e);this.settingsEdit||JSON.stringify(n)===JSON.stringify(a)||this.host.chart.recordUndo({subject:`style:${Object.keys(t).sort().join(",")}`,undo:()=>this.restoreSettings({},n),redo:()=>this.restoreSettings({},a)})}changeSettings(t){let e=Object.keys(t);if(e.includes("scaleMode")||e.includes("logScale"))for(let o of["scaleMode","logScale"])e.includes(o)||e.push(o);let n=()=>Object.fromEntries(e.map(o=>[o,this.settingsState[o]]));this.touchSettings(e);let a=n(),i=e.includes("scaleMode"),r=this.host.comparing.compareScaleHeld;i&&(this.host.comparing.compareScaleHeld=!1),this.applySettings(t);let s=n();this.settingsEdit||JSON.stringify(a)===JSON.stringify(s)&&r===this.host.comparing.compareScaleHeld||this.host.chart.recordUndo({subject:`settings:${Object.keys(t).sort().join(",")}`,undo:()=>this.restoreSettings(a,null,i?r:void 0),redo:()=>this.restoreSettings(s,null,i?!1:void 0)})}settingsStyle(t=et){var a,i,r;let e=((i=(a=this.host.chart).getOverrides)==null?void 0:i.call(a,{layer:"user"}))??{},n=Object.fromEntries(t.map(s=>{let o=e[s];return[s,typeof o=="string"||typeof o=="boolean"||typeof o=="number"?o:null]}));return{theme:((r=this.host.chart.getTheme())==null?void 0:r.name)??"",overrides:n}}restoreSettings(t,e=null,n){var a,i;n!==void 0&&(this.host.comparing.compareScaleHeld=n&&this.host.comparing.compares.length>0),this.applySettings(t),e&&e.theme===(((a=this.host.chart.getTheme())==null?void 0:a.name)??"")&&this.host.chart.applyOverrides(e.overrides,{layer:"user"}),(i=this.host.settings)==null||i.refresh(this.shownSettings())}},du=13;function uu(t){let e=t.filter(s=>s!==null);if(e.length===0)return null;let n=Math.min(...e.map(s=>s.x)),a=Math.min(...e.map(s=>s.y)),i=Math.max(...e.map(s=>s.x+s.width)),r=Math.max(...e.map(s=>s.y+s.height));return{x:n,y:a,width:i-n,height:r-a}}var pu=class{constructor(t){c(this,"justDrawnText",null);c(this,"inlineText",null);c(this,"inlineTextId",null);c(this,"inlineTextNew",!1);c(this,"chartFontWritten",null);c(this,"cancelTextPrompt",null);c(this,"selectionToolbar",null);c(this,"selectionToolbarFrame",null);c(this,"drawingTemplatePrompt",null);this.host=t}scheduleSelectionToolbar(){var t;this.selectionToolbarFrame!==null||!((t=this.selectionToolbar)!=null&&t.isOpen())||(this.selectionToolbarFrame=requestAnimationFrame(()=>{this.selectionToolbarFrame=null,this.updateSelectionToolbar()}))}updateSelectionToolbar(){var l,h,d;let t=this.selectionToolbar;if(!t||this.host.destroyed)return;let e=this.host.chart.getSelectedDrawingIds();if(!this.host.featureState.selectionToolbar||!(e!=null&&e.length)){t.hide();return}let n=new Set(e),a=this.host.chart.getDrawings().filter(u=>n.has(u.id)&&this.host.chart.isDrawingShown(u.id));if(this.host.chart.getDrawingTool()!==null||this.host.chart.isEraserMode()||this.host.chart.isZoomAreaMode()||a.length===0){t.hide();return}let i=this.host.chartOffset(),r=a[0],s=(r.paneId===void 0||(l=this.host.chart.getIndicatorPanes().find(u=>u.instanceId===r.paneId))==null?void 0:l.rect)??this.host.chart.getPlotRect(),o=uu(a.flatMap(u=>{var p,w;return[this.host.chart.getDrawingRect(u.id),((w=(p=this.host.chart).getDrawingTextRect)==null?void 0:w.call(p,u.id))??null]}))??{x:s.x+s.width/2,y:s.y,width:0,height:0};t.show({rect:{x:o.x+i.x,y:o.y+i.y,width:o.width,height:o.height},bounds:{x:s.x+i.x,y:s.y+i.y,width:s.width,height:s.height},style:r.style,locked:a.every(u=>u.locked),canDelete:a.some(u=>!u.locked),canSettings:this.host.featureState.drawingSettings&&a.length===1,canAlert:this.host.featureState.alerts&&a.length===1&&this.host.chart.canAddDrawingAlert(r.id),canFill:((h=this.host.chart.getDrawingToolDescriptor(r.type))==null?void 0:h.fill)===!0,canText:((d=this.host.chart.getDrawingToolDescriptor(r.type))==null?void 0:d.text)===!0})}editTextInPlace(t,e){var l,h,d,u;if(t===this.inlineTextId&&((l=this.inlineText)!=null&&l.isOpen()))return!0;let n=this.host.chart.getDrawings().find(p=>p.id===t),a=this.inlineText;if(!n||!a||n.locked||!e&&!this.host.chart.beginDrawingEdit(t))return!1;let i=pt[n.type],r=n.style,s=r.text??"",o=p=>{this.inlineTextId=null,e?p||this.host.chart.takeBackDrawing(t):this.host.chart.endDrawingEdit(t,{cancel:!p}),this.host.docking.refreshObjects()};return a.open({rect:()=>{let p=this.host.chart.getDrawingTextRect(t);if(!p)return null;let w=this.host.chartContainer.getBoundingClientRect();return{x:w.left+p.x,y:w.top+p.y,width:p.width,height:p.height}},text:s,font:{size:r.fontSize||(i==null?void 0:i.fontSize)||du,bold:r.bold===!0,italic:r.italic===!0,family:((u=(d=(h=this.host.chart).getFont)==null?void 0:d.call(h))==null?void 0:u.family)??this.host.ui.font.family},color:r.textColor??bi[n.type]??r.color,label:this.host.t("drawingSettings.text"),onInput:p=>e?this.host.chart.amendNewDrawing(t,{style:{text:p}}):this.host.chart.updateDrawing(t,{style:{text:p}}),onCommit:p=>{let w=p.replace(/\s+$/,"");w&&w!==p&&(e?this.host.chart.amendNewDrawing(t,{style:{text:w}}):this.host.chart.updateDrawing(t,{style:{text:w}})),o(w.length>0)},onCancel:()=>o(!1),returnFocus:()=>this.host.chartContainer.querySelector("[tabindex]")??this.host.chartContainer})?(this.inlineTextId=t,this.inlineTextNew=e,!0):(e||this.host.chart.endDrawingEdit(t,{cancel:!0}),!1)}openDrawingSettings(t,e={}){this.host.whenLoaded(this.host.drawingSettingsPart,()=>this.host.featureState.drawingSettings,n=>this.showDrawingSettings(n,t,e))}showDrawingSettings(t,e,n){let a=this.host.chart.getDrawings().find(r=>r.id===e),i=a?this.host.chart.getDrawingToolDescriptor(a.type):null;!a||!i||(t.open({id:e,type:a.type,name:this.host.drawingToolName(a.type),style:{...a.style},options:this.host.chart.getDrawingOptions(e),defs:i.options??{},anchors:a.anchors.map(r=>({...r})),fill:i.fill===!0,text:i.text===!0,textLayout:pt[a.type],textColor:bi[a.type],textPlace:Yc.has(a.type),coordinates:i.anchoring!=="screen",intervals:a.intervals??null},{tab:n.tab}),n.justDrawn&&t.isOpen()&&(this.justDrawnText=e))}promptSaveDrawingTemplate(t,e){this.drawingTemplatePrompt??(this.drawingTemplatePrompt=new Pe(this.host.root,this.host.t)),this.drawingTemplatePrompt.open({title:this.host.t("drawingSettings.saveTemplateTitle"),submitLabel:this.host.t("common.save"),placeholder:this.host.drawingToolName(e.type),onSubmit:n=>{t.save(n,e.style,{type:e.type,options:e.options}),this.host.say(y(this.host.t("templates.saved"),{name:n.trim()}))}})}},wu=class{constructor(t){c(this,"intervalInput",null);c(this,"rangeSeq",0);c(this,"rangeQueue",Promise.resolve());this.host=t}applyRangePreset(t){let e=++this.rangeSeq;return this.rangeQueue=this.rangeQueue.then(()=>this.runRangePreset(t,e)).catch(n=>{this.host.say(n instanceof Error?n.message:String(n),"error")}),this.rangeQueue}async runRangePreset(t,e){var i;let n=()=>e===this.rangeSeq&&!this.host.destroyed;if(!n())return;(i=this.host).chosenTimeframe??(i.chosenTimeframe=this.host.state.timeframe);let a=this.host.featureState["statusBar.rangeTimeframe"]?this.timeframeForPreset(t):this.host.state.timeframe;a!==this.host.state.timeframe&&(await this.host.switchTimeframe(a),!n()||this.host.adapter&&this.host.state.connectionState==="error")||this.host.chart.setVisibleRangePreset(t)}timeframeForPreset(t){let e=this.host.state.timeframe,n=this.host.chart.getData();if(n.length<2)return e;let a=dt(n),i=n[n.length-1].time*a,r=t==="All"?n[0].time*a:ws(t,i,this.host.displayTimezone());if(r===null)return e;let s=n.length-1;for(;s>0&&n[s-1].time*a>=r;)s--;let o=this.host.displayTimezone();return Qo({dayShare:n.slice(-200).some(l=>{let h=l.time*a,d=new Date(h+jt(o,h)*6e4).getUTCDay();return d===0||d===6})?1:5/7,spanMs:i-r,barsInSpan:n.length-s,width:this.host.chart.getPlotRect().width,current:e,chosen:this.host.chosenTimeframe??e,available:this.host.timeframes.filter(l=>this.host.chart.isTimeframeAllowed(l)&&this.canShowTimeframe(l))})}canShowTimeframe(t){if(this.host.adapter)return re(this.host.adapter,t);if(this.host.options.resampleTimeframes===!1)return!1;let e=this.host.chart.getData();if(e.length<2)return!1;let n=this.host.baseSeries?this.host.baseTimeframeMs:dn(e);return!(n>0)||A(t)>=n}pinnedTimeframes(){let t=this.host.timeframeFavorites.list();return this.host.timeframes.filter(e=>t.includes(e))}timeframeMenu(){return this.host.timeframes.map(t=>({value:t,label:Hn(t),custom:this.host.customTimeframes.has(t)}))}handleAddTimeframe(t){var n;if(!this.host.featureState.customTimeframes)return!1;let e=pn(t);return!e||!this.host.chart.isTimeframeAllowed(e)||this.host.adapter&&!re(this.host.adapter,e)||!this.host.adapter&&mt(e)!==null?!1:(this.host.timeframes.includes(e)||(this.host.customTimeframes.add(e),this.host.timeframeFavorites.add(e),this.host.timeframes=wn(this.host.timeframes,[e]),(n=this.host.toolbar)==null||n.setTimeframes(this.timeframeMenu(),this.pinnedTimeframes())),this.host.handleTimeframe(e),!0)}selectTypedTimeframe(t){var e;return!this.host.chart.isTimeframeAllowed(t)||!this.host.timeframes.includes(t)&&!this.host.featureState.customTimeframes||this.host.adapter&&!re(this.host.adapter,t)?!1:(this.host.timeframes.includes(t)||(this.host.customTimeframes.add(t),this.host.timeframes=wn(this.host.timeframes,[t]),(e=this.host.toolbar)==null||e.setTimeframes(this.timeframeMenu(),this.pinnedTimeframes())),this.host.handleTimeframe(t),!0)}handleRemoveTimeframe(t){var e;this.host.customTimeframes.has(t)&&(this.host.customTimeframes.remove(t),this.host.timeframeFavorites.remove(t),this.host.timeframes=this.host.timeframes.filter(n=>n!==t),(e=this.host.toolbar)==null||e.setTimeframes(this.timeframeMenu(),this.pinnedTimeframes()),this.host.updateUI())}handleToggleTimeframeFavorite(t){var e;this.host.timeframeFavorites.toggle(t),(e=this.host.toolbar)==null||e.setTimeframeFavorites(this.pinnedTimeframes()),this.host.updateUI()}},gu=600,Di=24,mu=["--tcw-toolbar-h","--tcw-control-h","--tcw-control-h-sm","--tcw-icon","--tcw-sidebar-w","--tcw-tool-h","--tcw-tool-icon","--tcw-menu-item-h","--tcw-font-size","--tcw-font-size-sm","--tcw-font-size-xs","--tcw-font-size-lg","--tcw-font-size-xl","--tcw-font-size-display"],bu=48,fu=5e4,vu=100;function yu(){return new Promise(t=>{if(typeof requestAnimationFrame!="function"||document.hidden){setTimeout(t,0);return}let e=setTimeout(t,vu);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(e),t()},0))})}var ku=864e5,xu=5e3,Su=2e3,Cu=48,Tu="rgba(255,255,255,0.03)",Lu="rgba(0,0,0,0.03)",Eu=2;function Ii(t){var n;if(t.ctrlKey||t.metaKey||t.altKey||t.isComposing||t.keyCode===229||(n=t.getModifierState)!=null&&n.call(t,"AltGraph"))return null;if(/^[a-z]$/i.test(t.key))return t.key;let e=/^Key([A-Z])$/.exec(t.code??"");return e&&[...t.key].length===1&&!/[\s\d]/.test(t.key)?e[1].toLowerCase():null}var Au=1e3,Pu=[["barCountdown","barCountdown"],["logScale","logScale"],["legendVisible","legend"],["volumeVisible","volume"]],Mu=et.filter(t=>Ln[t]!=="color");function Du(t){if(!t.feed)return t;if(t.adapter)throw TypeError("A widget takes an adapter or a feed, not both");return{...t,adapter:bs(t.feed),feed:void 0}}var Qr=class{constructor(t,e={}){c(this,"intervals",new wu(this.intervalsHost()));c(this,"drawingEdit",new pu(this.drawingEditHost()));c(this,"chartSettings",new hu(this.chartSettingsHost()));c(this,"docking",new iu(this.dockingHost()));c(this,"layouts",new eu(this.layoutsHost()));c(this,"commands",new jd(this.commandsHost()));c(this,"legend",new Hd(this.legendHost()));c(this,"menus",new zd(this.menusHost()));c(this,"trading",new Dd(this.tradingHost()));c(this,"alerting",new Md(this.alertingHost()));c(this,"watching",new Pd(this.watchingHost()));c(this,"comparing",new Ad(this.comparingHost()));c(this,"chart");c(this,"state");c(this,"themeOf",{dark:Ie,light:pa});c(this,"toolbar",null);c(this,"openRoles",gn(new Set));c(this,"sidebar",null);c(this,"settingsPart",null);c(this,"statusBar",null);c(this,"goToDatePart",null);c(this,"tooltip");c(this,"indicatorLegend",null);c(this,"portal",document.createElement("div"));c(this,"stopKeyboardInset",null);c(this,"stopNarrow",null);c(this,"stopFormControls",null);c(this,"overlayHost",()=>{let t=document.fullscreenElement===this.root?this.root:document.body;return this.portal.parentElement!==t&&t.appendChild(this.portal),this.portal});c(this,"unregisterKeys",()=>{});c(this,"onFullscreenChange",()=>{var t,e;(t=this.drawingEdit.inlineText)==null||t.commit(),(e=this.toolbar)==null||e.setFullscreen(document.fullscreenElement===this.root),this.portal.isConnected&&this.overlayHost()});c(this,"commandPalettePart",null);c(this,"symbolSearchPart",null);c(this,"typedWhileLoading","");c(this,"hotkeySheetPart",null);c(this,"replay");c(this,"dragDrop",null);c(this,"objectTree",null);c(this,"indicatorSettingsPart",null);c(this,"indicatorPickerPart",null);c(this,"drawingStyle",null);c(this,"drawingSettingsPart",null);c(this,"canExport",!0);c(this,"symbolLoads",new Map);c(this,"ui");c(this,"uiScale",1);c(this,"uiVariables",!1);c(this,"chartFontBase",null);c(this,"scaleObserver",null);c(this,"templates",new Ih);c(this,"templatePrompt",null);c(this,"markerTip",null);c(this,"dataWindow",null);c(this,"lastHoverIndex",null);c(this,"lastHoverBar",null);c(this,"lastHoverPrevClose",null);c(this,"legendHoverIndex",null);c(this,"pointerOnChart",!1);c(this,"favoritesStore",new te);c(this,"indicatorFavorites",new te("tcw:indicator-favorites"));c(this,"indicatorDefaults",new zc);c(this,"timeframeFavorites",new te("tcw:tf-favorites"));c(this,"customTimeframes",new te("tcw:tf-custom"));c(this,"timeframes",[]);c(this,"sessionRefPrice",null);c(this,"symbolInfoPanel",null);c(this,"news",new Xl);c(this,"marketTimer",null);c(this,"clockTimer",null);c(this,"onPageShown",null);c(this,"chartNav",null);c(this,"visibleBarCount",50);c(this,"root");c(this,"chartContainer");c(this,"loading");c(this,"historyPill");c(this,"connectSeq",0);c(this,"localSeq",0);c(this,"lastLocalSwitchMs",0);c(this,"destroyed",!1);c(this,"scope",dl());c(this,"stopPreload",null);c(this,"waitingShow",new Map);c(this,"look");c(this,"options");c(this,"symbols");c(this,"symbolCatalog");c(this,"chartInfoAtSwitch",null);c(this,"t");c(this,"adapter",null);c(this,"boundGlobalKeydown",null);c(this,"baseSeries",null);c(this,"baseTimeframeMs",0);c(this,"builtInZone");c(this,"chosenTimeframe",null);c(this,"featureState");c(this,"hostHotkeys",[]);c(this,"hostMenus",new Set);c(this,"hostLayer",null);c(this,"priceAxisAddDefault",!1);let n=Du(e);this.options=n;let{isDark:a,resolvedTheme:i,features:r,chartFeatures:s}=this.readOptions(n);this.buildRoot(t,n,a,i),this.buildToolbar(n,r);let o=this.buildBody(n,r);this.buildChart(n,i,r,s),this.buildStatusBar(r),this.buildDialogs(r),this.followChart(),this.wireDrawingEditing(),this.wireChartMenus(),this.buildTrading(n,o),this.buildAlerts(n),this.buildPanels(r),this.buildCommandPalette(),this.finishSetup(n)}get settings(){var t;return((t=this.settingsPart)==null?void 0:t.get())??null}get goToDate(){var t;return((t=this.goToDatePart)==null?void 0:t.get())??null}get commandPalette(){var t;return((t=this.commandPalettePart)==null?void 0:t.get())??null}get symbolSearch(){var t;return((t=this.symbolSearchPart)==null?void 0:t.get())??null}get hotkeySheet(){var t;return((t=this.hotkeySheetPart)==null?void 0:t.get())??null}get indicatorSettings(){var t;return((t=this.indicatorSettingsPart)==null?void 0:t.get())??null}get indicatorPicker(){var t;return((t=this.indicatorPickerPart)==null?void 0:t.get())??null}get drawingSettings(){var t;return((t=this.drawingSettingsPart)==null?void 0:t.get())??null}readOptions(t){var d,u,p,w,g,b,v;let e=La(t.symbols??Hs);this.symbols=e.names,this.symbolCatalog=e.info;let n=t.chartOptions;if(this.chartSettings.settingsState={...Ut,...(d=n==null?void 0:n.crosshair)!=null&&d.mode?{crosshairMode:n.crosshair.mode}:{},...wa((u=n==null?void 0:n.crosshair)==null?void 0:u.cursor)?{crosshairCursor:n.crosshair.cursor}:{},...n!=null&&n.logScale&&((p=n.features)==null?void 0:p.logScale)!==!1?{logScale:!0,scaleMode:"logarithmic"}:{},...n!=null&&n.numberLocale?{numberLocale:n.numberLocale}:{},...(n==null?void 0:n.timeZone)==null?{}:{timezone:er(n.timeZone)},...(n==null?void 0:n.leftPriceScale)===void 0?{}:{leftPriceScale:n.leftPriceScale},...(n==null?void 0:n.highLowLines)===void 0?{}:{highLowLines:n.highLowLines},...(n==null?void 0:n.extendedHours)===void 0?{}:{extendedHours:n.extendedHours},...n!=null&&n.chartTypeOptions?{chartTypeOptions:Gi(n.chartTypeOptions)}:{}},this.t=$n(dr(t.locale,t.messages)),this.featureState=so(t),t.persistLayouts){let k=t.persistLayouts===!0?{}:t.persistLayouts;this.layouts.layoutKeyPrefix=k.keyPrefix??"tcw:layout:",this.layouts.layoutDebounceMs=k.debounceMs??1500}let a=$r(t.persistSettings);a&&(this.chartSettings.settingsStore=new Uc(a));let i=this.resolveIsDark(t.theme),r=this.resolveTheme(t.theme);this.themeOf={...this.themeOf,[i?"dark":"light"]:r};let s={drawings:!0,drawingMagnet:!0,drawingUndoRedo:!0,indicators:!0,trading:t.trading!==!1,tradingContextMenu:!1,priceAxisAddButton:this.featureState.alerts||t.trading!==!1||this.featureState.sidebar,volume:!0,legend:!0,crosshair:!0,crosshairTooltip:!1,keyboard:!0,screenshot:!0,alerts:!0,barCountdown:!0,logScale:!0,watermark:!0,...(w=t.chartOptions)==null?void 0:w.features};this.priceAxisAddDefault=s.priceAxisAddButton===!0;let o={...s,priceAxisAddButton:this.priceAxisAddDefault&&this.featureState["menu.priceAxisAdd"]};if(this.canExport=s.dataExport!==!1,this.chartSettings.settingsLocked=new Set(Pu.filter(([,k])=>s[k]===!1).map(([k])=>k)),this.chartSettings.settingsDefaults={...this.chartSettings.settingsState,legendVisible:s.legend!==!1,volumeVisible:s.volume!==!1,barCountdown:s.barCountdown!==!1,indicatorValueLabels:s.indicatorValueLabels===!0,alignAxisLabels:s.alignAxisLabels!==!1},this.chartSettings.settingsState={...this.chartSettings.settingsDefaults},this.timeframes=wn(Go(t.timeframes,s.timeframes),this.customTimeframes.list(),s.timeframes),!this.timeframes.some(k=>this.timeframeFavorites.has(k))){let k=_o(this.timeframes,s.defaultTimeframeFavorites,!!((g=t.timeframes)!=null&&g.length));for(let S of k)this.timeframeFavorites.add(S)}let l=t.timeframe??"5m",h=!((b=s.timeframes)!=null&&b.length)||s.timeframes.includes(l)?l:this.timeframes[0]??l;return this.state={symbol:t.symbol??this.symbols[0]??"BTCUSDT",timeframe:h,chartType:((v=t.chartOptions)==null?void 0:v.chartType)??"candlestick",isDark:i,activeIndicators:new Map,activeTool:null,magnetEnabled:!1,magnetStrong:!1,eraser:!1,zoomArea:!1,stayInDrawing:!1,connectionState:t.adapter?"connecting":"disconnected",connectionMessage:t.adapter?this.t("status.connecting"):""},{isDark:i,resolvedTheme:r,features:s,chartFeatures:o}}buildRoot(t,e,n,a){gr(),this.root=document.createElement("div"),this.root.className="tcw-root";let i=e.dir==="ltr"||e.dir==="rtl"?e.dir:Nu(e.locale)?"rtl":"ltr";this.root.dir=i,this.portal.dir=i,t.appendChild(this.root),this.tooltip=new _h(this.root),this.portal.className="tcw-root tcw-portal",this.look=gn({dark:n,theme:a});let r=!1;this.scope.run(()=>se(()=>{let{dark:s,theme:o}=this.look.get();this.root.dataset.tcwTheme=this.portal.dataset.tcwTheme=s?"dark":"light",r&&(this.keepingLook(()=>this.chart.setTheme(o)),this.paintWatermark())})),r=!0,this.stopKeyboardInset=Bh([this.root,this.portal]),this.stopNarrow=Ur(this.root,s=>{var o,l;(o=this.toolbar)==null||o.fit(),s||((l=this.sidebar)==null||l.closeOverlay()),this.docking.syncRail()}),this.ui=st(e.ui),this.uiVariables=e.ui!==void 0,this.uiScale=this.scaleNow(),this.applyLookTokens(),typeof ResizeObserver<"u"&&(this.scaleObserver=new ResizeObserver(()=>this.fitScale()),this.scaleObserver.observe(this.root)),this.markSwitchedOff(),this.stopFormControls=Ro([this.root,this.portal],{layer:this.overlayHost,labels:()=>({prevMonth:this.t("calendar.prevMonth"),nextMonth:this.t("calendar.nextMonth"),today:this.t("calendar.today")}),locale:()=>this.intlLocale()})}buildToolbar(t,e){this.toolbar=new rl(this.root,{symbols:this.symbols,timeframes:this.intervals.timeframeMenu(),timeframeFavorites:this.intervals.pinnedTimeframes(),chartTypes:t.chartTypes?ln.filter(a=>t.chartTypes.includes(a.value)):ln},{onSymbolClick:()=>this.handleSymbolClick(),onSymbolInfo:()=>this.toggleSymbolInfo(),onTimeframe:a=>this.handleTimeframe(a),onToggleTimeframeFavorite:a=>this.intervals.handleToggleTimeframeFavorite(a),onAddTimeframe:a=>this.intervals.handleAddTimeframe(a),onRemoveTimeframe:a=>this.intervals.handleRemoveTimeframe(a),onChartType:a=>this.handleChartType(a),onIndicators:()=>this.toggleIndicatorPicker(),onScreenshot:()=>this.chart.screenshot(),onSettings:()=>this.chartSettings.openSettings(),onToggleTheme:()=>this.handleToggleTheme(),onToggleReplay:()=>this.toggleReplay(),onToggleAlerts:()=>this.alerting.toggleAlerts(),onToggleObjects:()=>this.docking.toggleObjects(),onToggleWatchlist:t.watchlist?()=>this.docking.toggleWatchlist():void 0,onToggleAccount:t.trading===!1?void 0:()=>this.trading.toggleAccountPanel(),onLayouts:t.layouts===!1?void 0:a=>{var i;return void((i=this.layouts.layoutsUI)==null?void 0:i.openMenu(a))},onBracket:t.trading===!1?void 0:a=>this.trading.startBracket(a),onToggleLadder:t.trading!==!1&&t.depthLadder?()=>this.trading.toggleLadder():void 0,onOrderTicket:t.trading===!1?void 0:()=>this.trading.openOrderTicket(),onCompare:t.adapter&&e.compareSymbols!==!1?()=>this.comparing.handleAddCompare():void 0,onUndo:()=>this.chart.undo(),onRedo:()=>this.chart.redo(),onToggleFullscreen:typeof document<"u"&&document.fullscreenEnabled?()=>this.toggleFullscreen():void 0},this.t,this.overlayHost);let n=new Set;this.scope.run(()=>se(()=>{var i,r;let a=this.openRoles.get();for(let s of new Set([...n,...a]))n.has(s)!==a.has(s)&&(s==="indicators"?(i=this.toolbar)==null||i.setIndicatorsOpen(a.has(s)):(r=this.toolbar)==null||r.setActive(s,a.has(s)));n=a}))}buildBody(t,e){let n=document.createElement("div");n.className="tcw-body",t.drawingFavorites&&this.favoritesStore.seedDefaults(t.drawingFavorites),this.sidebar=new yl(n,{drawingToolGroups:sr(ar,this.t),favorites:this.favoritesStore.list(),shortcuts:Pr()},{onDrawingTool:i=>this.handleDrawingTool(i),onCancelDrawing:()=>this.handleCancelDrawing(),onCrosshairCursor:i=>this.setCrosshairCursor(i),onToggleMagnet:e.drawingMagnet===!1?void 0:()=>this.handleToggleMagnet(),onToggleEraser:()=>this.chart.setEraserMode(!this.chart.isEraserMode()),onToggleZoomArea:()=>this.chart.setZoomAreaMode(!this.chart.isZoomAreaMode()),onToggleFavorite:i=>this.handleToggleFavorite(i),onClear:i=>this.menus.openClearMenu(i),onToggleStyle:()=>{var i;return(i=this.drawingStyle)==null?void 0:i.toggle()},onToggleStayInDrawing:()=>this.handleToggleStayInDrawing(),onLockAll:i=>{this.chart.setDrawingsLocked(this.chart.getDrawings().map(r=>r.id),i),this.refreshDrawingsState(),this.docking.refreshObjects()},onHideAll:i=>{this.chart.setDrawingsVisible(this.chart.getDrawings().map(r=>r.id),!i),this.refreshDrawingsState(),this.docking.refreshObjects()}},this.t),this.scope.run(()=>se(()=>{var r;let i=this.chartSettings.followCrosshairCursor();(r=this.sidebar)==null||r.showCrosshairCursor(i)})),this.chartContainer=document.createElement("div"),this.chartContainer.className="tcw-chart-container",this.chartContainer.dir="ltr",n.appendChild(this.chartContainer),this.loading=new fd(this.chartContainer,this.t("status.loading")),this.historyPill=new yd(this.chartContainer,{loading:this.t("history.loading"),failed:this.t("history.failed")}),this.docking.dock=new Hh(n,{labels:{rail:this.t("dock.rail"),resize:this.t("dock.resize")},savedWidth:()=>Bu(),saveWidth:i=>Ou(i),railShown:()=>this.docking.railShown(),focusAfterClose:i=>this.docking.panelFocusTarget(i),room:()=>n.clientWidth}),t.watchlist&&this.watching.createWatchlist(n,t.watchlist===!0?{}:t.watchlist),this.root.appendChild(n);let a=document.createElement("div");return a.className="tcw-account-dock",f(a,"accountPanel"),this.root.appendChild(a),a}buildChart(t,e,n,a){var i;this.chart=new ls(this.chartContainer,{chartType:this.state.chartType,theme:e,autoScale:!0,crosshair:{mode:"magnet"},a11y:{labels:{role:this.t("a11y.role"),summary:this.t("a11y.summary"),empty:this.t("a11y.empty"),view:this.t("a11y.view"),bar:this.t("a11y.bar"),keys:this.t("a11y.keys"),typeName:r=>{let s=`chartType.${r}`,o=this.t(s);return o===s?r:o}}},...t.chartOptions,features:a}),(i=t.chartOptions)!=null&&i.shapes||this.applyChartShapes(),this.chartInfoAtSwitch=this.chart.getSymbolInfo(),this.applyLegendFont(),this.applyChartLook();for(let[r,s]of this.indicatorDefaults.all())this.chart.setIndicatorDefaults(r,s.style);this.chart.on("visibleRangeChange",r=>{let{from:s,to:o}=r.payload;Number.isFinite(s)&&Number.isFinite(o)&&(this.visibleBarCount=Math.max(1,o-s))}),this.chartNav=new sc(this.chartContainer,{zoomIn:()=>this.chart.zoomIn(),zoomOut:()=>this.chart.zoomOut(),scroll:r=>this.chart.scrollBars(r*Math.max(1,Math.round(this.visibleBarCount/10))),reset:()=>this.resetView(),plotRect:()=>this.chart.getPlotRect()},this.t),this.chart.on("dataUpdate",r=>this.handleDataUpdate(r.payload)),this.chart.on("historyLoad",r=>{let s=r.payload;this.historyPill.update(s),s.state==="loaded"&&this.comparing.extendPercentCompares()}),this.chart.on("symbolInfoChange",()=>{this.refreshSymbolTitle(),this.refreshMarket(),this.rebuildForZone(),this.refreshPriceTexts()}),this.chart.on("marketChange",()=>this.rebuildForZone()),this.refreshSymbolTitle(),this.symbolInfoPanel=new Kl(this.root,this.t,{onClose:()=>this.docking.closePanelByHand("symbolInfo"),onToggle:r=>{this.markOpen("symbolInfo",r),r&&(this.refreshSymbolInfo(),this.loadNews())}}),this.marketTimer=setInterval(()=>this.refreshMarket(),3e4),this.onPageShown=()=>{oe()||this.refreshMarket()},document.addEventListener("visibilitychange",this.onPageShown),this.dragDrop=new cs(this.chartContainer,{onData:(r,s,o)=>{this.setData(r);let l=y(this.t("toast.fileLoaded"),{count:s.data.length,file:o.name});this.say(s.skipped>0?`${l} (${y(this.t("toast.fileSkipped"),{count:s.skipped})})`:l)},onError:(r,s)=>{this.say(`${s.name}: ${r.message}`,"error")}}),this.featureState.dragDropImport&&this.dragDrop.attach(),n.drawingMagnet!==!1&&this.chart.setDrawingMagnetMode("off")}buildStatusBar(t){this.statusBar=new Sl(this.root,{presets:hs,presetLabels:{All:this.t("range.all")},groupLabel:this.t("range.presets"),goToLabel:this.t("range.goTo"),moreLabel:this.t("toolbar.more"),onPreset:e=>void this.intervals.applyRangePreset(e),onGoTo:()=>this.toggleGoToDate(),goToKeys:()=>this.keysShown("hotkeys.goToDate","Alt+G")},{label:this.t("statusBar.label"),clock:{label:this.t("settings.timezone"),now:()=>this.clockNow(),options:()=>({current:this.chartSettings.settingsState.timezone,list:nr(this.chartSettings.settingsState.timezone,Date.now(),this.t("settings.timezone.local"),this.menus.exchangeChoice())}),onPick:e=>this.chartSettings.changeSettings({timezone:e})},scale:{labels:{group:this.t("settings.priceScale"),percent:this.t("settings.scale.percentage"),log:this.t("settings.scale.logarithmic"),auto:this.t("settings.autoScale")},texts:{log:this.t("statusBar.log"),auto:this.t("statusBar.auto")},onPercent:()=>this.chartSettings.toggleScaleMode("percentage"),onLog:t.logScale===!1?void 0:()=>this.chartSettings.toggleScaleMode("logarithmic"),onAuto:()=>this.chartSettings.changeSettings({autoScale:!this.chart.isAutoScale()})}}),this.clockTimer=setInterval(()=>{var e;!oe()&&this.featureState.statusBar&&this.featureState["statusBar.clock"]&&((e=this.statusBar)==null||e.tick())},Au),this.chart.on("priceRangeChange",()=>this.chartSettings.refreshScaleSwitches()),this.chartSettings.refreshScaleSwitches(),this.goToDatePart=this.lazyPart(R.goToDate,({WidgetGoToDate:e})=>new e(this.overlayHost,()=>({title:this.t("goTo.title"),date:this.t("range.date"),range:this.t("goTo.range"),from:this.t("goTo.from"),to:this.t("goTo.to"),time:this.t("range.time"),submit:this.t("range.goToSubmit"),cancel:this.t("range.cancel"),close:this.t("common.close"),calendar:{prevMonth:this.t("calendar.prevMonth"),nextMonth:this.t("calendar.nextMonth"),today:this.t("calendar.today")}}),()=>this.intlLocale(),n=>this.goTo(n)))}buildDialogs(t){this.settingsPart=this.lazyPart(R.settings,({WidgetSettings:e})=>new e({onChange:n=>this.chartSettings.changeFromDialog(n),onReset:()=>this.chartSettings.resetSettings(),onClose:()=>this.chartSettings.endSettingsEdit(!0),onCancel:()=>this.chartSettings.endSettingsEdit(!1),templates:{list:()=>this.chartSettings.chartTemplates.list().map(n=>n.name),apply:n=>this.chartSettings.applyChartTemplate(n),remove:n=>this.chartSettings.chartTemplates.remove(n),save:()=>this.chartSettings.promptSaveChartTemplate()},styleValue:n=>{var a,i;return((i=(a=this.chart).getStyleValue)==null?void 0:i.call(a,n))??null},onStyleChange:n=>this.chartSettings.changeStyle(n)},this.t,{barCountdown:t.barCountdown,logScale:t.logScale,legend:t.legend,volume:t.volume,trading:t.trading!==!1,exchangeZone:()=>{var n;return(n=this.menus.exchangeChoice())==null?void 0:n.zone}},this.overlayHost)),this.symbolSearchPart=this.lazyPart(R.symbolSearch,({WidgetSymbolSearch:e})=>new e({onPick:n=>{this.setSymbol(n)},onClose:()=>{}},this.overlayHost,this.t)),this.hotkeySheetPart=this.lazyPart(R.hotkeySheet,({WidgetHotkeySheet:e})=>new e({onClose:()=>{}},this.t,this.overlayHost)),this.scope.run(()=>this.chartSettings.followSettings())}followChart(){this.chart.on("drawingToolChange",t=>{let e=t.payload.tool;e!==this.state.activeTool&&(this.state={...this.state,activeTool:e},this.updateUI())}),this.chart.on("toolModeChange",t=>{let{eraser:e,zoomArea:n}=t.payload;this.state={...this.state,eraser:e??this.state.eraser,zoomArea:n??this.state.zoomArea},this.updateUI()}),this.chart.on("indicatorAdd",()=>this.syncIndicatorsFromChart()),this.chart.on("indicatorRemove",()=>this.syncIndicatorsFromChart()),this.chart.on("legendResize",()=>this.legend.scheduleLegend()),this.chart.setPaneTitlesVisible(!this.featureState.indicatorLegend),this.indicatorLegend=new nd(this.chartContainer,{onToggleVisible:(t,e,n)=>{var a;n==="compare"?this.chart.setCompareVisible(t,e):this.chart.setIndicatorVisible(t,e),this.legend.scheduleLegend(),(a=this.objectTree)!=null&&a.isOpen()&&this.docking.refreshObjects()},onSettings:t=>{this.featureState["indicatorLegend.settings"]&&this.openIndicatorSettings(t)},onRemove:(t,e)=>{this.comparing.isPercentCompare(t)?this.comparing.handleRemoveCompare(t):e==="compare"?this.comparing.removeHostCompare(t):this.handleRemoveIndicator(t)},onMore:(t,e)=>this.legend.openLegendMenu(t,e),onPaneAction:(t,e)=>this.legend.runPaneAction(t,e),onStackResize:t=>{var e,n;return(n=(e=this.chart).setLegendStack)==null?void 0:n.call(e,t?{width:4+t.width,height:1+t.height}:null)}},{show:this.t("legend.show"),hide:this.t("legend.hide"),settings:this.t("legend.settings"),remove:this.t("legend.remove"),collapse:this.t("legend.collapse"),expand:this.t("legend.expand"),more:this.t("legend.more"),paneUp:this.t("pane.moveUp"),paneDown:this.t("pane.moveDown"),paneCollapse:this.t("pane.collapse"),paneExpand:this.t("pane.expand"),paneMaximize:this.t("pane.maximize"),paneRestore:this.t("pane.restore"),offInterval:this.t("indicatorSettings.offInterval"),offChartType:this.t("legend.offChartType")}),this.legend.legendMenu=new P(this.root,this.t("legend.more")),this.chart.on("crosshairMove",t=>{let e=t.payload;this.pointerOnChart=!0,this.legendHoverIndex=typeof e.barIndex=="number"?e.barIndex:null,this.legend.scheduleLegend()}),this.chart.on("crosshairLeave",()=>{this.pointerOnChart=!1,this.legendHoverIndex=null,this.legend.scheduleLegend()}),this.chart.on("crosshairSync",t=>{if(this.pointerOnChart)return;let e=t.payload;this.legendHoverIndex=e.bar&&e.barIndex!==null?e.barIndex:null,this.legend.scheduleLegend()});for(let t of["indicatorUpdate","indicatorChange","dataUpdate","resize","paneResize","paneChange","themeChange","timeframeChange","visibleRangeChange","compareChange"])this.chart.on(t,()=>this.legend.scheduleLegend());this.chart.on("chartTypeChange",()=>{this.comparing.compareScaleHeld&&this.comparing.showHeldScale(),this.legend.scheduleLegend()}),this.replay=new Ol(this.replayHost()),this.replay.attach();for(let t of["resize","dataUpdate","symbolInfoChange"])this.chart.on(t,()=>this.placeDrawingButton());this.placeDrawingButton(),this.dataWindow=new wd(this.root,{formatPrice:t=>this.formatAlertPrice(t),formatPercent:t=>this.formatNumber(t,2),formatVolume:t=>this.formatVolume(t),onClose:()=>this.docking.closePanelByHand("dataWindow")},this.t),this.chart.on("crosshairMove",t=>{var n;let e=t.payload;this.lastHoverIndex=typeof e.barIndex=="number"?e.barIndex:null,this.lastHoverBar=e.bar??null,this.lastHoverPrevClose=typeof e.prevClose=="number"?e.prevClose:null,(n=this.dataWindow)!=null&&n.isOpen()&&this.dataWindow.render(this.docking.buildDataWindowModel())}),this.chart.on("indicatorUpdate",()=>this.docking.scheduleDataWindow()),this.chart.on("crosshairSync",t=>{var n;if(this.pointerOnChart)return;let e=t.payload;this.lastHoverIndex=e.bar&&e.barIndex!==null?e.barIndex:null,this.lastHoverBar=e.bar??null,this.lastHoverPrevClose=typeof e.prevClose=="number"?e.prevClose:null,(n=this.dataWindow)!=null&&n.isOpen()&&this.dataWindow.render(this.docking.buildDataWindowModel())})}wireDrawingEditing(){let t=new Kc,e=new Gc;for(let[n,a]of Object.entries(e.all()))this.chart.setDrawingToolDefaults(n,a??null);this.drawingSettingsPart=this.lazyPart(R.drawingSettings,({WidgetDrawingSettings:n})=>new n(this.root,{onBegin:a=>this.chart.beginDrawingEdit(a),onChange:(a,i)=>this.chart.updateDrawing(a,i),onEnd:(a,i)=>{this.chart.endDrawingEdit(a,{cancel:i}),i&&a===this.drawingEdit.justDrawnText&&this.chart.takeBackDrawing(a),this.drawingEdit.justDrawnText=null,this.docking.refreshObjects()},toWallTime:a=>j(a*dt(this.chart.getData()),this.displayTimezone()),fromWallTime:(a,i)=>{let r=ee(a,i,this.displayTimezone());return r===null?null:r/dt(this.chart.getData())},roundPrice:a=>this.chart.roundPrice(a),priceStep:()=>this.chart.getPriceStep(),onSaveDefault:(a,i)=>{this.chart.setDrawingToolDefaults(a,i),e.set(a,this.chart.getDrawingToolDefaults(a)),this.say(y(this.t("drawingSettings.defaultSaved"),{name:this.drawingToolName(a)}))},templates:{list:a=>t.list(a),save:a=>this.drawingEdit.promptSaveDrawingTemplate(t,a),remove:(a,i)=>t.remove(a,i)}},this.t)),this.drawingEdit.inlineText=new sh(this.overlayHost),this.chart.on("drawingDoubleClick",n=>{var r;let a=n.payload.id,i=(r=this.chart.getDrawings().find(s=>s.id===a))==null?void 0:r.type;i&&pt[i]&&this.drawingEdit.editTextInPlace(a,!1)||this.drawingEdit.openDrawingSettings(a,i&&pt[i]?{tab:"text"}:{})}),this.chart.on("drawingRemove",n=>{var i;let a=n.payload.id;a===this.drawingEdit.inlineTextId&&((i=this.drawingEdit.inlineText)==null||i.close(),this.drawingEdit.inlineTextNew||this.chart.endDrawingEdit(a),this.drawingEdit.inlineTextId=null)}),this.chart.on("drawingCreate",n=>{var d,u;let{id:a,type:i,drawn:r}=n.payload;if(!r||!pt[i])return;(u=(d=this.drawingEdit).cancelTextPrompt)==null||u.call(d);let s=0,o=()=>{window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),clearTimeout(s),this.drawingEdit.cancelTextPrompt=null},l=()=>{o(),!(this.destroyed||!this.chart.getDrawings().some(p=>p.id===a))&&(this.drawingEdit.editTextInPlace(a,!0)||this.drawingEdit.openDrawingSettings(a,{tab:"text",justDrawn:!0}))},h=()=>setTimeout(l,0);window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h),s=window.setTimeout(l,gu),this.drawingEdit.cancelTextPrompt=o}),this.drawingStyle=new _c(this.root,{onStyleChange:n=>{this.chart.setDrawingStyle(n),this.chart.setSelectedDrawingStyle(n)},getStyle:()=>this.chart.getDrawingStyle()},t,this.t)}wireChartMenus(){this.menus.drawingMenu=new P(this.root,this.t("drawingMenu.label")),this.chart.on("drawingContextMenu",t=>{let{id:e,x:n,y:a}=t.payload;this.menus.openDrawingMenu(e,n,a)}),this.drawingEdit.selectionToolbar=new Qc(this.root,{onStyle:t=>{var e;for(let n of this.chart.getSelectedDrawingIds()){let a=(e=this.chart.getDrawings().find(s=>s.id===n))==null?void 0:e.type,i=a?pt[a]:void 0,r=t.fillColor!==void 0&&i&&!i.box?{...t,textBackground:!0}:t;this.chart.setSelectedDrawingStyle(r,n)}this.drawingEdit.updateSelectionToolbar()},onSettings:()=>{let t=this.chart.getSelectedDrawingIds()[0];t&&this.drawingEdit.openDrawingSettings(t)},onAlert:()=>{let t=this.chart.getSelectedDrawingIds()[0];t&&this.alerting.addDrawingAlert(t)},onLock:t=>{this.chart.setDrawingsLocked(this.chart.getSelectedDrawingIds(),t),this.docking.refreshObjects(),this.drawingEdit.updateSelectionToolbar()},onMore:(t,e)=>{let n=this.chart.getSelectedDrawingIds()[0];if(!n)return;let a=this.chartOffset();this.menus.openDrawingMenu(n,t-a.x,e-a.y)},onDelete:()=>{this.chart.removeDrawings(this.chart.getSelectedDrawingIds()),this.docking.refreshObjects(),this.drawingEdit.updateSelectionToolbar()}},this.t);for(let t of["drawingCreate","drawingUpdate","drawingRemove"])this.chart.on(t,()=>this.refreshDrawingsState());this.chart.on("historyChange",t=>{var a;let{canUndo:e,canRedo:n}=t.payload;(a=this.toolbar)==null||a.setHistory(e,n)});for(let t of["drawingSelect","drawingToolChange","toolModeChange"])this.chart.on(t,()=>this.drawingEdit.updateSelectionToolbar());for(let t of["drawingUpdate","drawingRemove","historyChange","visibleRangeChange","priceRangeChange","zoomChange","resize","paneResize","paneChange","dataUpdate","replayStep","chartTypeChange"])this.chart.on(t,()=>this.drawingEdit.scheduleSelectionToolbar());this.menus.chartMenu=new P(this.root,this.t("chartMenu.label"),this.t("common.back")),this.chart.on("symbolSeriesRequest",t=>void this.comparing.loadSymbolSeries(t.payload.symbol)),this.chart.on("chartContextMenu",t=>{if(!this.featureState["menu.chart"])return;let{area:e,x:n,y:a,price:i,time:r,pane:s}=t.payload,o=i===void 0?void 0:this.chart.roundPrice(i),l={...this.menus.chartMenuContext(o),...s?{pane:this.chart.getPaneScale(s)}:{}};this.menus.menuPane=s??null,this.menus.openChartMenu(ue(ph(e,l,this.t),Sa,this.featureState),n,a,{area:e,price:o,time:r})}),this.chart.on("priceAxisAdd",t=>{if(!this.featureState["menu.priceAxisAdd"])return;let{price:e,x:n,y:a}=t.payload,i=this.chart.roundPrice(e),r=ue(Zn(this.menus.chartMenuContext(i),this.t),Sa,this.featureState);this.menus.openChartMenu(r,n,a,{area:"priceAxisAdd",price:i})}),this.chart.on("signalMarkerHover",t=>this.showMarkerTip(t.payload)),this.intervals.intervalInput=new Dh(this.chartContainer,{title:this.t("interval.title"),hint:this.t("interval.hint"),invalid:this.t("interval.invalid")},t=>this.intervals.selectTypedTimeframe(t))}buildTrading(t,e){if(t.layouts!==!1&&this.layouts.setupLayouts(t.layouts===!0||t.layouts===void 0?{}:t.layouts),t.trading!==!1){this.trading.orderTicket=new Ah(this.root,{onSubmit:n=>{this.chart.placeOrderIntent(n),this.say(y(this.t("ticket.sent"),{side:this.t(n.side==="buy"?"ticket.buy":"ticket.sell"),quantity:n.quantity??1,price:this.formatAlertPrice(n.price)}))},formatPrice:n=>this.formatAlertPrice(n),formatAmount:n=>this.formatMoney(n),formatNumber:(n,a)=>this.formatNumber(n,a)},this.t),this.trading.accountPanel=new vh(e,{onClosePosition:n=>this.chart.closePositionIntent(n),onReversePosition:n=>this.chart.reversePositionIntent(n),onCancelOrder:n=>this.chart.cancelOrderIntent(n),onNewOrder:()=>this.trading.openOrderTicket(),formatPrice:n=>this.formatAlertPrice(n),formatTime:n=>{let{date:a,time:i}=j(n,this.displayTimezone());return`${a} ${i}`},formatAmount:n=>this.formatMoney(n),formatNumber:(n,a)=>this.formatNumber(n,a),onToggle:n=>{this.markOpen("account",n),this.trading.refreshAccount()}},this.t);for(let n of["ordersChange","positionsChange","executionFill","dataUpdate","indicatorUpdate"])this.chart.on(n,()=>this.trading.refreshAccountSoon())}if(t.trading!==!1){if(this.trading.bracketBar=new od(this.chartContainer,{onConfirm:()=>this.chart.confirmBracket(),onCancel:()=>{var n;this.chart.cancelBracket(),(n=this.trading.bracketBar)==null||n.hide()}},this.t),this.chart.on("bracketPlace",n=>{var i;let a=n.payload;(i=this.trading.bracketBar)==null||i.hide(),this.say(y(this.t(a.side==="buy"?"bracket.longPlaced":"bracket.shortPlaced"),{rr:a.riskReward.toFixed(2)}))}),t.depthLadder){this.trading.depthLadder=new dd(this.root,{onTrade:(a,i)=>{this.chart.placeOrderIntent({side:a,type:"limit",price:i}),this.say(y(this.t(a==="buy"?"order.buyLimit":"order.sellLimit"),{price:this.formatAlertPrice(i)}))},formatPrice:a=>this.formatAlertPrice(a),priceStep:a=>this.chart.getPriceStep(a),onToggle:a=>this.markOpen("ladder",a),onClose:()=>this.docking.closePanelByHand("depthLadder")},void 0,this.t);let n=this.trading.depthLadder;this.chart.on("ordersChange",()=>n.setOrders(this.chart.getOrders()))}this.chart.on("dataUpdate",n=>{var a;n.payload.kind==="bracket"&&((a=this.trading.bracketBar)==null||a.hide())})}}buildAlerts(t){this.alerting.alertsPanel=new dc(this.root,{onClose:()=>this.docking.closePanelByHand("alerts"),onAdd:({price:e,condition:n,message:a,channel:i,label:r,options:s})=>{try{return this.chart.addAlert(e,n,a,i,r,s),!0}catch{return this.say(this.t("alerts.invalid"),"error"),!1}},formatTime:e=>{let{date:n,time:a}=j(e,this.displayTimezone());return`${n} ${a}`},onRemove:e=>this.chart.removeAlert(e),onClear:()=>this.chart.clearAlerts(),getChannelValue:e=>this.alerting.getAlertChannelValue(e),formatPrice:e=>this.formatAlertPrice(e)},this.t),this.chart.on("alertAdd",()=>this.alerting.refreshAlerts()),this.chart.on("alertRemove",()=>this.alerting.refreshAlerts()),this.chart.on("alertUpdate",()=>this.alerting.refreshAlerts()),this.chart.on("alertExpired",e=>{let n=e.payload;this.alerting.refreshAlerts(),this.featureState.alerts&&this.say(y(this.t("alerts.expiredToast"),{text:n.message??this.alerting.alertText(n)}))}),t.alertNotifications&&(this.alerting.alertNotifier=new ld(t.alertNotifications)),this.chart.on("alertTriggered",e=>{var i;let n=e.payload;if(this.alerting.refreshAlerts(),!this.featureState.alerts)return;let a=`${this.alerting.alertText(n)}${n.message?` — ${n.message}`:""}`;this.say(y(this.t("alerts.fired"),{text:a}),"info","bell"),(i=this.alerting.alertNotifier)==null||i.notify(a)}),this.indicatorPickerPart=this.lazyPart(R.indicatorPicker,({WidgetIndicatorPicker:e})=>new e(this.overlayHost,{onAdd:n=>this.handleAddIndicator(n),onFavorite:(n,a)=>a?this.indicatorFavorites.add(n):this.indicatorFavorites.remove(n),templates:{onApply:n=>this.applyIndicatorTemplate(n),onDelete:n=>{var a;this.templates.remove(n),(a=this.indicatorPicker)==null||a.setTemplates(this.templateNames())},onSave:()=>this.promptSaveIndicatorTemplate()},onClose:()=>this.markOpen("indicators",!1)},this.t))}buildPanels(t){this.indicatorSettingsPart=this.lazyPart(R.indicatorSettings,({WidgetIndicatorSettings:i})=>new i(this.root,{onApply:(r,s)=>{this.chart.updateIndicator(r,s),this.syncIndicatorsFromChart()},onStyle:(r,s)=>this.chart.updateIndicatorStyle(r,s),onLevels:(r,s)=>this.chart.setIndicatorLevels(r,s),onScale:(r,s)=>this.chart.setIndicatorScale(r,s),onIntervals:(r,s)=>this.chart.setIndicatorIntervals(r,s),onSaveDefault:(r,s)=>this.saveIndicatorDefault(r,s),onClose:()=>this.chart.endIndicatorEdit()},this.t)),this.objectTree=new Ac(this.root,{onClose:()=>this.docking.closePanelByHand("objectTree"),onRemoveIndicator:i=>this.handleRemoveIndicator(i),onConfigureIndicator:i=>this.openIndicatorSettings(i),onToggleIndicatorVisible:(i,r)=>{this.chart.setIndicatorVisible(i,r),this.docking.refreshObjects(),this.legend.scheduleLegend()},onRemoveDrawing:i=>{var r;((r=this.drawingSettings)==null?void 0:r.editing())===i&&this.drawingSettings.close(!0),this.chart.removeDrawing(i),this.docking.refreshObjects()},onConfigureDrawing:i=>this.drawingEdit.openDrawingSettings(i),onToggleDrawingVisible:(i,r)=>{this.chart.setDrawingVisible(i,r),this.docking.refreshObjects()},onToggleDrawingLocked:(i,r)=>{this.chart.setDrawingLocked(i,r),this.docking.refreshObjects()},onToggleGroupVisible:(i,r)=>{this.chart.setDrawingGroupVisible(i,r),this.docking.refreshObjects()},onToggleGroupLocked:(i,r)=>{this.chart.setDrawingGroupLocked(i,r),this.docking.refreshObjects()},onUngroup:i=>{this.chart.ungroupDrawings(i),this.docking.refreshObjects()},onRenameGroup:(i,r)=>{this.chart.renameDrawingGroup(i,r),this.docking.refreshObjects()},onSelectDrawing:i=>this.chart.selectDrawing(i),onRenameDrawing:(i,r)=>{this.chart.updateDrawing(i,{name:r||null}),this.docking.refreshObjects()},onCloneDrawing:i=>{this.chart.duplicateDrawing(i),this.docking.refreshObjects()},onMoveDrawing:(i,r)=>{this.chart.moveDrawing(i,r),this.docking.refreshObjects()},onAddCompare:t.compareSymbols===!1?void 0:()=>this.comparing.handleAddCompare(),onRemoveCompare:i=>this.comparing.removeCompared(i)},this.t);let e=()=>{var i;(i=this.objectTree)!=null&&i.isOpen()&&this.docking.refreshObjects()},n=0,a=()=>{var i;n||!((i=this.objectTree)!=null&&i.isOpen())||(n=requestAnimationFrame(()=>{n=0,this.destroyed||e()}))};this.chart.on("drawingCreate",e),this.chart.on("drawingRemove",e),this.chart.on("drawingUpdate",a),this.chart.on("timeframeChange",a),this.chart.on("indicatorAdd",e),this.chart.on("indicatorRemove",e),this.chart.on("indicatorChange",e);for(let i of["indicatorAdd","indicatorRemove","indicatorChange"])this.chart.on(i,()=>this.comparing.refreshCompareDialog());this.docking.setupDock()}buildCommandPalette(){this.commandPalettePart=this.lazyPart(R.commandPalette,({WidgetCommandPalette:t})=>new t({onIndicator:e=>this.handleAddIndicator(e),onChartType:e=>this.handleChartType(e),onDrawingTool:e=>this.handleDrawingTool(e),onTimeframe:e=>this.handleTimeframe(e),onAction:e=>this.commands.handleAction(e),onClose:()=>{}},this.overlayHost,this.t,{list:()=>zi(),add:e=>zu([e,...zi().filter(n=>n!==e)])})),this.boundGlobalKeydown=t=>{if(this.handleHostHotkey(t)||this.featureState.hotkeys&&this.replay.isOpen()&&this.replay.handleReplayKey(t))return;let e=it(this.root),n=a=>this.featureState.hotkeys&&this.featureState[a];if((t.ctrlKey||t.metaKey)&&t.key==="k"){if(!e||!n("hotkeys.commandPalette")||!this.featureState.commandPalette)return;t.preventDefault(),this.commands.toggleCommandPalette()}else if((t.ctrlKey||t.metaKey)&&(t.key==="p"||t.key==="P")){if(!e||!n("hotkeys.symbolSearch")||!this.featureState.symbolSearch)return;t.preventDefault(),this.openSymbolSearch()}else if((t.ctrlKey||t.metaKey)&&!t.altKey&&!t.shiftKey&&(t.key==="s"||t.key==="S")){if(!this.layouts.layoutSession||!n("hotkeys.save")||!this.featureState.layouts||H()||!it(this.root,!0))return;t.preventDefault(),this.layouts.saveLayout()}else if(t.altKey&&!t.ctrlKey&&!t.metaKey&&!t.shiftKey&&fn[t.code]){if(t.defaultPrevented||H()||!e||Ht()||!n("hotkeys.tools"))return;t.preventDefault(),this.handleDrawingTool(fn[t.code])}else if(/^[0-9]$/.test(t.key)&&!t.ctrlKey&&!t.metaKey&&!t.altKey){if(t.defaultPrevented||!this.intervals.intervalInput||!n("intervalTyping")||H()||Ht()||!it(this.root,!0))return;let a=document.activeElement;if(a&&a!==document.body&&!this.root.contains(a))return;t.preventDefault(),this.intervals.intervalInput.open(t.key)}else if(Ii(t)!==null){if(t.defaultPrevented||!n("symbolTyping")||!this.featureState.symbolSearch||H()||Ht()||!it(this.root,!0))return;let a=document.activeElement;if(a&&a!==document.body&&!this.root.contains(a))return;t.preventDefault(),this.openSymbolSearch(Ii(t))}else if(t.altKey&&!t.ctrlKey&&!t.metaKey&&(t.code==="KeyI"||t.code==="KeyG"||t.code==="KeyR")){if(H()||!e)return;if(t.code==="KeyI"){if(!n("hotkeys.invertScale"))return;t.preventDefault(),this.chartSettings.changeSettings({invertScale:!this.chartSettings.settingsState.invertScale})}else if(t.code==="KeyR"){if(!n("hotkeys.resetView"))return;t.preventDefault(),this.resetView()}else n("hotkeys.goToDate")&&this.featureState.goToDate&&(t.preventDefault(),this.toggleGoToDate())}else if(t.key==="?"&&!t.ctrlKey&&!t.metaKey&&!t.altKey){if(H()||!e||!n("hotkeys.help")||!this.featureState.hotkeySheet)return;t.preventDefault(),this.openHotkeySheet()}},document.addEventListener("keydown",this.boundGlobalKeydown),document.addEventListener("fullscreenchange",this.onFullscreenChange),this.unregisterKeys=Cr(this.root,[this.portal])}finishSetup(t){this.chartSettings.restoreKeptSettings(),t.adapter?(this.adapter=t.adapter,this.connectStream()):this.chart.setDataTimeframe(this.state.timeframe),this.watching.watchlist&&(this.watching.watchlistInterval=setInterval(()=>this.watching.tickWatchlist(),1e3)),this.markSwitchedOff(),requestAnimationFrame(()=>{var e,n;this.destroyed||((e=this.toolbar)==null||e.tidy(),(n=this.sidebar)==null||n.tidy())}),this.refreshMarket(),this.updateUI(),queueMicrotask(()=>{var e;if(!this.destroyed)try{(e=t.onReady)==null||e.call(t,this.chart,this)}finally{this.destroyed||this.layouts.restoreSharedView()}}),this.preloadDialogsWhenIdle()}preloadDialogsWhenIdle(){let t=()=>{this.destroyed||Nh()},e=globalThis;if(e.requestIdleCallback&&e.cancelIdleCallback){let n=e.requestIdleCallback(t,{timeout:xu}),a=e.cancelIdleCallback;this.stopPreload=()=>a(n)}else{let n=setTimeout(t,Su);this.stopPreload=()=>clearTimeout(n)}}setSymbols(t){let e=La(t);this.symbols=e.names,this.symbolCatalog=e.info;let n=this.watching.watchlistStore;n&&this.watching.watchlistFromSymbols&&n.replace(n.getLists().map(a=>a.id==="default"?{...a,symbols:e.names}:a)),this.refreshSymbolTitle(),this.refreshSymbolInfo()}symbolEntries(){return this.symbols.map(t=>this.symbolCatalog.get(t)??t)}symbolInfoOf(t){return this.symbolCatalog.get(t)}chartSymbolInfo(){let t=this.chart.getSymbolInfo(),e=t&&t!==this.chartInfoAtSwitch?t:vo(this.state.symbol,t);return e?Nn(e,this.state.symbol):null}displayInfo(){return fo(this.symbolCatalog.get(this.state.symbol),this.chartSymbolInfo())??null}refreshSymbolTitle(){var t;(t=this.toolbar)==null||t.setSymbolDescription(yo(this.displayInfo()))}getWatchlists(){return this.watching.getWatchlists()}getActiveWatchlist(){return this.watching.getActiveWatchlist()}setWatchlists(t,e){return this.watching.setWatchlists(t,e)}setActiveWatchlist(t){return this.watching.setActiveWatchlist(t)}addToWatchlist(t,e){return this.watching.addToWatchlist(t,e)}removeFromWatchlist(t,e){return this.watching.removeFromWatchlist(t,e)}setQuotes(t){return this.watching.setQuotes(t)}getQuote(t){return this.watching.getQuote(t)}openPanel(t){return this.docking.openPanel(t)}closePanel(){return this.docking.closePanel()}getOpenPanel(){return this.docking.getOpenPanel()}toggleSymbolInfo(t){var a,i;let e=this.symbolInfoPanel;if(!e)return;let n=t??!e.isOpen();n&&!this.featureState.symbolInfo||(n?(a=this.docking.dock)==null||a.open("symbolInfo"):(i=this.docking.dock)==null||i.closePage("symbolInfo"))}refreshMarket(){var n;if(oe())return;let t=_i(this.chart.getSymbolInfo(),Date.now()),e=t.state==="open";(n=this.statusBar)==null||n.setMarket(t.state,this.t(e?"symbolInfo.open":"symbolInfo.closed"),this.t(e?"statusBar.marketOpen":"statusBar.marketClosed")),this.refreshSymbolInfo()}refreshSymbolInfo(){let t=this.symbolInfoPanel;!(t!=null&&t.isOpen())||this.destroyed||t.render(this.symbolInfoView())}symbolInfoView(){let t=this.state.symbol;return Jl({symbol:t,info:this.chart.getSymbolInfo(),names:this.displayInfo(),quote:this.watching.quotes.get(t),bars:this.chart.getData(),formatPrice:e=>this.formatAlertPrice(e),t:this.t,textLocale:this.textLocale(),numberLocale:this.intlLocale(),now:Date.now()})}loadNews(){let t=this.symbolInfoPanel;if(!(t!=null&&t.isOpen()))return;let e=this.options.adapter,n=this.options.news??(e!=null&&e.fetchNews?e.fetchNews.bind(e):null);this.news.load(this.state.symbol,n,a=>t.renderNews(a),this.textLocale(),()=>this.destroyed)}intlLocale(){return this.chartSettings.settingsState.numberLocale||this.options.locale||"en"}textLocale(){return this.options.locale||"en"}async setSymbol(t){var e,n,a,i;this.layouts.flushActiveLayout(),t!==this.state.symbol&&(this.chart.clearFills(),this.chartInfoAtSwitch=this.chart.getSymbolInfo()),this.state={...this.state,symbol:t},this.sessionRefPrice=null,(n=(e=this.options).onSymbolChange)==null||n.call(e,t),this.updateUI(),this.refreshSymbolTitle(),(a=this.watching.watchlist)==null||a.setActive(t),this.refreshMarket(),this.loadNews(),(i=this.layouts.layoutSession)==null||i.changed(),this.adapter&&await this.connectStream()}setWatchlistEntry(t,e){return this.watching.setWatchlistEntry(t,e)}async setTimeframe(t){this.chart.isTimeframeAllowed(t)&&(this.chosenTimeframe=t,this.intervals.rangeSeq++,await this.switchTimeframe(t))}async switchTimeframe(t){var e,n,a;if(this.state={...this.state,timeframe:t},(n=(e=this.options).onTimeframeChange)==null||n.call(e,t),this.updateUI(),(a=this.layouts.layoutSession)==null||a.changed(),this.adapter){await this.connectStream();return}if(this.chart.setDataTimeframe(t),this.options.resampleTimeframes!==!1){if(!this.baseSeries){let i=this.chart.getData();i.length>0&&(this.baseSeries=i,this.baseTimeframeMs=dn(i))}await this.switchLocalTimeframe()}}setTheme(t){let e=this.resolveIsDark(t),n=this.resolveTheme(t);this.themeOf={...this.themeOf,[e?"dark":"light"]:n},this.state={...this.state,isDark:e},this.look.set({dark:e,theme:n}),this.updateUI()}getChart(){return this.chart}setUI(t){this.ui=st(t),this.uiVariables=!0,this.uiScale=this.scaleNow(),this.applyLookTokens(),this.applyChartShapes(),this.applyLegendFont(),this.applyChartLook()}scaleNow(){if(this.ui.scale!=="auto"&&this.ui.scale!==void 0)return this.ui.scale;let t=this.root.clientWidth;return t>0?qe(t):1}applyLookTokens(){let t=kc(this.ui,this.uiScale);for(let e of[this.root,this.portal]){if(we(e,t,{variables:this.uiVariables}),this.uiVariables)continue;let n=qn(t);for(let a of mu)this.uiScale===1?e.style.removeProperty(a):e.style.setProperty(a,n[a])}}fitScale(){var e;if(this.destroyed)return;let t=this.scaleNow();if(t!==this.uiScale){if(this.ui.scale==="auto"){let n=this.root.clientWidth;if((t>this.uiScale?qe(n-Di):qe(n+Di))===this.uiScale)return}this.uiScale=t,this.applyLookTokens(),this.applyLegendFont(),this.applyChartLook(),(e=this.toolbar)==null||e.fit()}}getUI(){return st({...this.ui})}applyLegendFont(){this.chart.setLegend({fontFamily:this.ui.font.mono,fontSize:tt(Math.round(this.ui.font.size*this.uiScale),-1)})}applyChartLook(){var n,a;let t=this.options.chartOptions;t!=null&&t.barLayout||this.chart.setBarLayout(this.ui.density==="compact"?"classic":"golden");let e=this.scaledChartSizes();(n=t==null?void 0:t.font)!=null&&n.family?Object.keys(e).length>0&&this.chart.setFont(e):this.chart.setFont({family:this.ui.font.mono,...(a=t==null?void 0:t.font)!=null&&a.textFamily?{}:{textFamily:this.ui.font.family},...e})}scaledChartSizes(){var o,l,h;let t=(o=this.options.chartOptions)==null?void 0:o.font;if((t==null?void 0:t.sizeSmall)!==void 0||(t==null?void 0:t.sizeMedium)!==void 0||(t==null?void 0:t.sizeLarge)!==void 0)return{};let e=(h=(l=this.chart).getFont)==null?void 0:h.call(l);if(!e)return{};let n={sizeSmall:e.sizeSmall,sizeMedium:e.sizeMedium,sizeLarge:e.sizeLarge},a=this.drawingEdit.chartFontWritten;if((!a||a.sizeSmall!==n.sizeSmall||a.sizeMedium!==n.sizeMedium||a.sizeLarge!==n.sizeLarge)&&(this.chartFontBase=n),this.uiScale===1&&!a)return{};let i=this.chartFontBase??n,r=d=>this.uiScale===1?d:Math.round(d*this.uiScale),s={sizeSmall:r(i.sizeSmall),sizeMedium:r(i.sizeMedium),sizeLarge:r(i.sizeLarge)};return this.drawingEdit.chartFontWritten=this.uiScale===1?null:s,s}applyChartShapes(){this.chart.setShapes({tagRadius:this.ui.tagRadius})}destroy(){var t,e,n,a,i,r,s,o,l,h,d,u,p,w,g,b,v,k,S,L,T,M,B,W,vt,yt,kt,xt,St,Ct,Tt,Lt,Et,At,Pt,Yn,ta,ea,na,aa,ia,ra,sa,oa,la,ca,ha,da,ua;if(!this.destroyed){this.destroyed=!0,this.scope.dispose(),(t=this.stopPreload)==null||t.call(this),(e=this.stopKeyboardInset)==null||e.call(this),this.stopKeyboardInset=null,(n=this.stopNarrow)==null||n.call(this),(a=this.docking.dockObserver)==null||a.disconnect(),(i=this.scaleObserver)==null||i.disconnect(),(r=this.drawingEdit.inlineText)==null||r.close(),this.stopNarrow=null,(s=this.stopFormControls)==null||s.call(this),this.stopFormControls=null,this.boundGlobalKeydown&&document.removeEventListener("keydown",this.boundGlobalKeydown),document.removeEventListener("fullscreenchange",this.onFullscreenChange),this.unregisterKeys(),this.tooltip.destroy(),this.legend.legendFrame&&cancelAnimationFrame(this.legend.legendFrame),(o=this.indicatorLegend)==null||o.destroy(),this.portal.remove(),document.fullscreenElement===this.root&&document.exitFullscreen().catch(()=>{}),this.layouts.flushActiveLayout(),(l=this.commandPalettePart)==null||l.destroy(),(h=this.symbolSearchPart)==null||h.destroy(),(d=this.hotkeySheetPart)==null||d.destroy(),this.replay.destroy(),(u=this.dragDrop)==null||u.detach(),(p=this.alerting.alertsPanel)==null||p.destroy(),(w=this.objectTree)==null||w.destroy(),(g=this.indicatorSettingsPart)==null||g.destroy(),(b=this.indicatorPickerPart)==null||b.destroy(),(v=this.drawingStyle)==null||v.destroy(),(k=this.drawingSettingsPart)==null||k.destroy(),(S=this.menus.drawingMenu)==null||S.destroy(),(L=this.menus.clearMenu)==null||L.destroy(),(M=(T=this.drawingEdit).cancelTextPrompt)==null||M.call(T),(B=this.drawingEdit.selectionToolbar)==null||B.destroy(),this.drawingEdit.selectionToolbarFrame!==null&&cancelAnimationFrame(this.drawingEdit.selectionToolbarFrame),(W=this.menus.chartMenu)==null||W.destroy(),(vt=this.legend.legendMenu)==null||vt.destroy();for(let is of this.hostMenus)is.destroy();this.hostMenus.clear(),(yt=this.templatePrompt)==null||yt.destroy(),(kt=this.chartSettings.chartTemplatePrompt)==null||kt.destroy(),(xt=this.drawingEdit.drawingTemplatePrompt)==null||xt.destroy(),(St=this.intervals.intervalInput)==null||St.destroy(),(Ct=this.markerTip)==null||Ct.remove(),(Tt=this.layouts.layoutSession)==null||Tt.destroy(),(Lt=this.layouts.layoutsUI)==null||Lt.destroy(),this.chartSettings.settingsListeners.clear(),(Et=this.trading.accountPanel)==null||Et.destroy(),(At=this.trading.orderTicket)==null||At.destroy(),this.trading.accountFrame&&cancelAnimationFrame(this.trading.accountFrame),(Pt=this.trading.bracketBar)==null||Pt.destroy(),(Yn=this.alerting.alertNotifier)==null||Yn.destroy(),(ta=this.trading.depthLadder)==null||ta.destroy(),(ea=this.dataWindow)==null||ea.destroy(),this.watching.watchlistInterval&&clearInterval(this.watching.watchlistInterval),this.marketTimer&&clearInterval(this.marketTimer),this.clockTimer&&clearInterval(this.clockTimer),this.onPageShown&&document.removeEventListener("visibilitychange",this.onPageShown),this.onPageShown=null,(na=this.chartNav)==null||na.destroy(),(aa=this.symbolInfoPanel)==null||aa.destroy(),(ia=this.docking.dock)==null||ia.destroy(),(sa=(ra=this.watching).stopQuotes)==null||sa.call(ra),this.watching.stopQuotes=null,(oa=this.watching.watchlist)==null||oa.destroy(),(la=this.toolbar)==null||la.destroy(),(ca=this.sidebar)==null||ca.destroy(),(ha=this.settingsPart)==null||ha.destroy(),(da=this.statusBar)==null||da.destroy(),(ua=this.goToDatePart)==null||ua.destroy(),this.loading.destroy(),this.historyPill.destroy(),this.chart.destroy(),this.root.remove(),mr()}}handleSymbolClick(){this.featureState.symbolSearch&&this.openSymbolSearch()}openSymbolSearch(t){var n;let e=t===void 0?"":((n=this.symbolSearchPart)!=null&&n.isLoading()?this.typedWhileLoading:"")+t;this.typedWhileLoading=e,this.whenLoaded(this.symbolSearchPart,()=>this.featureState.symbolSearch,a=>{this.typedWhileLoading="",a.open({symbols:this.symbolEntries(),current:this.state.symbol,currentInfo:this.chartSymbolInfo(),search:this.symbolSearchFn(),query:t===void 0?void 0:e,hint:this.sheetKeyOn("symbolTyping")?this.t("symbolSearch.typeHint"):void 0})})}withSymbolSearch(t,e){this.typedWhileLoading="",this.whenLoaded(this.symbolSearchPart,t,e)}symbolSearchFn(){if(this.options.searchSymbols)return this.options.searchSymbols;let t=this.adapter;if(t!=null&&t.searchSymbols)return(e,n)=>t.searchSymbols(e,{signal:n,limit:50})}handleTimeframe(t){this.setTimeframe(t)}toggleFullscreen(){if(document.fullscreenElement===this.root){document.exitFullscreen().catch(()=>{});return}this.root.requestFullscreen().catch(t=>{this.say(t instanceof Error?t.message:this.t("toast.fullscreenUnavailable"),"error")})}drawingToolName(t){var a;let e=`tool.${t}`,n=this.t(e);return n===e?((a=this.chart.getDrawingToolDescriptor(t))==null?void 0:a.name)??t:n}chartOffset(){let t=this.chartContainer.getBoundingClientRect(),e=this.root.getBoundingClientRect();return{x:t.left-e.left,y:t.top-e.top}}setFeatures(t){var a,i;let e=this.featureState;this.featureState={...e,...In(t)};let n=r=>e[r]!==this.featureState[r];this.markSwitchedOff(),this.closeSwitchedOff(r=>e[r]&&!this.featureState[r]),n("selectionToolbar")&&this.drawingEdit.updateSelectionToolbar(),n("indicatorLegend")&&(this.chart.setPaneTitlesVisible(!this.featureState.indicatorLegend),this.legend.scheduleLegend()),n("menu.priceAxisAdd")&&this.chart.setFeatures({priceAxisAddButton:this.priceAxisAddDefault&&this.featureState["menu.priceAxisAdd"]}),n("dragDropImport")&&(this.featureState.dragDropImport?(a=this.dragDrop)==null||a.attach():(i=this.dragDrop)==null||i.detach()),["toolbar","sidebar","statusBar","accountPanel"].some(n)&&this.chart.resize()}getFeatures(){return{...this.featureState}}isFeatureOn(t){return this.featureState[t]===!0}closeSwitchedOff(t){t("replay")&&this.replay.isOpen()&&this.replay.exitReplay();let e=[["alerts",()=>{var n;return(n=this.docking.dock)==null?void 0:n.closePage("alerts")}],["objectTree",()=>{var n;return(n=this.docking.dock)==null?void 0:n.closePage("objectTree")}],["symbolInfo",()=>{var n;return(n=this.docking.dock)==null?void 0:n.closePage("symbolInfo")}],["dataWindow",()=>{var n;return(n=this.docking.dock)==null?void 0:n.closePage("dataWindow")}],["accountPanel",()=>this.trading.toggleAccountPanel(!1)],["orderTicket",()=>{var n;return(n=this.trading.orderTicket)==null?void 0:n.close()}],["depthLadder",()=>{var n;return(n=this.docking.dock)==null?void 0:n.closePage("depthLadder")}],["goToDate",()=>{var n;return(n=this.goToDate)==null?void 0:n.close()}],["settings",()=>{var n;return(n=this.settings)==null?void 0:n.close()}],["indicatorSettings",()=>{var n;return(n=this.indicatorSettings)==null?void 0:n.close()}],["toolbar.indicators",()=>{var n;return(n=this.indicatorPicker)==null?void 0:n.close()}],["drawingSettings",()=>{var n;return(n=this.drawingSettings)==null?void 0:n.close(!1)}],["sidebar",()=>{var n;return(n=this.drawingStyle)==null?void 0:n.close()}],["commandPalette",()=>{var n;return(n=this.commandPalette)==null?void 0:n.close()}],["hotkeySheet",()=>{var n;return(n=this.hotkeySheet)==null?void 0:n.close()}],["symbolSearch",()=>{var n;return(n=this.symbolSearch)==null?void 0:n.close()}],["compare",()=>{var n;(n=this.symbolSearch)!=null&&n.isComparing()&&this.symbolSearch.close()}],["menu.chart",()=>{var n;return(n=this.menus.chartMenu)==null?void 0:n.close()}],["menu.priceAxisAdd",()=>{var n;return(n=this.menus.chartMenu)==null?void 0:n.close()}],["menu.drawing",()=>{var n;return(n=this.menus.drawingMenu)==null?void 0:n.close()}],["indicatorLegend",()=>{var n;return(n=this.legend.legendMenu)==null?void 0:n.close()}],["indicatorLegend.more",()=>{var n;return(n=this.legend.legendMenu)==null?void 0:n.close()}]];for(let[n,a]of e)t(n)&&a()}addHotkey(t){let e=Sd(t.keys);if(!e)return console.warn(`[ChartWidget] Can't read the shortcut "${t.keys}": modifiers (Ctrl, Alt, Shift) and a key, joined by +.`),null;Ld(e)&&console.warn(`[ChartWidget] The chart answers ${t.keys} itself (drawings, scrolling or zoom): both will run.`);let n={spec:t,parsed:e};return this.hostHotkeys=[...this.hostHotkeys,n],{remove:()=>{this.hostHotkeys=this.hostHotkeys.filter(a=>a!==n)}}}handleHostHotkey(t){var i;if(this.hostHotkeys.length===0||!this.featureState.hotkeys||t.isComposing||t.keyCode===229||(i=t.getModifierState)!=null&&i.call(t,"AltGraph")||t.defaultPrevented||H()||Ed(t)||Ht())return!1;let e=this.hostHotkeys.find(r=>Cd(t,r.parsed));if(!e)return!1;let n=!e.parsed.ctrl&&!e.parsed.alt;if(!it(this.root,n))return!1;let a=document.activeElement;return n&&a&&a!==document.body&&!this.root.contains(a)?!1:(t.preventDefault(),e.spec.onPress(t),!0)}paintWatermark(){this.chart.setWatermark(Se(this.state.symbol).ticker.replace("USDT"," / USDT"),{fontSize:Cu,color:this.state.isDark?Tu:Lu})}keepingLook(t){var a,i,r;this.chartSettings.settingsEdit&&((a=this.settings)==null||a.close());let e=((r=(i=this.chart).getOverrides)==null?void 0:r.call(i,{layer:"user"}))??{},n=Object.fromEntries(Mu.filter(s=>e[s]!==void 0).map(s=>[s,e[s]]));t(),Object.keys(n).length>0&&this.chart.applyOverrides(n,{layer:"user"})}sheetKeyOn(t){let e=this.featureState;if(!e.hotkeys||!e[t])return!1;switch(t){case"hotkeys.commandPalette":return e.commandPalette;case"hotkeys.symbolSearch":return e.symbolSearch;case"hotkeys.goToDate":return e.goToDate;case"hotkeys.save":return e.layouts&&this.layouts.layoutSession!==null;case"hotkeys.help":return e.hotkeySheet;case"intervalTyping":return this.intervals.intervalInput!==null;case"symbolTyping":return e.symbolSearch;default:return!0}}markSwitchedOff(){var e,n,a,i;let t=oo(this.featureState);for(let r of[this.root,this.portal])t?r.dataset.tcwOff=t:delete r.dataset.tcwOff;(e=this.toolbar)==null||e.setSymbolSearch(this.featureState.symbolSearch),(n=this.toolbar)==null||n.tidy(),(a=this.sidebar)==null||a.tidy(),this.docking.syncRail(),(i=this.statusBar)==null||i.fit()}addToolbarButton(t){if(!this.toolbar)return null;let e=this.toolbar,n=e.addHostButton(t);return e.tidy(),{element:n,setActive:a=>ja(n,a,t.toggle===!0),setText:a=>void Wa(n,t.label,a),remove:()=>{n.remove(),e.tidy()}}}addToolbarDropdown(t){let e=this.toolbar;if(!e)return null;let n=new P(this.root,t.label);this.hostMenus.add(n);let a=e.addHostButton({id:t.id,label:t.label,icon:t.icon,text:t.text,side:t.side,onClick:i=>{if(n.isOpen()){n.close();return}let r=t.items();if(r.length===0)return;let s=e.menuAnchor(i);n.openUnder(me([],r),s,o=>be(o,r))}});return a.setAttribute("aria-haspopup","menu"),a.setAttribute("aria-expanded","false"),e.tidy(),{element:a,setText:i=>void Wa(a,t.label,i),remove:()=>{n.destroy(),this.hostMenus.delete(n),a.remove(),e.tidy()}}}addSidebarButton(t){let e=this.sidebar;if(!e)return null;let n=e.addHostButton(t);return{element:n,setActive:a=>ja(n,a,t.toggle===!0),remove:()=>{n.remove(),e.tidy()}}}addStatusBarItem(t){if(!this.statusBar)return null;let e=this.statusBar.addHostItem(t);return{element:e,setText:n=>{e.textContent=n,t.label&&t.label!==n?e.setAttribute("aria-label",`${t.label}: ${n}`):e.removeAttribute("aria-label")},remove:()=>e.remove()}}getSlot(t){var e,n,a,i,r;switch(t){case"toolbar.left":return((e=this.toolbar)==null?void 0:e.hostSlot("left"))??null;case"toolbar.right":return((n=this.toolbar)==null?void 0:n.hostSlot("right"))??null;case"sidebar":return((a=this.sidebar)==null?void 0:a.hostSlot())??null;case"statusBar.left":return((i=this.statusBar)==null?void 0:i.hostSlot("left"))??null;case"statusBar.right":return((r=this.statusBar)==null?void 0:r.hostSlot("right"))??null;case"chart":return this.hostLayer||(this.hostLayer=document.createElement("div"),this.hostLayer.className="tcw-host-layer",this.chartContainer.appendChild(this.hostLayer)),this.hostLayer;default:return null}}toggleAccountPanel(t){return this.trading.toggleAccountPanel(t)}clockNow(){let t=Date.now(),e=this.displayTimezone(),n=i=>String(i).padStart(2,"0"),{time:a}=j(t,e);return{time:`${a}:${n(new Date(t).getUTCSeconds())}`,zone:$t(jt(e,t))}}refreshDrawingsState(){var n;let t=this.chart.getDrawings()??[],e=t.length>0;(n=this.sidebar)==null||n.setDrawingsState({locked:e&&t.every(a=>a.locked),hidden:e&&t.every(a=>!a.visible)})}displayTimezone(){let t=xe(this.chartSettings.settingsState.timezone);return t==="exchange"?this.chart.getEffectiveTimeZone():t}toggleGoToDate(){this.whenLoaded(this.goToDatePart,()=>this.featureState.goToDate,t=>this.toggleLoadedGoToDate(t))}toggleLoadedGoToDate(t){if(t.isOpen()){t.close();return}let e=this.chart.getData();if(e.length===0)return;let n=this.displayTimezone(),a=dt(e),i=l=>j(l*a,n),r=e[e.length-1].time,s=this.chart.getVisibleTimeRange()??{from:e[0].time,to:r},o=j(Date.now(),n).date;t.open({date:i(r),range:{from:i(s.from),to:i(s.to)},withTime:!(A(this.state.timeframe)>=ku),max:o,today:o})}goTo(t){let e=this.chart.getData(),n=this.displayTimezone();if(e.length===0)return;let a=dt(e);if(t.kind==="date"){let s=ee(t.date,t.time,n);if(s===null)return;this.chart.goToTime(s/a),s/a<e[0].time&&this.say(this.t("range.beforeData"));return}let i=ee(t.from.date,t.from.time,n),r=ee(t.to.date,t.to.time,n);i===null||r===null||(this.chart.setVisibleRange(i/a,r/a),Math.min(i,r)/a<e[0].time&&this.say(this.t("range.beforeData")))}showMarkerTip(t){let{marker:e}=t;if(!e){this.markerTip&&(this.markerTip.hidden=!0);return}this.markerTip||(this.markerTip=document.createElement("div"),this.markerTip.className="tcw-marker-tip",this.markerTip.setAttribute("role","tooltip"),this.chartContainer.appendChild(this.markerTip));let n=e.direction==="long"?this.t("account.long"):e.direction==="short"?this.t("account.short"):this.t("markers.neutral"),a=document.createElement("strong");a.textContent=e.label?`${e.label} · ${e.source}`:e.source;let i=document.createElement("div");i.textContent=`${n} · ${this.formatAlertPrice(e.price)} · ${y(this.t("markers.confidence"),{pct:Math.round(e.confidence*100)})}`;let r=document.createElement("div"),{date:s,time:o}=j(e.time,this.displayTimezone());r.textContent=`${s} ${o}`,this.markerTip.replaceChildren(a,i,r),this.markerTip.hidden=!1;let l=this.chartContainer.getBoundingClientRect(),h=Math.min(t.x+12,Math.max(0,l.width-this.markerTip.offsetWidth-4)),d=Math.max(0,t.y-this.markerTip.offsetHeight-10);this.markerTip.style.left=`${h}px`,this.markerTip.style.top=`${d}px`}applyIndicatorTemplate(t){if(!this.featureState.indicatorTemplates)return;let e=this.templates.get(t);e&&(this.chart.applyIndicatorSetup(e.indicators),this.syncIndicatorsFromChart(),this.updateUI(),this.say(y(this.t("templates.applied"),{name:e.name})))}promptSaveIndicatorTemplate(){if(this.featureState.indicatorTemplates){if(this.chart.getActiveIndicators().length===0){this.say(this.t("templates.nothing"),"error");return}this.templatePrompt??(this.templatePrompt=new Pe(this.root,this.t)),this.templatePrompt.open({title:this.t("templates.saveTitle"),submitLabel:this.t("common.save"),placeholder:this.t("templates.namePlaceholder"),onSubmit:t=>{var e;try{this.templates.save(t,this.chart.getIndicatorSetup())}catch(n){throw this.say(this.t("templates.saveFailed"),"error"),n}(e=this.indicatorPicker)==null||e.setTemplates(this.templateNames()),this.say(y(this.t("templates.saved"),{name:t}))}})}}setData(t){this.localSeq++,this.baseSeries=t,this.baseTimeframeMs=dn(t),this.applyTimeframeData(),this.adapter||this.loading.end()}async switchLocalTimeframe(){if(!this.baseSeries)return;let t=++this.localSeq,e=this.lastLocalSwitchMs>=bu||this.baseSeries.length>=fu;try{if(e&&(this.loading.begin(this.chart.getData().length>0,!0),await yu(),t!==this.localSeq||this.destroyed))return;this.applyTimeframeData()}finally{t===this.localSeq&&this.loading.end()}}applyTimeframeData(){if(!this.baseSeries)return;let t=performance.now(),e=A(this.state.timeframe);if(this.baseTimeframeMs>0&&e>this.baseTimeframeMs){let n=this.chart.getExchangeTimeZone()??null;this.chart.setData(pr(this.baseSeries,this.state.timeframe,this.resampleOptions(n))),this.builtInZone=n}else this.chart.setData(this.baseSeries),this.builtInZone=void 0;this.lastLocalSwitchMs=performance.now()-t}resampleOptions(t){return{weekStartsOn:this.options.weekStartsOn??1,timeZone:t??void 0}}rebuildForZone(){if(this.adapter||this.builtInZone===void 0)return;let t=this.chart.getExchangeTimeZone()??null;if(t===this.builtInZone)return;if(!ds(this.state.timeframe)){this.builtInZone=t;return}let e=this.timeToKeepInView();this.applyTimeframeData(),e!==null&&this.chart.scrollTo(e)}timeToKeepInView(){if(!this.chart.isTimeAligned())return null;let t=this.chart.getVisibleTimeRange(),e=this.chart.getData();if(!t||e.length<2||t.to>=e[e.length-1].time)return null;let n=e.findIndex(a=>a.time===t.from);return n<0?null:t.from-(e[n+1].time-t.from)/2}handleDataUpdate(t){if(t.kind==="bars"){t.length>0&&this.loading.isActive()&&(this.loading.end(),this.state.connectionState==="error"&&this.setConnectionState("connected",this.t("status.live")));return}if(t.kind==="error"){this.loading.isActive()&&(this.loading.fail(this.t("status.connectionFailed")),this.setConnectionState("error",t.error||this.t("status.connectionFailed")));return}if(t.kind==="connection")switch(t.connection.state){case"connected":this.loading.hasFailed()&&this.loading.end(),!this.loading.isActive()&&this.state.connectionState!=="connected"&&this.setConnectionState("connected",this.t("status.live"));break;case"reconnecting":this.loading.isActive()||this.setConnectionState("connecting",this.t("status.connecting"));break;case"error":this.loading.isActive()||this.setConnectionState("error",this.t("status.connectionFailed"));break}}setConnectionState(t,e){this.state={...this.state,connectionState:t,connectionMessage:e},this.updateUI()}handleToggleFavorite(t){var n;let e=this.favoritesStore.toggle(t);(n=this.sidebar)==null||n.setFavorites(this.favoritesStore.list()),this.say(e?this.t("toast.pinned"):this.t("toast.unpinned"))}exportState(){return this.layouts.exportState()}async importState(t){return this.layouts.importState(t)}overViewerTypeOptions(t,e){let n={...Oc(t)?{[t]:{}}:{},...e};if(Object.keys(n).length!==0)return{...this.chartSettings.getSettings().chartTypeOptions,...n}}async copyChartImage(){let t=await this.chart.copyScreenshot();this.say(t?this.t("toast.imageCopied"):this.t("toast.imageCopyFailed"),t?"info":"error")}async copyShareLink(){return this.layouts.copyShareLink()}setDepth(t){return this.trading.setDepth(t)}startBracket(t){return this.trading.startBracket(t)}openIndicatorSettings(t){this.whenLoaded(this.indicatorSettingsPart,()=>this.featureState.indicatorSettings,e=>this.showIndicatorSettings(e,t))}showIndicatorSettings(t,e){var o;let n=this.chart.getActiveIndicators(),a=n.find(l=>l.instanceId===e);if(!a)return;let i=this.chart.getIndicatorStyle(e),r=a.descriptor.placement==="panel"||!!a.pane,s=((o=(this.chart.getIndicatorSetup()??[]).find(l=>l.instanceId===e))==null?void 0:o.levels)!==void 0;this.chart.beginIndicatorEdit(e),t.open({instanceId:e,indicatorId:a.id,name:a.descriptor.name,defaults:a.descriptor.defaultConfig,params:a.params,inputs:a.descriptor.inputs,lineSources:Iu(e,n,this.t),plots:a.descriptor.plots,colors:i==null?void 0:i.colors,lineWidth:i==null?void 0:i.lineWidths[0],plotStyles:i==null?void 0:i.plots,intervals:this.chart.getIndicatorIntervals(e)??null,levels:r?this.chart.getIndicatorLevels(e):void 0,defaultLevels:a.descriptor.levels,ownLevels:s,scale:r?void 0:this.chart.getIndicatorScale(e)})}async addCompareSymbol(t,e="percent"){return this.comparing.addCompareSymbol(t,e)}refreshPriceTexts(){var t;this.alerting.refreshAlerts(),this.trading.refreshAccountSoon(),(t=this.dataWindow)!=null&&t.isOpen()&&this.dataWindow.render(this.docking.buildDataWindowModel())}formatMoney(t){return this.formatNumber(t,Math.min(de(this.chart.getPriceStep()),Eu))}formatVolume(t){return us(t,this.chartSettings.settingsState.numberLocale||"en-US")}formatNumber(t,e){let n=this.chartSettings.settingsState.numberLocale||void 0;return t.toLocaleString(n,{minimumFractionDigits:e,maximumFractionDigits:e})}formatAlertPrice(t,e=t){var r,s;if((s=(r=this.chart).getPriceFormatter)!=null&&s.call(r)||this.chartSetsDecimals())return this.chart.formatPrice(t);let n=Math.abs(e),a=n>=1e3?2:n>=1?4:6,i=this.chartSettings.settingsState.numberLocale||void 0;return t.toLocaleString(i,{minimumFractionDigits:2,maximumFractionDigits:a})}indicatorValueText(t,e,n){return e?this.chart.formatPrice(t):sd(t,n)}chartSetsDecimals(){var t,e,n,a,i,r;return((n=(e=(t=this.chart).getMarket)==null?void 0:e.call(t))==null?void 0:n.pricePrecision)!=null||((r=(i=(a=this.chart).getSymbolInfo)==null?void 0:i.call(a))==null?void 0:r.pricePrecision)!=null}handleChartType(t){let e=this.state.chartType;t!==e&&(this.applyChartType(t),this.chart.recordUndo({subject:"chartType",undo:()=>this.applyChartType(e),redo:()=>this.applyChartType(t)}))}applyChartType(t){var e;this.state={...this.state,chartType:t},this.chart.setChartType(t),(e=this.settings)==null||e.refresh(this.chartSettings.shownSettings(),t),this.updateUI()}handleAddIndicator(t){var e;return this.chart.addIndicator(t,((e=this.indicatorDefaults.get(t))==null?void 0:e.params)??{})!==null}saveIndicatorDefault(t,e){var a,i;if(!this.indicatorDefaults.save(t,e)){this.say(this.t("indicatorSettings.defaultSaveFailed"),"error");return}this.chart.setIndicatorDefaults(t,e.style);let n=((i=(a=this.chart.getAvailableIndicators())==null?void 0:a.find(r=>r.id===t))==null?void 0:i.shortName)??t.toUpperCase();this.say(y(this.t("indicatorSettings.defaultSaved"),{name:n}))}handleRemoveIndicator(t){this.chart.removeIndicator(t)}keysShown(t,e){if(this.sheetKeyOn(t))return this.hostHotkeys.some(n=>n.parsed.display.join("+").toLowerCase()===e.toLowerCase())?void 0:e}openHotkeySheet(){this.whenLoaded(this.hotkeySheetPart,()=>this.featureState.hotkeySheet,t=>t.open({isOn:e=>this.sheetKeyOn(e),extra:this.hostHotkeys.map(e=>({keys:e.parsed.display,text:e.spec.label}))}))}handleDrawingTool(t){this.state={...this.state,activeTool:t},this.chart.setDrawingTool(t),this.updateUI()}handleCancelDrawing(){this.state={...this.state,activeTool:null},this.chart.setDrawingTool(null),this.chart.setEraserMode(!1),this.chart.setZoomAreaMode(!1),this.updateUI()}handleToggleStayInDrawing(){let t=!this.state.stayInDrawing;this.state={...this.state,stayInDrawing:t},this.chart.setStayInDrawingMode(t),this.updateUI()}handleToggleMagnet(){let t=this.state.magnetEnabled?this.state.magnetStrong?"off":"strong":"weak";this.state={...this.state,magnetEnabled:t!=="off",magnetStrong:t==="strong"},this.chart.setDrawingMagnetMode(t),this.updateUI()}handleToggleTheme(){if(!this.featureState.themeToggle)return;let t=!this.state.isDark;this.state={...this.state,isDark:t},this.look.set({dark:t,theme:t?this.themeOf.dark:this.themeOf.light}),this.updateUI()}lazyPart(t,e){return new Oh(t,e,n=>n.destroy(),()=>this.say(this.t("common.partFailed"),"error"))}whenLoaded(t,e,n){if(!t||!e())return;let a=t.now();if(a){n(a);return}let i=t.isLoading();this.waitingShow.set(t,n),!i&&t.load().then(r=>{let s=this.waitingShow.get(t);this.waitingShow.delete(t),r&&s&&!this.destroyed&&e()&&s(r)})}cancelWaiting(t){return t!==null&&t.isLoading()&&this.waitingShow.delete(t)}resetView(){this.chart.fitContent(),this.chartSettings.changeSettings({autoScale:!0})}toast(t,e="info",n){let a=document.createElement("div");a.className=`tcw-toast ${e==="error"?"tcw-toast-error":""}`,a.setAttribute("role",e==="error"?"alert":"status");let i=n?m(n,14):"";if(i){let o=document.createElement("span");o.className="tcw-toast-icon",o.innerHTML=i,a.appendChild(o)}a.appendChild(document.createTextNode(t));let r=o=>o.querySelector(".tcw-modal-backdrop:not([hidden])")!==null,s=r(this.portal)?this.portal:this.root;a.classList.toggle("tcw-toast-over",s===this.portal||r(this.root)),s.appendChild(a),requestAnimationFrame(()=>a.classList.add("tcw-toast-in")),setTimeout(()=>{a.classList.remove("tcw-toast-in"),a.addEventListener("transitionend",()=>a.remove(),{once:!0}),setTimeout(()=>a.remove(),400)},3500)}say(t,e="info",n){(this.featureState.toasts||e==="error")&&this.toast(t,e,n)}getLayoutSession(){return this.layouts.getLayoutSession()}getSymbol(){return this.state.symbol}getTimeframe(){return this.state.timeframe}captureLayout(){return this.layouts.captureLayout()}async restoreLayout(t){return this.layouts.restoreLayout(t)}getLayoutContent(){return this.layouts.getLayoutContent()}async applyLayoutContent(t){return this.layouts.applyLayoutContent(t)}getSettings(){return this.chartSettings.getSettings()}setCrosshairCursor(t){wa(t)&&this.setSettings({crosshairCursor:t})}getCrosshairCursor(){return this.chartSettings.settingsState.crosshairCursor}setSettings(t){return this.chartSettings.setSettings(t)}onSettingsChange(t){return this.chartSettings.onSettingsChange(t)}async saveLayout(){return this.layouts.saveLayout()}async openLayout(t){return this.layouts.openLayout(t)}clearSavedLayout(t){return this.layouts.clearSavedLayout(t)}syncIndicatorsFromChart(){var e;let t=new Map;for(let n of this.chart.getActiveIndicators())t.set(n.instanceId,{id:n.id,label:Ce(n,this.t)});this.state={...this.state,activeIndicators:t},this.updateUI(),(e=this.indicatorPicker)==null||e.setCounts(this.indicatorCounts())}toggleIndicatorPicker(){var t;if((t=this.indicatorPicker)!=null&&t.isOpen()){this.indicatorPicker.close();return}this.cancelWaiting(this.indicatorPickerPart)||this.whenLoaded(this.indicatorPickerPart,()=>this.featureState["toolbar.indicators"],e=>{e.isOpen()||(e.open({items:this.indicatorPickerItems(),favorites:this.indicatorFavorites.list(),templates:this.featureState.indicatorTemplates?this.templateNames():null,counts:this.indicatorCounts()}),this.markOpen("indicators",!0))})}indicatorPickerItems(){return(this.chart.getAvailableIndicators()??[]).filter(t=>!ke.has(t.id)&&this.chart.isIndicatorAllowed(t.id)!==!1).map(t=>({id:t.id,name:t.name,shortName:t.shortName??t.id.toUpperCase(),placement:t.placement==="panel"?"panel":"overlay",category:ps(t)}))}indicatorCounts(){let t=new Map;for(let{id:e}of this.state.activeIndicators.values())t.set(e,(t.get(e)??0)+1);return t}templateNames(){return this.templates.list().map(t=>t.name)}toggleReplay(){this.replay.toggleReplay()}replayFrom(t,e=!1){this.replay.replayFrom(t,e)}replayHost(){return{chart:()=>this.chart,root:this.root,chartContainer:this.chartContainer,options:this.options,t:t=>this.t(t),isOn:()=>this.featureState.replay,isDestroyed:()=>this.destroyed,loading:this.loading,symbol:()=>this.state.symbol,timeframe:()=>this.state.timeframe,adapter:()=>this.adapter,baseSeries:()=>this.baseSeries,baseTimeframeMs:()=>this.baseTimeframeMs,resampleOptions:t=>this.resampleOptions(t),textLocale:()=>this.textLocale(),intlLocale:()=>this.intlLocale(),say:(t,e)=>this.say(t,e),markActive:t=>this.markOpen("replay",t),bodyEl:()=>this.bodyEl()}}placeDrawingButton(){let t=this.bodyEl();if(!this.sidebar||!t)return;let e=this.chartContainer.getBoundingClientRect().left-t.getBoundingClientRect().left;this.sidebar.setPlotLeft(e+this.chart.getPlotRect().x)}bodyEl(){return this.root.querySelector(":scope > .tcw-body")}async connectStream(){if(!this.adapter)return;let t=++this.connectSeq;this.state={...this.state,connectionState:"connecting",connectionMessage:this.t("status.connecting")},this.updateUI(),this.loading.begin(this.chart.getData().length>0);try{if(this.chart.disconnectStream(),await this.chart.connect({adapter:this.adapter,symbol:this.state.symbol,timeframe:this.state.timeframe,historyLimit:this.options.historyLimit??500,historyPageSize:this.options.historyPageSize}),t!==this.connectSeq||this.destroyed)return;this.paintWatermark(),this.layouts.applySymbolLayout(this.state.symbol),this.loading.hasFailed()?this.state={...this.state,connectionState:"error"}:(this.loading.end(),this.state={...this.state,connectionState:"connected",connectionMessage:this.t("status.live")}),this.comparing.refetchCompares()}catch(e){if(t!==this.connectSeq||this.destroyed)return;this.loading.fail(this.t("status.connectionFailed")),this.state={...this.state,connectionState:"error",connectionMessage:e instanceof Error?e.message:this.t("status.connectionFailed")}}this.updateUI()}updateUI(){var t,e,n;this.refreshDrawingsState(),this.legend.scheduleLegend(),(t=this.toolbar)==null||t.update(this.state),(e=this.sidebar)==null||e.update(this.state),(n=this.statusBar)==null||n.update({connectionState:this.state.connectionState,message:this.state.connectionMessage,symbol:this.state.symbol,timeframe:this.state.timeframe})}markOpen(t,e){let n=this.openRoles.peek();if(n.has(t)===e)return;let a=new Set(n);e?a.add(t):a.delete(t),this.openRoles.set(a)}resolveIsDark(t){return t===void 0||t==="dark"?!0:t==="light"?!1:typeof t=="object"&&t.background?this.isColorDark(t.background):!0}resolveTheme(t){return t===void 0||t==="dark"?Ie:t==="light"?pa:typeof t=="object"?t:Ie}isColorDark(t){if(t.startsWith("#")&&t.length>=7){let e=parseInt(t.slice(1,3),16),n=parseInt(t.slice(3,5),16),a=parseInt(t.slice(5,7),16);return e+n+a<384}return!0}comparingHost(){let t=this;return{get adapter(){return t.adapter},get chart(){return t.chart},get destroyed(){return t.destroyed},get featureState(){return t.featureState},get options(){return t.options},refreshObjects:(...e)=>t.docking.refreshObjects(...e),refreshScaleSwitches:(...e)=>t.chartSettings.refreshScaleSwitches(...e),say:(...e)=>t.say(...e),scheduleLegend:(...e)=>t.legend.scheduleLegend(...e),get settings(){return t.settings},get settingsState(){return t.chartSettings.settingsState},showScaleMode:(...e)=>t.chartSettings.showScaleMode(...e),shownSettings:(...e)=>t.chartSettings.shownSettings(...e),get state(){return t.state},symbolEntries:(...e)=>t.symbolEntries(...e),get symbolLoads(){return t.symbolLoads},get symbolSearch(){return t.symbolSearch},symbolSearchFn:(...e)=>t.symbolSearchFn(...e),get t(){return t.t},withSymbolSearch:(...e)=>t.withSymbolSearch(...e)}}watchingHost(){let t=this;return{get chart(){return t.chart},chartSymbolInfo:(...e)=>t.chartSymbolInfo(...e),closePanelByHand:(...e)=>t.docking.closePanelByHand(...e),get destroyed(){return t.destroyed},get options(){return t.options},refreshSymbolInfo:(...e)=>t.refreshSymbolInfo(...e),get sessionRefPrice(){return t.sessionRefPrice},set sessionRefPrice(e){t.sessionRefPrice=e},setSymbol:(...e)=>t.setSymbol(...e),get settingsState(){return t.chartSettings.settingsState},get state(){return t.state},symbolEntries:(...e)=>t.symbolEntries(...e),symbolInfoOf:(...e)=>t.symbolInfoOf(...e),symbolSearchFn:(...e)=>t.symbolSearchFn(...e),get symbols(){return t.symbols},get t(){return t.t},withSymbolSearch:(...e)=>t.withSymbolSearch(...e)}}alertingHost(){let t=this;return{get chart(){return t.chart},get dock(){return t.docking.dock},drawingToolName:(...e)=>t.drawingToolName(...e),get featureState(){return t.featureState},formatAlertPrice:(...e)=>t.formatAlertPrice(...e),say:(...e)=>t.say(...e),get t(){return t.t}}}tradingHost(){let t=this;return{get chart(){return t.chart},get destroyed(){return t.destroyed},get dock(){return t.docking.dock},get featureState(){return t.featureState},formatAlertPrice:(...e)=>t.formatAlertPrice(...e),say:(...e)=>t.say(...e),get state(){return t.state},get t(){return t.t}}}menusHost(){let t=this;return{get adapter(){return t.adapter},get alerting(){return t.alerting},get canExport(){return t.canExport},changeSettings:(...e)=>t.chartSettings.changeSettings(...e),changeStyle:(...e)=>t.chartSettings.changeStyle(...e),get chart(){return t.chart},get chartContainer(){return t.chartContainer},get drawingSettings(){return t.drawingSettings},effectiveScaleMode:(...e)=>t.chartSettings.effectiveScaleMode(...e),get featureState(){return t.featureState},formatAlertPrice:(...e)=>t.formatAlertPrice(...e),get objectTree(){return t.objectTree},openDrawingSettings:(...e)=>t.drawingEdit.openDrawingSettings(...e),openSettings:(...e)=>t.chartSettings.openSettings(...e),get options(){return t.options},refreshDrawingsState:(...e)=>t.refreshDrawingsState(...e),refreshObjects:(...e)=>t.docking.refreshObjects(...e),resetView:(...e)=>t.resetView(...e),get root(){return t.root},say:(...e)=>t.say(...e),get settingsState(){return t.chartSettings.settingsState},get state(){return t.state},set state(e){t.state=e},get t(){return t.t},toggleGoToDate:(...e)=>t.toggleGoToDate(...e),get trading(){return t.trading},updateUI:(...e)=>t.updateUI(...e)}}legendHost(){let t=this;return{get chart(){return t.chart},get destroyed(){return t.destroyed},get featureState(){return t.featureState},handleRemoveIndicator:(...e)=>t.handleRemoveIndicator(...e),get indicatorLegend(){return t.indicatorLegend},indicatorValueText:(...e)=>t.indicatorValueText(...e),get legendHoverIndex(){return t.legendHoverIndex},openIndicatorSettings:(...e)=>t.openIndicatorSettings(...e),get options(){return t.options},get root(){return t.root},get settingsState(){return t.chartSettings.settingsState},get t(){return t.t}}}commandsHost(){let t=this;return{get adapter(){return t.adapter},cancelWaiting:(...e)=>t.cancelWaiting(...e),changeSettings:(...e)=>t.chartSettings.changeSettings(...e),get chart(){return t.chart},get commandPalette(){return t.commandPalette},get commandPalettePart(){return t.commandPalettePart},get comparing(){return t.comparing},copyChartImage:(...e)=>t.copyChartImage(...e),copyShareLink:(...e)=>t.layouts.copyShareLink(...e),get featureState(){return t.featureState},handleToggleTheme:(...e)=>t.handleToggleTheme(...e),indicatorPickerItems:(...e)=>t.indicatorPickerItems(...e),keysShown:(...e)=>t.keysShown(...e),get layoutSession(){return t.layouts.layoutSession},get menus(){return t.menus},openHotkeySheet:(...e)=>t.openHotkeySheet(...e),openPanel:(...e)=>t.docking.openPanel(...e),openSettings:(...e)=>t.chartSettings.openSettings(...e),openSymbolSearch:(...e)=>t.openSymbolSearch(...e),get options(){return t.options},resetView:(...e)=>t.resetView(...e),saveLayout:(...e)=>t.layouts.saveLayout(...e),say:(...e)=>t.say(...e),get settings(){return t.settings},get settingsState(){return t.chartSettings.settingsState},shownSettings:(...e)=>t.chartSettings.shownSettings(...e),get state(){return t.state},get t(){return t.t},get timeframes(){return t.timeframes},toggleDataWindow:(...e)=>t.docking.toggleDataWindow(...e),toggleGoToDate:(...e)=>t.toggleGoToDate(...e),toggleSymbolInfo:(...e)=>t.toggleSymbolInfo(...e),get watching(){return t.watching},whenLoaded:(...e)=>t.whenLoaded(...e)}}layoutsHost(){let t=this;return{allowedSettings:(...e)=>t.chartSettings.allowedSettings(...e),applyChartType:(...e)=>t.applyChartType(...e),applySettings:(...e)=>t.chartSettings.applySettings(...e),get chart(){return t.chart},get chosenTimeframe(){return t.chosenTimeframe},claimSettings:(...e)=>t.chartSettings.claimSettings(...e),get destroyed(){return t.destroyed},displayTimezone:(...e)=>t.displayTimezone(...e),getSettings:(...e)=>t.chartSettings.getSettings(...e),keysShown:(...e)=>t.keysShown(...e),get options(){return t.options},overViewerTypeOptions:(...e)=>t.overViewerTypeOptions(...e),get root(){return t.root},say:(...e)=>t.say(...e),setSymbol:(...e)=>t.setSymbol(...e),setTimeframe:(...e)=>t.setTimeframe(...e),get settings(){return t.settings},get settingsDefaults(){return t.chartSettings.settingsDefaults},showLinkSettings:(...e)=>t.chartSettings.showLinkSettings(...e),shownSettings:(...e)=>t.chartSettings.shownSettings(...e),get state(){return t.state},set state(e){t.state=e},syncIndicatorsFromChart:(...e)=>t.syncIndicatorsFromChart(...e),get t(){return t.t},get toolbar(){return t.toolbar},updateUI:(...e)=>t.updateUI(...e)}}dockingHost(){let t=this;return{markOpen:(...e)=>t.markOpen(...e),get alerting(){return t.alerting},get chart(){return t.chart},get chartContainer(){return t.chartContainer},get comparing(){return t.comparing},get dataWindow(){return t.dataWindow},get featureState(){return t.featureState},formatAlertPrice:(...e)=>t.formatAlertPrice(...e),indicatorValueText:(...e)=>t.indicatorValueText(...e),get lastHoverBar(){return t.lastHoverBar},get lastHoverIndex(){return t.lastHoverIndex},get lastHoverPrevClose(){return t.lastHoverPrevClose},get objectTree(){return t.objectTree},refreshDrawingsState:(...e)=>t.refreshDrawingsState(...e),get root(){return t.root},get settingsState(){return t.chartSettings.settingsState},get symbolInfoPanel(){return t.symbolInfoPanel},get t(){return t.t},get toolbar(){return t.toolbar},get trading(){return t.trading},get watching(){return t.watching}}}chartSettingsHost(){let t=this;return{get chart(){return t.chart},get comparing(){return t.comparing},get destroyed(){return t.destroyed},get featureState(){return t.featureState},get layouts(){return t.layouts},get legend(){return t.legend},get overlayHost(){return t.overlayHost},placeDrawingButton:(...e)=>t.placeDrawingButton(...e),say:(...e)=>t.say(...e),get settings(){return t.settings},get settingsPart(){return t.settingsPart},get state(){return t.state},get statusBar(){return t.statusBar},get t(){return t.t},get watching(){return t.watching},whenLoaded:(...e)=>t.whenLoaded(...e)}}drawingEditHost(){let t=this;return{get chart(){return t.chart},get chartContainer(){return t.chartContainer},chartOffset:(...e)=>t.chartOffset(...e),get destroyed(){return t.destroyed},get docking(){return t.docking},get drawingSettingsPart(){return t.drawingSettingsPart},drawingToolName:(...e)=>t.drawingToolName(...e),get featureState(){return t.featureState},get root(){return t.root},say:(...e)=>t.say(...e),get t(){return t.t},get ui(){return t.ui},whenLoaded:(...e)=>t.whenLoaded(...e)}}intervalsHost(){let t=this;return{get adapter(){return t.adapter},get baseSeries(){return t.baseSeries},get baseTimeframeMs(){return t.baseTimeframeMs},get chart(){return t.chart},get chosenTimeframe(){return t.chosenTimeframe},set chosenTimeframe(e){t.chosenTimeframe=e},get customTimeframes(){return t.customTimeframes},get destroyed(){return t.destroyed},displayTimezone:(...e)=>t.displayTimezone(...e),get featureState(){return t.featureState},handleTimeframe:(...e)=>t.handleTimeframe(...e),get options(){return t.options},say:(...e)=>t.say(...e),get state(){return t.state},switchTimeframe:(...e)=>t.switchTimeframe(...e),get timeframeFavorites(){return t.timeframeFavorites},get timeframes(){return t.timeframes},set timeframes(e){t.timeframes=e},get toolbar(){return t.toolbar},updateUI:(...e)=>t.updateUI(...e)}}};function Iu(t,e,n){let a=s=>{var l;let o=Ds(s.descriptor);return o&&((l=Qi(s.params[o]))==null?void 0:l.instanceId)||null},i=new Set([t]);for(let s=!0;s;){s=!1;for(let o of e){let l=a(o);l&&i.has(l)&&!i.has(o.instanceId)&&(i.add(o.instanceId),s=!0)}}let r=[];for(let s of e){if(i.has(s.instanceId))continue;let o=Ce(s,n);for(let l of s.descriptor.plots??[])r.push({value:Ls(s.instanceId,l.key),label:`${o}: ${l.title}`})}return r}var Yr="tcw:recentCommands",ts=10;function zi(){var t;try{let e=JSON.parse(((t=Kt())==null?void 0:t.getItem(Yr))??"[]");return Array.isArray(e)?e.filter(n=>typeof n=="string").slice(0,ts):[]}catch{return[]}}function zu(t){var e;try{(e=Kt())==null||e.setItem(Yr,JSON.stringify(t.slice(0,ts)))}catch{}}var es="tcw:dockWidth";function Bu(){var t;try{let e=Number(((t=Kt())==null?void 0:t.getItem(es))??NaN);return Number.isFinite(e)&&e>0?e:null}catch{return null}}function Ou(t){var e;try{(e=Kt())==null||e.setItem(es,String(t))}catch{}}function Nu(t){return!!t&&/^(ar|he|iw|fa|ur|ps|yi|dv|ckb|sd|ug)(-|$)/i.test(t)}var Fu=2,$u=20,rn=2,Ru=16,Bi=2,Oi=4,Hu={left:"grid.layoutBigLeft",right:"grid.layoutBigRight",top:"grid.layoutBigTop",bottom:"grid.layoutBigBottom"};function Ni(t,e,n){let a=($u-rn*(n-1))/n;return[Fu+t*(a+rn),e*a+(e-1)*rn]}function Fi(t,e=Ru){return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">${sn(t).map(([n,a,i,r])=>{let[s,o]=Ni(n,i,t.cols),[l,h]=Ni(a,r,t.rows);return`<rect x="${s}" y="${l}" width="${o}" height="${h}" rx="1"/>`}).join("")}</svg>`}function $i(t,e){let n=Z[t],a=An(n);if(a===1)return e("grid.single");let i=Is(n);return i?y(e(Hu[i]),{count:a}):y(e("grid.layoutOption"),{count:a,cols:n.cols,rows:n.rows})}var ju=class{constructor(t){c(this,"button");c(this,"panel",null);c(this,"choices");c(this,"onDocPointer",t=>{var n;let e=t.target;!((n=this.panel)!=null&&n.contains(e))&&!this.button.contains(e)&&this.close(!1)});c(this,"onAway",()=>{var t;return this.close(((t=this.panel)==null?void 0:t.contains(document.activeElement))===!0)});this.options=t;let e=new Set(t.choices);this.choices=Zi.filter(n=>e.has(n)),this.button=document.createElement("button"),this.button.type="button",this.button.className="tcw-dropdown-trigger tcw-grid-layout-btn",this.button.setAttribute("aria-haspopup","menu"),this.button.setAttribute("aria-expanded","false"),this.button.addEventListener("click",()=>this.isOpen()?this.close():this.open()),this.button.addEventListener("keydown",n=>{n.key!=="ArrowDown"&&n.key!=="ArrowUp"||this.isOpen()||(n.preventDefault(),this.open())}),this.render()}render(){let{t,current:e}=this.options,n=e(),a=`${t("grid.layout")}: ${$i(n,t)}`;this.button.innerHTML=Fi(Z[n])+m("chevronDown",12),this.button.title=a,this.button.setAttribute("aria-label",a);for(let i of this.items())i.setAttribute("aria-checked",String(i.dataset.layout===n))}isOpen(){return this.panel!==null&&!this.panel.hidden}open(){var n;let t=this.panel??this.build();this.render(),t.hidden=!1,this.button.setAttribute("aria-expanded","true"),this.place(t),document.addEventListener("pointerdown",this.onDocPointer,!0),window.addEventListener("resize",this.onAway),window.addEventListener("blur",this.onAway);let e=this.items();(n=e.find(a=>a.getAttribute("aria-checked")==="true")??e[0])==null||n.focus({preventScroll:!0})}close(t=!0){this.isOpen()&&(this.panel.hidden=!0,this.button.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",this.onDocPointer,!0),window.removeEventListener("resize",this.onAway),window.removeEventListener("blur",this.onAway),t&&this.button.focus({preventScroll:!0}))}destroy(){var t;this.close(!1),(t=this.panel)==null||t.remove(),this.panel=null,this.button.remove()}build(){let{t,host:e}=this.options,n=document.createElement("div");n.className="tcw-context-menu tcw-grid-picker",n.setAttribute("role","menu"),n.setAttribute("aria-label",t("grid.layout")),n.hidden=!0;for(let[a,i]of this.byCount())n.appendChild(this.group(a,i));return n.addEventListener("keydown",a=>this.onKeyDown(a)),e.appendChild(n),this.panel=n,n}byCount(){let t=new Map;for(let e of this.choices){let n=An(Z[e]);t.set(n,[...t.get(n)??[],e])}return t}group(t,e){let{t:n}=this.options,a=document.createElement("div");a.className="tcw-grid-picker-group",a.setAttribute("role","group"),a.setAttribute("aria-label",t===1?n("grid.single"):y(n("grid.layoutCount"),{count:t}));let i=document.createElement("span");i.className="tcw-grid-picker-count",i.setAttribute("aria-hidden","true"),i.textContent=String(t);let r=document.createElement("div");return r.className="tcw-grid-picker-row",r.append(...e.map(s=>this.item(s))),a.append(i,r),a}item(t){let e=$i(t,this.options.t),n=document.createElement("button");return n.type="button",n.className="tcw-btn-icon tcw-grid-picker-item",n.setAttribute("role","menuitemradio"),n.setAttribute("aria-checked","false"),n.tabIndex=-1,n.dataset.layout=t,n.title=e,n.setAttribute("aria-label",e),n.innerHTML=Fi(Z[t]),n.addEventListener("click",()=>this.pick(t)),n}pick(t){this.close(),this.options.onPick(t),this.render()}place(t){var l;let{host:e}=this.options,n=this.button.getBoundingClientRect(),a=e.getBoundingClientRect(),i=((l=e.closest("[dir]"))==null?void 0:l.getAttribute("dir"))==="rtl",r=t.offsetWidth,s=i?n.right-a.left-r:n.left-a.left,o=e.clientWidth-r-Oi;t.style.left=`${Math.max(0,Math.min(s,o))}px`,t.style.top=`${n.bottom-a.top+Bi}px`,t.style.maxHeight=`${Math.max(0,e.clientHeight-(n.bottom-a.top)-Bi-Oi)}px`}items(){return this.panel?[...this.panel.querySelectorAll('[role="menuitemradio"]')]:[]}rows(){return this.panel?[...this.panel.querySelectorAll(".tcw-grid-picker-row")].map(t=>[...t.querySelectorAll('[role="menuitemradio"]')]):[]}onKeyDown(t){let e=document.activeElement;if(t.key==="Escape"||t.key==="Tab"){t.preventDefault(),t.stopPropagation(),this.close();return}if((t.key==="Enter"||t.key===" ")&&(e!=null&&e.dataset.layout)){t.preventDefault(),this.pick(e.dataset.layout);return}let n=this.moveFrom(e,t.key);n&&(t.preventDefault(),n.focus({preventScroll:!0}))}moveFrom(t,e){var d;let n=this.items(),a=Math.max(0,n.indexOf(t)),[i,r]=((d=this.options.host.closest("[dir]"))==null?void 0:d.getAttribute("dir"))==="rtl"?["ArrowLeft","ArrowRight"]:["ArrowRight","ArrowLeft"];if(e===i)return n[(a+1)%n.length];if(e===r)return n[(a-1+n.length)%n.length];if(e==="Home")return n[0];if(e==="End")return n[n.length-1];if(e!=="ArrowDown"&&e!=="ArrowUp")return null;let s=this.rows(),o=s.findIndex(u=>u.includes(n[a])),l=s[o].indexOf(n[a]),h=s[(o+(e==="ArrowDown"?1:-1)+s.length)%s.length];return h[Math.min(l,h.length-1)]}},Qn={symbol:!1,interval:!1,crosshair:!0,time:!1,drawings:!1,replay:!1},ns=["symbol","interval","crosshair","time","drawings","replay"],Wu=Z;function Ri(t){return JSON.parse(JSON.stringify(t))}function as(t){if(typeof t!="object"||!t)return null;let e=t;if(e.v!==1||e.kind!=="grid"||!ie(e.layout)||!Array.isArray(e.cells))return null;let n=e.cells.map(Xn);if(n.some(s=>s===null))return null;let a=typeof e.sync=="object"&&e.sync!==null?e.sync:{},i={...Qn};for(let s of ns)typeof a[s]=="boolean"&&(i[s]=a[s]);let r=typeof e.active=="number"&&Number.isInteger(e.active)?e.active:0;return{v:1,kind:"grid",layout:e.layout,sync:i,active:r,cells:n}}var Vu=class{constructor(t,e={}){c(this,"root");c(this,"cellsEl");c(this,"cells",[]);c(this,"layout");c(this,"sync");c(this,"active",0);c(this,"hovered",null);c(this,"relayDepth",0);c(this,"uiTheme",null);c(this,"styleOverrides",{});c(this,"featureSwitches",{});c(this,"parked",new Map);c(this,"drawingFrame",0);c(this,"drawingSource",null);c(this,"layoutPicker",null);c(this,"syncButtons",new Map);c(this,"layoutsButton",null);c(this,"tabsEl",null);c(this,"stopNarrow",()=>{});c(this,"session",null);c(this,"layoutsUI",null);c(this,"t");c(this,"destroyed",!1);c(this,"unregisterKeys",()=>{});c(this,"onKeyDown",t=>{!(t.ctrlKey||t.metaKey)||t.altKey||t.shiftKey||t.key!=="s"&&t.key!=="S"||!this.layoutsUI||H()||!it(this.root,!0)||(t.preventDefault(),this.layoutsUI.save())});var a,i,r,s,o,l,h;this.options=e,this.layout=ie(e.layout)?e.layout:"1x2",this.sync={...Qn,...e.sync},this.t=$n(dr((a=e.widget)==null?void 0:a.locale,(i=e.widget)==null?void 0:i.messages)),gr(),this.root=document.createElement("div"),this.root.className="tcw-root tcw-grid",this.root.dataset.tcwTheme=((r=e.widget)==null?void 0:r.theme)==="light"?"light":"dark",we(this.root,st((s=e.widget)==null?void 0:s.ui),{variables:((o=e.widget)==null?void 0:o.ui)!==void 0}),e.bar!==!1&&this.root.appendChild(this.buildBar()),this.cellsEl=document.createElement("div"),this.cellsEl.className="tcw-grid-cells",this.root.appendChild(this.cellsEl),t.appendChild(this.root),this.stopNarrow=Ur(this.root),this.applyShape();for(let d=0;d<this.shapeCount();d++)this.cells.push(this.createCell(d));this.markActive();let n=(h=(l=this.cells[0])==null?void 0:l.el.querySelector(".tcw-root"))==null?void 0:h.dataset.tcwTheme;n&&(this.root.dataset.tcwTheme=n),e.layouts!==!1&&this.setupLayouts(e.layouts===!0||e.layouts===void 0?{}:e.layouts),this.unregisterKeys=Cr(this.root),document.addEventListener("keydown",this.onKeyDown)}get relaying(){return this.relayDepth>0}quietly(t){this.relayDepth++;try{return t()}finally{this.relayDepth--}}getWidget(t){var e;return((e=this.cells[t])==null?void 0:e.widget)??null}getWidgets(){return this.cells.map(t=>t.widget)}getActiveIndex(){return this.active}getActiveWidget(){return this.cells[this.active].widget}setActive(t){var e,n,a;t<0||t>=this.cells.length||t===this.active||(this.active=t,this.markActive(),(n=(e=this.options).onActiveChange)==null||n.call(e,t,this.cells[t].widget),(a=this.session)==null||a.changed())}getLayout(){return this.layout}setLayout(t){var n,a,i;if(t===this.layout||!ie(t))return;this.layout=t;let e=this.shapeCount();for(;this.cells.length>e;){let r=this.cells.length-1,s=this.cells.pop();this.parked.set(r,s.widget.captureLayout()),this.destroyCell(s)}this.applyShape();for(let r=this.cells.length;r<e;r++){let s=this.createCell(r);this.cells.push(s),this.unpark(r,s)}this.active>=e&&(this.active=0,(a=(n=this.options).onActiveChange)==null||a.call(n,0,this.cells[0].widget)),this.markActive(),this.renderBar(),(i=this.session)==null||i.changed()}getSync(){return{...this.sync}}setUI(t){let e=st(t);we(this.root,e);for(let n of this.cells)n.widget.setUI(e);this.uiTheme=e}getUI(){var t;return st(this.uiTheme??((t=this.options.widget)==null?void 0:t.ui))}setSync(t){var a;let e=this.sync;if(this.sync={...this.sync,...t},e.crosshair&&!this.sync.crosshair)for(let i of this.cells)i.widget.getChart().setCrosshairTime(null);let n=this.cells[this.active];if(n&&!this.relaying){let i=n.widget.getSymbol(),r=n.widget.getTimeframe();!e.symbol&&this.sync.symbol&&this.relay(n,s=>void s.setSymbol(i)),!e.interval&&this.sync.interval&&this.relay(n,s=>void s.setTimeframe(r)),!e.drawings&&this.sync.drawings&&this.mergeDrawings()}this.renderBar(),(a=this.session)==null||a.changed()}applyOverrides(t){for(let n of this.cells)n.widget.getChart().applyOverrides(t);let e={...this.styleOverrides};for(let[n,a]of Object.entries(t))a==null?delete e[n]:e[n]=a;this.styleOverrides=e}setFeatures(t){let e=In(t);for(let n of this.cells)n.widget.setFeatures(e);this.featureSwitches={...this.featureSwitches,...e}}setTheme(t){for(let e of this.cells)e.widget.setTheme(t);this.followTheme()}getLayoutSession(){return this.session}captureLayout(){let t=[...this.parked.entries()].sort(([e],[n])=>e-n).map(([,e])=>e);return{v:1,kind:"grid",layout:this.layout,sync:{...this.sync},active:this.active,cells:[...this.cells.map(e=>e.widget.captureLayout()),...t]}}async restoreLayout(t){this.relayDepth++;let e;try{this.parked.clear(),this.setLayout(t.layout),this.sync={...t.sync},this.renderBar();let a=this.cells.length;t.cells.slice(a).forEach((i,r)=>this.parked.set(a+r,i)),e=await Promise.allSettled(this.cells.map((i,r)=>t.cells[r]?i.widget.restoreLayout(t.cells[r]):Promise.resolve()))}finally{this.relayDepth--}if(this.destroyed)return;this.setActive(Math.min(Math.max(0,t.active),this.cells.length-1)),this.renderTabs();let n=e.find(a=>a.status==="rejected");if(n)throw n.reason}getLayoutContent(){return JSON.stringify(this.captureLayout())}async applyLayoutContent(t){let e=as(Cn(t));return e?(await this.restoreLayout(e),!0):!1}destroy(){var t,e,n;if(!this.destroyed){this.destroyed=!0,document.removeEventListener("keydown",this.onKeyDown),this.unregisterKeys(),this.stopNarrow(),this.drawingFrame&&cancelAnimationFrame(this.drawingFrame),(t=this.session)==null||t.destroy(),(e=this.layoutsUI)==null||e.destroy(),(n=this.layoutPicker)==null||n.destroy();for(let a of this.cells)this.destroyCell(a);this.cells=[],this.root.remove(),mr()}}shapeCount(){return An(Z[this.layout])}applyShape(){let t=Z[this.layout];this.cellsEl.style.gridTemplateColumns=`repeat(${t.cols}, minmax(0, 1fr))`,this.cellsEl.style.gridTemplateRows=`repeat(${t.rows}, minmax(0, 1fr))`;let e=sn(t);this.cells.forEach((n,a)=>ga(n.el,e[a]))}createCell(t){var o,l,h,d;let e=document.createElement("div");e.className="tcw-grid-cell",e.setAttribute("role","region"),e.setAttribute("aria-label",y(this.t("grid.chart"),{n:t+1})),ga(e,sn(Z[this.layout])[t]),this.cellsEl.appendChild(e);let n=this.options.widget??{},a=((o=this.options.cells)==null?void 0:o[t])??{},i=(l=this.cells[this.active])==null?void 0:l.widget,r={},s=new Qr(e,{...n,...a,...a.adapter?{feed:void 0}:{},...a.feed?{adapter:void 0}:{},...i&&this.sync.symbol?{symbol:i.getSymbol()}:{},...i&&this.sync.interval?{timeframe:i.getTimeframe()}:{},...this.options.adapter&&!a.adapter&&!a.feed&&!n.feed?{adapter:this.options.adapter(t)}:{},...this.uiTheme?{ui:this.uiTheme}:{},layouts:!1,...a.persistSettings===void 0&&n.persistSettings?{persistSettings:{key:`${$r(n.persistSettings)}:${t}`}}:{},features:{dock:!1,...n.features,...a.features},onSymbolChange:u=>{var p,w,g;(p=a.onSymbolChange)==null||p.call(a,u),(w=n.onSymbolChange)==null||w.call(n,u),this.sync.symbol&&this.relay(r,b=>void b.setSymbol(u)),this.renderTabs(),(g=this.session)==null||g.changed()},onTimeframeChange:u=>{var p,w,g;(p=a.onTimeframeChange)==null||p.call(a,u),(w=n.onTimeframeChange)==null||w.call(n,u),this.sync.interval&&this.relay(r,b=>void b.setTimeframe(u)),this.renderTabs(),(g=this.session)==null||g.changed()}});return r.el=e,r.widget=s,Object.keys(this.styleOverrides).length>0&&s.getChart().applyOverrides(this.styleOverrides),Object.keys(this.featureSwitches).length>0&&s.setFeatures(this.featureSwitches),this.wireCell(r),e.addEventListener("pointerdown",()=>this.setActive(this.cells.indexOf(r)),!0),e.addEventListener("pointerenter",()=>{this.hovered=r}),e.addEventListener("pointerleave",()=>{this.hovered===r&&(this.hovered=null)}),(d=(h=this.options).onChartAdd)==null||d.call(h,s,t),r}wireCell(t){let e=t.widget.getChart(),n=()=>this.cells.filter(a=>a!==t);e.on("crosshairMove",a=>{var r;let i=(r=a.payload.bar)==null?void 0:r.time;if(!(!this.sync.crosshair||i===void 0))for(let s of n())s.widget.getChart().setCrosshairTime(i)}),e.on("crosshairLeave",()=>{if(this.sync.crosshair)for(let a of n())a.widget.getChart().setCrosshairTime(null)}),e.on("visibleRangeChange",a=>{var h,d;if(!this.sync.time||this.relaying||(this.hovered??this.cells[this.active])!==t)return;let{from:i,to:r}=a.payload,s=e.getData(),o=(h=s[i])==null?void 0:h.time,l=(d=s[r])==null?void 0:d.time;o===void 0||l===void 0||this.relay(t,u=>u.getChart().setVisibleRange(o,l))});for(let a of["drawingCreate","drawingUpdate","drawingRemove"])e.on(a,()=>{this.sync.drawings&&!this.relaying&&this.copyDrawingsSoon(t)});e.on("replayStep",a=>{if(!this.sync.replay||this.relaying||a.payload.cause==="series")return;let{until:i}=a.payload;this.relay(t,r=>{let s=r.getChart();if(s.isReplayActive()){s.replaySeekToTime(i);return}let o=qu(s.getData(),i);o>=0&&s.replayStart({startIndex:o,paused:!0})})}),e.on("replayState",a=>{!this.sync.replay||this.relaying||a.payload.state!=="stopped"||this.relay(t,i=>{i.getChart().isReplayActive()&&i.getChart().replayStop()})}),e.on("stateChange",()=>{var a;return(a=this.session)==null?void 0:a.changed()}),t.widget.onSettingsChange(()=>{var a;return(a=this.session)==null?void 0:a.changed()}),e.on("themeChange",()=>{this.relaying||this.followTheme(t)})}destroyCell(t){this.hovered===t&&(this.hovered=null),this.drawingSource===t&&(this.drawingSource=null),this.quietly(()=>t.widget.destroy()),t.el.remove()}relay(t,e){this.relaying||this.quietly(()=>{for(let n of this.cells)n!==t&&e(n.widget)})}unpark(t,e){var r;let n=this.parked.get(t);if(!n)return;this.parked.delete(t);let a=(r=this.cells[this.active])==null?void 0:r.widget,i={...n,...a&&this.sync.symbol?{symbol:a.getSymbol()}:{},...a&&this.sync.interval?{timeframe:a.getTimeframe()}:{}};this.relayDepth++,e.widget.restoreLayout(i).catch(()=>e.widget.toast(this.t("layouts.openFailed"),"error")).finally(()=>{this.relayDepth--})}copyDrawingsSoon(t){this.drawingSource=t,!this.drawingFrame&&(this.drawingFrame=requestAnimationFrame(()=>{this.drawingFrame=0;let e=this.drawingSource;this.drawingSource=null,e&&!this.destroyed&&!this.relaying&&this.copyDrawings(e)}))}copyDrawings(t){let e=t.widget.getSymbol(),n=t.widget.getChart().getDrawings();this.quietly(()=>{for(let a of this.cells)a!==t&&a.widget.getSymbol()===e&&a.widget.getChart().setDrawings(Ri(n))})}mergeDrawings(){let t=new Map;for(let e of this.cells)t.set(e.widget.getSymbol(),[...t.get(e.widget.getSymbol())??[],e]);this.quietly(()=>{for(let e of t.values()){if(e.length<2)continue;let n=new Map;for(let i of e)for(let r of i.widget.getChart().getDrawings())n.has(r.id)||n.set(r.id,r);let a=[...n.values()];for(let i of e)i.widget.getChart().setDrawings(Ri(a))}})}followTheme(t=this.cells[this.active]){var n;let e=(n=t==null?void 0:t.el.querySelector(".tcw-root"))==null?void 0:n.dataset.tcwTheme;e&&(this.root.dataset.tcwTheme=e,this.quietly(()=>{var a;for(let i of this.cells)i!==t&&((a=i.el.querySelector(".tcw-root"))==null?void 0:a.dataset.tcwTheme)!==e&&i.widget.setTheme(e)}))}markActive(){this.cells.forEach((t,e)=>{t.el.classList.toggle("tcw-grid-cell-active",e===this.active&&this.cells.length>1),t.el.classList.toggle("tcw-grid-cell-current",e===this.active)}),this.renderTabs()}renderTabs(){var n;let t=this.tabsEl;if(!t)return;let e=this.cells.map(a=>`${G(a.widget.getSymbol())} · ${a.widget.getTimeframe()}`);for(;t.children.length>e.length;)(n=t.lastElementChild)==null||n.remove();for(;t.children.length<e.length;){let a=t.children.length,i=document.createElement("button");i.type="button",i.className="tcw-btn tcw-grid-tab",i.addEventListener("click",()=>this.setActive(a)),t.appendChild(i)}e.forEach((a,i)=>{let r=t.children[i];r.textContent!==a&&(r.textContent=a);let s=i===this.active;r.classList.toggle("tcw-active",s),r.setAttribute("aria-pressed",String(s))})}buildBar(){var s;let t=document.createElement("div");t.className="tcw-grid-bar",t.setAttribute("role","toolbar"),t.setAttribute("aria-label",this.t("grid.bar")),this.tabsEl=document.createElement("div"),this.tabsEl.className="tcw-grid-group tcw-grid-tabs",this.root.classList.add("tcw-grid-has-tabs"),this.tabsEl.setAttribute("role","group"),this.tabsEl.setAttribute("aria-label",this.t("grid.charts"));let e=document.createElement("div");e.className="tcw-grid-group",e.setAttribute("role","group"),e.setAttribute("aria-label",this.t("grid.layout"));let n=((s=this.options.layoutChoices)==null?void 0:s.filter(ie))??Zi;n.length>0&&(this.layoutPicker=new ju({host:this.root,t:this.t,choices:n,current:()=>this.layout,onPick:o=>this.setLayout(o)}),e.appendChild(this.layoutPicker.button)),t.appendChild(e),t.appendChild(this.tabsEl);let a=document.createElement("div");a.className="tcw-grid-group",a.setAttribute("role","group"),a.setAttribute("aria-label",this.t("grid.sync"));let i=document.createElement("span");i.className="tcw-grid-label",i.innerHTML=`${m("link",13)}<span>${x(this.t("grid.sync"))}</span>`,a.appendChild(i);for(let o of ns){let l=document.createElement("button");l.type="button",l.className="tcw-btn tcw-grid-sync",l.textContent=this.t(`grid.sync.${o}`),l.title=this.t(`grid.sync.${o}.hint`),l.addEventListener("click",()=>this.setSync({[o]:!this.sync[o]})),this.syncButtons.set(o,l),a.appendChild(l)}let r=document.createElement("span");return r.className="tcw-toolbar-spacer",t.append(this.sep(),a,r),this.options.layouts!==!1&&(this.layoutsButton=document.createElement("button"),this.layoutsButton.type="button",this.layoutsButton.className="tcw-dropdown-trigger tcw-layouts-btn",this.layoutsButton.setAttribute("aria-haspopup","menu"),this.layoutsButton.addEventListener("click",()=>{var o;this.layoutsButton&&((o=this.layoutsUI)==null||o.openMenu(this.layoutsButton))}),t.appendChild(this.layoutsButton)),this.renderBar(),t}sep(){let t=document.createElement("span");return t.className="tcw-toolbar-sep",t}renderBar(){var t;(t=this.layoutPicker)==null||t.render();for(let[e,n]of this.syncButtons)n.classList.toggle("tcw-active",this.sync[e]),n.setAttribute("aria-pressed",String(this.sync[e]));this.renderLayoutsButton()}renderLayoutsButton(){var i,r,s;let t=this.layoutsButton;if(!t)return;let e=((r=(i=this.session)==null?void 0:i.current())==null?void 0:r.name)??this.t("layouts.unnamed"),n=((s=this.session)==null?void 0:s.isDirty())??!1,a=`${this.t("toolbar.layouts")}: ${e}${n?` (${this.t("layouts.unsavedChanges")})`:""}`;t.innerHTML=`${m("save",14)}<span class="tcw-layouts-label">${x(e)}</span>`+(n?'<span class="tcw-layouts-dirty" aria-hidden="true"></span>':"")+m("chevronDown",12),t.title=a,t.setAttribute("aria-label",a)}setupLayouts(t){let e=new Pn(t.storage??Mn("tcw:grid-layouts:"),{capture:()=>{let n=this.cells[this.active].widget;return{content:this.getLayoutContent(),symbol:n.getSymbol(),timeframe:n.getTimeframe()}},apply:async n=>{if(!await this.applyLayoutContent(n.content))throw Error("Not a grid layout")}},{autoSave:t.autoSave,debounceMs:t.debounceMs,kind:"grid",onChange:()=>this.renderLayoutsButton(),onError:()=>this.toast(this.t("layouts.saveFailed"),"error")});this.session=e,this.layoutsUI=new Jr(e,{root:this.root,t:this.t,toast:(n,a)=>this.toast(n,a),formatTime:n=>{let{date:a,time:i}=j(n,null);return`${a} ${i}`}}),this.renderLayoutsButton(),t.openLast&&e.list().then(([n])=>{var a;return n&&!this.destroyed?(a=this.layoutsUI)==null?void 0:a.open(n.id):void 0},()=>{})}toast(t,e="info"){var n;(n=this.cells[this.active])==null||n.widget.toast(t,e)}};function qu(t,e){let n=-1;for(let a=0;a<t.length&&t[a].time<e;a++)n=a;return n}const sp=Object.freeze(Object.defineProperty({__proto__:null,CHART_TYPE_ICONS:Ki,ChartWidget:Qr,ChartWidgetGrid:Vu,DEFAULT_GRID_SYNC:Qn,DRAWING_TOOL_ICONS:Ui,EN_MESSAGES:ft,GRID_SHAPES:Wu,LayoutSession:Pn,MAX_LAYOUT_NAME:Os,UI_ICONS:ye,VI_MESSAGES:cr,WIDGET_FEATURES:bt,WIDGET_UI_PRESETS:Cc,applyWidgetUI:we,cleanLayoutName:on,createChartTypeIcon:cn,createIcon:m,createToolIcon:ht,findWidgetLocale:hr,iconSvg:ve,localStorageLayouts:Mn,memoryLayouts:Ns,readGridLayout:as,readWatchlists:ce,readWidgetLayout:Xn,registerWidgetLocale:zo,resolveWidgetUI:st,widgetUIVariables:qn},Symbol.toStringTag,{value:"Module"}));export{Zs as A,rp as B,Ws as C,Ks as D,Us as E,La as F,Nn as G,fo as H,Ju as I,xo as J,Se as K,_u as L,x as M,Gu as N,Gs as O,sp as P,js as S,tp as _,m as a,Xu as b,po as c,D as d,ft as e,P as f,Yu as g,Ao as h,Oo as i,ap as j,_s as k,Bn as l,ln as m,np as n,Qu as o,nr as p,f as q,ip as r,cn as s,no as t,y as u,ep as v,Vs as w,hn as x,Fn as y,rr as z};
