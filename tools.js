/* BroPlanBana Trip Tools - lazy-loaded (speed, 8 Dec 2026).
   The 42 tool screens + tool CSS used to live inline in site-final.html
   (~293KB of code + ~10KB of CSS). They now load on demand from /tools.js
   (KV key 'toolsjs') so the home page and plan builder never wait for them.
   Loaded in the background once the browser is idle, and at once on any
   Tools tap (see bpbLoadTools in site-final.html).
   The tools need a few main-app values; the main script provides them
   through window.__bpbToolsCtx before this file loads. */
(function(){
  "use strict";
  /* ---- tool CSS (was inline <style> block 12; moved here 8 Dec 2026) ---- */
  (function(){
    var css = `
.tools-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.tool-card{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;padding:14px;border:1px solid var(--bp-line,#CBBDA4);border-radius:16px;background:var(--bp-surface,#F8F4EC);color:var(--bp-ink,#1B274A);font:inherit;cursor:pointer}
.tool-card:hover{border-color:var(--bp-ink,#1B274A)}
.tool-ic{width:38px;height:38px;border-radius:12px;background:var(--bp-navy-tint,#DFE3EE);display:flex;align-items:center;justify-content:center}
.tool-ic svg{width:21px;height:21px}
.tool-card b{font-size:15px;line-height:1.3}
.tool-card span:last-child{flex:1;font-size:12.5px;line-height:1.45;color:var(--bp-ink-3,#545869)}
@media(min-width:700px){.tools-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1100px){.tools-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}
/* ============ Tools page redesign (7 Dec 2026): Trending now strip + All tools ============ */
.tools-sec-title{margin:20px 0 12px;font-size:17px}
.trend-strip{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 12px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.trend-strip::-webkit-scrollbar{display:none}
.trend-strip .tool-card{flex:0 0 72%;scroll-snap-align:start;min-height:150px;padding:18px}
.trend-strip .tool-ic{width:48px;height:48px;border-radius:14px}
.trend-strip .tool-ic svg{width:26px;height:26px}
.trend-strip .tool-card b{font-size:16.5px}
@media(min-width:700px){.trend-strip .tool-card{flex-basis:46%}}
@media(min-width:1100px){.trend-strip .tool-card{flex-basis:30%}}
.tool-screen{padding:22px 16px 44px;min-height:60svh}
.tool-title{display:flex;align-items:center;gap:9px;margin:8px 0 6px;font-size:23px;line-height:1.25}
.tool-title svg{width:24px;height:24px;flex:0 0 auto}
.tool-sub{margin:0 0 18px;color:var(--bp-ink-3,#545869);font-size:14px;line-height:1.55}
.tool-form{display:grid;grid-template-columns:1fr;gap:12px}
@media(min-width:700px){.tool-form{grid-template-columns:1fr 1fr}}
.tool-field label{display:block;font-weight:700;font-size:13.5px;margin-bottom:6px}
.tool-field select,.tool-field input{width:100%;padding:11px 13px;font-size:15.5px;font-family:inherit;border:1.5px solid var(--bp-line,#CBBDA4);border-radius:10px;background:var(--bp-surface,#F8F4EC);color:var(--bp-ink,#1B274A);box-sizing:border-box}
.tool-field .fld-note{font-size:12px;color:var(--bp-ink-3,#545869);margin-top:5px;line-height:1.45}
.tool-actions{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}
.tool-result{margin-top:16px;padding:16px;border:1px solid var(--bp-line,#CBBDA4);border-radius:16px;background:var(--bp-surface,#F8F4EC)}
.tool-result h3{margin:0 0 10px;font-size:17px}
.tool-row{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid var(--bp-line,#CBBDA4);font-size:14.5px}
.tool-row:last-child{border-bottom:none}
.tool-row b{white-space:nowrap}
.tool-total{display:flex;justify-content:space-between;gap:12px;padding-top:12px;margin-top:6px;border-top:2px solid var(--bp-ink,#1B274A);font-size:17px;font-weight:800}
.tool-verdict{margin-top:16px;padding:16px;border-radius:16px;border:1.5px solid}
.tool-verdict.ok{background:var(--bp-success-tint,#E4EBD9);border-color:var(--bp-success,#2E6B34)}
.tool-verdict.bad{background:var(--bp-danger-tint,#F8E3DF);border-color:var(--bp-danger,#B3261E)}
.tool-verdict.info{background:var(--bp-navy-tint,#DFE3EE);border-color:var(--bp-navy,#1B274A)}
.tool-verdict h3{margin:0 0 6px;font-size:17px}
.tool-verdict p{margin:0;font-size:14px;line-height:1.55}
.tool-verdict .tool-advice{margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,0,0,.12);font-size:14px;line-height:1.55}
.pack-tabs{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;margin:2px 0 6px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.pack-tabs::-webkit-scrollbar{display:none}
.pack-tab{flex:0 0 auto;padding:8px 13px;border:1.5px solid var(--bp-line,#CBBDA4);border-radius:999px;background:var(--bp-surface,#F8F4EC);color:var(--bp-ink,#1B274A);font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;white-space:nowrap}
.pack-tab .cnt{font-weight:700;color:var(--bp-ink-3,#545869);margin-left:4px}
.pack-tab.active{background:#1B274A;border-color:#1B274A;color:#fff}
.pack-tab.active .cnt{color:#d8d2c4}
.tool-src{margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,0,0,.12);font-size:12.5px;color:var(--bp-ink-3,#545869);line-height:1.55}
.tool-src a{color:inherit}
.pack-item{display:flex;gap:10px;align-items:flex-start;padding:10px 2px;border-bottom:1px solid var(--bp-line,#CBBDA4);font-size:14.5px;line-height:1.5;cursor:pointer}
.pack-item input{width:19px;height:19px;margin-top:1px;flex:0 0 auto;accent-color:#1B274A}
.pack-item.done span{text-decoration:line-through;color:var(--bp-ink-3,#545869)}
.pack-progress{font-weight:800;font-size:15px;margin:4px 0 10px}
.tool-note{font-size:12.5px;color:var(--bp-ink-3,#545869);line-height:1.55;margin-top:14px}
.tool-people{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.tool-chip{display:inline-flex;align-items:center;gap:7px;padding:7px 12px;border:1px solid var(--bp-line,#CBBDA4);border-radius:999px;background:var(--bp-surface,#F8F4EC);font-size:14px;font-weight:700}
.tool-chip button{border:none;background:none;font:inherit;font-size:15px;cursor:pointer;color:var(--bp-ink-3,#545869);padding:0}
.tool-exp{display:flex;justify-content:space-between;gap:10px;padding:9px 2px;border-bottom:1px solid var(--bp-line,#CBBDA4);font-size:14.5px}
.tool-exp button{border:none;background:none;color:var(--bp-ink-3,#545869);cursor:pointer;font-size:16px}
.tool-split-add{display:flex;gap:8px}
.tool-split-add input{flex:1}
@media(max-width:700px){.tool-title{font-size:20px}}
/* ============ Batch 1 (7 Dec 2026): Tools page + 4 new tools ============ */
.mood-pills{display:flex;flex-wrap:wrap;gap:8px}
.mood-pill{padding:8px 14px;border:1.5px solid var(--bp-line,#CBBDA4);border-radius:999px;background:var(--bp-surface,#F8F4EC);color:var(--bp-ink,#1B274A);font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}
.mood-pill.active{background:#1B274A;border-color:#1B274A;color:#fff}
.tool-dest{padding:12px 0;border-bottom:1px solid var(--bp-line,#CBBDA4)}
.tool-dest:last-child{border-bottom:none}
.tool-dest-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:2px}
.tool-dest-head b{font-size:16px}
.tool-dest-tag{font-size:12.5px;color:var(--bp-ink-3,#545869)}
.tool-build{padding:8px 14px;min-height:38px;font-size:13.5px;border-radius:999px}
.compare-grid{display:grid;grid-template-columns:1fr;gap:12px}
.compare-grid .tool-result{margin-top:0}
@media(min-width:700px){.compare-grid{grid-template-columns:1fr 1fr}}
@media(max-width:700px){.tool-dest-head b{font-size:15px}}
/* ============ Batch 3 (7 Dec 2026): 5 new tools ============ */
.tool-dest-photo{width:100%;height:150px;object-fit:cover;border-radius:12px;margin-bottom:10px;display:block}
.bucket-row{display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px solid var(--bp-line,#CBBDA4);font-size:14.5px}
.bucket-row input{width:19px;height:19px;flex:0 0 auto;accent-color:#1B274A}
.bucket-row .bucket-name{flex:1;line-height:1.35;min-width:0}
.bucket-row .bucket-name small{display:block;color:var(--bp-ink-3,#545869);font-size:12.5px}
.bucket-row.done .bucket-name b{text-decoration:line-through;color:var(--bp-ink-3,#545869)}
.bucket-btn{flex:0 0 auto;padding:6px 12px;border:1.5px solid var(--bp-line,#CBBDA4);border-radius:999px;background:var(--bp-surface,#F8F4EC);color:var(--bp-ink,#1B274A);font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;min-height:34px}
.bucket-btn.on{background:#1B274A;border-color:#1B274A;color:#fff}
.tool-rate-edit input{width:110px;padding:7px 9px;font-size:14px;font-family:inherit;border:1.5px solid var(--bp-line,#CBBDA4);border-radius:8px;background:var(--bp-surface,#F8F4EC);color:var(--bp-ink,#1B274A);box-sizing:border-box}
.game-card{padding:12px 0;border-bottom:1px solid var(--bp-line,#CBBDA4)}
.game-card:last-child{border-bottom:none}
.game-card h4{margin:0 0 4px;font-size:16px}
.game-card p{margin:0 0 4px;font-size:14px;line-height:1.55}
.game-meta{font-size:12.5px;color:var(--bp-ink-3,#545869)}
/* Pose Guide + Outfit Suggester images (8 Dec 2026): full card width, 4:3, rounded, never overflow. */
.pose-img,.outfit-img{display:block;width:100%;max-width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;margin:0 0 10px;background:var(--bp-line,#CBBDA4)}
/* Food Finder dish photos (8 Dec 2026): full card width, 16:9, rounded, never overflow. */
.food-dish-img{display:block;width:100%;max-width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin:0 0 10px;background:var(--bp-line,#CBBDA4)}
.fillwrap{position:relative;overflow:hidden;border-radius:12px;margin:0 0 10px}.fillwrap .food-dish-img{margin:0;border-radius:0}.fillcap{position:absolute;left:10px;bottom:10px;background:rgba(20,29,56,.82);color:#fff;font-size:11px;font-weight:700;line-height:1;padding:6px 9px;border-radius:999px}
.perday-grid{display:grid;grid-template-columns:1fr;gap:12px;margin-top:16px}
@media(min-width:700px){.perday-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.perday-grid .tool-result{margin-top:0}
/* ============ Tools mobile optimisation (7 Dec 2026): every tool screen
   at phone width. Single column, full-width inputs and buttons, 44px+ tap
   targets, result rows wrap instead of overflowing. No tool logic changed. */
@media(max-width:700px){
 .tool-screen{padding:16px 16px 40px}
 .tool-form{grid-template-columns:1fr}
 .tool-field select,.tool-field input{min-height:48px;font-size:16px}
 .tool-actions .btn{flex:1 1 100%;min-height:48px}
 .mood-pill,.pack-tab{min-height:44px}
 .tool-build{min-height:44px}
 .bucket-btn{min-height:44px;padding:8px 14px}
 .tool-chip button{min-width:44px;min-height:44px}
 .tool-exp button{min-width:44px;min-height:44px;padding:6px 10px}
 .tool-row{flex-wrap:wrap;row-gap:2px}
 .tool-row b{white-space:normal;text-align:right}
 .tool-row span{min-width:0}
 .tool-total{flex-wrap:wrap;row-gap:4px}
 .tool-total span:last-child{text-align:right}
 .tool-exp{flex-wrap:wrap;row-gap:4px}
 .tool-exp span{min-width:0}
 .tool-dest-photo{height:130px}
 .tool-split-add{flex-wrap:wrap}
 .tool-split-add input{flex:1 1 100%}
 .tool-split-add .btn{flex:1 1 100%}
 .pack-item{padding:12px 2px}
 .bucket-row{padding:12px 2px}
 .tool-dest-head b{font-size:16px}
}
    
/* ============ Navy/Sandal/Orange redesign (17 Dec 2026): skin overrides.
   Tokens come from the HTML skin block; hex fallbacks keep the tools
   readable if this file ever loads without it. The base .tools-grid
   2/3/5-column rules and all tool logic above stay exactly as they were. */
.tool-card{border-radius:24px;background:var(--bp-surface,#F8F4EC);border-color:var(--bp-line,#CBBDA4);box-shadow:0 1px 2px rgba(27,39,74,.06),0 8px 24px -12px rgba(27,39,74,.16);transition:transform .18s cubic-bezier(.22,1,.36,1),border-color .18s ease}
.tool-card:active{transform:scale(.98)}
.tool-card:hover{border-color:var(--bp-line-strong,#ADA18C)}
.tool-card b{font-size:15.5px;color:var(--bp-navy,#1B274A)}
.tool-card span:last-child{font-size:13px;color:var(--bp-ink-2,#444E6B)}
.tool-ic{background:var(--bp-navy-tint,#DFE3EE);color:var(--bp-navy,#1B274A)}
.tools-sec-title{font-family:"Fraunces",Georgia,serif;font-size:22px;color:var(--bp-navy,#1B274A)}
.trend-strip .tool-card:first-child{flex-basis:88%;min-height:168px;background:linear-gradient(135deg,#364160,#1B274A 55%,#141D38);border-color:#1B274A;color:#fff}
.trend-strip .tool-card:first-child b{color:#fff}
.trend-strip .tool-card:first-child span:last-child{color:var(--bp-sandal,#E7D7BA)}
.trend-strip .tool-card:first-child .tool-ic{background:rgba(231,215,186,.16);color:var(--bp-sandal,#E7D7BA)}
.tool-title{font-family:"Fraunces",Georgia,serif;font-size:24px;color:var(--bp-navy,#1B274A)}
@media(max-width:700px){.tool-title{font-size:20px}}
.tool-sub{color:var(--bp-ink-2,#444E6B);font-size:14.5px}
.tool-field label{color:var(--bp-navy,#1B274A)}
.tool-field select,.tool-field input{background:var(--bp-surface,#F8F4EC);border-color:var(--bp-line-strong,#ADA18C);border-radius:14px;min-height:48px;color:var(--bp-ink,#1B274A)}
.tool-verdict{border-radius:24px}
.tool-result{background:var(--bp-surface,#F8F4EC);border-color:var(--bp-line,#CBBDA4);border-radius:24px}
.tool-result h3{font-family:"Fraunces",Georgia,serif;font-size:19px;color:var(--bp-navy,#1B274A)}
.tool-row b{color:var(--bp-navy,#1B274A);font-variant-numeric:tabular-nums}
.tool-total{border-top-color:var(--bp-navy,#1B274A);color:var(--bp-navy,#1B274A);font-variant-numeric:tabular-nums}
.pack-tab.active,.mood-pill.active,.bucket-btn.on{background:var(--bp-navy,#1B274A);border-color:var(--bp-navy,#1B274A);color:#fff}
.pack-item input,.bucket-row input{accent-color:var(--bp-navy,#1B274A)}
.pose-img,.outfit-img,.food-dish-img,.tool-dest-photo{border-radius:14px;background:var(--bp-sunken,#D5C6AB)}

/* Exact-copy tools skin: preview bento, tiles, panels, result. */
.tools-grid{grid-template-columns:1fr 1fr;gap:12px}
.tool-card{padding:16px;border-radius:18px}
.trend-strip{display:grid;grid-template-columns:1fr 1fr;gap:12px;overflow:visible}
.trend-strip .tool-card{flex:none;min-height:150px}
.trend-strip .tool-card:first-child{grid-column:1/-1;background:var(--bp-surface,#F8F4EC);color:var(--bp-ink,#1B274A);border-color:var(--bp-line,#CBBDA4);position:relative}
.trend-strip .tool-card:first-child b{color:var(--bp-navy,#1B274A)}
.trend-strip .tool-card:first-child span:last-child{color:var(--bp-ink-2,#444E6B)}
.trend-strip .tool-card:first-child::after{content:"TRENDING";position:absolute;top:14px;right:14px;background:#F38C2B;color:#1B274A;font-size:10.5px;font-weight:900;letter-spacing:.12em;padding:5px 10px;border-radius:999px}
.tool-ic{width:54px;height:54px;border-radius:17px;background:transparent}
.tool-ic .bpb-tile{width:54px;height:54px;border-radius:17px}
.tool-field select,.tool-field input{height:52px;min-height:52px;border-radius:14px}
.tool-form,.tool-verdict{border-radius:18px;padding:19px}
.tool-result{border-radius:18px;padding:19px;background:var(--bp-navy-tint,#DFE3EE)}
.tool-total{font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:34px;line-height:1.2;flex-wrap:wrap}
.tool-row b{white-space:normal;overflow-wrap:break-word;text-align:right}
.bp-tool-back{background:none;border:0;color:#1B274A;font-weight:800;font-size:14.5px;padding:8px 0;cursor:pointer}
.bp-tool-hero{background:linear-gradient(135deg,#DFE3EE,#F8F4EC);border:1px solid #CBBDA4;border-radius:24px;padding:20px;margin-bottom:18px}
.bp-tool-hero .tool-title{font-size:clamp(28px,7vw,38px);margin:0}
.bp-tool-hero .tool-title .bpb-tile{width:64px;height:64px;border-radius:18px}
.bp-tool-hero .tool-sub{margin:10px 0 0}
.bp-more-tools{margin-top:26px}
.bp-more-tools h3{font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:22px;color:#1B274A}
.bp-more-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 12px;scrollbar-width:none}
.bp-more-rail::-webkit-scrollbar{display:none}
.bp-more-rail .tool-card{flex:0 0 68%;max-width:280px;scroll-snap-align:start}
`;
    var st = document.createElement("style");
    st.setAttribute("data-bpb-tools-css", "");
    st.textContent = css;
    document.head.appendChild(st);
  })();
  /* ---- bridge: main-app values the tools need (window.__bpbToolsCtx) ----
     Functions close over the main scope, so they work when called from here.
     Data objects are the same references the main app mutates, so they stay
     current. DEST_COORDS is NOT bridged by value (syncPlaceCoords reassigns
     it); toolFetchWx reads it from the context at use time instead. */
  var __ctx = window.__bpbToolsCtx || {};
  var show = __ctx.show;
  var goStep = __ctx.goStep;
  var syncRouteUI = __ctx.syncRouteUI;
  var syncDaysSelect = __ctx.syncDaysSelect;
  var syncPlaceCoords = __ctx.syncPlaceCoords;
  var setPageMeta = __ctx.setPageMeta;
  var normCity = __ctx.normCity;
  var wxWord = __ctx.wxWord;
  var cheapestOf = __ctx.cheapestOf;
  var dSub = __ctx.dSub;
  var state = __ctx.state;
  var FROM_CITIES = __ctx.FROM_CITIES;
  var TO_PLACES = __ctx.TO_PLACES;
  var PICK_THUMB = __ctx.PICK_THUMB;
  var SEASON_GUIDE = __ctx.SEASON_GUIDE;
  /* ---------- shared helpers ---------- */
  function toolStrip(s){ var d=document.createElement("div"); d.innerHTML=String(s==null?"":s); return (d.textContent||"").replace(/\s+/g," ").trim(); }
  function toolRupees(text){
    var out=[], re=/₹\s*([\d,]+)(?:\s*[–—-]\s*₹?\s*([\d,]+))?/g, m;
    text=String(text||"");
    while((m=re.exec(text))!==null){
      var a=parseInt(m[1].replace(/,/g,""),10), b=m[2]?parseInt(m[2].replace(/,/g,""),10):a;
      if(!isNaN(a)) out.push({lo:a,hi:b});
    }
    return out;
  }
  function toolInr(n){ return "₹"+Math.round(n).toLocaleString("en-IN"); }
  function toolNum(v, def){ var n=parseFloat(v); return isNaN(n)?def:n; }
  function toolOpt(sel, value, label){ var o=document.createElement("option"); o.value=value; o.textContent=label; sel.appendChild(o); }
  function toolFillSelect(sel, items){ sel.innerHTML=""; items.forEach(function(it){ toolOpt(sel, it.v, it.l); }); }
  function toolLsGet(k){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):null; }catch(e){ return null; } }
  function toolLsSet(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  function toolEsc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  /* Readability helpers (8 Dec 2026): split a paragraph into its sentences
     and render them as short fact lines. Words are never changed, only the
     structure: one bullet = one fact. A short "Label: ..." lead inside the
     sentence itself is bolded. Abbreviations and decimals are protected
     so they never split a sentence. */
  var TOOL_ABBR=["e.g.","i.e.","No.","Dr.","Mr.","Mrs.","U.S.","U.K."];
  function toolSplitSentences(s){
    var t=String(s==null?"":s), ph=[];
    TOOL_ABBR.forEach(function(a,j){ var k="\u0001"+j+"\u0001"; while(t.indexOf(a)>=0){ t=t.replace(a,k); } ph.push([k,a]); });
    t=t.replace(/(\d)\.(\d)/g,"$1\u0002$2");
    var parts=t.match(/[^.!?]+[.!?]+["')\]]*\s*/g)||[t];
    var out=[];
    parts.forEach(function(p){ p=p.replace(/^\s+|\s+$/g,""); if(!p) return; ph.forEach(function(kv){ p=p.split(kv[0]).join(kv[1]); }); p=p.split("\u0002").join("."); out.push(p); });
    return out;
  }
  function toolLeadHTML(esc){
    var m=esc.match(/^([A-Za-z][^:;]{1,42}):\s+(.+)$/);
    if(m && m[1].indexOf(".")<0) return "<b>"+m[1]+":</b> "+m[2];
    return esc;
  }
  function toolFactsHTML(s){
    var parts=toolSplitSentences(s);
    if(parts.length<2) return "<p>"+toolLeadHTML(toolEsc(s))+"</p>";
    var h='<ul class="facts">';
    parts.forEach(function(p){ h+='<li><span>'+toolLeadHTML(toolEsc(p))+'</span></li>'; });
    return h+"</ul>";
  }
  /* 3D tile helpers (8 Dec 2026): white glyph symbols only render on a
     gradient tile. Maps a thin-line icon id to its tile, or null. */
  var BPB_TILE_MAP={"i-sun":["g-sunny","t-sunny"],"i-rain":["g-rain","t-rain"],"i-train":["g-train","t-train"],"i-plane":["g-flight","t-flight"],"i-bed":["g-hotel","t-hotel"],"i-food":["g-food","t-food"],"i-phone":["g-phone","t-phone"],"i-route":["g-route","t-route"],"i-car":["g-car","t-car"],"i-alert":["g-alert","t-alert"],"i-info":["g-info","t-info"],"i-pin":["g-pin","t-pin"],"i-mtn":["g-mtn","t-mtn"],"i-bag":["g-bag","t-bag"],"i-bus":["g-bus","t-bus"],"i-compass":["g-compass","t-compass"],"i-cal":["g-cal","t-cal"],"i-shield":["g-shield","t-shield"],"i-wallet":["g-wallet","t-wallet"],"i-check":["g-check","t-check"],"i-clock":["g-clock","t-clock"],"i-search":["g-search","t-search"],"i-camera":["g-camera","t-camera"],"i-star":["g-star","t-star"],"i-list":["g-list","t-list"],"i-heart":["g-heart","t-heart"],"i-people":["g-people","t-people"],"i-doc":["g-doc","t-doc"],"i-snow":["g-snow","t-snow"],"i-receipt":["g-receipt","t-receipt"],"i-dice":["g-dice","t-dice"],"i-tag":["g-tag","t-tag"],"i-book":["g-book","t-book"],"i-gem":["g-gem","t-gem"],"i-cash":["g-cash","t-cash"],"i-video":["g-video","t-video"],"i-pen":["g-pen","t-pen"],"i-temple":["g-temple","t-temple"],"i-music":["g-music","t-music"],"i-leaf":["g-leaf","t-leaf"]};
  function bpbTileHTML(iconId, sm){
    var m=BPB_TILE_MAP[iconId];
    if(!m) return '<svg class="ic" aria-hidden="true"><use href="#'+iconId+'"/></svg>';
    return '<span class="bpb-tile'+(sm?" bpb-tile-sm":"")+' '+m[1]+'"><svg aria-hidden="true"><use href="#'+m[0]+'"/></svg></span>';
  }
  function legNodeIcon(name){
    if(name==="plane") return bpbTileHTML("i-plane", false);
    if(name==="train") return bpbTileHTML("i-train", false);
    if(name==="car") return bpbTileHTML("i-car", false);
    if(name==="bus") return bpbTileHTML("i-bus", false);
    if(name==="mtn") return bpbTileHTML("i-mtn", false);
    return '<svg class="ic" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
  }
  function wxTileHTML(code){
    var g=null;
    if(code===0) g=["g-sunny","t-sunny"];
    else if(code===1||code===2||code===3||code===45||code===48) g=["g-cloudy","t-cloudy"];
    else if((code>=51&&code<=67)||(code>=80&&code<=82)) g=["g-rain","t-rain"];
    else if(code===71||code===73||code===75||code===77||code===85||code===86) g=["g-snow","t-snow"];
    else if(code===95||code===96||code===99) g=["g-storm","t-storm"];
    if(!g) return bpbTileHTML(wxIcon(code), true);
    return '<span class="bpb-tile bpb-tile-sm '+g[1]+'"><svg aria-hidden="true"><use href="#'+g[0]+'"/></svg></span>';
  }
  function toolMonthStrip(months){
    var h='<div class="month-strip" role="img" aria-label="Month by month guide">';
    months.forEach(function(mm){ h+='<span class="ms-chip ms-'+mm[1]+'">'+toolEsc(mm[0])+'</span>'; });
    return h+"</div>";
  }

  /* Verified real prices for the Scam Price Checker, researched 2026-12-06.
     Generated from ~/workspace/tp-scam-prices/prices.json by gen-scam-map.py.
     Do not hand-edit: regenerate. 182 verified entries; 35 unverified (no
     reliable source within 1 year) are listed in SCAM_UNVERIFIED below so the
     tool never falls back to a stale listed price for them. */
  /* SCAM_VERIFIED moved to data.js (loaded after first paint). */
  var SCAM_UNVERIFIED={
    "manali||hotel touts at the bus stand":1,
    "manali||restaurant & menu overcharging":1,
    "manali||cash & card traps":1,
    "kasol||cafe 'special' add-ons":1,
    "kasol||'cream' and party-drug offers":1,
    "spiti valley||altitude machismo":1,
    "goa||drug touts & stings":1,
    "goa||drink spiking & padded club tabs":1,
    "goa||fake police & inflated fines":1,
    "jaipur||the gem / jewellery export scam":1,
    "jaipur||\"your hotel is closed / full\"":1,
    "jaipur||bazaar overcharge & fakes":1,
    "jaipur||fake tourism offices & booking fraud":1,
    "jaipur||money exchange & \"no change\"":1,
    "udaipur||commission shops \u2014 gems, paintings, 'export surplus'":1,
    "udaipur||lake-view room upsell":1,
    "jodhpur||rooftop 'photo point' fee":1,
    "jodhpur||spice market first-price":1,
    "jodhpur||bandhej/jutti tourist quotes":1,
    "jaisalmer||'original' pashmina & camel-leather":1,
    "shimla||'guaranteed snow' promises":1,
    "shimla||hotel 'near mall road' geography":1,
    "auli||'snow guaranteed' early-december sales":1,
    "agra||gate photographer traps":1,
    "darjeeling||heater & hot-water surprises":1,
    "mount abu||weekend room 'almost gone' calls":1,
    "coorg||homestay photo bait":1,
    "gangtok||mg marg 'organic sikkim' markups":1,
    "kaziranga||hotel 'safari packages' with fog":1,
    "kaziranga||highway 'kaziranga is full' reroutes":1,
    "ooty||eucalyptus oil & 'hill honey' markups":1,
    "kodaikanal||'magic mushroom chocolate' trap":1,
    "pondicherry||liquor 'export' offers":1,
    "andaman||'private island / tribal tour' offers":1,
    "andaman||same-day ferry-flight 'it'll be fine'":1
  };

  function toolScamKey(dest, title){
    var t=String(title||"").toLowerCase().replace(/\s+/g," ").trim();
    t=t.replace(/\s*\.\s*do this:.*$/i,"");
    t=t.replace(/[\s.]+$/,"");
    return String(dest||"").toLowerCase()+"||"+t;
  }
  function toolScamMonth(d){
    var m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var p=String(d||"").split("-");
    if(p.length<2) return "";
    var n=parseInt(p[1],10);
    return (m[n-1]||"")+" "+p[0];
  }
  function toolScamDomain(url){
    var m=String(url||"").match(/^(?:https?:\/\/)?(?:www\.)?([^\/]+)/i);
    return m?m[1]:"";
  }
  function toolScamSrcLine(v){
    if(!v||!v.source) return "";
    var note=v.note?'<div class="tool-note">'+toolEsc(v.note)+'</div>':'';
    return '<div class="tool-src">Real price verified '+toolEsc(toolScamMonth(v.date))+' &middot; Source: <a href="'+toolEsc(v.source)+'" target="_blank" rel="noopener">'+toolEsc(toolScamDomain(v.source))+'</a></div>'+note;
  }
  function toolScamApplyVerified(dest, item){
    var v=(typeof SCAM_VERIFIED!=="undefined")?SCAM_VERIFIED[toolScamKey(dest, item.label)]:null;
    if(v){
      item.lo=v[0]; item.hi=v[1]; item.kind="real";
      item.verified={lo:v[0], hi:v[1], source:v[2], date:v[3], perKm:(v.length>4&&v[4]==="per_km"), note:(v.length>5?String(v[5]||""):"")};
      if(item.verified.perKm) item.unit="per_km";
      return item;
    }
    if(SCAM_UNVERIFIED[toolScamKey(dest, item.label)] && item.kind==="real"){
      item.kind="none"; item.lo=null; item.hi=null;
    }
    return item;
  }

  /* ---------- 1. Scam Price Checker data ---------- */
  function toolScamItems(dest){
    var items=[];
    function addCard(title, saveTag, doText, realText){
      title=toolStrip(title); saveTag=toolStrip(saveTag); doText=toolStrip(doText);
      var advice=doText;
      if(realText){
        var segs=String(realText).split("·"), pts=[];
        segs.forEach(function(seg){
          var r=toolRupees(seg);
          if(r.length){
            var lab=toolStrip(seg.replace(/₹[\s\d,–—-]+/g," ").replace(/^Real prices?\s*:?\s*/i,""));
            pts.push({lab:lab, lo:r[0].lo, hi:r[0].hi});
          }
        });
        if(pts.length===1){
          items.push(toolScamApplyVerified(dest, {title:title, label:title, lo:pts[0].lo, hi:pts[0].hi, kind:"real", advice:advice}));
        } else if(pts.length>1){
          pts.forEach(function(p){
            items.push(toolScamApplyVerified(dest, {title:title, label:title+": "+(p.lab||"real price"), lo:p.lo, hi:p.hi, kind:"real", advice:advice}));
          });
        }
        if(pts.length) return;
      }
      var dr=toolRupees(doText);
      if(dr.length){ items.push(toolScamApplyVerified(dest, {title:title, label:title, lo:dr[0].lo, hi:dr[0].hi, kind:"real", advice:advice})); return; }
      var sr=toolRupees(saveTag);
      if(sr.length){ items.push(toolScamApplyVerified(dest, {title:title, label:title, lo:sr[0].lo, hi:sr[0].hi, kind:"saves", advice:advice})); return; }
      items.push(toolScamApplyVerified(dest, {title:title, label:title, lo:null, hi:null, kind:"none", advice:advice}));
    }
    if(typeof DESTS!=="undefined" && DESTS[dest]){
      var D=DESTS[dest];
      (D.scams||[]).forEach(function(s){ addCard(dSub(s[0]), s[1], dSub(s[3]), null); });
      return items;
    }
    var sel = dest==="Manali" ? "#panel-scams" : dest==="Jaipur" ? "#j-scams" : dest==="Goa" ? "#g-scams" : null;
    if(!sel) return items;
    document.querySelectorAll(sel+" .scamcard").forEach(function(card){
      var b=card.querySelector(".rhead b"), sv=card.querySelector(".savetag");
      var title=b?toolStrip(b.textContent).replace(/^\d+\s*·\s*/,""):"";
      var save=sv?toolStrip(sv.textContent):"";
      var doT="", real="";
      card.querySelectorAll(".facts li").forEach(function(li){
        var t=toolStrip(li.textContent);
        if(/^Do this/i.test(t)) doT=t.replace(/^Do this:\s*/i,"");
        else if(/^Real prices?/i.test(t)) real=t;
      });
      addCard(title, save, doT, real);
    });
    return items;
  }
  function toolScamVerdictHTML(it, q){
    var advice = it.advice ? '<div class="tool-advice"><b>What to do:</b> '+toolEsc(it.advice)+'</div>' : '';
    var src = it.verified ? toolScamSrcLine(it.verified) : '';
    if(it.kind==="none"){
      return '<div class="tool-verdict info"><h3>No real price in our data for this one</h3><p>Our scams data does not list a real price for &ldquo;'+toolEsc(it.title)+'&rdquo;, so this tool cannot judge the quote. We would rather say so than guess a number.</p>'+advice+'</div>';
    }
    if(it.kind==="real" && it.lo===0 && it.hi===0){
      return '<div class="tool-verdict bad"><h3>This is free. Anyone charging for it is scamming you</h3><p>There is no charge for &ldquo;'+toolEsc(it.title)+'&rdquo;. A quote of '+toolInr(q)+' is pure overcharge. Walk away and do not pay anything.</p>'+advice+src+'</div>';
    }
    if(it.kind==="real" && it.unit==="per_km"){
      var rate=17.14, minFare=26;
      if(q<=minFare){
        return '<div class="tool-verdict ok"><h3>Fair price</h3><p>Jaipur autos run on the meter: ₹17.14/km, minimum fare ₹26. A quote of '+toolInr(q)+' is at or below the minimum fare, so it is fair for a short ride. Make sure the meter is running.</p>'+advice+src+'</div>';
      }
      var km=Math.round((q/rate)*10)/10;
      return '<div class="tool-verdict warn"><h3>Meter rate: ₹17.14/km, minimum fare ₹26</h3><p>At the meter rate, a quote of '+toolInr(q)+' covers about '+km+' km. If your ride is shorter than that, you are being overcharged. Ask them to run the meter instead of agreeing a fixed fare.</p>'+advice+src+'</div>';
    }
    if(it.kind==="real"){
      if(q < it.lo){
        return '<div class="tool-verdict ok"><h3>Below the real range, unusually cheap</h3><p>The real price is '+toolInr(it.lo)+' to '+toolInr(it.hi)+'. A quote of '+toolInr(q)+' is below it. Check what is actually included before you pay.</p>'+advice+src+'</div>';
      }
      if(q <= it.hi){
        return '<div class="tool-verdict ok"><h3>Fair price</h3><p>The real price is '+toolInr(it.lo)+' to '+toolInr(it.hi)+', and '+toolInr(q)+' sits inside it. Pay at the counter, not to a tout.</p>'+advice+src+'</div>';
      }
      var extraLo=q-it.hi, extraHi=q-it.lo;
      var pctLo=it.hi>0?Math.round((q-it.hi)/it.hi*100):0, pctHi=it.lo>0?Math.round((q-it.lo)/it.lo*100):0;
      return '<div class="tool-verdict bad"><h3>Overcharged by '+toolInr(extraLo)+' to '+toolInr(extraHi)+'</h3><p>Real price '+toolInr(it.lo)+' to '+toolInr(it.hi)+'. You are paying '+pctLo+'% to '+pctHi+'% extra. Walk away or pay the real price at the official counter.</p>'+advice+src+'</div>';
    }
    var saveLo=it.lo, saveHi=it.hi;
    if(q <= saveLo){
      return '<div class="tool-verdict ok"><h3>Likely fair</h3><p>The usual overcharge on this one is '+toolInr(saveLo)+' to '+toolInr(saveHi)+', and your quote of '+toolInr(q)+' is at or below that.</p>'+advice+'</div>';
    }
    var realLo=Math.max(0, q-saveHi), realHi=q-saveLo;
    return '<div class="tool-verdict warn"><h3>Real price is roughly '+toolInr(realLo)+' to '+toolInr(realHi)+'</h3><p>The usual overcharge on this one is '+toolInr(saveLo)+' to '+toolInr(saveHi)+'. From your quote, the real price works out to about '+toolInr(realLo)+' to '+toolInr(realHi)+'. This is an estimate from the saving range, not a listed price.</p>'+advice+'</div>';
  }

  /* ---------- 2. Budget Calculator data ---------- */
  function toolStaticMin(sectionSel, scopeSel){
    var root=document.querySelector(sectionSel); if(!root) return null;
    var scope=scopeSel?root.querySelector(scopeSel):root; if(!scope) return null;
    var vals=[];
    scope.querySelectorAll(".rprice").forEach(function(el){
      toolRupees(toolStrip(el.textContent)).forEach(function(r){ vals.push(r.lo); });
    });
    if(!vals.length) return null;
    var mn=Math.min.apply(null, vals);
    return {low:mn, high:mn, note:"Cheapest single fare listed in the travel section, one-way, per person."};
  }
  function toolManaliMumbaiCheapest(){
    var train=null, bus=null;
    document.querySelectorAll("#panel-travel .fcard").forEach(function(card){
      var v=card.querySelector(".verdict");
      if(!v) return;
      var t=toolStrip(v.textContent);
      if(/Paschim/i.test(toolStrip(card.textContent)) && /Sleeper/i.test(t)){
        var r=toolRupees(t);
        if(r.length) train=r[0].lo;
      }
    });
    document.querySelectorAll("#panel-travel .rcard").forEach(function(card){
      var title=card.querySelector(".rhead b"), sub=card.querySelector(".rsub"), pr=card.querySelector(".rprice");
      if(title && /Chandigarh → Manali/.test(title.textContent) && sub && /HRTC Volvo/.test(sub.textContent) && pr){
        var r=toolRupees(toolStrip(pr.textContent));
        if(r.length) bus={lo:r[0].lo, hi:r[0].hi};
      }
    });
    if(train!==null && bus) return {low:train+bus.lo, high:train+bus.hi, note:"Cheapest chain, Train (Paschim Sleeper) + HRTC Volvo, one-way, per person."};
    return null;
  }
  function toolTravelCheapest(from, to){
    if(normCity(from)===normCity(to)) return null;
    if(typeof DESTS!=="undefined" && DESTS[to]){
      var D=DESTS[to];
      var rows=(D.travel && (D.travel[from] || D.travel["_"])) || [];
      var cm=cheapestOf(rows.map(function(c){ return {fare:c[1]||""}; }));
      if(cm) return {low:cm.amount, high:cm.high||cm.amount, note:"Cheapest all-legs total, one-way, per person."};
      return null;
    }
    if(to==="Goa"){
      var GO=(typeof GOA_OTHER!=="undefined")?GOA_OTHER[from]:null;
      if(GO) return {low:GO.low, high:GO.high, note:"Cheapest all-legs total, one-way, per person."};
      if(from==="Mumbai"||from==="Delhi"||from==="Jaipur"){
        var root=document.querySelector("#g-travel");
        if(root){
          var scope=from==="Mumbai"?root:(from==="Delhi"?root.querySelector(".g-from-del"):root.querySelector(".g-from-jai"));
          if(scope){
            var vals=[];
            scope.querySelectorAll(".rprice").forEach(function(el){
              if(from==="Mumbai" && (el.closest(".g-from-del")||el.closest(".g-from-jai")||el.closest(".g-from-other"))) return;
              toolRupees(toolStrip(el.textContent)).forEach(function(r){ vals.push(r.lo); });
            });
            if(vals.length){ var mn=Math.min.apply(null, vals); return {low:mn, high:mn, note:"Cheapest single fare listed in the travel section, one-way, per person."}; }
          }
        }
      }
      return null;
    }
    if(to==="Jaipur"){
      var JO=(typeof JAI_OTHER!=="undefined")?JAI_OTHER[from]:null;
      if(JO) return {low:JO.low, high:JO.high, note:"Cheapest all-legs total, one-way, per person."};
      if(from==="Mumbai") return toolStaticMin("#j-travel", ".j-from-mum");
      if(from==="Delhi") return toolStaticMin("#j-travel", ".j-from-del");
      return null;
    }
    if(to==="Manali"){
      var MF=(typeof MANALI_FIRST!=="undefined")?MANALI_FIRST[from]:null;
      if(MF && MF.pill) return {low:MF.pill.low, high:MF.pill.high, note:"Cheapest all-legs total, one-way, per person."};
      if(from==="Mumbai") return toolManaliMumbaiCheapest();
      if(from==="Delhi"){
        var vals2=[];
        document.querySelectorAll("#sub-bustrain .rcard").forEach(function(card){
          var b=card.querySelector(".rhead b"), pr=card.querySelector(".rprice");
          if(b && /Delhi → Manali/.test(b.textContent) && pr){
            toolRupees(toolStrip(pr.textContent)).forEach(function(r){ vals2.push(r.lo); });
          }
        });
        if(vals2.length){ var mn2=Math.min.apply(null, vals2); return {low:mn2, high:mn2, note:"Cheapest single fare listed in the travel section, one-way, per person."}; }
      }
      return null;
    }
    return null;
  }
  function toolHotelRange(to){
    var vals=[];
    if(to==="Manali" && typeof hotels!=="undefined"){
      try{
        hotels.forEach(function(h){ if(typeof h.low==="number" && typeof h.high==="number") vals.push({lo:h.low, hi:h.high}); });
      }catch(e){}
    } else if(typeof DESTS!=="undefined" && DESTS[to]){
      DESTS[to].hotels.forEach(function(g){ g[1].forEach(function(c){
        var r=toolRupees(toolStrip(c.p||"")); if(r.length) vals.push(r[0]);
      });});
    } else {
      var sel = to==="Goa" ? "#g-hotels" : to==="Jaipur" ? "#j-hotels" : null;
      if(sel){
        var root=document.querySelector(sel);
        if(root) root.querySelectorAll(".price").forEach(function(el){
          var r=toolRupees(toolStrip(el.textContent)); if(r.length) vals.push(r[0]);
        });
      }
    }
    if(!vals.length) return null;
    var lo=Math.min.apply(null, vals.map(function(v){ return v.lo; }));
    var hi=Math.max.apply(null, vals.map(function(v){ return v.hi; }));
    var mids=vals.map(function(v){ return (v.lo+v.hi)/2; }).sort(function(a,b){ return a-b; });
    var mid=mids[Math.floor(mids.length/2)];
    return {lo:lo, hi:hi, mid:Math.round(mid)};
  }
  function toolFoodPerDay(to){
    var vals=[];
    function addPrice(txt){
      var t=toolStrip(txt||"");
      if(/\/\s*(pc|piece|slice)/i.test(t) || /entry/i.test(t)) return;
      var r=toolRupees(t); if(!r.length) return;
      var per=r[0];
      if(/for 2|\/ two/i.test(t)) per={lo:Math.round(r[0].lo/2), hi:Math.round(r[0].hi/2)};
      vals.push((per.lo+per.hi)/2);
    }
    if(typeof DESTS!=="undefined" && DESTS[to]){
      DESTS[to].food.forEach(function(c){ addPrice(c[1]); });
    } else {
      var sel = to==="Goa" ? "#g-food-sec" : to==="Jaipur" ? "#j-food" : to==="Manali" ? "#panel-food" : null;
      if(sel){
        var root=document.querySelector(sel);
        if(root) root.querySelectorAll(".foodcard .rprice").forEach(function(el){ addPrice(el.textContent); });
      }
    }
    if(!vals.length) return null;
    var avg=vals.reduce(function(a,b){ return a+b; },0)/vals.length;
    return Math.round(avg*3);
  }

  /* ---------- 3. Packing Checklist data ---------- */
  function toolPackItems(dest, season){
    var sg=(typeof SEASON_GUIDE!=="undefined")?SEASON_GUIDE[season]:null;
    if(dest==="Manali" && typeof seasonInfo!=="undefined" && seasonInfo[season]){
      return {items: seasonInfo[season].pack.slice(), note: (seasonInfo[season].badge||"Manali")+" list for Manali."};
    }
    if(season==="winter"){
      if(typeof DESTS!=="undefined" && DESTS[dest]){
        return {items: (DESTS[dest].pack||[]).slice(), note: "December list for "+dest+"."};
      }
      var sel = dest==="Jaipur" ? "#jPackList" : dest==="Goa" ? "#gPackList" : null;
      if(sel){
        var items=[];
        var ul=document.querySelector(sel);
        if(ul) ul.querySelectorAll("li").forEach(function(li){ items.push(toolStrip(li.textContent)); });
        return {items: items, note: "December list for "+dest+"."};
      }
    }
    return {items: sg?sg.pack.slice():[], note: sg?(sg.label+" list, generic for "+dest+"."):""};
  }
  /* Packing categories: comprehensive generic lists, basic to advanced. */
  var PACK_COLD=["Manali","Leh-Ladakh","Spiti Valley","Shimla","Auli","Kasol","Darjeeling"];
  var PACK_TREK=["Manali","Leh-Ladakh","Spiti Valley","Shimla","Auli","Kasol","Darjeeling","Dharamshala"];
  var PACK_BEACH=["Goa","Andaman","Pondicherry"];
  function toolPackNorm(s){ return String(s||"").toLowerCase().replace(/\s+/g," ").replace(/[.,;:]+$/,"").trim(); }
  function toolPackTabs(dest, season){
    var trip=toolPackItems(dest, season);
    var seen={};
    trip.items.forEach(function(x){ seen[toolPackNorm(x)]=1; });
    function uniq(list){
      var out=[];
      list.forEach(function(x){ var k=toolPackNorm(x); if(!seen[k]){ seen[k]=1; out.push(x); } });
      return out;
    }
    var extras=[
      "Travel pillow","Earplugs","Eye mask","Snacks / dry fruits","Reusable water bottle",
      "Reusable shopping bag","A book or something to read","Zip-lock pouches","A pen",
      "Safety pins and a small sewing kit"
    ];
    var isCold = season==="winter" || PACK_COLD.indexOf(dest)>=0;
    if(isCold) extras=extras.concat(["Thermals","Heavy jacket","Woollen cap","Gloves","Extra lip balm and moisturiser"]);
    if(season==="monsoon") extras=extras.concat(["Umbrella","Waterproof cover for your bag","Quick-dry clothes","Extra socks","Plastic pouches for electronics"]);
    if(PACK_BEACH.indexOf(dest)>=0 && season!=="monsoon") extras=extras.concat(["Swimwear","Sunglasses","Beach towel / sarong","Waterproof phone pouch"]);
    if(PACK_TREK.indexOf(dest)>=0) extras=extras.concat(["Trekking shoes","Daypack","Water bottle (1 litre)","Energy bars / dry fruits","Basic first-aid kit"]);
    return [
      {id:"trip", label:"For this trip", sub:trip.note, items:trip.items.slice()},
      {id:"basics", label:"Basics", sub:"Clothes and footwear for any trip.", items:uniq([
        "T-shirts / tops (3-4)","Bottoms: jeans, trousers or shorts (2-3)",
        "Underwear and socks (one set per day, plus 1 extra)","Comfortable walking shoes",
        "Sandals or flip-flops","Sleepwear","A warm layer for evenings (jacket or sweater)",
        "Rain jacket or windcheater","Cap or hat","A small daypack or sling bag",
        "Laundry bag for used clothes"
      ])},
      {id:"essentials", label:"Essentials", sub:"Documents, money and health. Do not leave without these.", items:uniq([
        "Photo ID (Aadhaar, driving licence or passport)",
        "Train / flight / bus tickets (printed or offline)","Hotel booking confirmations",
        "Cash in small notes, and UPI set up","Debit / credit card",
        "Medicines you take daily (with prescription if needed)",
        "Paracetamol, acidity and allergy tablets","Motion-sickness tablets",
        "ORS / electrolyte sachets","Band-aids and antiseptic",
        "Hand sanitiser and wet wipes","Masks for crowded transport",
        "Emergency contacts written down","Travel insurance details (if you have it)"
      ])},
      {id:"tech", label:"Tech", sub:"Gadgets and charging.", items:uniq([
        "Phone and charger","Power bank (charged)","Earphones / earbuds",
        "Spare charging cable","Camera and memory card (if you use one)",
        "Offline maps downloaded","Small torch"
      ])},
      {id:"toiletries", label:"Toiletries", sub:"Personal care.", items:uniq([
        "Toothbrush and toothpaste","Soap / face wash","Shampoo (small bottle)",
        "Sunscreen","Lip balm","Moisturiser","Comb / hairbrush","Deodorant",
        "Quick-dry towel","Tissues / handkerchief","Nail cutter","Sanitary products (if needed)"
      ])},
      {id:"extras", label:"Extras", sub:"Advanced and season gear for this destination.", items:uniq(extras)}
    ];
  }

  /* ---------- 4. Fuel Calculator data ---------- */
  function toolRoadKm(from, to){
    if(normCity(from)===normCity(to)) return null;
    function kmFromText(t){
      var m=String(t||"").match(/([\d,]+)\s*(?:–|—|-)\s*([\d,]+)\s*km/);
      if(m){ var a=parseInt(m[1].replace(/,/g,""),10), b=parseInt(m[2].replace(/,/g,""),10); return Math.round((a+b)/2); }
      var s=String(t||"").match(/~?\s*([\d,]+)\s*km/);
      if(s) return parseInt(s[1].replace(/,/g,""),10);
      return null;
    }
    function kmFromCard(card){
      var txt=toolStrip(card.textContent||"");
      if(!/drive|by road|road trip/i.test(txt)) return null;
      return kmFromText(txt);
    }
    if(typeof DESTS!=="undefined" && DESTS[to]){
      var D=DESTS[to];
      var rows=(D.travel && (D.travel[from] || D.travel["_"])) || [];
      for(var i=0;i<rows.length;i++){
        var title=toolStrip(dSub(rows[i][0]||"")), sub=toolStrip(dSub(rows[i][2]||""));
        if(/drive|road|bus/i.test(title) || /by road/i.test(sub)){
          var k=kmFromText(sub)||kmFromText(title);
          if(k) return {km:k, note:"Road distance from the "+title+" option in the travel section."};
        }
      }
      if(D.km){
        var segs=String(D.km).split("·");
        for(var j=0;j<segs.length;j++){
          if(segs[j].indexOf(from)!==-1){
            var k2=kmFromText(segs[j]);
            if(k2) return {km:k2, note:"Distance from the destination overview. It may be by air, not road, so check it."};
          }
        }
      }
      return null;
    }
    if(to==="Goa"){
      var root=document.querySelector("#g-travel");
      if(root){
        if(from==="Jaipur"){
          var jais=document.querySelectorAll(".g-from-jai");
          for(var ji=0; ji<jais.length; ji++){
            var sub=jais[ji].querySelector(".sub");
            var st=sub?toolStrip(sub.textContent):"";
            var dm=st.match(/drive\s*\(~?\s*([\d,]+)\s*km/i);
            if(dm) return {km:parseInt(dm[1].replace(/,/g,""),10), note:"Drive distance from the Jaipur to Goa section."};
          }
          return null;
        }
        if(from==="Mumbai"){
          var prices=root.querySelectorAll(".rprice");
          for(var p=0;p<prices.length;p++){
            var el=prices[p];
            if(el.closest(".g-from-del")||el.closest(".g-from-jai")||el.closest(".g-from-other")) continue;
            var t=toolStrip(el.textContent);
            if(/km/i.test(t)){
              var k=kmFromText(t);
              if(k) return {km:k, note:"Road distance from the travel section."};
            }
          }
          return null;
        }
        return null;
      }
      return null;
    }
    if(to==="Jaipur"){
      var jr=document.querySelector("#j-travel");
      if(jr){
        var cards=jr.querySelectorAll(".rcard");
        for(var c=0;c<cards.length;c++){ var k4=kmFromCard(cards[c]); if(k4) return {km:k4, note:"Road distance from the travel section."}; }
      }
      return null;
    }
    if(to==="Manali" && from==="Delhi"){
      var cards2=document.querySelectorAll("#sub-bustrain .rcard");
      for(var d=0;d<cards2.length;d++){
        var t2=toolStrip(cards2[d].textContent||"");
        if(/Delhi → Manali/.test(t2)){
          var k5=kmFromText(t2);
          if(k5) return {km:k5, note:"Road distance from the Delhi to Manali bus section."};
        }
      }
      return null;
    }
    return null;
  }

  /* ---------- Scam Price Checker UI ---------- */
  function renderScamTool(){
    var body=document.getElementById("toolScamBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolScamDest">Destination</label><select id="toolScamDest"></select></div>'+
      '<div class="tool-field"><label for="toolScamItem">What did they quote you for?</label><select id="toolScamItem"></select><div class="fld-note" id="toolScamItemNote"></div></div>'+
      '<div class="tool-field"><label for="toolScamQuoted">Price they quoted (₹)</label><input id="toolScamQuoted" type="number" inputmode="numeric" min="0" placeholder="e.g. 5000"><div class="fld-note">Enter the full amount they asked for.</div></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolScamCheck" type="button">Check the price</button></div>'+
      '<div id="toolScamOut"></div>'+
      '<p class="tool-note">Real prices are checked against dated sources and shown with the source and date. Where no reliable price exists, the tool says so plainly instead of guessing. Prices are December 2026 guide figures, re-check at the counter before you pay.</p>';
    var destSel=document.getElementById("toolScamDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Manali";
    var itemSel=document.getElementById("toolScamItem");
    var current=[];
    function loadItems(){
      current=toolScamItems(destSel.value);
      itemSel.innerHTML="";
      current.forEach(function(it, i){
        var lab=it.label;
        if(it.kind==="none") lab+=" (no real price in our data)";
        else if(it.kind==="saves") lab+=" (real price estimated from the usual saving)";
        else if(it.kind==="real" && it.lo===0 && it.hi===0) lab+=" (Free)";
        else if(it.unit==="per_km") lab+=" (₹17.14/km, min ₹26)";
        toolOpt(itemSel, String(i), lab);
      });
      document.getElementById("toolScamItemNote").textContent=current.length+" scams listed for "+destSel.value+".";
      document.getElementById("toolScamOut").innerHTML="";
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, loadItems); });
    loadItems();
    window.__bpbToolRefresh.scam = function(){
      toolLoadDest(destSel.value, function(){
        var sel = document.getElementById("toolScamItem");
        var prev = sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : null;
        loadItems();
        if(prev && sel){
          for(var i=0;i<sel.options.length;i++){ if(sel.options[i].textContent===prev){ sel.value=String(i); break; } }
        }
      });
    };
    document.getElementById("toolScamCheck").addEventListener("click", function(){
      var q=toolNum(document.getElementById("toolScamQuoted").value, NaN);
      var it=current[parseInt(itemSel.value,10)];
      var out=document.getElementById("toolScamOut");
      if(!it){ out.innerHTML=""; return; }
      if(isNaN(q)||q<=0){
        out.innerHTML='<div class="tool-verdict info"><h3>Enter the quoted price</h3><p>Type the amount the tout asked for, then tap Check the price.</p></div>';
        return;
      }
      out.innerHTML=toolScamVerdictHTML(it, q);
    });
  }

  /* ---------- Budget Calculator UI ---------- */
  function renderBudgetTool(){
    var body=document.getElementById("toolBudgetBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolBudFrom">From</label><select id="toolBudFrom"></select></div>'+
      '<div class="tool-field"><label for="toolBudTo">To</label><select id="toolBudTo"></select></div>'+
      '<div class="tool-field"><label for="toolBudDays">Days</label><input id="toolBudDays" type="number" min="1" max="30" value="5"></div>'+
      '<div class="tool-field"><label for="toolBudPax">Travellers</label><input id="toolBudPax" type="number" min="1" max="20" value="2"></div>'+
      '<div class="tool-field"><label for="toolBudTier">Comfort tier</label><select id="toolBudTier"><option value="budget">Budget</option><option value="comfort" selected>Comfort</option><option value="luxury">Luxury</option></select><div class="fld-note">Budget uses the cheapest listed stay, Comfort the middle of the range, Luxury the top end.</div></div>'+
      '<div class="tool-field"><label for="toolBudNights">Nights (hotel)</label><input id="toolBudNights" type="number" min="0" value="4"><div class="fld-note">A 5-day trip usually means 4 nights.</div></div>'+
      '<div class="tool-field"><label for="toolBudRooms">Rooms</label><input id="toolBudRooms" type="number" min="1" value="1"></div>'+
      '<div class="tool-field"><label for="toolBudTravel">Travel per person, one-way (₹)</label><input id="toolBudTravel" type="number" min="0" placeholder="Cheapest fare"><div class="fld-note" id="toolBudTravelNote"></div></div>'+
      '<div class="tool-field"><label for="toolBudHotel">Hotel per room per night (₹)</label><input id="toolBudHotel" type="number" min="0" placeholder="Per night"><div class="fld-note" id="toolBudHotelNote"></div></div>'+
      '<div class="tool-field"><label for="toolBudFood">Food per person per day (₹)</label><input id="toolBudFood" type="number" min="0" placeholder="Per day"><div class="fld-note" id="toolBudFoodNote"></div></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolBudCalc" type="button">Calculate budget</button></div>'+
      '<div id="toolBudOut"></div>'+
      '<p class="tool-note">All figures are December 2026 guide estimates from this site own travel, hotel and food data. They are not live prices. Travel is the cheapest all-legs fare, doubled for the return. Edit any figure to match what you actually find.</p>';
    var fromSel=document.getElementById("toolBudFrom"), toSel=document.getElementById("toolBudTo");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    toolFillSelect(toSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    fromSel.value="Mumbai"; toSel.value="Goa";
    function prefillNow(soft){
      var from=fromSel.value, to=toSel.value, tier=document.getElementById("toolBudTier").value;
      var days=toolNum(document.getElementById("toolBudDays").value, 5);
      var pax=toolNum(document.getElementById("toolBudPax").value, 2);
      if(!soft){ document.getElementById("toolBudNights").value=Math.max(0, Math.round(days)-1); document.getElementById("toolBudRooms").value=Math.max(1, Math.ceil(pax/2)); }
      var tr=document.getElementById("toolBudTravel"), trNote=document.getElementById("toolBudTravelNote");
      var tc=toolTravelCheapest(from, to);
      if(normCity(from)===normCity(to)){
        if(!soft){ tr.value=""; trNote.textContent="Same city, no travel needed."; }
      } else if(tc){
        if(!soft || tr.value===""){ tr.value=tc.low; trNote.textContent=(tc.high>tc.low?("Cheapest "+toolInr(tc.low)+" to "+toolInr(tc.high)+" one-way per person. "):("Cheapest "+toolInr(tc.low)+" one-way per person. "))+tc.note; }
      } else {
        if(!soft){ tr.value=""; trNote.textContent="No travel fare in our data for this pair, enter your own."; }
      }
      var hr=document.getElementById("toolBudHotel"), hrNote=document.getElementById("toolBudHotelNote");
      var range=toolHotelRange(to);
      if(range){
        if(!soft || hr.value===""){ hr.value=tier==="budget"?range.lo:(tier==="luxury"?range.hi:range.mid); hrNote.textContent="Listed stays range "+toolInr(range.lo)+" to "+toolInr(range.hi)+" per night. Budget "+toolInr(range.lo)+" · Comfort "+toolInr(range.mid)+" · Luxury "+toolInr(range.hi)+"."; }
      } else {
        if(!soft){ hr.value=""; hrNote.textContent="No hotel prices in our data for this place, enter your own."; }
      }
      var fd=document.getElementById("toolBudFood"), fdNote=document.getElementById("toolBudFoodNote");
      var fpd=toolFoodPerDay(to);
      if(fpd!==null){
        if(!soft || fd.value===""){ fd.value=fpd; fdNote.textContent="Average listed dish price x 3 meals a day, from this place food list."; }
      } else {
        if(!soft){ fd.value=""; fdNote.textContent="No food prices in our data for this place, enter your own."; }
      }
      calc();
    }
    /* Chunked data (8 Dec 2026): prefill reads the To place travel,
       hotel and food lists, so load that place chunk first. */
    function prefill(soft){ toolLoadDest(toSel.value, function(){ prefillNow(soft); }); }
    function calc(){
      var days=toolNum(document.getElementById("toolBudDays").value, 0);
      var pax=toolNum(document.getElementById("toolBudPax").value, 0);
      var nights=toolNum(document.getElementById("toolBudNights").value, 0);
      var rooms=toolNum(document.getElementById("toolBudRooms").value, 0);
      var travel=toolNum(document.getElementById("toolBudTravel").value, NaN);
      var hotel=toolNum(document.getElementById("toolBudHotel").value, NaN);
      var food=toolNum(document.getElementById("toolBudFood").value, NaN);
      var rows=[], total=0, missing=[];
      if(!isNaN(travel) && travel>0 && pax>0){
        var tc=travel*pax*2; rows.push(["Travel (return, "+pax+" traveller"+(pax>1?"s":"")+ ", "+toolInr(travel)+" x 2)", tc]); total+=tc;
      } else missing.push("travel");
      if(!isNaN(hotel) && hotel>0 && nights>0 && rooms>0){
        var hc=hotel*nights*rooms; rows.push(["Stay ("+nights+" night"+(nights>1?"s":"")+" x "+rooms+" room"+(rooms>1?"s":"")+", "+toolInr(hotel)+" a night)", hc]); total+=hc;
      } else missing.push("stay");
      if(!isNaN(food) && food>0 && days>0 && pax>0){
        var fc=food*days*pax; rows.push(["Food ("+days+" day"+(days>1?"s":"")+" x "+pax+" traveller"+(pax>1?"s":"")+", "+toolInr(food)+" a day)", fc]); total+=fc;
      } else missing.push("food");
      var out=document.getElementById("toolBudOut");
      if(!rows.length){
        out.innerHTML='<div class="tool-verdict info"><h3>Fill in the figures</h3><p>Enter a travel fare, a hotel rate or a food figure above, then tap Calculate budget.</p></div>';
        return;
      }
      var h='<div class="tool-result"><h3>Estimated trip cost</h3>';
      rows.forEach(function(r){ h+='<div class="tool-row"><span>'+toolEsc(r[0])+'</span><b>'+toolInr(r[1])+'</b></div>'; });
      h+='<div class="tool-total"><span>Total</span><span>'+toolInr(total)+'</span></div>';
      if(pax>0) h+='<div class="tool-row"><span>Per person</span><b>'+toolInr(total/pax)+'</b></div>';
      if(missing.length) h+='<p class="tool-note">Not included: '+missing.join(", ")+' (no figure entered).</p>';
      h+='<p class="tool-note">December 2026 guide estimates, not live prices. Re-check fares and hotel rates before you book.</p></div>';
      out.innerHTML=h;
    }
    ["toolBudFrom","toolBudTo","toolBudTier"].forEach(function(id){
      document.getElementById(id).addEventListener("change", prefill);
    });
    ["toolBudDays","toolBudPax"].forEach(function(id){
      document.getElementById(id).addEventListener("change", prefill);
    });
    ["toolBudNights","toolBudRooms","toolBudTravel","toolBudHotel","toolBudFood"].forEach(function(id){
      document.getElementById(id).addEventListener("input", calc);
    });
    document.getElementById("toolBudCalc").addEventListener("click", calc);
    prefill();
    window.__bpbToolRefresh.budget = function(){ prefill(true); };
  }

  /* ---------- Packing Checklist UI ---------- */
  function renderPackTool(){
    var body=document.getElementById("toolPackBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolPackDest">Destination</label><select id="toolPackDest"></select></div>'+
      '<div class="tool-field"><label for="toolPackSeason">Season</label><select id="toolPackSeason"></select></div>'+
      '</div>'+
      '<div class="pack-progress" id="toolPackProg"></div>'+
      '<div class="pack-tabs" id="toolPackTabs" role="tablist" aria-label="Packing list sections"></div>'+
      '<div id="toolPackList"></div>'+
      '<div class="tool-actions"><button class="btn secondary" id="toolPackReset" type="button">Reset checklist</button></div>'+
      '<p class="tool-note" id="toolPackNote"></p>';
    var destSel=document.getElementById("toolPackDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Manali";
    var seasonSel=document.getElementById("toolPackSeason");
    var seasons=[];
    if(typeof SEASON_GUIDE!=="undefined"){
      Object.keys(SEASON_GUIDE).forEach(function(k){ seasons.push({v:k, l:SEASON_GUIDE[k].label}); });
    }
    toolFillSelect(seasonSel, seasons);
    seasonSel.value="winter";
    var activeTab="trip";
    var tabs=[];
    function key(){ return "bpb_pack2_"+destSel.value+"_"+seasonSel.value; }
    function checkedSet(){ var v=toolLsGet(key()); return v||[]; }
    function tabCounts(){
      var saved=checkedSet();
      var out={};
      tabs.forEach(function(t){
        var done=0;
        t.items.forEach(function(x){ if(saved.indexOf(x)>=0) done++; });
        out[t.id]={done:done, total:t.items.length};
      });
      return out;
    }
    function load(){
      tabs=toolPackTabs(destSel.value, seasonSel.value);
      if(!tabs.some(function(t){ return t.id===activeTab; })) activeTab="trip";
      renderTabs();
      renderList();
    }
    function renderTabs(){
      var wrap=document.getElementById("toolPackTabs");
      var counts=tabCounts();
      wrap.innerHTML="";
      tabs.forEach(function(t){
        var b=document.createElement("button");
        b.type="button";
        b.className="pack-tab"+(t.id===activeTab?" active":"");
        b.setAttribute("role","tab");
        b.setAttribute("aria-selected", t.id===activeTab?"true":"false");
        b.setAttribute("data-packtab", t.id);
        b.innerHTML=toolEsc(t.label)+' <span class="cnt">'+counts[t.id].done+'/'+counts[t.id].total+'</span>';
        b.addEventListener("click", function(){ activeTab=t.id; renderTabs(); renderList(); });
        wrap.appendChild(b);
      });
    }
    function renderList(){
      var t=null;
      tabs.forEach(function(x){ if(x.id===activeTab) t=x; });
      if(!t) t=tabs[0];
      var saved=checkedSet();
      var list=document.getElementById("toolPackList");
      document.getElementById("toolPackNote").textContent=t.sub||"";
      list.innerHTML="";
      t.items.forEach(function(item){
        var lab=document.createElement("label");
        lab.className="pack-item"+(saved.indexOf(item)>=0?" done":"");
        var cb=document.createElement("input");
        cb.type="checkbox"; cb.checked=saved.indexOf(item)>=0;
        cb.addEventListener("change", function(){
          var cur=checkedSet();
          if(cb.checked){ if(cur.indexOf(item)<0) cur.push(item); lab.classList.add("done"); }
          else { cur=cur.filter(function(x){ return x!==item; }); lab.classList.remove("done"); }
          toolLsSet(key(), cur);
          updateProg();
        });
        var sp=document.createElement("span");
        sp.textContent=item;
        lab.appendChild(cb); lab.appendChild(sp);
        list.appendChild(lab);
      });
      updateProg();
    }
    function updateProg(){
      var counts=tabCounts();
      var total=0, done=0;
      tabs.forEach(function(t){ total+=counts[t.id].total; done+=counts[t.id].done; });
      document.getElementById("toolPackProg").textContent=done+" / "+total+" packed";
      document.querySelectorAll("#toolPackTabs .pack-tab").forEach(function(b){
        var c=counts[b.getAttribute("data-packtab")];
        if(c){
          var s=b.querySelector(".cnt");
          if(s) s.textContent=c.done+"/"+c.total;
        }
      });
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, load); });
    seasonSel.addEventListener("change", load);
    document.getElementById("toolPackReset").addEventListener("click", function(){
      toolLsSet(key(), []);
      load();
    });
    load();
    window.__bpbToolRefresh.pack = function(){ toolLoadDest(destSel.value, load); };
  }

  /* ---------- Fuel and Toll Calculator UI ---------- */
  function renderFuelTool(){
    var body=document.getElementById("toolFuelBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolFuelFrom">From</label><select id="toolFuelFrom"></select></div>'+
      '<div class="tool-field"><label for="toolFuelTo">To</label><select id="toolFuelTo"></select></div>'+
      '<div class="tool-field"><label for="toolFuelKm">Distance (km)</label><input id="toolFuelKm" type="number" min="0" placeholder="Road distance"><div class="fld-note" id="toolFuelKmNote"></div></div>'+
      '<div class="tool-field"><label for="toolFuelMileage">Mileage (km per litre)</label><input id="toolFuelMileage" type="number" min="1" step="0.1" placeholder="e.g. 15"></div>'+
      '<div class="tool-field"><label for="toolFuelPrice">Petrol / diesel price (₹ per litre)</label><input id="toolFuelPrice" type="number" min="0" step="0.1" placeholder="e.g. 105"><div class="fld-note">We do not store fuel prices. Check the current price in your city and enter it here.</div></div>'+
      '<div class="tool-field"><label for="toolFuelToll">Tolls (₹, optional)</label><input id="toolFuelToll" type="number" min="0" placeholder="0"></div>'+
      '<div class="tool-field"><label for="toolFuelPax">Travellers (optional)</label><input id="toolFuelPax" type="number" min="0" placeholder="e.g. 4"><div class="fld-note">Fill this to see the cost per person.</div></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolFuelCalc" type="button">Calculate fuel cost</button></div>'+
      '<div id="toolFuelOut"></div>'+
      '<p class="tool-note">Distance comes from this site travel data where it lists a road distance. If no road distance is listed for your pair, enter the km from your map app.</p>';
    var fromSel=document.getElementById("toolFuelFrom"), toSel=document.getElementById("toolFuelTo");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    toolFillSelect(toSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    fromSel.value="Mumbai"; toSel.value="Goa";
    function prefillKm(soft){
      var kmEl=document.getElementById("toolFuelKm"), note=document.getElementById("toolFuelKmNote");
      var rk=toolRoadKm(fromSel.value, toSel.value);
      if(normCity(fromSel.value)===normCity(toSel.value)){
        if(!soft){ kmEl.value=""; note.textContent="Same city, no road trip."; }
      } else if(rk){
        if(!soft || kmEl.value===""){ kmEl.value=rk.km; note.textContent=rk.note; }
      } else {
        if(!soft){ kmEl.value=""; note.textContent="No road distance in our data for this pair, enter the km from your map app."; }
      }
      calc();
    }
    function calc(){
      var km=toolNum(document.getElementById("toolFuelKm").value, NaN);
      var mileage=toolNum(document.getElementById("toolFuelMileage").value, NaN);
      var price=toolNum(document.getElementById("toolFuelPrice").value, NaN);
      var tolls=toolNum(document.getElementById("toolFuelToll").value, 0);
      var pax=toolNum(document.getElementById("toolFuelPax").value, 0);
      var out=document.getElementById("toolFuelOut");
      if(isNaN(km)||km<=0||isNaN(mileage)||mileage<=0||isNaN(price)||price<=0){
        out.innerHTML='<div class="tool-verdict info"><h3>Fill in distance, mileage and fuel price</h3><p>Enter the road distance in km, your vehicle mileage in km per litre, and the fuel price per litre, then tap Calculate fuel cost.</p></div>';
        return;
      }
      var litres=km/mileage, fuelCost=litres*price, total=fuelCost+tolls;
      var h='<div class="tool-result"><h3>Road trip cost</h3>';
      h+='<div class="tool-row"><span>Distance</span><b>'+Math.round(km).toLocaleString("en-IN")+' km</b></div>';
      h+='<div class="tool-row"><span>Fuel needed</span><b>'+litres.toFixed(1)+' litres</b></div>';
      h+='<div class="tool-row"><span>Fuel cost</span><b>'+toolInr(fuelCost)+'</b></div>';
      h+='<div class="tool-row"><span>Tolls</span><b>'+toolInr(tolls)+'</b></div>';
      h+='<div class="tool-total"><span>Total</span><span>'+toolInr(total)+'</span></div>';
      if(pax>0) h+='<div class="tool-row"><span>Cost per person ('+pax+' travellers)</span><b>'+toolInr(total/pax)+'</b></div>';
      h+='</div>';
      out.innerHTML=h;
    }
    fromSel.addEventListener("change", function(){ toolLoadDest(toSel.value, prefillKm); });
    toSel.addEventListener("change", function(){ toolLoadDest(toSel.value, prefillKm); });
    ["toolFuelKm","toolFuelMileage","toolFuelPrice","toolFuelToll","toolFuelPax"].forEach(function(id){
      document.getElementById(id).addEventListener("input", calc);
    });
    document.getElementById("toolFuelCalc").addEventListener("click", calc);
    prefillKm();
    window.__bpbToolRefresh.fuel = function(){ toolLoadDest(toSel.value, function(){ prefillKm(true); }); };
  }

  /* ---------- Expense Splitter UI ---------- */
  function renderSplitTool(){
    var body=document.getElementById("toolSplitBody");
    if(!body) return;
    var state=toolLsGet("bpb_split")||{people:[], expenses:[]};
    body.innerHTML =
      '<div class="tool-field"><label for="toolSplitName">Add a person</label><div class="tool-split-add"><input id="toolSplitName" type="text" placeholder="Name"><button class="btn" id="toolSplitAddPerson" type="button">Add</button></div></div>'+
      '<div class="tool-people" id="toolSplitPeople"></div>'+
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolSplitWhat">What was it for?</label><input id="toolSplitWhat" type="text" placeholder="e.g. Hotel, Dinner, Taxi"></div>'+
      '<div class="tool-field"><label for="toolSplitAmt">Amount (₹)</label><input id="toolSplitAmt" type="number" min="0" placeholder="e.g. 2000"></div>'+
      '<div class="tool-field"><label for="toolSplitWho">Paid by</label><select id="toolSplitWho"></select></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolSplitAddExp" type="button">Add expense</button><button class="btn secondary" id="toolSplitClear" type="button">Clear all</button></div>'+
      '<div id="toolSplitOut"></div>'+
      '<p class="tool-note">Everyone splits equally. The settlement below is the simplest way to settle up: the fewest payments that clear every balance.</p>';
    function save(){ toolLsSet("bpb_split", state); }
    function render(){
      var peopleEl=document.getElementById("toolSplitPeople");
      peopleEl.innerHTML="";
      state.people.forEach(function(name, i){
        var chip=document.createElement("span");
        chip.className="tool-chip";
        chip.appendChild(document.createTextNode(name));
        var x=document.createElement("button");
        x.type="button"; x.textContent="✕"; x.setAttribute("aria-label", "Remove "+name);
        x.addEventListener("click", function(){
          state.people.splice(i,1);
          state.expenses=state.expenses.filter(function(e){ return e.who!==name; });
          save(); render();
        });
        chip.appendChild(x);
        peopleEl.appendChild(chip);
      });
      var whoSel=document.getElementById("toolSplitWho");
      whoSel.innerHTML="";
      if(!state.people.length) toolOpt(whoSel, "", "Add people first");
      state.people.forEach(function(name){ toolOpt(whoSel, name, name); });
      var out=document.getElementById("toolSplitOut");
      var n=state.people.length;
      if(!n){
        out.innerHTML='<div class="tool-verdict info"><h3>Add people to start</h3><p>Add the people on your trip, then add what each person paid.</p></div>';
        return;
      }
      var total=state.expenses.reduce(function(a,e){ return a+e.amt; },0);
      var share=n?total/n:0;
      var paid={};
      state.people.forEach(function(name){ paid[name]=0; });
      state.expenses.forEach(function(e){ if(paid[e.who]!==undefined) paid[e.who]+=e.amt; });
      var h='<div class="tool-result"><h3>Split</h3>';
      h+='<div class="tool-row"><span>Total spent</span><b>'+toolInr(total)+'</b></div>';
      h+='<div class="tool-row"><span>Each person share</span><b>'+toolInr(share)+'</b></div>';
      state.people.forEach(function(name){
        var bal=paid[name]-share;
        var tag=bal>0.5?("gets back "+toolInr(bal)):(bal<-0.5?("owes "+toolInr(-bal)):"settled");
        h+='<div class="tool-row"><span>'+toolEsc(name)+' (paid '+toolInr(paid[name])+')</span><b>'+tag+'</b></div>';
      });
      h+='</div>';
      if(state.expenses.length){
        h+='<div class="tool-result"><h3>Expenses</h3>';
        state.expenses.forEach(function(e, i){
          h+='<div class="tool-exp"><span>'+toolEsc(e.what||"Expense")+' · '+toolEsc(e.who)+'</span><span><b>'+toolInr(e.amt)+'</b> <button type="button" data-exp-del="'+i+'" aria-label="Remove expense">✕</button></span></div>';
        });
        h+='</div>';
      }
      var bals=state.people.map(function(name){ return {name:name, bal:Math.round((paid[name]-share)*100)/100}; });
      var creditors=bals.filter(function(b){ return b.bal>0.5; }).sort(function(a,b){ return b.bal-a.bal; });
      var debtors=bals.filter(function(b){ return b.bal<-0.5; }).sort(function(a,b){ return a.bal-b.bal; });
      if(creditors.length && debtors.length){
        var c=creditors.map(function(x){ return {name:x.name, amt:x.bal}; });
        var d=debtors.map(function(x){ return {name:x.name, amt:-x.bal}; });
        var ci=0, di=0, lines=[];
        while(ci<c.length && di<d.length){
          var pay=Math.min(c[ci].amt, d[di].amt);
          lines.push({from:d[di].name, to:c[ci].name, amt:Math.round(pay)});
          c[ci].amt-=pay; d[di].amt-=pay;
          if(c[ci].amt<0.5) ci++;
          if(d[di].amt<0.5) di++;
        }
        h+='<div class="tool-result"><h3>Settle up</h3>';
        lines.forEach(function(l){
          h+='<div class="tool-row"><span>'+toolEsc(l.from)+' owes '+toolEsc(l.to)+'</span><b>'+toolInr(l.amt)+'</b></div>';
        });
        h+='</div>';
      } else if(total>0){
        h+='<div class="tool-result"><h3>Settle up</h3><div class="tool-row"><span>Everyone is settled</span><b>₹0</b></div></div>';
      }
      out.innerHTML=h;
      out.querySelectorAll("[data-exp-del]").forEach(function(btn){
        btn.addEventListener("click", function(){
          state.expenses.splice(parseInt(btn.getAttribute("data-exp-del"),10),1);
          save(); render();
        });
      });
    }
    document.getElementById("toolSplitAddPerson").addEventListener("click", function(){
      var inp=document.getElementById("toolSplitName");
      var name=toolStrip(inp.value);
      if(!name) return;
      if(state.people.indexOf(name)<0) state.people.push(name);
      inp.value="";
      save(); render();
      inp.focus();
    });
    document.getElementById("toolSplitName").addEventListener("keydown", function(e){
      if(e.key==="Enter"){ e.preventDefault(); document.getElementById("toolSplitAddPerson").click(); }
    });
    document.getElementById("toolSplitAddExp").addEventListener("click", function(){
      var what=toolStrip(document.getElementById("toolSplitWhat").value);
      var amt=toolNum(document.getElementById("toolSplitAmt").value, NaN);
      var who=document.getElementById("toolSplitWho").value;
      if(!state.people.length || !who || isNaN(amt) || amt<=0) return;
      state.expenses.push({what:what||"Expense", amt:Math.round(amt), who:who});
      document.getElementById("toolSplitWhat").value="";
      document.getElementById("toolSplitAmt").value="";
      save(); render();
    });
    document.getElementById("toolSplitClear").addEventListener("click", function(){
      state={people:[], expenses:[]};
      save(); render();
    });
    render();
  }

  /* ---------- navigation ---------- */
  /* One registry renders every tool card, on the Tools page and in the
     Trending row. Adding a tool is one line here plus its screen and render
     function. Do not hand-edit toolNames: it is built from this list. */
  var TOOLS_REGISTRY=[
    {id:"scam", name:"Scam Price Checker", desc:"Check what a tout quoted against the real price.", icon:"i-shield"},
    {id:"budget", name:"Budget Calculator", desc:"Estimate your full trip cost from real fares.", icon:"i-wallet"},
    {id:"pack", name:"Packing Checklist", desc:"What to pack for your destination and season.", icon:"i-bag"},
    {id:"fuel", name:"Fuel and Toll Calculator", desc:"Road trip fuel cost, tolls and per person share.", icon:"i-car"},
    {id:"split", name:"Expense Splitter", desc:"Split group trip costs and settle up fairly.", icon:"i-check"},
    {id:"surprise", name:"Surprise Me", desc:"Cannot pick a place? Tell us your budget and mood.", icon:"i-compass"},
    {id:"weekend", name:"Weekend Getaway Finder", desc:"Short trips from your city, quickest first.", icon:"i-cal"},
    {id:"mood", name:"Mood-based Finder", desc:"Pick a mood and see the places that match it.", icon:"i-star"},
    {id:"compare", name:"Compare 2 Destinations", desc:"Two places side by side: fare, time, best months.", icon:"i-route"},
    {id:"weather", name:"7-day Weather Forecast", desc:"7-day forecast for any destination, live from Open-Meteo.", icon:"i-rain"},
    {id:"golden", name:"Golden Hour Calculator", desc:"Sunrise, sunset and the best light for photos.", icon:"i-sun"},
    {id:"distance", name:"Distance and Drive Time", desc:"Road km, drive time and fuel cost for your route.", icon:"i-pin"},
    {id:"countdown", name:"Trip Countdown", desc:"Days to your trip, saved on this device.", icon:"i-clock"},
    {id:"bucket", name:"Bucket List", desc:"Save places you want to visit and tick off the ones you have seen.", icon:"i-list"},
    {id:"expense", name:"Expense Tracker", desc:"Track what you spend on one trip, by category and per day.", icon:"i-receipt"},
    {id:"games", name:"Road Trip Games", desc:"Simple games for long drives, no props needed.", icon:"i-dice"},
    {id:"budgetsearch", name:"Budget Finder", desc:"Find the places that fit your total trip budget.", icon:"i-search"},
    {id:"perday", name:"Cost Per Day", desc:"What one day costs in each place, by travel style.", icon:"i-tag"},
    {id:"poses", name:"Photo Pose Guide", desc:"Poses for solo, couple, friends and family, by place type.", icon:"i-camera"},
    {id:"captions", name:"Caption Ideas", desc:"Short, human captions for your travel photos.", icon:"i-star"},
    {id:"besttime", name:"Best Time to Visit", desc:"Best months, crowds and prices for any place.", icon:"i-cal"},
    {id:"outfit", name:"Outfit Suggester", desc:"What to wear, by place and month.", icon:"i-bag"},
    {id:"tipping", name:"Tipping Guide", desc:"Who to tip, and how much, across India.", icon:"i-wallet"},
    {id:"honeymoon", name:"Honeymoon Planner", desc:"Romantic stays and experiences for two.", icon:"i-heart"},
    {id:"firsttimer", name:"First-Timer's Guide", desc:"What to know before your first visit.", icon:"i-book"},
    {id:"family", name:"Family and Kids Planner", desc:"Kid-friendly activities, what to carry, food and safety.", icon:"i-people"},
    {id:"gems", name:"Hidden Gems", desc:"Quiet, lesser-known places near each destination.", icon:"i-gem"},
    {id:"atm", name:"ATM and Cash Guide", desc:"Where to find ATMs, and how much cash to carry.", icon:"i-cash"},
    {id:"coach", name:"Train Coach and Seat Guide", desc:"Which coach and berth to pick: Sleeper, AC 3 Tier, AC 2 Tier, AC First Class, AC Chair Car, Executive Chair Car.", icon:"i-train"},
    {id:"station", name:"Station and Airport Guide", desc:"Stations and airports at each place: how to reach, what is inside.", icon:"i-plane"},
    {id:"reels", name:"Reel Ideas Generator", desc:"Reel ideas for each place: hook, spot and shot style.", icon:"i-video"},
    {id:"journal", name:"Travel Journal", desc:"Write your trip diary, saved on this device.", icon:"i-pen"},
    {id:"permits", name:"Permits and Documents Checklist", desc:"Which permits you need for Leh, Sikkim, Arunachal and Spiti, plus what to carry.", icon:"i-doc"},
    {id:"temple", name:"Temple Darshan Guide", desc:"Darshan timings and official booking links for Tirupati, Kashi, Vaishno Devi and more.", icon:"i-temple"},
    {id:"food", name:"Food Finder", desc:"Signature dishes with photos, a veg/non-veg filter, famous places to eat, and Google Maps links.", icon:"i-food"},
    {id:"safety", name:"Solo Female Safety Guide", desc:"Helplines, safe stays and practical tips for solo women travellers.", icon:"i-shield"},
    {id:"altitude", name:"Altitude Sickness Guide", desc:"Symptoms, prevention and when to get help at high places.", icon:"i-mtn"},
    {id:"group", name:"Group Trip Planner", desc:"Plan a trip for the whole group and split the cost fairly.", icon:"i-people"},
    {id:"luggage", name:"Luggage and Flight Rules", desc:"Cabin and check-in limits for IndiGo, Air India, SpiceJet and Akasa.", icon:"i-bag"},
    {id:"insurance", name:"Travel Insurance Guide", desc:"What cover to take for a trip inside India, and what it costs.", icon:"i-shield"},
    {id:"playlist", name:"Road Trip Playlist", desc:"Songs for the drive, by mood, with a Spotify search for each mood.", icon:"i-music"},
    {id:"bookwhen", name:"Best Time to Book", desc:"When fares are usually cheapest, and when to book flights and trains.", icon:"i-cal"}
  ];
  var toolNames={};
  TOOLS_REGISTRY.forEach(function(t){ toolNames[t.id]=t.name; });
  function decorateToolScreen(name){
    try{
      var screen=document.getElementById("screen-tool-"+name);
      if(!screen||screen.querySelector(".bp-tool-hero"))return;
      var wrap=screen.querySelector(".wrap")||screen;
      var title=wrap.querySelector(".tool-title");
      var sub=wrap.querySelector(".tool-sub");
      if(!title)return;
      var back=document.createElement("button");
      back.type="button";back.className="bp-tool-back";back.textContent="← All tools";
      back.addEventListener("click",function(){openToolsPage();});
      var hero=document.createElement("div");
      hero.className="bp-tool-hero";
      title.before(back);
      back.after(hero);
      hero.appendChild(title);
      if(sub)hero.appendChild(sub);
      var more=document.createElement("div");
      more.className="bp-more-tools";
      var mh=document.createElement("h3");mh.textContent="More tools";
      var rail=document.createElement("div");rail.className="bp-more-rail";
      TOOLS_REGISTRY.filter(function(x){return x.id!==name;}).slice(0,8).forEach(function(x){
        var b=document.createElement("button");
        b.type="button";b.className="tool-card";b.setAttribute("data-tool",x.id);
        b.innerHTML='<span class="tool-ic">'+bpbTileHTML(x.icon,true)+'</span><b>'+toolEsc(x.name)+'</b><span>'+toolEsc(x.desc)+'</span>';
        b.addEventListener("click",function(){openTool(x.id);});
        rail.appendChild(b);
      });
      more.appendChild(mh);more.appendChild(rail);
      wrap.appendChild(more);
    }catch(e){}
  }
  function openTool(name){
    decorateToolScreen(name);
    show("screen-tool-"+name);
    try{ history.replaceState(history.state, "", "#/tools"); }catch(e){}
    try{ setPageMeta(toolNames[name]+" | Bro Plan Bana", toolNames[name]+" - a free trip tool from Bro Plan Bana."); }catch(e){}
  }
  function openToolsPage(){
    show("screen-tools");
    try{ history.replaceState(history.state, "", "#/tools"); }catch(e){}
    try{ setPageMeta("Trip Tools | Bro Plan Bana", "All free trip tools from Bro Plan Bana: scam price checker, budget calculator, packing checklist and more."); }catch(e){}
  }
  /* UX (8 Dec 2026): expose the registry + openers for the home search and
     My Trips page, which live in the outer script scope. */
  window.__bpbToolsRegistry = TOOLS_REGISTRY;
  window.__bpbOpenTool = openTool;
  window.__bpbOpenToolsPage = openToolsPage;
  function renderToolCards(el){
    if(!el) return;
    el.innerHTML="";
    TOOLS_REGISTRY.forEach(function(t){
      var b=document.createElement("button");
      b.type="button";
      b.className="tool-card";
      b.setAttribute("data-tool", t.id);
      b.innerHTML='<span class="tool-ic">'+bpbTileHTML(t.icon, true)+'</span><b>'+toolEsc(t.name)+'</b><span>'+toolEsc(t.desc)+'</span>';
      b.addEventListener("click", function(){ openTool(t.id); });
      el.appendChild(b);
    });
  }
  /* Trending row on the Tools page: the 4 most-used tools, in this order.
     Reads from TOOLS_REGISTRY like renderToolCards, so the registry stays
     the single source of truth. */
  var TOOLS_TRENDING=["scam","budgetsearch","weather","pack"];
  function renderTrendRow(el){
    if(!el) return;
    el.innerHTML="";
    TOOLS_TRENDING.forEach(function(id){
      var t=null;
      TOOLS_REGISTRY.forEach(function(x){ if(x.id===id) t=x; });
      if(!t) return;
      var b=document.createElement("button");
      b.type="button";
      b.className="tool-card trend-card";
      b.setAttribute("data-tool", t.id);
      b.innerHTML='<span class="tool-ic">'+bpbTileHTML(t.icon, true)+'</span><b>'+toolEsc(t.name)+'</b><span>'+toolEsc(t.desc)+'</span>';
      b.addEventListener("click", function(){ openTool(t.id); });
      el.appendChild(b);
    });
  }
  document.querySelectorAll("[data-tool]").forEach(function(btn){
    btn.addEventListener("click", function(){ openTool(btn.getAttribute("data-tool")); });
  });
  /* homeToolsLink is wired by the main script (bpbOpenToolsPage), so the
     Tools button works before tools.js has loaded. */
  var homeLogoBtn=document.getElementById("homeLogoBtn");
  if(homeLogoBtn) homeLogoBtn.addEventListener("click", function(){ show("screen-home"); });

  /* ---------- Batch 1 (7 Dec 2026): Surprise Me, Weekend Finder, Mood Finder, Compare ---------- */

  /* Moods, built from the destination type tags on this site. A destination
     appears under a mood only when its tag fits that mood. */
  var TOOL_MOODS=[
    {id:"mountains", label:"Mountains", dests:["Manali","Leh-Ladakh","Shimla","Darjeeling","Munnar","Dharamshala","Kasol","Spiti Valley","Auli","Ooty","Coorg","Kodaikanal","Gangtok","Shillong","Mount Abu","Mahabaleshwar","Lonavala"]},
    {id:"beach", label:"Beach", dests:["Goa","Pondicherry","Andaman"]},
    {id:"heritage", label:"Heritage", dests:["Jaipur","Udaipur","Jodhpur","Jaisalmer","Agra","Hampi","Madurai","Varanasi","Pushkar","Ayodhya","Mathura-Vrindavan","Tirupati","Rameswaram"]},
    {id:"spiritual", label:"Spiritual", dests:["Varanasi","Haridwar","Ayodhya","Mathura-Vrindavan","Tirupati","Rameswaram","Pushkar","Amritsar","Dharamshala","Gangtok","Spiti Valley","Madurai"]},
    {id:"adventure", label:"Adventure", dests:["Leh-Ladakh","Rishikesh","Spiti Valley","Kasol","Auli","Manali","Kaziranga","Andaman"]},
    {id:"relax", label:"Relax", dests:["Goa","Munnar","Coorg","Ooty","Kodaikanal","Pondicherry","Mahabaleshwar","Lonavala","Mount Abu","Darjeeling","Dharamshala","Shillong"]},
    {id:"food", label:"Food", dests:["Amritsar","Goa","Madurai","Varanasi","Mahabaleshwar","Lonavala","Kasol","Jaipur"]}
  ];
  function toolMoodById(id){ for(var i=0;i<TOOL_MOODS.length;i++){ if(TOOL_MOODS[i].id===id) return TOOL_MOODS[i]; } return null; }
  function toolPlaceTag(name){
    for(var i=0;i<TO_PLACES.length;i++){ if(TO_PLACES[i].n===name) return TO_PLACES[i].t||""; }
    return "";
  }
  function toolBestMonths(name){
    if(typeof BEST_TIME!=="undefined" && BEST_TIME[name] && BEST_TIME[name].best) return BEST_TIME[name].best.join(", ");
    return null;
  }
  function toolPeakMonths(name){
    if(typeof BEST_TIME!=="undefined" && BEST_TIME[name] && BEST_TIME[name].peak) return BEST_TIME[name].peak.join(", ");
    return null;
  }
  /* Run fn once the trip data tables are loaded (DESTS, BEST_TIME). The data
     loads async after first paint; if it never arrives, run anyway after 8s
     and the DOM fallbacks take over. */
  /* Data is chunked (8 Dec 2026): core tables load on first paint; each
     destination's tables load on demand as a data/<slug>.js chunk.
     scope: undefined = core only; a destination name = that chunk;
     an array = those chunks; "all" = all 100 destination chunks (for the
     tools that rank every place: Surprise, Weekend, Mood, Budget Finder).
     The callback runs even if a chunk fails, matching the old behaviour
     (the tool then says "not listed" instead of inventing a number). */
  function toolWhenDataReady(fn, scope){
    var done=false;
    function go(){ if(!done){ done=true; fn(); } }
    function ensureScope(){
      if(!scope) return Promise.resolve();
      if(scope==="all" && window.__bpbLoadAllDests) return window.__bpbLoadAllDests();
      if(window.__bpbLoadDest){
        if(Array.isArray(scope)) return Promise.all(scope.map(function(d){ return window.__bpbLoadDest(d); }));
        return window.__bpbLoadDest(scope);
      }
      return Promise.resolve();
    }
    try{
      if(window.__bpbDataLoaded){ ensureScope().then(go, go); return; }
      if(window.__bpbDataReady){ window.__bpbDataReady.then(function(){ ensureScope().then(go, go); }, go); setTimeout(go, 8000); return; }
    }catch(e){}
    go();
  }
  /* Load one destination's chunk, then run fn (fn runs even on failure).
     For a tool's destination picker: keeps the old screen visible while
     the chunk loads, then draws with the new data. "__general" is the
     Captions tool's non-destination option and needs no chunk. */
  function toolLoadDest(dest, fn){
    if(window.__bpbLoadDest && dest && String(dest).indexOf("__")!==0){
      window.__bpbLoadDest(dest).then(fn, fn);
    } else { fn(); }
  }
  function toolLoadingHTML(){
    return '<div class="tool-verdict info"><h3>Loading trip data</h3><p>Fetching the trip tables, one moment.</p></div>';
  }
  function toolFareText(tc){
    if(!tc) return "not listed";
    return tc.high>tc.low ? toolInr(tc.low)+" to "+toolInr(tc.high) : toolInr(tc.low);
  }
  /* Name of the cheapest static travel card in a scope: the .rcard whose
     .rprice parses to the lowest fare. Null when the lowest fare is shared
     by two or more cards, or when the name is missing or is a fare or a
     duration rather than an option name. Dashes in the site own card names
     are normalised to hyphens. */
  function toolCheapestStaticTitle(sectionSel, scopeSel, excludeSels){
    var root=document.querySelector(sectionSel); if(!root) return null;
    var scope=scopeSel?root.querySelector(scopeSel):root; if(!scope) return null;
    var best=null, bestCount=0;
    scope.querySelectorAll(".rprice").forEach(function(el){
      if(excludeSels){
        for(var i=0;i<excludeSels.length;i++){ if(el.closest(excludeSels[i])) return; }
      }
      var card=el.closest(".rcard"); if(!card) return;
      var b=card.querySelector(".rhead b"); if(!b) return;
      var vals=[];
      toolRupees(toolStrip(el.textContent)).forEach(function(r){ vals.push(r.lo); });
      if(!vals.length) return;
      var lo=Math.min.apply(null, vals);
      if(best===null || lo<best.lo){ best={lo:lo, name:toolStrip(b.textContent)}; bestCount=1; }
      else if(lo===best.lo){ bestCount++; }
    });
    if(!best || bestCount!==1) return null;
    var t=String(best.name||"").replace(/[\u2014\u2013]/g,"-").replace(/\s+/g," ").trim();
    if(!t || /₹/.test(t) || /^\d+\s*(hr|min|km)/i.test(t)) return null;
    return t;
  }
  /* Cheapest Delhi to Manali bus card: the .rhead is the same route on every
     card, so the title adds the operator from the .rsub. Null on a tie, or
     when the sub names no operator. */
  function toolManaliDelhiTitle(){
    var best=null, bestCount=0;
    document.querySelectorAll("#sub-bustrain .rcard").forEach(function(card){
      var b=card.querySelector(".rhead b"), pr=card.querySelector(".rprice"), sub=card.querySelector(".rsub");
      if(!b || !/Delhi → Manali/.test(b.textContent) || !pr) return;
      var vals=[];
      toolRupees(toolStrip(pr.textContent)).forEach(function(r){ vals.push(r.lo); });
      if(!vals.length) return;
      var lo=Math.min.apply(null, vals);
      if(best===null || lo<best.lo){ best={lo:lo, head:toolStrip(b.textContent), sub:sub?toolStrip(sub.textContent):""}; bestCount=1; }
      else if(lo===best.lo){ bestCount++; }
    });
    if(!best || bestCount!==1) return null;
    var op=String(best.sub||"").split("·")[0].replace(/[\u2014\u2013]/g,"-").replace(/\s+/g," ").trim();
    if(!op || /₹/.test(op) || /^\d+\s*(hr|min)/i.test(op)) return null;
    return best.head+" · "+op;
  }
  /* Cheapest fare plus the option title, where the data names one. Same
     cheapest logic as toolTravelCheapest, title added for DESTS rows, for
     the three specials from their data.js mode strings, and for the
     static-demo origins from the static travel cards themselves. A tied
     lowest fare leaves the title null, so no single option is named. */
  function toolCheapestDetail(from, to){
    var base=toolTravelCheapest(from, to);
    if(!base) return null;
    var out={low:base.low, high:base.high, note:base.note, title:null};
    if(typeof DESTS!=="undefined" && DESTS[to]){
      var rows=(DESTS[to].travel && (DESTS[to].travel[from] || DESTS[to].travel["_"])) || [];
      var cm=cheapestOf(rows.map(function(c){ return {fare:c[1]||""}; }));
      if(cm && rows[cm.idx]){
        var t=String(rows[cm.idx][0]||"");
        out.title=toolStrip(t.split("{F}").join(from).split("{D}").join(to));
      }
    } else if(to==="Goa"){
      var GO=(typeof GOA_OTHER!=="undefined")?GOA_OTHER[from]:null;
      if(GO && GO.mode) out.title=String(GO.mode);
      else if(from==="Mumbai") out.title=toolCheapestStaticTitle("#g-travel", null, [".g-from-del",".g-from-jai",".g-from-other"]);
      else if(from==="Delhi") out.title=toolCheapestStaticTitle("#g-travel", ".g-from-del", null);
      else if(from==="Jaipur") out.title=toolCheapestStaticTitle("#g-travel", ".g-from-jai", null);
    } else if(to==="Jaipur"){
      var JO=(typeof JAI_OTHER!=="undefined")?JAI_OTHER[from]:null;
      if(JO && JO.mode) out.title=String(JO.mode);
      else if(from==="Mumbai") out.title=toolCheapestStaticTitle("#j-travel", ".j-from-mum", null);
      else if(from==="Delhi") out.title=toolCheapestStaticTitle("#j-travel", ".j-from-del", null);
    } else if(to==="Manali"){
      var MF=(typeof MANALI_FIRST!=="undefined")?MANALI_FIRST[from]:null;
      if(MF && MF.pill && MF.pill.mode) out.title=String(MF.pill.mode);
      else if(from==="Mumbai"){ if(toolManaliMumbaiCheapest()) out.title="Train (Paschim Sleeper) + HRTC Volvo"; }
      else if(from==="Delhi") out.title=toolManaliDelhiTitle();
    }
    return out;
  }
  /* Parse a duration from this site own time strings ("~1 hr 35 min",
     "16-18 hr sleeper", "2 hr 15 min + 3 hr road", "28+ hr + 5-6 hr",
     "1 night + 2-3 days"). Returns minutes, or null when the string states
     no usable duration. Ranges give their lower bound; a chained journey
     with an unquantified leg ("Overnight + 4-5 hr", "PNQ + 3 hr") is null
     rather than a made-up total. */
  function toolParseMins(txt){
    var s=String(txt||"").toLowerCase().trim();
    if(/^then\b/.test(s)) return null;
    var ti=s.search(/\bthen\b/);
    if(ti>=0){
      var pre=s.slice(0,ti);
      if(!/(\d+(?:\.\d+)?)\s*-?\s*(days?|day|hr|hrs|hour|hours|h|min|mins|minute|minutes)\b/.test(pre)) return null;
    }
    if(/^\s*overnight\b/.test(s)) return null;
    if(/\bovernight\s*\+/.test(s) || /\+\s*overnight\b/.test(s)) return null;
    var oi=s.search(/\s+or\s+/);
    if(oi>=0){
      var beforeOr=s.slice(0,oi);
      var thenPos=s.search(/\bthen\b/), plusPos=s.search(/ \+ /);
      if(/(\d+(?:\.\d+)?)\s*-?\s*(days?|day|hr|hrs|hour|hours|h|min|mins|minute|minutes)\b/.test(beforeOr) && (thenPos<0 || oi<thenPos) && (plusPos<0 || oi<plusPos)) s=beforeOr;
    }
    s=s.replace(/(\d+)\s*h\s*(\d+)\s*m\b/g,"$1 hr $2 min");
    s=s.replace(/(\d+)\s*h\s*(\d+)(?!\s*(?:hr|h|min))/g,"$1 hr $2 min");
    s=s.replace(/(\d+(?:\.\d+)?)\s*(hr|hrs|h)\s+(\d+(?:\.\d+)?)\s*(min|mins)\s*[–—]\s*\d+\s*(?:hr|hrs|h)\s*(?:\d+\s*(?:min|mins))?/g,"$1 $2 $3 $4");
    s=s.replace(/(\d+(?:\.\d+)?)\s*(hr|hrs|h)\s*[–—]\s*\d+\s*(?:hr|hrs|h)\b/g,"$1 $2");
    s=s.replace(/(\d+(?:\.\d+)?)\s*[–—-]\s*(\d+(?:\.\d+)?)\s*(days?|day|hr|hrs|h|min|mins)\b/g,"$1 $3");
    var total=0, found=false, re=/(\d+(?:\.\d+)?)\s*\+?\s*-?\s*(days?|day|hr|hrs|hour|hours|h|min|mins|minute|minutes)\b/g, m;
    while((m=re.exec(s))!==null){ found=true; var u=m[2]; total+= /^min/.test(u)? parseFloat(m[1]) : /^day/.test(u)? parseFloat(m[1])*1440 : parseFloat(m[1])*60; }
    return found?Math.round(total):null;
  }
  function toolFmtMins(mins){
    if(mins===null || mins===undefined) return "not listed";
    var h=Math.floor(mins/60), r=mins%60;
    if(h>0) return h+" hr"+(r?" "+r+" min":"");
    return r+" min";
  }
  /* Fastest listed travel time in minutes, from this site own legs and
     travel rows (DESTS), or the best-pick time for Goa and Jaipur. Manali
     has no single fastest total in the data, so it reports not listed.
     Guards: a chained title with a partial duration, a "Then..." second
     leg, an unquantified leg ("PNQ + 3 hr"), and generic fallback rows
     that are not about the origin are all skipped, never guessed. */
  function toolFastestMins(from, to){
    if(normCity(from)===normCity(to)) return null;
    if(typeof DESTS!=="undefined" && DESTS[to]){
      var best=null;
      var legs=DESTS[to].legs||{}, trav=DESTS[to].travel||{};
      var lr=legs[from]||legs["_"]||[], lf=!legs[from]&&!!legs["_"];
      var tr=trav[from]||trav["_"]||[], tf=!trav[from]&&!!trav["_"];
      function consider(title, dur, mode, isFallback){
        var t=String(title||""), d=String(dur||"");
        if(isFallback && t.indexOf("{F}")<0 && t.toLowerCase().indexOf(normCity(from).toLowerCase())<0) return;
        if(t.indexOf("+")>=0 && d.indexOf("+")<0 && !/then/i.test(d)) return;
        if(mode){
          var parts=d.split(" + ");
          if(parts.length>1){
            for(var pi=0; pi<parts.length; pi++){
              if(!/(\d+(?:\.\d+)?)\s*-?\s*(nights?|night|days?|day|hr|hrs|hour|hours|h|min|mins|minute|minutes)\b/i.test(parts[pi])) return;
            }
          }
          if(mode==="plane"){
            var seg=d.split("+")[0];
            if(/\broad\b/i.test(seg) && !/flight|fly/i.test(seg)) return;
          }
        }
        var m=toolParseMins(d);
        if(m!==null && (best===null || m<best)) best=m;
      }
      lr.forEach(function(r){ consider(r[1], (r[3]||[])[0], r[0], lf); });
      tr.forEach(function(r){ consider(r[0], r[2], null, tf); });
      return best;
    }
    if(to==="Goa" || to==="Jaipur"){
      var pre=to==="Goa"?"g":"j";
      var cls=from==="Mumbai"?pre+"-from-mum":from==="Delhi"?pre+"-from-del":from==="Jaipur"?pre+"-from-jai":pre+"-from-other";
      var big=document.querySelector("#"+pre+"-travel ."+cls+" .bestpick .big");
      if(big){
        var txt=toolStrip(big.textContent).split("·")[0];
        return toolParseMins(txt);
      }
      return null;
    }
    return null;
  }
  /* Open the plan builder for a route. Days defaults to 5 unless a 3-7 day
     value is given. Same-city pairs switch the origin to Delhi, the same
     guard the app own deep links use. */
  function toolBuildPlan(from, to, days){
    if(normCity(from)===normCity(to)) from="Delhi";
    state.from=from; state.to=to;
    state.days=(days>=3 && days<=7)?days:5;
    try{ syncRouteUI(); }catch(e){}
    try{ syncDaysSelect(); }catch(e){}
    show("screen-wizard"); goStep(2);
  }
  function toolBindBuild(container, from){
    container.querySelectorAll("[data-build]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var days=parseInt(btn.getAttribute("data-days"),10);
        toolBuildPlan(from, btn.getAttribute("data-build"), isNaN(days)?undefined:days);
      });
    });
  }
  function toolMoodPills(wrap, selectedId, onPick){
    wrap.innerHTML="";
    TOOL_MOODS.forEach(function(m){
      var b=document.createElement("button");
      b.type="button";
      b.className="mood-pill"+(m.id===selectedId?" active":"");
      b.setAttribute("aria-pressed", m.id===selectedId?"true":"false");
      b.textContent=m.label;
      b.addEventListener("click", function(){ onPick(m.id); });
      wrap.appendChild(b);
    });
  }

  /* ---------- Surprise Me (Trip Roulette) UI ---------- */
  function renderSurpriseTool(){
    var body=document.getElementById("toolSurpriseBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolSurBudget">Budget for travel, return (₹, optional)</label><input id="toolSurBudget" type="number" min="0" placeholder="e.g. 5000"><div class="fld-note">Matches the cheapest return travel fare only. Stay and food are extra.</div></div>'+
      '<div class="tool-field"><label for="toolSurFrom">From</label><select id="toolSurFrom"></select></div>'+
      '<div class="tool-field"><label for="toolSurDays">Days (optional)</label><select id="toolSurDays"><option value="">Any (3 to 7 days)</option><option value="3">3 days</option><option value="4">4 days</option><option value="5">5 days</option><option value="6">6 days</option><option value="7">7 days</option></select></div>'+
      '</div>'+
      '<div class="tool-field"><label>Mood (optional)</label><div class="mood-pills" id="toolSurMoods"></div><div class="fld-note">Pick a mood or leave it blank for any place.</div></div>'+
      '<div class="tool-actions"><button class="btn" id="toolSurGo" type="button">Surprise me</button></div>'+
      '<div id="toolSurOut"></div>'+
      '<p class="tool-note">Fares are December 2026 guide figures from this site travel data, one-way per person. A place is only suggested when its cheapest return fare fits your budget.</p>';
    var fromSel=document.getElementById("toolSurFrom");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    fromSel.value="Mumbai";
    var selectedMood=null, lastPick=null;
    var moodsEl=document.getElementById("toolSurMoods");
    function drawMoods(){ toolMoodPills(moodsEl, selectedMood, function(id){ selectedMood=(selectedMood===id)?null:id; drawMoods(); }); }
    drawMoods();
    function run(){
      var from=fromSel.value;
      var budget=toolNum(document.getElementById("toolSurBudget").value, NaN);
      var days=parseInt(document.getElementById("toolSurDays").value,10);
      var out=document.getElementById("toolSurOut");
      var names=TO_PLACES.map(function(p){ return p.n; });
      var mood=selectedMood?toolMoodById(selectedMood):null;
      if(mood) names=mood.dests.slice();
      names=names.filter(function(n){ return normCity(n)!==normCity(from); });
      var withFare=[], noFare=[];
      names.forEach(function(n){
        var tc=toolTravelCheapest(from, n);
        if(tc) withFare.push({name:n, tc:tc});
        else noFare.push(n);
      });
      var pool=withFare;
      if(!isNaN(budget) && budget>0) pool=withFare.filter(function(x){ return (x.tc.low*2)<=budget; });
      if(!pool.length){
        var minRet=null, minDest=null;
        withFare.forEach(function(x){ var r=x.tc.low*2; if(minRet===null || r<minRet){ minRet=r; minDest=x.name; } });
        var h='<div class="tool-verdict info"><h3>No place fits that budget from '+toolEsc(from)+'</h3>';
        if(minRet!==null) h+='<p>The cheapest return fare we list from '+toolEsc(from)+' is '+toolInr(minRet)+' (to '+toolEsc(minDest)+'). Raise the budget or pick another city.</p>';
        else h+='<p>No travel fares in our data for this origin right now, so nothing can be matched on budget.</p>';
        if(noFare.length) h+='<p>'+noFare.length+' place'+(noFare.length>1?"s":"")+' had no listed fare and were left out of the match.</p>';
        h+='</div>';
        out.innerHTML=h;
        return;
      }
      var pick=pool[Math.floor(Math.random()*pool.length)];
      if(lastPick && pool.length>1){
        var guard=0;
        while(pick.name===lastPick && guard<10){ pick=pool[Math.floor(Math.random()*pool.length)]; guard++; }
      }
      lastPick=pick.name;
      var name=pick.name, tc=toolCheapestDetail(from, name);
      var fm=toolFastestMins(from, name);
      var tag=toolPlaceTag(name), best=toolBestMonths(name);
      var why=mood ? (mood.label+": "+tag) : tag;
      var h2='<div class="tool-result"><h3>'+toolEsc(name)+'</h3>';
      if(tag) h2+='<div class="tool-row"><span>Type</span><b>'+toolEsc(tag)+'</b></div>';
      h2+='<div class="tool-row"><span>Why this place</span><b>'+toolEsc(why||"Picked for you")+'</b></div>';
      if(best) h2+='<div class="tool-row"><span>Best months</span><b>'+toolEsc(best)+'</b></div>';
      if(tc){
        h2+='<div class="tool-row"><span>Cheapest travel, one-way</span><b>'+toolFareText(tc)+'</b></div>';
        if(tc.title) h2+='<div class="tool-row"><span>Cheapest option</span><b>'+toolEsc(tc.title)+'</b></div>';
        h2+='<div class="tool-row"><span>Cheapest travel, return</span><b>'+toolInr(tc.low*2)+(tc.high>tc.low?" to "+toolInr(tc.high*2):"")+'</b></div>';
      } else {
        h2+='<div class="tool-row"><span>Cheapest travel</span><b>not listed</b></div>';
      }
      h2+='<div class="tool-row"><span>Fastest travel</span><b>'+toolFmtMins(fm)+'</b></div>';
      h2+='<div class="tool-actions"><button class="btn" id="toolSurBuild" type="button">Build my plan</button><button class="btn secondary" id="toolSurAgain" type="button">Shuffle again</button></div>';
      if(!isNaN(budget) && budget>0) h2+='<p class="tool-note">Budget covers travel only. Stay and food are extra.</p>';
      h2+='</div>';
      out.innerHTML=h2;
      document.getElementById("toolSurBuild").addEventListener("click", function(){
        toolBuildPlan(from, name, isNaN(days)?undefined:days);
      });
      document.getElementById("toolSurAgain").addEventListener("click", function(){
        out.innerHTML=toolLoadingHTML();
        toolWhenDataReady(run, "all");
      });
    }
    document.getElementById("toolSurGo").addEventListener("click", function(){
      document.getElementById("toolSurOut").innerHTML=toolLoadingHTML();
      toolWhenDataReady(run, "all");
    });
  }

  /* ---------- Weekend Getaway Finder UI ---------- */
  function renderWeekendTool(){
    var body=document.getElementById("toolWeekendBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolWkFrom">From</label><select id="toolWkFrom"></select></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolWkGo" type="button">Find weekend trips</button></div>'+
      '<div id="toolWkOut"></div>'+
      '<p class="tool-note">Weekend trips are short trips. The plan builder starts at 3 days, the shortest trip it can build, so Build plan opens a 3-day plan.</p>';
    var fromSel=document.getElementById("toolWkFrom");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    fromSel.value="Mumbai";
    function run(){
      var from=fromSel.value;
      var out=document.getElementById("toolWkOut");
      var rows=TO_PLACES.map(function(p){ return p.n; }).filter(function(n){ return normCity(n)!==normCity(from); }).map(function(n){
        return {name:n, tag:toolPlaceTag(n), fare:toolTravelCheapest(from, n), mins:toolFastestMins(from, n)};
      });
      rows.sort(function(a,b){
        var am=a.mins===null?1e9:a.mins, bm=b.mins===null?1e9:b.mins;
        if(am!==bm) return am-bm;
        var af=a.fare?a.fare.low:1e12, bf=b.fare?b.fare.low:1e12;
        if(af!==bf) return af-bf;
        return a.name<b.name?-1:1;
      });
      var h='<div class="tool-result"><h3>Quickest trips from '+toolEsc(from)+'</h3>';
      rows.forEach(function(r){
        h+='<div class="tool-dest"><div class="tool-dest-head"><b>'+toolEsc(r.name)+'</b>'+(r.tag?'<span class="tool-dest-tag">'+toolEsc(r.tag)+'</span>':"")+'</div>';
        h+='<div class="tool-row"><span>Fastest travel</span><b>'+toolFmtMins(r.mins)+'</b></div>';
        h+='<div class="tool-row"><span>Cheapest fare, one-way, per person</span><b>'+toolFareText(r.fare)+'</b></div>';
        h+='<div class="tool-actions"><button class="btn tool-build" type="button" data-build="'+toolEsc(r.name)+'" data-days="3">Build plan</button></div></div>';
      });
      h+='<p class="tool-note">Fares are December 2026 guide figures, one-way per person. Times are the fastest listed travel times from this site travel data. Where a time is not listed, the row says so instead of guessing.</p></div>';
      out.innerHTML=h;
      toolBindBuild(out, from);
    }
    document.getElementById("toolWkGo").addEventListener("click", function(){
      document.getElementById("toolWkOut").innerHTML=toolLoadingHTML();
      toolWhenDataReady(run, "all");
    });
  }

  /* ---------- Mood-based Finder UI ---------- */
  function renderMoodTool(){
    var body=document.getElementById("toolMoodBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-field"><label>Mood</label><div class="mood-pills" id="toolMoodPills"></div></div>'+
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolMoodFrom">From</label><select id="toolMoodFrom"></select></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolMoodGo" type="button">Find places</button></div>'+
      '<div id="toolMoodOut"></div>'+
      '<p class="tool-note">Fares are December 2026 guide figures from this site travel data, one-way per person. Places are matched on their type tag.</p>';
    var fromSel=document.getElementById("toolMoodFrom");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    fromSel.value="Mumbai";
    var selectedMood=null;
    var pillsEl=document.getElementById("toolMoodPills");
    function drawMoods(){ toolMoodPills(pillsEl, selectedMood, function(id){ selectedMood=(selectedMood===id)?null:id; drawMoods(); }); }
    drawMoods();
    function run(){
      var out=document.getElementById("toolMoodOut");
      var mood=selectedMood?toolMoodById(selectedMood):null;
      if(!mood){
        out.innerHTML='<div class="tool-verdict info"><h3>Pick a mood first</h3><p>Choose one of the moods above, then tap Find places.</p></div>';
        return;
      }
      var from=fromSel.value;
      var rows=mood.dests.filter(function(n){ return normCity(n)!==normCity(from); }).map(function(n){
        return {name:n, tag:toolPlaceTag(n), fare:toolTravelCheapest(from, n), mins:toolFastestMins(from, n)};
      });
      rows.sort(function(a,b){
        var af=a.fare?a.fare.low:1e12, bf=b.fare?b.fare.low:1e12;
        if(af!==bf) return af-bf;
        return a.name<b.name?-1:1;
      });
      var h='<div class="tool-result"><h3>'+toolEsc(mood.label)+' places from '+toolEsc(from)+'</h3>';
      rows.forEach(function(r){
        h+='<div class="tool-dest"><div class="tool-dest-head"><b>'+toolEsc(r.name)+'</b>'+(r.tag?'<span class="tool-dest-tag">'+toolEsc(r.tag)+'</span>':"")+'</div>';
        h+='<div class="tool-row"><span>Why it matches</span><b>'+toolEsc(mood.label+": "+r.tag)+'</b></div>';
        h+='<div class="tool-row"><span>Fastest travel</span><b>'+toolFmtMins(r.mins)+'</b></div>';
        h+='<div class="tool-row"><span>Cheapest fare, one-way, per person</span><b>'+toolFareText(r.fare)+'</b></div>';
        h+='<div class="tool-actions"><button class="btn tool-build" type="button" data-build="'+toolEsc(r.name)+'">Build plan</button></div></div>';
      });
      h+='<p class="tool-note">Cheapest first. Where a fare or time is not listed in our data, the card says so instead of guessing.</p></div>';
      out.innerHTML=h;
      toolBindBuild(out, from);
    }
    document.getElementById("toolMoodGo").addEventListener("click", function(){
      document.getElementById("toolMoodOut").innerHTML=toolLoadingHTML();
      toolWhenDataReady(run, "all");
    });
  }

  /* ---------- Compare 2 Destinations UI ---------- */
  function toolCompareCard(name, from){
    var tag=toolPlaceTag(name);
    var tc=toolCheapestDetail(from, name);
    var fm=toolFastestMins(from, name);
    var best=toolBestMonths(name), peak=toolPeakMonths(name);
    var same=normCity(from)===normCity(name);
    var h='<div class="tool-result"><h3>'+toolEsc(name)+'</h3>';
    if(tag) h+='<div class="tool-row"><span>Type</span><b>'+toolEsc(tag)+'</b></div>';
    if(same){
      h+='<div class="tool-row"><span>Cheapest travel</span><b>Same city, no travel needed</b></div>';
      h+='<div class="tool-row"><span>Fastest travel</span><b>Same city</b></div>';
    } else {
      h+='<div class="tool-row"><span>Cheapest travel, one-way</span><b>'+toolFareText(tc)+'</b></div>';
      if(tc && tc.title) h+='<div class="tool-row"><span>Cheapest option</span><b>'+toolEsc(tc.title)+'</b></div>';
      h+='<div class="tool-row"><span>Fastest travel</span><b>'+toolFmtMins(fm)+'</b></div>';
    }
    h+='<div class="tool-row"><span>Best months</span><b>'+(best?toolEsc(best):"not listed")+'</b></div>';
    h+='<div class="tool-row"><span>Peak months</span><b>'+(peak?toolEsc(peak):"not listed")+'</b></div>';
    h+='<div class="tool-actions"><button class="btn tool-build" type="button" data-build="'+toolEsc(name)+'">Build plan</button></div></div>';
    return h;
  }
  function renderCompareTool(){
    var body=document.getElementById("toolCompareBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolCmpA">First place</label><select id="toolCmpA"></select></div>'+
      '<div class="tool-field"><label for="toolCmpB">Second place</label><select id="toolCmpB"></select></div>'+
      '<div class="tool-field"><label for="toolCmpFrom">From</label><select id="toolCmpFrom"></select></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolCmpGo" type="button">Compare</button></div>'+
      '<div id="toolCmpOut"></div>'+
      '<p class="tool-note">Best months from research checked 7 Dec 2026. Fares are December 2026 guide figures, one-way per person. Where a fare or time is not listed in our data, the card says so instead of guessing.</p>';
    var aSel=document.getElementById("toolCmpA"), bSel=document.getElementById("toolCmpB"), fromSel=document.getElementById("toolCmpFrom");
    toolFillSelect(aSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    toolFillSelect(bSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    aSel.value="Manali"; bSel.value="Goa"; fromSel.value="Mumbai";
    function run(){
      var a=aSel.value, b=bSel.value, from=fromSel.value;
      var out=document.getElementById("toolCmpOut");
      if(normCity(a)===normCity(b)){
        out.innerHTML='<div class="tool-verdict info"><h3>Pick two different places</h3><p>Choose a different place in each box, then tap Compare.</p></div>';
        return;
      }
      out.innerHTML='<div class="compare-grid">'+toolCompareCard(a, from)+toolCompareCard(b, from)+'</div>';
      toolBindBuild(out, from);
    }
    document.getElementById("toolCmpGo").addEventListener("click", function(){
      document.getElementById("toolCmpOut").innerHTML=toolLoadingHTML();
      toolWhenDataReady(run, [aSel.value, bSel.value]);
    });
  }

  /* ---------- Batch 2 (7 Dec 2026): Weather Forecast, Golden Hour, Distance and Drive Time, Trip Countdown ---------- */

  function toolTodayISO(){
    var d=new Date();
    return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
  }
  function toolAddDaysISO(iso, n){
    var p=String(iso||"").split("-");
    var d=new Date(+p[0], (+p[1]||1)-1, +p[2]||1);
    d.setDate(d.getDate()+n);
    return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
  }
  function toolDayLabel(iso, i){
    var p=String(iso||"").split("-");
    var d=new Date(+p[0], (+p[1]||1)-1, +p[2]||1, 12);
    var days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return (i===0?"Today, ":"")+days[d.getDay()]+" "+d.getDate()+" "+months[d.getMonth()];
  }
  function toolClockOf(ts){ return String(ts||"").slice(11,16); }
  function toolShiftClock(ts, mins){
    var t=toolClockOf(ts).split(":");
    var m=(+t[0])*60+(+t[1])+mins;
    m=((m%1440)+1440)%1440;
    return ("0"+Math.floor(m/60)).slice(-2)+":"+("0"+(m%60)).slice(-2);
  }
  function toolCacheClock(at){
    var d=new Date(at);
    return d.getHours()+":"+("0"+d.getMinutes()).slice(-2);
  }
  /* Open-Meteo fetch with the same 6s timeout and 30-min session cache as
     liveWx. Resolves {data, cachedAt} (cachedAt 0 when freshly fetched). */
  function toolFetchWx(dest, params, key){
    syncPlaceCoords();
    var co=(window.__bpbToolsCtx.DEST_COORDS||{})[dest];
    if(!co) return Promise.reject(new Error("no coords"));
    var cached=null;
    try{ cached=JSON.parse(sessionStorage.getItem(key)||"null"); }catch(e){}
    if(cached && cached.d && (Date.now()-cached.at)<30*60*1000) return Promise.resolve({data:cached.d, cachedAt:cached.at});
    var url="https://api.open-meteo.com/v1/forecast?latitude="+co[0]+"&longitude="+co[1]+"&timezone=auto&"+params;
    var ctrl=("AbortController" in window)?new AbortController():null;
    return new Promise(function(resolve, reject){
      var timer=setTimeout(function(){ try{ if(ctrl) ctrl.abort(); }catch(e){} }, 6000);
      fetch(url, ctrl?{signal:ctrl.signal}:{}).then(function(r){
        clearTimeout(timer);
        if(!r.ok) throw new Error("wx "+r.status);
        return r.json();
      }).then(function(d){
        try{ sessionStorage.setItem(key, JSON.stringify({at:Date.now(), d:d})); }catch(e){}
        resolve({data:d, cachedAt:0});
      }).catch(function(err){ clearTimeout(timer); reject(err); });
    });
  }

  /* ---------- 7-day Weather Forecast UI ---------- */
  function renderWeatherTool(){
    var body=document.getElementById("toolWeatherBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolWxDest">Destination</label><select id="toolWxDest"></select></div>'+
      '<div class="tool-field"><label for="toolWxDate">Start date</label><input id="toolWxDate" type="date"></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolWxGo" type="button">Show forecast</button></div>'+
      '<div id="toolWxOut"></div>'+
      '<p class="tool-note">Live forecast from Open-Meteo. The forecast starts on the date you pick and covers 7 days.</p>';
    var destSel=document.getElementById("toolWxDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    document.getElementById("toolWxDate").value=toolTodayISO();
    function run(){
      var dest=destSel.value, date=document.getElementById("toolWxDate").value||toolTodayISO();
      var out=document.getElementById("toolWxOut");
      out.innerHTML='<div class="tool-verdict info"><h3>Fetching the forecast</h3><p>Getting live weather for '+toolEsc(dest)+'.</p></div>';
      var params="daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&start_date="+date+"&end_date="+toolAddDaysISO(date, 6);
      toolFetchWx(dest, params, "wx7-"+dest+"-"+date).then(function(res){
        var d=res.data, dy=d.daily;
        if(!dy || !dy.time || !dy.time.length){
          out.innerHTML='<div class="tool-verdict info"><h3>Weather not available right now. Please try again later.</h3><p>The forecast service returned no data for this place and date.</p></div>';
          return;
        }
        var days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        var h='<div class="tool-result"><h3>'+toolEsc(dest)+' weather</h3>';
        for(var i=0;i<dy.time.length;i++){
          var p=dy.time[i].split("-");
          var dt=new Date(+p[0], (+p[1]||1)-1, +p[2]||1, 12);
          var label=(i===0 && dy.time[i]===toolTodayISO()?"Today, ":"")+days[dt.getDay()]+" "+dt.getDate()+" "+months[dt.getMonth()];
          var code=dy.weather_code?dy.weather_code[i]:null;
          var mx=(dy.temperature_2m_max && dy.temperature_2m_max[i]!=null)?Math.round(dy.temperature_2m_max[i])+"°":"-";
          var mn=(dy.temperature_2m_min && dy.temperature_2m_min[i]!=null)?Math.round(dy.temperature_2m_min[i])+"°":"-";
          var rain=(dy.precipitation_probability_max && dy.precipitation_probability_max[i]!=null)?dy.precipitation_probability_max[i]+"%":"-";
          h+='<div class="tool-row"><span>'+wxTileHTML(code)+' '+toolEsc(label)+' · '+toolEsc(wxWord(code))+'</span><b>'+mx+' / '+mn+' · Rain '+rain+'</b></div>';
        }
        h+='</div>';
        h+='<p class="tool-note">Live forecast from Open-Meteo'+(res.cachedAt?(' (cached at '+toolCacheClock(res.cachedAt)+')'):'')+'. Temperatures in °C, rain chance is the max for the day.</p>';
        out.innerHTML=h;
      }).catch(function(){
        out.innerHTML='<div class="tool-verdict info"><h3>Weather not available right now. Please try again later.</h3><p>The forecast could not be loaded. Check your connection and try again.</p></div>';
      });
    }
    document.getElementById("toolWxGo").addEventListener("click", run);
  }

  /* ---------- Golden Hour Calculator UI ---------- */
  function renderGoldenTool(){
    var body=document.getElementById("toolGoldenBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolGhDest">Destination</label><select id="toolGhDest"></select></div>'+
      '<div class="tool-field"><label for="toolGhDate">Date</label><input id="toolGhDate" type="date"></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolGhGo" type="button">Show golden hour</button></div>'+
      '<div id="toolGhOut"></div>'+
      '<p class="tool-note">Sunrise and sunset times come live from Open-Meteo in local time at your destination. Golden hour windows are about 1 hour long and are approximate, not exact times.</p>';
    var destSel=document.getElementById("toolGhDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    document.getElementById("toolGhDate").value=toolTodayISO();
    function run(){
      var dest=destSel.value, date=document.getElementById("toolGhDate").value||toolTodayISO();
      var out=document.getElementById("toolGhOut");
      out.innerHTML='<div class="tool-verdict info"><h3>Fetching sunrise and sunset</h3><p>Getting live sun times for '+toolEsc(dest)+'.</p></div>';
      var params="daily=sunrise,sunset&start_date="+date+"&end_date="+date;
      toolFetchWx(dest, params, "wxgh-"+dest+"-"+date).then(function(res){
        var d=res.data, dy=d.daily;
        if(!dy || !dy.sunrise || !dy.sunrise.length || !dy.sunset || !dy.sunset.length){
          out.innerHTML='<div class="tool-verdict info"><h3>Golden hour times not available right now. Please try again later.</h3><p>The sun times service returned no data for this place and date.</p></div>';
          return;
        }
        var sr=dy.sunrise[0], ss=dy.sunset[0];
        var h='<div class="tool-result"><h3>'+toolEsc(dest)+' on '+toolEsc(toolDayLabel(date, 1))+'</h3>';
        h+='<div class="tool-row"><span>Sunrise</span><b>'+toolEsc(toolClockOf(sr))+'</b></div>';
        h+='<div class="tool-row"><span>Sunset</span><b>'+toolEsc(toolClockOf(ss))+'</b></div>';
        h+='<div class="tool-row"><span>Morning golden hour (about)</span><b>'+toolEsc(toolClockOf(sr))+' to '+toolEsc(toolShiftClock(sr, 60))+'</b></div>';
        h+='<div class="tool-row"><span>Evening golden hour (about)</span><b>'+toolEsc(toolShiftClock(ss, -60))+' to '+toolEsc(toolClockOf(ss))+'</b></div>';
        h+='</div>';
        h+='<p class="tool-note">Times are local time at '+toolEsc(dest)+', live from Open-Meteo'+(res.cachedAt?(' (cached at '+toolCacheClock(res.cachedAt)+')'):'')+'. Both golden hour windows are approximate.</p>';
        out.innerHTML=h;
      }).catch(function(){
        out.innerHTML='<div class="tool-verdict info"><h3>Golden hour times not available right now. Please try again later.</h3><p>The sun times could not be loaded. Check your connection and try again.</p></div>';
      });
    }
    document.getElementById("toolGhGo").addEventListener("click", run);
  }

  /* Road or car duration in minutes from this site own travel rows and legs
     (DESTS). Only rows whose title or mode is a road drive count, so a
     flight or train time is never shown as a drive time. */
  function toolRoadMins(from, to){
    if(normCity(from)===normCity(to)) return null;
    if(typeof DESTS==="undefined" || !DESTS[to]) return null;
    var best=null, label=null;
    var trav=DESTS[to].travel||{};
    var tr=trav[from]||trav["_"]||[];
    tr.forEach(function(r){
      var title=toolStrip(dSub(r[0]||""));
      if(/drive|car|road|self-drive/i.test(title)){
        var m=toolParseMins(r[2]||"");
        if(m!==null && (best===null || m<best)){ best=m; label=title; }
      }
    });
    var legs=DESTS[to].legs||{};
    var lr=legs[from]||legs["_"]||[];
    lr.forEach(function(r){
      if(r[0]==="car"){
        var m2=toolParseMins((r[3]||[])[0]||"");
        if(m2!==null && (best===null || m2<best)){ best=m2; label=toolStrip(r[1]||""); }
      }
    });
    return best===null?null:{mins:best, title:label};
  }

  /* ---------- Distance and Drive Time UI ---------- */
  function renderDistanceTool(){
    var body=document.getElementById("toolDistanceBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolDistFrom">From</label><select id="toolDistFrom"></select></div>'+
      '<div class="tool-field"><label for="toolDistTo">To</label><select id="toolDistTo"></select></div>'+
      '<div class="tool-field"><label for="toolDistKm">Road distance (km)</label><input id="toolDistKm" type="number" min="0" placeholder="Road distance"><div class="fld-note" id="toolDistKmNote"></div></div>'+
      '<div class="tool-field"><label for="toolDistMileage">Mileage (km per litre)</label><input id="toolDistMileage" type="number" min="1" step="0.1" placeholder="e.g. 15"></div>'+
      '<div class="tool-field"><label for="toolDistPrice">Petrol / diesel price (₹ per litre)</label><input id="toolDistPrice" type="number" min="0" step="0.1" placeholder="e.g. 105"><div class="fld-note">We do not store fuel prices. Check the current price in your city and enter it here.</div></div>'+
      '<div class="tool-field"><label for="toolDistPax">Travellers (optional)</label><input id="toolDistPax" type="number" min="0" placeholder="e.g. 4"><div class="fld-note">Fill this to see the cost per person.</div></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolDistCalc" type="button">Calculate drive time and fuel</button></div>'+
      '<div id="toolDistOut"></div>'+
      '<p class="tool-note">Distance comes from this site travel data where it lists a road distance. If no road distance is listed for your pair, enter the km from your map app. Drive time uses the road time in our travel data when it lists one, else about 50 km/h average.</p>';
    var fromSel=document.getElementById("toolDistFrom"), toSel=document.getElementById("toolDistTo");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    toolFillSelect(toSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    fromSel.value="Mumbai"; toSel.value="Goa";
    function prefillKm(soft){
      var kmEl=document.getElementById("toolDistKm"), note=document.getElementById("toolDistKmNote");
      if(!kmEl || !note) return;
      var rk=toolRoadKm(fromSel.value, toSel.value);
      if(normCity(fromSel.value)===normCity(toSel.value)){
        if(!soft){ kmEl.value=""; note.textContent="Same city, no road trip."; }
      } else if(rk){
        if(!soft || kmEl.value===""){ kmEl.value=rk.km; note.textContent=rk.note; }
      } else {
        if(!soft){ kmEl.value=""; note.textContent="Road distance not listed for this route. Enter the km from your map app."; }
      }
      calc();
    }
    function calc(){
      var km=toolNum(document.getElementById("toolDistKm").value, NaN);
      var mileage=toolNum(document.getElementById("toolDistMileage").value, NaN);
      var price=toolNum(document.getElementById("toolDistPrice").value, NaN);
      var pax=toolNum(document.getElementById("toolDistPax").value, 0);
      var out=document.getElementById("toolDistOut");
      if(isNaN(km)||km<=0||isNaN(mileage)||mileage<=0||isNaN(price)||price<=0){
        out.innerHTML='<div class="tool-verdict info"><h3>Fill in distance, mileage and fuel price</h3><p>Enter the road distance in km, your vehicle mileage in km per litre, and the fuel price per litre, then tap Calculate drive time and fuel.</p></div>';
        return;
      }
      var road=toolRoadMins(fromSel.value, toSel.value);
      var timeNote, driveMins;
      if(road){
        driveMins=road.mins;
        timeNote="from this site travel data"+(road.title?(" ("+road.title+")"):"");
      } else {
        driveMins=Math.round(km/50*60);
        timeNote="at about 50 km/h average";
      }
      var litres=km/mileage, fuelCost=litres*price;
      var h='<div class="tool-result"><h3>'+toolEsc(fromSel.value)+' to '+toolEsc(toSel.value)+'</h3>';
      h+='<div class="tool-row"><span>Road distance</span><b>'+Math.round(km).toLocaleString("en-IN")+' km</b></div>';
      h+='<div class="tool-row"><span>Drive time</span><b>'+toolFmtMins(driveMins)+'</b></div>';
      h+='<div class="tool-row"><span>Drive time basis</span><b>'+toolEsc(timeNote)+'</b></div>';
      h+='<div class="tool-row"><span>Fuel needed</span><b>'+litres.toFixed(1)+' litres</b></div>';
      h+='<div class="tool-row"><span>Fuel cost</span><b>'+toolInr(fuelCost)+'</b></div>';
      if(pax>0) h+='<div class="tool-row"><span>Cost per person ('+pax+' travellers)</span><b>'+toolInr(fuelCost/pax)+'</b></div>';
      h+='</div>';
      out.innerHTML=h;
    }
    fromSel.addEventListener("change", function(){ toolLoadDest(toSel.value, prefillKm); });
    toSel.addEventListener("change", function(){ toolLoadDest(toSel.value, prefillKm); });
    ["toolDistKm","toolDistMileage","toolDistPrice","toolDistPax"].forEach(function(id){
      document.getElementById(id).addEventListener("input", calc);
    });
    document.getElementById("toolDistCalc").addEventListener("click", calc);
    prefillKm();
    toolWhenDataReady(function(){ prefillKm(true); }, toSel.value);
    window.__bpbToolRefresh.distance = function(){ toolLoadDest(toSel.value, function(){ prefillKm(true); }); };
  }

  /* ---------- Trip Countdown UI ---------- */
  function renderCountdownTool(){
    var body=document.getElementById("toolCountdownBody");
    if(!body) return;
    var KEY="bpb_countdown_v1";
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolCdDate">Trip date</label><input id="toolCdDate" type="date"></div>'+
      '<div class="tool-field"><label for="toolCdDest">Destination (optional)</label><select id="toolCdDest"></select></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolCdGo" type="button">Start countdown</button><button class="btn secondary" id="toolCdClear" type="button">Clear</button></div>'+
      '<div id="toolCdOut"></div>'+
      '<p class="tool-note">Your trip date is saved on this device only, so the countdown is here when you come back.</p>';
    var dateEl=document.getElementById("toolCdDate"), destSel=document.getElementById("toolCdDest");
    toolFillSelect(destSel, [{v:"", l:"No destination yet"}].concat(TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; })));
    var saved=toolLsGet(KEY);
    if(saved && saved.date){ dateEl.value=saved.date; if(saved.dest) destSel.value=saved.dest; }
    else dateEl.value=toolTodayISO();
    function draw(){
      var out=document.getElementById("toolCdOut");
      var savedNow=toolLsGet(KEY);
      if(!savedNow || !savedNow.date){
        out.innerHTML='<div class="tool-verdict info"><h3>Pick your trip date</h3><p>Choose the date you travel, then tap Start countdown.</p></div>';
        return;
      }
      var p=String(savedNow.date).split("-");
      var trip=new Date(+p[0], (+p[1]||1)-1, +p[2]||1, 0, 0, 0);
      var now=new Date();
      var today=new Date(now.getFullYear(), now.getMonth(), now.getDate());
      var diffDays=Math.round((trip-today)/86400000);
      var label=toolDayLabel(savedNow.date, 1);
      var dest=savedNow.dest||"";
      if(diffDays<0){
        out.innerHTML='<div class="tool-verdict info"><h3>That date has passed. Pick a future date.</h3><p>'+toolEsc(label)+(dest?(" to "+toolEsc(dest)):"")+' is already past.</p></div>';
        return;
      }
      if(diffDays===0){
        out.innerHTML='<div class="tool-verdict ok"><h3>Your trip is today.</h3><p>'+toolEsc(label)+(dest?(" to "+toolEsc(dest)):"")+'. Have a great trip.</p></div>';
        return;
      }
      var ms=trip.getTime()-now.getTime();
      var days=Math.floor(ms/86400000);
      var hours=Math.floor((ms-days*86400000)/3600000);
      var h='<div class="tool-result"><h3>'+days+' day'+(days===1?"":"s")+' and '+hours+' hour'+(hours===1?"":"s")+' to go</h3>';
      h+='<div class="tool-row"><span>Trip date</span><b>'+toolEsc(label)+'</b></div>';
      if(dest) h+='<div class="tool-row"><span>Destination</span><b>'+toolEsc(dest)+'</b></div>';
      h+='<div class="tool-row"><span>Days left</span><b>'+days+' days</b></div>';
      h+='</div>';
      out.innerHTML=h;
    }
    document.getElementById("toolCdGo").addEventListener("click", function(){
      var date=dateEl.value, dest=destSel.value;
      if(!date){
        document.getElementById("toolCdOut").innerHTML='<div class="tool-verdict info"><h3>Pick a date first</h3><p>Choose your trip date, then tap Start countdown.</p></div>';
        return;
      }
      toolLsSet(KEY, {date:date, dest:dest});
      draw();
    });
    document.getElementById("toolCdClear").addEventListener("click", function(){
      try{ localStorage.removeItem(KEY); }catch(e){}
      dateEl.value=toolTodayISO(); destSel.value="";
      draw();
    });
    draw();
    /* Recompute when the tool is opened, so the count is fresh even if the
       page has been open for a while. */
    window.__bpbCountdownRefresh=draw;
    document.addEventListener("click", function(e){
      var t=e.target && e.target.closest ? e.target.closest('[data-tool="countdown"]') : null;
      if(t) setTimeout(draw, 0);
    });
  }


  /* ---------- Batch 3 (7 Dec 2026): Bucket List, Expense Tracker, Road Trip Games, Budget Finder, Cost Per Day ---------- */

  /* Hotel/food rate point for a tier, from HOTEL_FOOD_RATES (data.js).
     Budget = low end, Comfort = midpoint, Luxury = high end, the same
     convention as the Budget Calculator. A null rate falls back to the next
     tier down and says so, never inventing a number. */
  function toolRateValue(entry, kind, tier){
    if(!entry || !entry[kind]) return {val:null, used:null, fallback:false};
    var order = tier==="luxury" ? ["luxury","comfort","budget"] : tier==="comfort" ? ["comfort","budget"] : ["budget"];
    for(var i=0;i<order.length;i++){
      var r=entry[kind][order[i]];
      if(r){
        var v = order[i]==="budget" ? r[0] : order[i]==="luxury" ? r[1] : Math.round((r[0]+r[1])/2);
        return {val:v, used:order[i], fallback:order[i]!==tier};
      }
    }
    return {val:null, used:null, fallback:false};
  }

  /* ---------- Bucket List UI ---------- */
  function renderBucketTool(){
    var body=document.getElementById("toolBucketBody");
    if(!body) return;
    var KEY="bpb_bucket1_";
    body.innerHTML =
      '<div class="tool-field"><label>Show</label><div class="mood-pills" id="toolBucketFilter"></div></div>'+
      '<div class="pack-progress" id="toolBucketProg"></div>'+
      '<div id="toolBucketList"></div>'+
      '<div class="tool-actions"><button class="btn secondary" id="toolBucketReset" type="button">Clear list</button></div>'+
      '<p class="tool-note">Your wishlist and visited ticks are saved on this device only. No login, nothing leaves your phone.</p>';
    var filter="all";
    function load(){
      var s=toolLsGet(KEY)||{};
      return {wish:Array.isArray(s.wish)?s.wish:[], visited:Array.isArray(s.visited)?s.visited:[]};
    }
    function save(st){ toolLsSet(KEY, st); }
    function draw(){
      var st=load();
      var names=TO_PLACES.map(function(p){ return p.n; });
      var visited=st.visited.filter(function(n){ return names.indexOf(n)>=0; });
      var wish=st.wish.filter(function(n){ return names.indexOf(n)>=0; });
      document.getElementById("toolBucketProg").textContent=visited.length+" of "+names.length+" visited · "+wish.length+" on your wishlist";
      var fEl=document.getElementById("toolBucketFilter");
      fEl.innerHTML="";
      [["all","All places"],["wish","Wishlist"],["visited","Visited"]].forEach(function(f){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(filter===f[0]?" active":"");
        b.setAttribute("aria-pressed", filter===f[0]?"true":"false");
        b.textContent=f[1];
        b.addEventListener("click", function(){ filter=f[0]; draw(); });
        fEl.appendChild(b);
      });
      var list=document.getElementById("toolBucketList");
      var h="";
      names.forEach(function(n){
        var isV=visited.indexOf(n)>=0, isW=wish.indexOf(n)>=0;
        if(filter==="wish" && !isW) return;
        if(filter==="visited" && !isV) return;
        var tag=toolPlaceTag(n);
        h+='<div class="bucket-row'+(isV?" done":"")+'">'+
          '<input type="checkbox" data-visit="'+toolEsc(n)+'"'+(isV?" checked":"")+' aria-label="Visited '+toolEsc(n)+'">'+
          '<span class="bucket-name"><b>'+toolEsc(n)+'</b>'+(tag?'<small>'+toolEsc(tag)+'</small>':"")+'</span>'+
          '<button class="bucket-btn'+(isW?" on":"")+'" type="button" data-wish="'+toolEsc(n)+'">'+(isW?"On list":"Add")+'</button></div>';
      });
      if(!h) h='<div class="tool-verdict info"><h3>Nothing here yet</h3><p>'+(filter==="wish"?"Tap Add on a place to put it on your wishlist.":"Tick a place as visited and it will show up here.")+'</p></div>';
      list.innerHTML=h;
      list.querySelectorAll("[data-visit]").forEach(function(cb){
        cb.addEventListener("change", function(){
          var st2=load(); var n=cb.getAttribute("data-visit");
          var i=st2.visited.indexOf(n);
          if(cb.checked && i<0) st2.visited.push(n);
          if(!cb.checked && i>=0) st2.visited.splice(i,1);
          save(st2); draw();
        });
      });
      list.querySelectorAll("[data-wish]").forEach(function(btn){
        btn.addEventListener("click", function(){
          var st2=load(); var n=btn.getAttribute("data-wish");
          var i=st2.wish.indexOf(n);
          if(i>=0) st2.wish.splice(i,1); else st2.wish.push(n);
          save(st2); draw();
        });
      });
    }
    document.getElementById("toolBucketReset").addEventListener("click", function(){
      try{ localStorage.removeItem(KEY); }catch(e){}
      filter="all"; draw();
    });
    draw();
  }

  /* ---------- Expense Tracker UI (solo; the Expense Splitter is for groups) ---------- */
  function renderExpenseTool(){
    var body=document.getElementById("toolExpenseBody");
    if(!body) return;
    var KEY="bpb_exp1_";
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolExpDays">Trip days</label><input id="toolExpDays" type="number" min="1" max="30" value="5"><div class="fld-note">Used for the per-day average.</div></div>'+
      '<div class="tool-field"><label for="toolExpCat">Category</label><select id="toolExpCat"><option>Food</option><option>Stay</option><option>Travel</option><option>Shopping</option><option>Other</option></select></div>'+
      '<div class="tool-field"><label for="toolExpAmt">Amount (Rs)</label><input id="toolExpAmt" type="number" min="0" placeholder="e.g. 450"></div>'+
      '<div class="tool-field"><label for="toolExpDate">Date</label><input id="toolExpDate" type="date"></div>'+
      '<div class="tool-field"><label for="toolExpNote">Note (optional)</label><input id="toolExpNote" type="text" placeholder="e.g. Dinner at Baga" maxlength="80"></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolExpAdd" type="button">Add expense</button><button class="btn secondary" id="toolExpClear" type="button">Clear all</button></div>'+
      '<div id="toolExpOut"></div>'+
      '<p class="tool-note">Solo tracker for one trip. Your entries are saved on this device only. For splitting costs between people, use the Expense Splitter.</p>';
    var state=toolLsGet(KEY)||{days:5, entries:[]};
    if(!Array.isArray(state.entries)) state.entries=[];
    if(!state.days || state.days<1) state.days=5;
    var daysEl=document.getElementById("toolExpDays"), dateEl=document.getElementById("toolExpDate");
    daysEl.value=state.days;
    dateEl.value=toolTodayISO();
    function save(){ toolLsSet(KEY, state); }
    function draw(){
      var out=document.getElementById("toolExpOut");
      var days=Math.max(1, Math.round(toolNum(daysEl.value, state.days)||state.days));
      var total=state.entries.reduce(function(a,e){ return a+(e.amt||0); },0);
      var avg=days>0?Math.round(total/days):0;
      var h='<div class="tool-result"><h3>Total spent</h3>';
      h+='<div class="tool-total"><span>Total</span><span>'+toolInr(total)+'</span></div>';
      h+='<div class="tool-row"><span>Per day average ('+days+' days)</span><b>'+toolInr(avg)+'</b></div>';
      var cats={};
      state.entries.forEach(function(e){ cats[e.cat]=(cats[e.cat]||0)+e.amt; });
      ["Food","Stay","Travel","Shopping","Other"].forEach(function(c){
        if(cats[c]) h+='<div class="tool-row"><span>'+c+'</span><b>'+toolInr(cats[c])+'</b></div>';
      });
      h+='</div>';
      if(!state.entries.length){
        h+='<div class="tool-verdict info"><h3>No expenses yet</h3><p>Add your first expense above.</p></div>';
      } else {
        h+='<div class="tool-result"><h3>Entries</h3>';
        state.entries.forEach(function(e, i){
          h+='<div class="tool-exp"><span>'+toolEsc(e.cat)+' · '+toolEsc(e.note||"No note")+(e.date?' <small>'+toolEsc(e.date)+'</small>':"")+'</span><span><b>'+toolInr(e.amt)+'</b> <button type="button" data-exp-del="'+i+'" aria-label="Remove expense">✕</button></span></div>';
        });
        h+='</div>';
      }
      out.innerHTML=h;
      out.querySelectorAll("[data-exp-del]").forEach(function(btn){
        btn.addEventListener("click", function(){
          state.entries.splice(parseInt(btn.getAttribute("data-exp-del"),10),1);
          save(); draw();
        });
      });
    }
    document.getElementById("toolExpAdd").addEventListener("click", function(){
      var amt=toolNum(document.getElementById("toolExpAmt").value, NaN);
      if(isNaN(amt) || amt<=0) return;
      state.days=Math.max(1, Math.round(toolNum(daysEl.value, state.days)||state.days));
      state.entries.push({
        cat:document.getElementById("toolExpCat").value,
        amt:Math.round(amt),
        note:toolStrip(document.getElementById("toolExpNote").value),
        date:dateEl.value||toolTodayISO()
      });
      document.getElementById("toolExpAmt").value="";
      document.getElementById("toolExpNote").value="";
      save(); draw();
    });
    document.getElementById("toolExpAmt").addEventListener("keydown", function(e){
      if(e.key==="Enter"){ e.preventDefault(); document.getElementById("toolExpAdd").click(); }
    });
    daysEl.addEventListener("change", function(){
      state.days=Math.max(1, Math.round(toolNum(daysEl.value, state.days)||state.days));
      daysEl.value=state.days;
      save(); draw();
    });
    document.getElementById("toolExpClear").addEventListener("click", function(){
      state={days:Math.max(1, Math.round(toolNum(daysEl.value, 5)||5)), entries:[]};
      save(); draw();
    });
    draw();
  }

  /* ---------- Road Trip Games UI ---------- */
  var TOOL_GAMES=[
    {name:"Antakshari", players:"2 or more", lines:["One person sings a song, the next starts a song with the last letter of the last word.","No repeats. If you cannot sing in 10 seconds, you are out.","Last singer standing wins."]},
    {name:"20 Questions", players:"2 or more", lines:["One person thinks of a person, place or thing.","Others ask up to 20 yes or no questions to guess it.","Guess it right and you pick the next one."]},
    {name:"Number Plate Game", players:"2 or more", lines:["Spot a number plate and make a word from its letters.","Funniest or cleverest word wins the round.","Keep score, first to 10 points wins."]},
    {name:"I Spy", players:"2 or more", lines:["One person picks something they can see and says: I spy with my little eye, something...","Others guess. Three wrong guesses and the turn passes.","On long stretches, keep it to things inside the car."]},
    {name:"Story Chain", players:"3 or more", lines:["One person starts a story with one line.","Each person adds one line, in turn.","The story gets sillier as it goes. End it when someone says The End."]},
    {name:"Song Quiz", players:"2 or more", lines:["One person hums or sings the first line of a song.","Others guess the song name and the singer.","One point per right answer, bonus point for the movie."]},
    {name:"Word Chain", players:"2 or more", lines:["Say a word, the next person says a word starting with your last letter.","No repeats, no names of people.","Hesitate more than 5 seconds and you are out."]}
  ];
  function renderGamesTool(){
    var body=document.getElementById("toolGamesBody");
    if(!body) return;
    var h='<div class="tool-result"><h3>'+TOOL_GAMES.length+' games for the road</h3>';
    TOOL_GAMES.forEach(function(g){
      h+='<div class="game-card"><h4>'+toolEsc(g.name)+'</h4>';
      g.lines.forEach(function(l){ h+=toolFactsHTML(l); });
      h+='<div class="game-meta">Players: '+toolEsc(g.players)+'</div></div>';
    });
    h+='<p class="tool-note">No board, no app, no props needed. Driver plays by voice only, never looks away from the road.</p></div>';
    body.innerHTML=h;
  }

  /* ---------- Budget Finder UI ---------- */
  function renderBudgetSearchTool(){
    var body=document.getElementById("toolBudgetSearchBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolBsFrom">From</label><select id="toolBsFrom"></select></div>'+
      '<div class="tool-field"><label for="toolBsBudget">Total budget (Rs)</label><input id="toolBsBudget" type="number" min="0" value="25000"><div class="fld-note">For the whole trip, all travellers, return travel included.</div></div>'+
      '<div class="tool-field"><label>Quick budget</label><div class="mood-pills" id="toolBsPills"></div></div>'+
      '<div class="tool-field"><label for="toolBsDays">Days</label><select id="toolBsDays"><option value="3">3 days</option><option value="4">4 days</option><option value="5" selected>5 days</option><option value="6">6 days</option><option value="7">7 days</option></select></div>'+
      '<div class="tool-field"><label for="toolBsPax">Travellers</label><select id="toolBsPax"><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select></div>'+
      '<div class="tool-field"><label for="toolBsTier">Comfort tier</label><select id="toolBsTier"><option value="budget">Budget</option><option value="comfort" selected>Comfort</option><option value="luxury">Luxury</option></select><div class="fld-note">Budget uses the low end of the rate range, Comfort the middle, Luxury the high end.</div></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolBsGo" type="button">Find places in budget</button></div>'+
      '<div id="toolBsOut"></div>'+
      '<p class="tool-note">Rates are Dec 2026 guide estimates, not live prices. Travel is the cheapest listed fare, doubled for the return. Re-check fares and hotel rates before you book.</p>';
    var fromSel=document.getElementById("toolBsFrom");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    fromSel.value="Mumbai";
    var budgetEl=document.getElementById("toolBsBudget");
    var pillsEl=document.getElementById("toolBsPills");
    var overrides={};
    var searched=false;
    function drawPills(){
      var cur=toolNum(budgetEl.value, NaN);
      pillsEl.innerHTML="";
      [5000,10000,15000,25000,50000].forEach(function(v){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(cur===v?" active":"");
        b.setAttribute("aria-pressed", cur===v?"true":"false");
        b.textContent=toolInr(v);
        b.addEventListener("click", function(){
          budgetEl.value=v;
          drawPills();
          document.getElementById("toolBsOut").innerHTML=toolLoadingHTML();
          toolWhenDataReady(run, "all");
        });
        pillsEl.appendChild(b);
      });
    }
    drawPills();
    budgetEl.addEventListener("input", drawPills);
    function rateFor(name, entry, kind, tier){
      var ov=overrides[name+"|"+kind];
      if(ov!==undefined && !isNaN(ov) && ov>0) return {val:Math.round(ov), used:tier, fallback:false, edited:true};
      return toolRateValue(entry, kind, tier);
    }
    function cardHTML(r, budget, days, pax, nights, rooms, tier, near){
      var slot=(typeof PICK_THUMB!=="undefined")?PICK_THUMB[r.name]:null;
      var c='<div class="tool-dest">';
      if(slot!==null && slot!==undefined) c+='<img class="tool-dest-photo" src="https://broplanbana.online/img/'+slot+'" alt="'+toolEsc(r.name)+'" loading="lazy">';
      c+='<div class="tool-dest-head"><b>'+toolEsc(r.name)+'</b>'+(r.tag?'<span class="tool-dest-tag">'+toolEsc(r.tag)+'</span>':"")+'</div>';
      c+='<div class="tool-row"><span>Total for '+pax+' traveller'+(pax>1?"s":"")+', '+days+' days</span><b>'+toolInr(r.total)+'</b></div>';
      if(near) c+='<div class="tool-row"><span>Over budget by</span><b>'+toolInr(r.total-budget)+'</b></div>';
      else c+='<div class="tool-row"><span>Left from your budget</span><b>'+toolInr(budget-r.total)+'</b></div>';
      c+='<div class="tool-row"><span>Travel, return</span><b>'+toolInr(r.travel)+'</b></div>';
      if(r.detail && r.detail.title) c+='<div class="tool-row"><span>Cheapest option</span><b>'+toolEsc(r.detail.title)+'</b></div>';
      c+='<div class="tool-row"><span>Stay, '+nights+' night'+(nights>1?"s":"")+' x '+rooms+' room'+(rooms>1?"s":"")+'</span><b>'+toolInr(r.stay)+'</b></div>';
      c+='<div class="tool-row"><span>Food, '+days+' days x '+pax+' traveller'+(pax>1?"s":"")+'</span><b>'+toolInr(r.food)+'</b></div>';
      if(r.best) c+='<div class="tool-row"><span>Best months</span><b>'+toolEsc(r.best)+'</b></div>';
      c+='<div class="tool-row"><span>Hotel per night (Rs)</span><span class="tool-rate-edit"><input type="number" min="0" data-rate-hotel="'+toolEsc(r.name)+'" value="'+r.h.val+'" aria-label="Hotel per night for '+toolEsc(r.name)+'"></span></div>';
      c+='<div class="tool-row"><span>Food per day, per person (Rs)</span><span class="tool-rate-edit"><input type="number" min="0" data-rate-food="'+toolEsc(r.name)+'" value="'+r.f.val+'" aria-label="Food per day for '+toolEsc(r.name)+'"></span></div>';
      if(r.h.fallback) c+='<p class="tool-note">Stay: '+toolEsc(r.h.used)+' rate used, '+toolEsc(tier)+' hotel rate not listed for '+toolEsc(r.name)+'.</p>';
      if(r.f.fallback) c+='<p class="tool-note">Food: '+toolEsc(r.f.used)+' rate used, '+toolEsc(tier)+' food rate not listed for '+toolEsc(r.name)+'.</p>';
      c+='<div class="tool-actions"><button class="btn tool-build" type="button" data-build="'+toolEsc(r.name)+'" data-days="'+days+'">Build plan</button></div></div>';
      return c;
    }
    function run(){
      searched=true;
      var out=document.getElementById("toolBsOut");
      var from=fromSel.value;
      var budget=toolNum(budgetEl.value, NaN);
      var days=parseInt(document.getElementById("toolBsDays").value,10)||5;
      var pax=parseInt(document.getElementById("toolBsPax").value,10)||2;
      var tier=document.getElementById("toolBsTier").value;
      if(isNaN(budget) || budget<=0){
        out.innerHTML='<div class="tool-verdict info"><h3>Enter a budget first</h3><p>Type your total trip budget above, then tap Find places in budget.</p></div>';
        return;
      }
      if(typeof HOTEL_FOOD_RATES==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var nights=days-1, rooms=Math.max(1, Math.ceil(pax/2));
      var rows=[], skipped=[];
      TO_PLACES.forEach(function(p){
        var n=p.n;
        if(normCity(n)===normCity(from)) return;
        var tc=toolTravelCheapest(from, n);
        if(!tc){ skipped.push(n); return; }
        var entry=HOTEL_FOOD_RATES[n];
        if(!entry){ skipped.push(n); return; }
        var h=rateFor(n, entry, "hotel", tier), f=rateFor(n, entry, "food", tier);
        if(h.val===null || f.val===null){ skipped.push(n); return; }
        var travel=tc.low*pax*2, stay=h.val*nights*rooms, food=f.val*days*pax;
        rows.push({name:n, tag:p.t, total:travel+stay+food, travel:travel, stay:stay, food:food, h:h, f:f, detail:toolCheapestDetail(from, n), best:toolBestMonths(n)});
      });
      rows.sort(function(a,b){ return a.total-b.total || (a.name<b.name?-1:1); });
      var matches=rows.filter(function(r){ return r.total<=budget; });
      var near=rows.filter(function(r){ return r.total>budget; }).slice(0,3);
      var h="";
      if(!matches.length){
        h+='<div class="tool-verdict info"><h3>No place fits '+toolInr(budget)+' from '+toolEsc(from)+'</h3><p>Try fewer days, travel solo, or raise the budget a little. The closest places are below.</p></div>';
      } else {
        h+='<div class="tool-result"><h3>'+matches.length+' place'+(matches.length===1?"":"s")+' in budget from '+toolEsc(from)+'</h3>';
        matches.forEach(function(r){ h+=cardHTML(r, budget, days, pax, nights, rooms, tier, false); });
        if(skipped.length) h+='<p class="tool-note">'+skipped.length+' place'+(skipped.length>1?"s":"")+' had no listed fare from '+toolEsc(from)+' and were left out of the match.</p>';
        h+='<p class="tool-note">Cheapest first. Hotel and food rates are editable on each card, change one and the search re-runs.</p></div>';
      }
      if(near.length){
        h+='<div class="tool-result"><h3>Just above your budget</h3>';
        near.forEach(function(r){ h+=cardHTML(r, budget, days, pax, nights, rooms, tier, true); });
        h+='</div>';
      }
      if(!rows.length){
        h='<div class="tool-verdict info"><h3>No fares listed from '+toolEsc(from)+'</h3><p>Our travel data has no priced fares from this city yet, so nothing can be matched on budget. Pick another starting city.</p></div>';
      }
      out.innerHTML=h;
      out.querySelectorAll("[data-rate-hotel]").forEach(function(inp){
        inp.addEventListener("change", function(){
          var v=toolNum(inp.value, NaN);
          var k=inp.getAttribute("data-rate-hotel")+"|hotel";
          if(!isNaN(v) && v>0) overrides[k]=v; else delete overrides[k];
          run();
        });
      });
      out.querySelectorAll("[data-rate-food]").forEach(function(inp){
        inp.addEventListener("change", function(){
          var v=toolNum(inp.value, NaN);
          var k=inp.getAttribute("data-rate-food")+"|food";
          if(!isNaN(v) && v>0) overrides[k]=v; else delete overrides[k];
          run();
        });
      });
      toolBindBuild(out, from);
    }
    document.getElementById("toolBsGo").addEventListener("click", function(){
      document.getElementById("toolBsOut").innerHTML=toolLoadingHTML();
      toolWhenDataReady(run, "all");
    });
    document.getElementById("toolBsOut").innerHTML='<div class="tool-verdict info"><h3>Pick your budget and tap Find places in budget</h3><p>We compare travel, stay and food for all 100 places and show the ones that fit.</p></div>';
    window.__bpbToolRefresh.budgetsearch = function(){ if(searched) run(); };
  }

  /* ---------- Cost Per Day UI ---------- */
  function renderPerDayTool(){
    var body=document.getElementById("toolPerDayBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolPdDest">Destination</label><select id="toolPdDest"></select></div>'+
      '</div>'+
      '<div id="toolPdOut"></div>'+
      '<p class="tool-note">Travel not included, see Budget Finder for the full trip cost. Rates are Dec 2026 guide estimates, not live prices.</p>';
    var destSel=document.getElementById("toolPdDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolPdOut");
      if(typeof HOTEL_FOOD_RATES==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var entry=HOTEL_FOOD_RATES[name];
      if(!entry){
        out.innerHTML='<div class="tool-verdict info"><h3>No rates listed</h3><p>We have no hotel or food rates for '+toolEsc(name)+' yet.</p></div>';
        return;
      }
      var styles=[["Backpacker","budget"],["Comfort","comfort"],["Luxury","luxury"]];
      var h='<div class="perday-grid">';
      styles.forEach(function(s){
        var hv=toolRateValue(entry, "hotel", s[1]), fv=toolRateValue(entry, "food", s[1]);
        h+='<div class="tool-result"><h3>'+s[0]+'</h3>';
        h+='<div class="tool-row"><span>Hotel per night</span><b>'+(hv.val===null?"not listed":toolInr(hv.val))+'</b></div>';
        h+='<div class="tool-row"><span>Food per day, per person</span><b>'+(fv.val===null?"not listed":toolInr(fv.val))+'</b></div>';
        var total=(hv.val!==null && fv.val!==null)?(hv.val+fv.val):null;
        h+='<div class="tool-total"><span>Total per day</span><span>'+(total===null?"not listed":toolInr(total))+'</span></div>';
        if(hv.fallback) h+='<p class="tool-note">Hotel: '+hv.used+' rate used, '+s[1]+' rate not listed.</p>';
        if(fv.fallback) h+='<p class="tool-note">Food: '+fv.used+' rate used, '+s[1]+' rate not listed.</p>';
        h+='<p class="tool-note">Hotel is per room per night, food is per person per day.</p></div>';
      });
      h+='</div>';
      out.innerHTML=h;
    }
    destSel.addEventListener("change", draw);
    toolWhenDataReady(draw);
    window.__bpbToolRefresh.perday = function(){ draw(); };
  }

  /* ---------- Batch 4 (7 Dec 2026): poses, captions, best time, outfit, tipping ---------- */
  var TOOL_MONTHS=[["Jan","January"],["Feb","February"],["Mar","March"],["Apr","April"],["May","May"],["Jun","June"],["Jul","July"],["Aug","August"],["Sep","September"],["Oct","October"],["Nov","November"],["Dec","December"]];
  function toolMonthOptions(sel){
    sel.innerHTML="";
    TOOL_MONTHS.forEach(function(m){ toolOpt(sel, m[0], m[1]); });
    sel.value=TOOL_MONTHS[new Date().getMonth()][0];
  }
  function toolPoseCards(list, who){
    var h="";
    list.forEach(function(p){
      if(who!=="all" && p.who!==who) return;
      h+='<div class="game-card">';
      if(p.img) h+='<img class="pose-img" src="'+toolEsc(p.img)+'" alt="'+toolEsc(p.name)+'" loading="lazy" onerror="this.style.display=\'none\'">';
      h+='<h4>'+toolEsc(p.name)+'</h4>';
      h+=toolFactsHTML(p.how);
      h+='<div class="game-meta">Best spot: '+toolEsc(p.spot)+'</div>';
      h+='<div class="game-meta">Best time: '+toolEsc(p.time)+'</div>';
      h+='<div class="game-meta">For: '+toolEsc(p.who)+'</div></div>';
    });
    return h;
  }
  function renderPosesTool(){
    var body=document.getElementById("toolPosesBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolPosesDest">Destination</label><select id="toolPosesDest"></select></div>'+
      '<div class="tool-field"><label>Who is in the photo</label><div class="mood-pills" id="toolPosesWho"></div></div>'+
      '</div>'+
      '<div id="toolPosesOut"></div>';
    var destSel=document.getElementById("toolPosesDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    var who="all";
    var whos=[["all","All"],["solo","Solo"],["couple","Couple"],["friends","Friends"],["family","Family"]];
    var pillsEl=document.getElementById("toolPosesWho");
    whos.forEach(function(w){
      var b=document.createElement("button");
      b.type="button"; b.textContent=w[1];
      b.className="mood-pill"+(who===w[0]?" active":"");
      b.addEventListener("click", function(){
        who=w[0];
        pillsEl.querySelectorAll(".mood-pill").forEach(function(x){ x.classList.remove("active"); });
        b.classList.add("active");
        draw();
      });
      pillsEl.appendChild(b);
    });
    function typeLabel(t){ return t.charAt(0).toUpperCase()+t.slice(1); }
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolPosesOut");
      if(typeof POSE_TYPES==="undefined" || typeof POSE_NOTES==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var h="";
      if(name==="Kaziranga"){
        h+='<p class="tool-note">'+toolEsc(POSE_NOTES.kaziranga_note)+'</p>';
        h+='<div class="tool-result"><h3>General mountain and lake poses, not specific to Kaziranga</h3>';
        h+=toolPoseCards(POSE_TYPES.mountain.poses, who);
        h+=toolPoseCards(POSE_TYPES.lake.poses, who);
        h+='</div>';
        out.innerHTML=h;
        return;
      }
      var types=[];
      Object.keys(POSE_TYPES).forEach(function(t){
        if(POSE_TYPES[t].destinations.indexOf(name)!==-1) types.push(t);
      });
      if(!types.length){
        out.innerHTML='<div class="tool-verdict info"><h3>No poses listed</h3><p>We have no pose types for '+toolEsc(name)+' yet.</p></div>';
        return;
      }
      types.forEach(function(t){
        h+='<div class="tool-result"><h3>'+toolEsc(typeLabel(t))+' poses</h3>';
        h+=toolPoseCards(POSE_TYPES[t].poses, who);
        h+='</div>';
      });
      if(types.indexOf("temple")!==-1){
        h+='<p class="tool-note">'+toolEsc(POSE_NOTES.temple_respect)+'</p>';
      }
      out.innerHTML=h;
    }
    destSel.addEventListener("change", draw);
    toolWhenDataReady(draw);
    window.__bpbToolRefresh.poses = function(){ draw(); };
  }
  function renderCaptionsTool(){
    var body=document.getElementById("toolCaptionsBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolCapDest">Destination</label><select id="toolCapDest"></select></div>'+
      '</div>'+
      '<div id="toolCapOut"></div>'+
      '<p class="tool-note">Tap Copy to use a caption as it is. No hashtags added.</p>';
    var destSel=document.getElementById("toolCapDest");
    var items=[{v:"__general", l:"General"}].concat(TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    toolFillSelect(destSel, items);
    destSel.value="Manali";
    var current=[];
    function copyText(btn, text){
      function done(){ btn.textContent="Copied"; setTimeout(function(){ btn.textContent="Copy"; }, 1500); }
      try{
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
          return;
        }
      }catch(e){}
      fallback();
      function fallback(){
        var ta=document.createElement("textarea");
        ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
        document.body.appendChild(ta); ta.select();
        try{ document.execCommand("copy"); }catch(e){}
        document.body.removeChild(ta); done();
      }
    }
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolCapOut");
      if(typeof TOOL_CAPTIONS==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      current = (name==="__general") ? TOOL_CAPTIONS.generic : (TOOL_CAPTIONS[name] || []);
      if(!current.length){
        out.innerHTML='<div class="tool-verdict info"><h3>No captions listed</h3><p>We have no captions for '+toolEsc(name)+' yet.</p></div>';
        return;
      }
      var h='<div class="tool-result"><h3>'+current.length+' captions for '+toolEsc(name==="__general" ? "any trip" : name)+'</h3>';
      current.forEach(function(c, i){
        h+='<div class="game-card">'+toolFactsHTML(c)+'<div class="tool-actions"><button class="btn" type="button" data-cap="'+i+'">Copy</button></div></div>';
      });
      h+='</div>';
      out.innerHTML=h;
      out.querySelectorAll("[data-cap]").forEach(function(btn){
        btn.addEventListener("click", function(){ copyText(btn, current[parseInt(btn.getAttribute("data-cap"), 10)]); });
      });
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.captions = function(){ toolLoadDest(destSel.value, draw); };
  }
  function renderBestTimeTool(){
    var body=document.getElementById("toolBestTimeBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolBtDest">Destination</label><select id="toolBtDest"></select></div>'+
      '<div class="tool-field"><label for="toolBtMonth">Month</label><select id="toolBtMonth"></select></div>'+
      '</div>'+
      '<div id="toolBtOut"></div>';
    var destSel=document.getElementById("toolBtDest");
    var monSel=document.getElementById("toolBtMonth");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Manali";
    toolMonthOptions(monSel);
    var labels={best:"Best time to go", good:"Good time to go", ok:"Okay, with caveats", avoid:"Avoid this month"};
    var classes={best:"ok", good:"info", ok:"warn", avoid:"bad"};
    function monthName(m){ for(var i=0;i<TOOL_MONTHS.length;i++){ if(TOOL_MONTHS[i][0]===m) return TOOL_MONTHS[i][1]; } return m; }
    function draw(){
      var name=destSel.value, mon=monSel.value;
      var out=document.getElementById("toolBtOut");
      if(typeof BEST_TIME_MONTHS==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var entry=BEST_TIME_MONTHS[name];
      if(!entry){
        out.innerHTML='<div class="tool-verdict info"><h3>No month data</h3><p>We have no month ratings for '+toolEsc(name)+' yet.</p></div>';
        return;
      }
      var m=entry.months[mon];
      var h='<div class="tool-verdict '+classes[m.rating]+'"><h3>'+labels[m.rating]+', '+monthName(mon)+' in '+toolEsc(name)+'</h3>'+toolFactsHTML(m.why)+'</div>';
      h+=toolMonthStrip(TOOL_MONTHS.map(function(mm){ return [mm[0], entry.months[mm[0]].rating]; }));
      h+='<p class="ms-legend">Green: best · Blue: good · Grey: okay · Red: avoid.</p>';
      h+='<div class="tool-result"><h3>All 12 months</h3>';
      TOOL_MONTHS.forEach(function(mm){
        var r=entry.months[mm[0]];
        h+='<div class="tool-row"><span>'+mm[1]+'</span><b>'+labels[r.rating]+'</b></div>';
      });
      h+='</div>';
      function line(label, arr){
        if(!arr || !arr.length) return "";
        return '<p class="tool-note">'+label+': '+toolEsc(arr.join(", "))+'</p>';
      }
      h+='<div class="tool-result"><h3>Crowds and closures</h3>';
      h+=line("Peak months", entry.peak);
      h+=line("Off months", entry.off);
      h+=line("Monsoon months", entry.monsoon);
      if(entry.closures && entry.closures.length){
        entry.closures.forEach(function(c){ h+='<p class="tool-note">Closed or limited: '+toolEsc(c)+'</p>'; });
      }
      h+='</div>';
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    monSel.addEventListener("change", draw);
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.besttime = function(){ toolLoadDest(destSel.value, draw); };
  }
  function toolSeasonForMonth(mon){
    var i=0;
    for(var k=0;k<TOOL_MONTHS.length;k++){ if(TOOL_MONTHS[k][0]===mon) i=k; }
    if(i===11 || i===0 || i===1) return ["winter", "Winter"];
    if(i>=2 && i<=4) return ["summer", "Summer"];
    if(i>=5 && i<=8) return ["monsoon", "Monsoon"];
    return ["postMonsoon", "Post-monsoon"];
  }
  function renderOutfitTool(){
    var body=document.getElementById("toolOutfitBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolOutDest">Destination</label><select id="toolOutDest"></select></div>'+
      '<div class="tool-field"><label for="toolOutMonth">Month</label><select id="toolOutMonth"></select></div>'+
      '<div class="tool-field"><label>Outfits for</label><div class="mood-pills" id="toolOutGender"></div></div>'+
      '</div>'+
      '<div id="toolOutOut"></div>';
    var destSel=document.getElementById("toolOutDest");
    var monSel=document.getElementById("toolOutMonth");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Manali";
    toolMonthOptions(monSel);
    var gender="boys";
    var genders=[["boys","Boys"],["girls","Girls"]];
    var genderEl=document.getElementById("toolOutGender");
    genders.forEach(function(g){
      var b=document.createElement("button");
      b.type="button"; b.textContent=g[1];
      b.className="mood-pill"+(gender===g[0]?" active":"");
      b.addEventListener("click", function(){
        gender=g[0];
        genderEl.querySelectorAll(".mood-pill").forEach(function(x){ x.classList.remove("active"); });
        b.classList.add("active");
        draw();
      });
      genderEl.appendChild(b);
    });
    function draw(){
      var name=destSel.value, mon=monSel.value;
      var out=document.getElementById("toolOutOut");
      if(typeof TOOL_OUTFIT==="undefined" || typeof TOOL_OUTFIT_IMG==="undefined" || typeof TOOL_OUTFIT_TYPE==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var entry=TOOL_OUTFIT[name];
      if(!entry){
        out.innerHTML='<div class="tool-verdict info"><h3>No outfit list</h3><p>We have no outfit list for '+toolEsc(name)+' yet.</p></div>';
        return;
      }
      var s=toolSeasonForMonth(mon);
      var items=(entry[s[0]] && entry[s[0]][gender]) || [];
      var typ=TOOL_OUTFIT_TYPE[name] || "heritage";
      var img=(TOOL_OUTFIT_IMG[typ] && TOOL_OUTFIT_IMG[typ][s[0]] && TOOL_OUTFIT_IMG[typ][s[0]][gender]) || "";
      var h='<div class="tool-result"><h3>'+s[1]+' in '+toolEsc(name)+' ('+(gender==="boys"?"Boys":"Girls")+')</h3>';
      if(img) h+='<img class="outfit-img" src="'+toolEsc(img)+'" alt="'+toolEsc(s[1]+' outfit for '+(gender==="boys"?"boys":"girls")+' in '+name)+'" loading="lazy" onerror="this.style.display=\'none\'">';
      items.forEach(function(it){ h+='<p>'+toolEsc(it)+'</p>'; });
      h+='</div>';
      h+='<p class="tool-note">Season from the month you picked: Dec to Feb Winter, Mar to May Summer, Jun to Sep Monsoon, Oct to Nov Post-monsoon.</p>';
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    monSel.addEventListener("change", draw);
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.outfit = function(){ toolLoadDest(destSel.value, draw); };
  }
  function renderTippingTool(){
    var body=document.getElementById("toolTippingBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolTipDest">Destination (for a local note)</label><select id="toolTipDest"></select></div>'+
      '</div>'+
      '<div id="toolTipOut"></div>'+
      '<div id="toolTipNote"></div>';
    var destSel=document.getElementById("toolTipDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Varanasi";
    function range(a){ return toolInr(a[0])+" to "+toolInr(a[1]); }
    function draw(){
      var out=document.getElementById("toolTipOut");
      if(typeof TOOL_TIPPING==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var t=TOOL_TIPPING;
      var h='<div class="tool-result"><h3>Standard tips, per day unless noted</h3>';
      h+='<div class="tool-row"><span>Guide</span><b>'+range(t.guidePerDay)+' per day</b></div>';
      h+='<div class="tool-row"><span>Driver</span><b>'+range(t.driverPerDay)+' per day</b></div>';
      h+='<div class="tool-row"><span>Porter</span><b>'+range(t.porterPerBag)+' per bag</b></div>';
      h+='<div class="tool-row"><span>Housekeeping</span><b>'+range(t.housekeepingPerDay)+' per day</b></div>';
      h+='</div>';
      h+='<div class="tool-result"><h3>Restaurants</h3>';
      h+=toolFactsHTML(t.restaurantNote);
      h+='<p class="tool-note">Where no fixed amount exists, use your judgement.</p></div>';
      out.innerHTML=h;
      drawNote();
    }
    function drawNote(){
      var noteEl=document.getElementById("toolTipNote");
      if(typeof TOOL_TIPPING==="undefined" || !noteEl) return;
      var n=TOOL_TIPPING.notes[destSel.value];
      if(n){
        noteEl.innerHTML='<div class="tool-result"><h3>Local note, '+toolEsc(destSel.value)+'</h3>'+toolFactsHTML(n)+'</div>';
      } else {
        noteEl.innerHTML='<p class="tool-note">No special tipping note for this place. The general guide above applies.</p>';
      }
    }
    destSel.addEventListener("change", drawNote);
    toolWhenDataReady(draw);
    window.__bpbToolRefresh.tipping = function(){ draw(); };
  }

  /* ---------- Batch 5 (8 Dec 2026): Honeymoon, First-Timer, Family/Kids,
     Hidden Gems, ATM & Cash. Data in TOOL_HONEYMOON / TOOL_FIRSTTIMER /
     TOOL_FAMILY / TOOL_GEMS / TOOL_ATM (data.js, chunk-sliced per
     destination). No prices invented: honeymoon stays carry no price in
     the research, so none is shown. ---------- */

  /* Sources line from full URLs: unique domains only, one line. */
  function toolSrcDomains(urls){
    var seen={}, out=[];
    (urls||[]).forEach(function(u){
      var d=String(u||"").replace(/^https?:\/\//,"").replace(/^www\./,"").split("/")[0];
      if(d && !seen[d]){ seen[d]=1; out.push(d); }
    });
    return out;
  }
  function toolSrcHTML(urls){
    var d=toolSrcDomains(urls);
    if(!d.length) return "";
    return '<p class="tool-src">Sources: '+toolEsc(d.join(", "))+' (checked Dec 2026).</p>';
  }
  function toolNoDataHTML(title, name){
    return '<div class="tool-verdict info"><h3>'+toolEsc(title)+'</h3><p>We have nothing listed for '+toolEsc(name)+' yet.</p></div>';
  }

  function renderHoneymoonTool(){
    var body=document.getElementById("toolHoneyBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolHoneyDest">Destination</label><select id="toolHoneyDest"></select></div>'+
      '</div>'+
      '<div id="toolHoneyOut"></div>'+
      '<p class="tool-note">Stay prices change often and were not part of our research, so no prices are shown here. Check the stay\u2019s own site before booking.</p>';
    var destSel=document.getElementById("toolHoneyDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Udaipur";
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolHoneyOut");
      if(typeof TOOL_HONEYMOON==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var e=TOOL_HONEYMOON[name];
      if(!e){ out.innerHTML=toolNoDataHTML("No honeymoon stays listed", name); return; }
      var h="";
      if(e.note) h+='<p class="tool-note">'+toolEsc(e.note)+'</p>';
      h+='<div class="tool-result"><h3>Romantic stays</h3>';
      e.stays.forEach(function(s){
        h+='<div class="game-card"><h4>'+toolEsc(s.n)+'</h4>';
        if(s.a) h+=toolFactsHTML(s.a);
        h+='</div>';
      });
      h+='</div>';
      h+='<div class="tool-result"><h3>Experiences for two</h3>';
      e.exp.forEach(function(x){
        h+='<div class="game-card"><h4>'+toolEsc(x.n)+'</h4>';
        if(x.w) h+=toolFactsHTML(x.w);
        h+='</div>';
      });
      h+='</div>';
      var urls=[];
      e.stays.forEach(function(s){ urls.push(s.s); });
      e.exp.forEach(function(x){ urls.push(x.s); });
      h+=toolSrcHTML(urls);
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.honeymoon = function(){ toolLoadDest(destSel.value, draw); };
  }

  function renderFirstTimerTool(){
    var body=document.getElementById("toolFirstBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolFirstDest">Destination</label><select id="toolFirstDest"></select></div>'+
      '</div>'+
      '<div id="toolFirstOut"></div>';
    var destSel=document.getElementById("toolFirstDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolFirstOut");
      if(typeof TOOL_FIRSTTIMER==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var list=TOOL_FIRSTTIMER[name];
      if(!list || !list.length){ out.innerHTML=toolNoDataHTML("No first-timer tips listed", name); return; }
      var h='<div class="tool-result"><h3>'+list.length+' things to know before your first visit to '+toolEsc(name)+'</h3>';
      list.forEach(function(t){
        h+='<div class="game-card">'+toolFactsHTML(t.t)+'</div>';
      });
      h+='</div>';
      var urls=[];
      list.forEach(function(t){ urls.push(t.s); });
      h+=toolSrcHTML(urls);
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.firsttimer = function(){ toolLoadDest(destSel.value, draw); };
  }

  function renderFamilyTool(){
    var body=document.getElementById("toolFamBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolFamDest">Destination</label><select id="toolFamDest"></select></div>'+
      '</div>'+
      '<div id="toolFamOut"></div>'+
      '<p class="tool-note">Ages mentioned in the activities come from the sources. Check the operator\u2019s own age and safety rules before booking.</p>';
    var destSel=document.getElementById("toolFamDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolFamOut");
      if(typeof TOOL_FAMILY==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var e=TOOL_FAMILY[name];
      if(!e){ out.innerHTML=toolNoDataHTML("No family tips listed", name); return; }
      var h='<div class="tool-result"><h3>Things to do with kids</h3>';
      e.act.forEach(function(a){ h+='<div class="game-card">'+toolFactsHTML(a)+'</div>'; });
      h+='</div>';
      h+='<div class="tool-result"><h3>What to carry</h3>';
      e.carry.forEach(function(c){ h+='<div class="game-card">'+toolFactsHTML(c)+'</div>'; });
      h+='</div>';
      if(e.food){
        h+='<div class="tool-result"><h3>Food for kids</h3>'+toolFactsHTML(e.food)+'</div>';
      }
      if(e.safety){
        h+='<div class="tool-result"><h3>Safety</h3>'+toolFactsHTML(e.safety)+'</div>';
      }
      h+=toolSrcHTML(e.src);
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.family = function(){ toolLoadDest(destSel.value, draw); };
  }

  function renderGemsTool(){
    var body=document.getElementById("toolGemsBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolGemsDest">Destination</label><select id="toolGemsDest"></select></div>'+
      '</div>'+
      '<div id="toolGemsOut"></div>';
    var destSel=document.getElementById("toolGemsDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Agra";
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolGemsOut");
      if(typeof TOOL_GEMS==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var list=TOOL_GEMS[name];
      if(!list || !list.length){ out.innerHTML=toolNoDataHTML("No hidden gems listed", name); return; }
      var h='<div class="tool-result"><h3>'+list.length+' hidden gems near '+toolEsc(name)+'</h3>';
      list.forEach(function(g){
        h+='<div class="game-card"><h4>'+toolEsc(g.n)+'</h4>';
        if(g.w) h+=toolFactsHTML(g.w);
        if(g.y) h+='<p><b>Why it is special:</b> '+toolEsc(g.y)+'</p>';
        if(g.d) h+='<div class="game-meta">How to reach: '+toolEsc(g.d)+'</div>';
        h+='</div>';
      });
      h+='</div>';
      var urls=[];
      list.forEach(function(g){ urls.push(g.s); });
      h+=toolSrcHTML(urls);
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.gems = function(){ toolLoadDest(destSel.value, draw); };
  }

  function renderAtmTool(){
    var body=document.getElementById("toolAtmBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolAtmDest">Destination</label><select id="toolAtmDest"></select></div>'+
      '</div>'+
      '<div id="toolAtmOut"></div>';
    var destSel=document.getElementById("toolAtmDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Leh-Ladakh";
    var upiLabel={good:["ok","UPI works well here","UPI and cards are widely accepted."], patchy:["warn","UPI is patchy here","UPI works in town but not everywhere. Keep cash as backup."], poor:["bad","Cash is essential here","UPI barely works outside the main town. Carry enough cash before you head out."]};
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolAtmOut");
      if(typeof TOOL_ATM==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var e=TOOL_ATM[name];
      if(!e){ out.innerHTML=toolNoDataHTML("No ATM guide listed", name); return; }
      var u=upiLabel[e.upi]||upiLabel.patchy;
      var h='<div class="tool-verdict '+u[0]+'"><h3>'+u[1]+'</h3><p>'+u[2]+'</p></div>';
      h+='<div class="tool-result"><h3>ATMs in '+toolEsc(name)+'</h3>'+toolFactsHTML(e.atms)+'</div>';
      h+='<div class="tool-result"><h3>How much cash to carry</h3>'+toolFactsHTML(e.cash)+'</div>';
      if(e.tip){
        h+='<div class="tool-result"><h3>Tip</h3>'+toolFactsHTML(e.tip)+'</div>';
      }
      h+='<div class="tool-result"><h3>Watch out for at ATMs</h3><ul class="facts"><li><span>Wiggle the card slot before you insert your card. A loose or raised slot can hide a skimmer.</span></li><li><span>Cover the keypad with your other hand every time you type your PIN.</span></li><li><span>Prefer ATMs inside a bank branch or in a well-lit place with a guard.</span></li><li><span>Never accept help from a stranger at an ATM. Bank staff never approach you at the machine.</span></li><li><span>If money is taken, report it fast. Reported within 3 working days, you have zero liability under RBI rules. Call the cybercrime helpline 1930.</span></li></ul></div>';
      h+=toolSrcHTML(["https://www.federal.bank.in/how-to-protect-yourself-from-atm-skimming-fraud"]);
      h+=toolSrcHTML(e.src);
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.atm = function(){ toolLoadDest(destSel.value, draw); };
  }

  /* ---------- Batch 6 (8 Dec 2026): Train Coach/Seat Guide, Station &
     Airport Guide, Reel Ideas Generator, Travel Journal. Station and reel
     data in TOOL_STATION / TOOL_REELS (data.js, chunk-sliced per
     destination). Coach facts are static: berth counts vary by rake
     (LHB vs older ICF coaches), so typical counts are shown, not exact
     per-train numbers. Journal is localStorage-only. ---------- */

  /* Coach classes, verified Dec 2026 against Indian Railways class guides
     (railtc.in, rrb.iitk.ac.in SATHEE, railconnect.co.in, confirmroute.com).
     Counts are typical per coach and vary by rake. */
  var TOOL_COACH_CLASSES=[
    {code:"1A", name:"AC First Class", ac:true, sleep:true, berths:"24 (LHB) / 18 (ICF)", layout:"Lockable cabins (4 berths) and coupes (2 berths), with reading lights and charging points.", best:"Maximum privacy. Best for couples, families and solo women."},
    {code:"2A", name:"AC 2-Tier", ac:true, sleep:true, berths:"52-54 (LHB) / 46 (ICF)", layout:"Bay of 4 main berths (lower and upper, each side) plus 2 side berths. No middle berth. Curtains for privacy.", best:"More space and privacy than AC 3 Tier (3A). Good for overnight trips with family."},
    {code:"3A", name:"AC 3-Tier", ac:true, sleep:true, berths:"72 (LHB) / 64 (ICF)", layout:"Bay of 6 main berths (lower, middle, upper, each side) plus 2 side berths. Bedding included.", best:"The most popular AC class. Good balance of comfort and price."},
    {code:"3E", name:"AC 3-Tier Economy", ac:true, sleep:true, berths:"80-83", layout:"Like 3A but berths are slightly narrower, so more berths fit in one coach. Bedding included.", best:"AC on a tighter budget. Same layout as AC 3 Tier (3A)."},
    {code:"SL", name:"Sleeper", ac:false, sleep:true, berths:"80 (LHB) / 72 (ICF)", layout:"Same layout as AC 3 Tier (3A). No bedding, open windows, no AC.", best:"Cheapest way to sleep overnight. Carry your own blanket and sheet."},
    {code:"CC", name:"AC Chair Car", ac:true, sleep:false, berths:"78 seats (Shatabdi 75)", layout:"Reclining seats, 3 plus 2 per row. Day trains only, no berths.", best:"Day trips on Shatabdi, Vande Bharat and Intercity trains."},
    {code:"EC", name:"Executive Chair Car", ac:true, sleep:false, berths:"56 seats (Vande Bharat 52)", layout:"Wider reclining seats, 2 plus 2 per row. Meals often included.", best:"Most comfortable day-train seat. Good for work trips and short day runs."},
    {code:"2S", name:"Second Sitting", ac:false, sleep:false, berths:"108 seats", layout:"Bench-style reserved seats, 3 plus 3 per row. Day trains only.", best:"Cheapest reserved seat for short day trips."}
  ];
  var TOOL_COACH_BERTHS=[
    {code:"LB", name:"Lower Berth", tip:"Easiest to get in and out of. Best for elderly travellers, kids, and anyone who gets up at night. Doubles as a seat during the day."},
    {code:"MB", name:"Middle Berth", tip:"Only in Sleeper (SL), AC 3 Tier (3A) and AC 3 Tier Economy (3E). Folded up during the day, for night use only (railway sleeping hours are 9 PM to 6 AM). Needs climbing."},
    {code:"UB", name:"Upper Berth", tip:"Most private, best for sleeping through the night. Hard to climb, and no window view from the berth."},
    {code:"SL", name:"Side Lower", tip:"Along the aisle, less private. Doubles as a seat during the day. RAC passengers share this berth."},
    {code:"SU", name:"Side Upper", tip:"Least headroom of all berths. Avoid if you are tall (over 6 ft)."},
    {code:"Window", name:"Window seat (CC, EC, 2S)", tip:"Pick a window seat for views, an aisle seat if you want to move around easily."}
  ];
  function renderCoachTool(){
    var body=document.getElementById("toolCoachBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label>Coach class</label><div class="mood-pills" id="toolCoachPills"></div></div>'+
      '</div>'+
      '<div id="toolCoachOut"></div>'+
      '<div class="tool-result"><h3>Which berth to pick</h3><div id="toolCoachBerths"></div></div>'+
      '<div class="tool-result"><h3>Tips</h3><div id="toolCoachTips"></div></div>'+
      '<p class="tool-note">Berth counts are typical, not exact: LHB coaches and older ICF coaches differ, and a coach with a pantry or a ladies compartment carries fewer berths. Check the layout for your train on IRCTC before booking. Fares depend on the train and distance and are not part of this guide.</p>';
    var picked="3A";
    function berthDiagramHTML(code){
      if(code==="1A") return '<div class="berth-diagram"><div class="berth-stack"><div class="berth-cell">Cabin · 4 berths</div><div class="berth-cell">Coupe · 2 berths</div></div></div><p class="berth-cap">Lockable cabins and coupes, not open bays.</p>';
      if(code==="2A") return '<div class="berth-diagram"><div class="berth-stack"><div class="berth-cell">UB</div><div class="berth-cell">LB</div></div><div class="berth-aisle">aisle</div><div class="berth-stack"><div class="berth-cell">UB</div><div class="berth-cell">LB</div></div><div class="berth-stack"><div class="berth-cell side">SU</div><div class="berth-cell side">SL</div></div></div><p class="berth-cap">One bay has 4 berths, no middle berth, plus 2 side berths across the aisle.</p>';
      if(code==="CC") return '<div class="berth-seats"><div class="berth-cell">1</div><div class="berth-cell">2</div><div class="berth-cell">3</div><div class="berth-aisle">aisle</div><div class="berth-cell">4</div><div class="berth-cell">5</div></div><p class="berth-cap">Seats in a row: 3 plus 2, with an aisle between.</p>';
      if(code==="EC") return '<div class="berth-seats"><div class="berth-cell">1</div><div class="berth-cell">2</div><div class="berth-aisle">aisle</div><div class="berth-cell">3</div><div class="berth-cell">4</div></div><p class="berth-cap">Seats in a row: 2 plus 2, with an aisle between.</p>';
      if(code==="2S") return '<div class="berth-seats"><div class="berth-cell">1</div><div class="berth-cell">2</div><div class="berth-cell">3</div><div class="berth-aisle">aisle</div><div class="berth-cell">4</div><div class="berth-cell">5</div><div class="berth-cell">6</div></div><p class="berth-cap">Bench seats in a row: 3 plus 3, with an aisle between.</p>';
      return '<div class="berth-diagram"><div class="berth-stack"><div class="berth-cell">UB</div><div class="berth-cell">MB</div><div class="berth-cell">LB</div></div><div class="berth-aisle">aisle</div><div class="berth-stack"><div class="berth-cell">UB</div><div class="berth-cell">MB</div><div class="berth-cell">LB</div></div><div class="berth-stack"><div class="berth-cell side">SU</div><div class="berth-cell side">SL</div></div></div><p class="berth-cap">One bay has 6 berths, 3 each side, plus 2 side berths across the aisle.</p>';
    }
    function draw(){
      var pills=document.getElementById("toolCoachPills");
      pills.innerHTML="";
      TOOL_COACH_CLASSES.forEach(function(c){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(picked===c.code?" active":"");
        b.setAttribute("aria-pressed", picked===c.code?"true":"false");
        b.textContent=c.name+" ("+c.code+")";
        b.addEventListener("click", function(){ picked=c.code; draw(); });
        pills.appendChild(b);
      });
      var c=null;
      TOOL_COACH_CLASSES.forEach(function(x){ if(x.code===picked) c=x; });
      var out=document.getElementById("toolCoachOut");
      out.innerHTML='<div class="tool-result"><h3>'+toolEsc(c.name)+' ('+toolEsc(c.code)+')</h3>'+
        '<div class="game-card"><p>'+(c.ac?"Air-conditioned":"No AC")+' · '+(c.sleep?"Sleeping berths":"Seats only")+' · '+toolEsc(c.berths)+' per coach</p></div>'+
        '<div class="game-card"><h4>Layout</h4>'+toolFactsHTML(c.layout)+'</div>'+
        '<div class="game-card"><h4>Best for</h4>'+toolFactsHTML(c.best)+'</div>'+'<div class="game-card"><h4>Layout in the coach</h4>'+berthDiagramHTML(c.code)+'</div></div>';
      var bh="";
      TOOL_COACH_BERTHS.forEach(function(b){
        bh+='<div class="game-card"><h4>'+toolEsc(b.code)+' - '+toolEsc(b.name)+'</h4>'+toolFactsHTML(b.tip)+'</div>';
      });
      document.getElementById("toolCoachBerths").innerHTML=bh;
      var tips=[
        "Couples: book two lower berths in the same bay in AC 2 Tier (2A) or AC 3 Tier (3A), or a coupe in AC First Class (1A).",
        "Solo women: most trains have a Ladies quota for women travelling alone. An AC First Class (1A) coupe is the most private option.",
        "Families with kids: pick lower berths, and 2A for the extra space and curtains.",
        "RAC ticket: RAC means your berth is shared (side lower with one more passenger) until a confirmed berth frees up."
      ];
      var th="";
      tips.forEach(function(t){ th+='<div class="game-card">'+toolFactsHTML(t)+'</div>'; });
      document.getElementById("toolCoachTips").innerHTML=th;
    }
    draw();
    window.__bpbToolRefresh.coach = function(){ draw(); };
  }

  function renderStationTool(){
    var body=document.getElementById("toolStationBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolStationDest">Destination</label><select id="toolStationDest"></select></div>'+
      '</div>'+
      '<div id="toolStationOut"></div>';
    var destSel=document.getElementById("toolStationDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    function placeHTML(p, kind){
      var h='<div class="game-card"><h4>'+toolEsc(p.n)+'</h4>';
      if(p.t) h+=toolFactsHTML(p.t);
      if(p.f && p.f.length){
        h+='<ul class="facts">'+p.f.map(function(x){ return '<li><span>'+toolEsc(x)+'</span></li>'; }).join("")+'</ul>';
      }
      h+='</div>';
      return h;
    }
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolStationOut");
      if(typeof TOOL_STATION==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var e=TOOL_STATION[name];
      if(!e){ out.innerHTML=toolNoDataHTML("No station guide listed", name); return; }
      var h="";
      if(e.note) h+='<p class="tool-note">'+toolEsc(e.note)+'</p>';
      if(e.railway && e.railway.length){
        h+='<div class="tool-result"><h3>Railway station'+(e.railway.length>1?"s":"")+'</h3>';
        e.railway.forEach(function(p){ h+=placeHTML(p, "railway"); });
        h+='</div>';
      } else {
        h+='<div class="tool-verdict info"><h3>No railway station here</h3><p>'+toolEsc(name)+' has no railway station of its own. Arrive by road from the nearest railhead.</p></div>';
      }
      if(e.airport && e.airport.length){
        h+='<div class="tool-result"><h3>Airport'+(e.airport.length>1?"s":"")+'</h3>';
        e.airport.forEach(function(p){ h+=placeHTML(p, "airport"); });
        h+='</div>';
      } else {
        h+='<div class="tool-verdict info"><h3>No airport here</h3><p>'+toolEsc(name)+' has no airport of its own. Fly to the nearest airport and continue by road.</p></div>';
      }
      var urls=[];
      (e.railway||[]).forEach(function(p){ urls.push(p.s); });
      (e.airport||[]).forEach(function(p){ urls.push(p.s); });
      h+=toolSrcHTML(urls);
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.station = function(){ toolLoadDest(destSel.value, draw); };
  }

  function renderReelsTool(){
    var body=document.getElementById("toolReelsBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolReelsDest">Destination</label><select id="toolReelsDest"></select></div>'+
      '<div class="tool-field"><label>Shot style</label><div class="mood-pills" id="toolReelsFilter"></div></div>'+
      '</div>'+
      '<div id="toolReelsOut"></div>'+
      '<p class="tool-note">Spots are the photo spots listed on this site. Shoot the hook in the first 2 seconds.</p>';
    var destSel=document.getElementById("toolReelsDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    var filter="all";
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolReelsOut");
      if(typeof TOOL_REELS==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var list=TOOL_REELS[name];
      if(!list || !list.length){ out.innerHTML=toolNoDataHTML("No reel ideas listed", name); return; }
      var formats=[];
      list.forEach(function(r){ if(formats.indexOf(r.f)<0) formats.push(r.f); });
      if(filter!=="all" && formats.indexOf(filter)<0) filter="all";
      var fEl=document.getElementById("toolReelsFilter");
      fEl.innerHTML="";
      ["all"].concat(formats).forEach(function(f){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(filter===f?" active":"");
        b.setAttribute("aria-pressed", filter===f?"true":"false");
        b.textContent=f==="all"?"All styles":f;
        b.addEventListener("click", function(){ filter=f; draw(); });
        fEl.appendChild(b);
      });
      var shown=list.filter(function(r){ return filter==="all" || r.f===filter; });
      var h='<div class="tool-result"><h3>'+shown.length+' reel idea'+(shown.length===1?"":"s")+' for '+toolEsc(name)+'</h3>';
      shown.forEach(function(r, i){
        h+='<div class="game-card"><h4>Idea '+(i+1)+': '+toolEsc(r.h)+'</h4>'+
          '<p>Spot: '+toolEsc(r.s)+'</p>'+
          '<div class="game-meta">Shot style: '+toolEsc(r.f)+'</div></div>';
      });
      h+='</div>';
      out.innerHTML=h;
    }
    destSel.addEventListener("change", function(){ filter="all"; toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.reels = function(){ toolLoadDest(destSel.value, draw); };
  }

  function renderJournalTool(){
    var body=document.getElementById("toolJournalBody");
    if(!body) return;
    var KEY="bpb_journal1_";
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolJournalDest">Destination</label><select id="toolJournalDest"></select></div>'+
      '<div class="tool-field"><label for="toolJournalDate">Date</label><input id="toolJournalDate" type="date"></div>'+
      '<div class="tool-field"><label for="toolJournalTitle">Title</label><input id="toolJournalTitle" type="text" placeholder="e.g. Sunset at the beach" maxlength="80"></div>'+
      '<div class="tool-field"><label for="toolJournalText">What happened today?</label><textarea id="toolJournalText" rows="4" placeholder="Write a few lines about the day..." maxlength="2000"></textarea></div>'+
      '<div class="tool-actions"><button class="btn primary" id="toolJournalSave" type="button">Save entry</button></div>'+
      '<p class="tool-note" id="toolJournalMsg">Your journal is saved on this device only. No login, nothing leaves your phone.</p>'+
      '</div>'+
      '<div id="toolJournalList"></div>';
    var destSel=document.getElementById("toolJournalDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    var today=new Date();
    var pad=function(n){ return (n<10?"0":"")+n; };
    var todayStr=today.getFullYear()+"-"+pad(today.getMonth()+1)+"-"+pad(today.getDate());
    var dateEl=document.getElementById("toolJournalDate");
    dateEl.value=todayStr;
    function load(){
      var s=toolLsGet(KEY)||{};
      if(!Array.isArray(s.entries)) return {v:1, entries:[]};
      return s;
    }
    function save(st){ toolLsSet(KEY, st); }
    function fmtDate(d){
      try{
        var p=String(d).split("-");
        var dt=new Date(+p[0], +p[1]-1, +p[2]);
        return dt.toLocaleDateString("en-IN", {day:"numeric", month:"short", year:"numeric"});
      }catch(e){ return String(d); }
    }
    function draw(){
      var st=load();
      var list=document.getElementById("toolJournalList");
      if(!st.entries.length){
        list.innerHTML='<div class="tool-verdict info"><h3>No entries yet</h3><p>Write your first entry above. Pick a destination, a date, and a few lines about the day.</p></div>';
        return;
      }
      var sorted=st.entries.slice().sort(function(a, b){ return (b.ts||0)-(a.ts||0); });
      var h='<div class="tool-result"><h3>'+sorted.length+' entr'+(sorted.length===1?"y":"ies")+'</h3>';
      sorted.forEach(function(e){
        h+='<div class="game-card"><h4>'+toolEsc(e.title)+'</h4>'+
          '<div class="game-meta">'+toolEsc(fmtDate(e.date))+' · '+toolEsc(e.dest)+'</div>'+
          '<p>'+toolEsc(e.text)+'</p>'+
          '<div class="tool-actions"><button class="btn secondary" type="button" data-journal-del="'+toolEsc(e.id)+'">Delete</button></div></div>';
      });
      h+='</div>';
      list.innerHTML=h;
      list.querySelectorAll("[data-journal-del]").forEach(function(btn){
        btn.addEventListener("click", function(){
          var st2=load();
          var id=btn.getAttribute("data-journal-del");
          st2.entries=st2.entries.filter(function(e){ return String(e.id)!==String(id); });
          save(st2); draw();
        });
      });
    }
    document.getElementById("toolJournalSave").addEventListener("click", function(){
      var title=document.getElementById("toolJournalTitle").value.trim();
      var text=document.getElementById("toolJournalText").value.trim();
      var msg=document.getElementById("toolJournalMsg");
      if(!title || !text){
        msg.textContent="Add a title and a few lines before saving.";
        return;
      }
      var st=load();
      st.entries.push({
        id:"j"+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36),
        dest:destSel.value, date:dateEl.value||todayStr,
        title:title, text:text, ts:Date.now()
      });
      save(st);
      document.getElementById("toolJournalTitle").value="";
      document.getElementById("toolJournalText").value="";
      msg.textContent="Saved. Your journal is on this device only.";
      draw();
    });
    draw();
    window.__bpbToolRefresh.journal = function(){ draw(); };
  }

  /* ---------- Batch C (8 Dec 2026): Permits & Documents Checklist, Temple
     Darshan Guide, Food Finder, Solo Female Safety Guide, Altitude Sickness
     Guide. Food data in TOOL_FOOD (data.js, chunk-sliced per destination).
     Permits, temple, safety and altitude facts are static: fixed lists
     researched 8 Dec 2026 (see ~/workspace/tp-tools/batch567-research.md).
     Where sources disagree, the tool says so on screen. ---------- */

  /* Permits: who needs what, per region. Ladakh ILP was abolished for
     Indians in Aug 2021 (environment fee instead); Sikkim PAP via agent;
     Arunachal e-ILP fee is Rs 300/500 on the portal's application page
     (older pages still list Rs 100 - the tool says so). */
  var TOOL_PERMITS=[
    {id:"ladakh", name:"Ladakh", head:"Indians: no Inner Line Permit. Foreigners: Protected Area Permit.",
     rows:[
       {t:"Indian citizens", d:"No Inner Line Permit anywhere in Ladakh since August 2021. Instead, pay the Ladakh Environment and Development Fee online before you travel into the inner areas (Nubra, Pangong, Tso Moriri, Hanle, Umling La) and carry the printed receipt. It is checked at posts such as Khardung La and Tangtse."},
       {t:"Fee (Indians)", d:"About Rs 400 one-time environment fee plus Rs 20 per day wildlife fee, with an optional Rs 50 Red Cross donation. About Rs 590 per person for a week. The receipt is valid about 21 days."},
       {t:"Foreign nationals", d:"A Protected Area Permit (PAP) is needed for Nubra, Pangong, Tso Moriri, Hanle and other inner-line areas. It is arranged through a registered travel agent in Leh and issued by the Deputy Commissioner's office. Validity is about 7 to 15 days - confirm with your agent, as sources differ."},
       {t:"No permit needed", d:"Manali-Leh highway, Srinagar-Leh highway and Zanskar need no permit or fee."}
     ],
     link:"https://lahdclehpermit.in/", linkLabel:"Official portal: lahdclehpermit.in",
     note:"Frontier zones near the border stay restricted and rules can change at short notice. Confirm on the official portal before you travel."},
    {id:"sikkim", name:"Sikkim", head:"Indians: no permit for Gangtok, PAP for the north and Nathula. Foreigners: permit for all of Sikkim.",
     rows:[
       {t:"Indian citizens", d:"No permit for Gangtok, Pelling, Ravangla, Namchi, Yuksom and most of South and West Sikkim. A Protected Area Permit (PAP) is needed for North Sikkim (Lachen, Lachung, Yumthang Valley, Zero Point, Thangu, Gurudongmar Lake), Tsomgo Lake, Baba Mandir, Nathula Pass, Zuluk and Kupup."},
       {t:"How to get it", d:"Through a registered Gangtok travel agency, not as an individual. The agency also provides the registered North Sikkim vehicle. Permits are issued by the Permit Cell in Gangtok and district tourism offices at Mangan, Rongli, Namchi, Soreng and Pelling."},
       {t:"Documents", d:"Government photo ID (voter ID, passport or driving licence) plus 2 passport-size photos. Aadhaar is NOT accepted as proof of nationality for protected-area permits. Validity is reported as 3 to 5 days. All tourist vehicles must cross the Toong check post by 4 pm."},
       {t:"Foreign nationals", d:"A Restricted Area Permit (RAP) is needed for any part of Sikkim, including Gangtok. Since January 2026 it is online only, via the e-FRRO portal. A PAP is needed on top for protected areas, in a group of 2 or more, via a registered agency. Gurudongmar Lake is widely reported as not open to foreigners - confirm before you plan."}
     ],
     link:"https://www.sikkim.gov.in/", linkLabel:"Source: Govt of Sikkim (sikkim.gov.in)",
     note:"North Sikkim permits stopped and resumed several times after the October 2023 Teesta flood. Confirm the road and permit status with your operator the week you travel."},
    {id:"arunachal", name:"Arunachal Pradesh", head:"Indians: e-ILP is mandatory for the whole state. Foreigners: Protected Area Permit.",
     rows:[
       {t:"Indian citizens", d:"Every Indian citizen who is not a resident of Arunachal Pradesh needs an Inner Line Permit (ILP) to enter the state, for Tawang, Dirang, Ziro or anywhere else. It is checked at entry gates such as Bhalukpong, so apply before you set off."},
       {t:"How to get it", d:"Apply online on the official e-ILP portal, eilp.arunachal.gov.in. Choose the tourist e-ILP, enter each traveller's details and dates, upload a photo and an ID (Aadhaar, voter ID or passport), pay online, and download the e-ILP. Carry it with the same ID for the whole trip. Valid for 14 days."},
       {t:"Fee", d:"The portal's application page (read Oct 2026) shows Rs 300 for a stay of up to 3 days and Rs 500 for 4 to 14 days. An older page on the same portal still lists Rs 100. Go by the fee the portal shows when you apply."},
       {t:"Foreign nationals", d:"Foreigners do not use the e-ILP. They need a Protected Area Permit, arranged through a recognised Indian travel agency."},
       {t:"Bum La", d:"Bum La, near Tawang, needs a separate permit on top of the ILP, applied for at bumlapass.in."}
     ],
     link:"https://eilp.arunachal.gov.in/", linkLabel:"Official portal: eilp.arunachal.gov.in",
     note:"Paper ILPs were stopped in 2017. Use only the official portal - other sites selling ILPs are not the government."},
    {id:"spiti", name:"Spiti and Kinnaur", head:"Indians: no permit, just register at the checkposts. Foreigners: permit for the border belt.",
     rows:[
       {t:"Indian citizens", d:"No permit is needed to travel through Kinnaur or Spiti, whether you enter from Shimla or from Manali. Carry a photo ID and register at the Jangi and Sumdo police checkposts."},
       {t:"Foreign nationals", d:"A Protected Area Permit is needed for the border belt from about Jangi to Sumdo, including Nako, Tabo and Dhankar."}
     ],
     link:"https://reachbyroutes.in/inner-line-permit-kinnaur-spiti-ladakh/", linkLabel:"Source: reachbyroutes.in permit guide",
     note:"Rules near the border can change. Confirm locally before you plan a trip to the border villages."},
    {id:"northeast", name:"Nagaland, Mizoram and Manipur", head:"Indians: Inner Line Permit needed for all three states. Foreigners: Protected Area Permit.",
     rows:[
       {t:"Nagaland", d:"Every Indian citizen who is not a resident needs an Inner Line Permit to enter Nagaland, including Dimapur and Kohima. Apply online on the state ILP portal. The tourist permit costs about Rs 200 and is valid for 30 days. Facilitation counters are available for tourists arriving through Dimapur."},
       {t:"Mizoram", d:"Every Indian citizen who is not a resident needs an Inner Line Permit to enter Mizoram. A temporary ILP is generally issued for 15 days and can be extended by another 15 days. It is available online and on arrival at Lengpui Airport and road entry points."},
       {t:"Manipur", d:"Every Indian citizen who is not a resident needs an Inner Line Permit to enter Manipur, since the ILP system was extended to the state in December 2019. A temporary ILP is generally valid for up to 30 days, with the fee listed as about Rs 100. ILP facilities are available at Imphal airport, Mao Gate and Jiribam Gate."},
       {t:"Foreign nationals", d:"Foreigners need a Protected Area Permit for Nagaland, Mizoram and Manipur. The Protected Area Permit regime was reimposed in these three states in December 2024. Apply through a recognised travel agency and confirm the current rules before you plan."}
     ],
     link:"https://northeast.travel/travel-essentials/", linkLabel:"Source: northeast.travel permit guide",
     note:"Permit rules change often. Confirm the fee, validity and process on the official state portal before you travel."}
  ];
  var TOOL_DOCS=[
    "Government photo ID for every traveller: Aadhaar, voter ID, passport or driving licence (carry the original, not just a photo)",
    "2 to 4 passport-size photos per person - permits and some hotel check-ins ask for them",
    "Printed tickets and hotel bookings - phone signal fails in the hills, a printout does not",
    "Travel insurance papers, if you bought a policy",
    "For kids: birth certificate or school ID with a photo",
    "For foreign nationals: passport, Indian visa, and the approved permit for the state"
  ];

  function renderPermitsTool(){
    var body=document.getElementById("toolPermitsBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label>Region</label><div class="mood-pills" id="toolPermitsPills"></div></div>'+
      '</div>'+
      '<div id="toolPermitsOut"></div>'+
      '<div class="tool-result"><h3>How a permit works</h3><ol class="bpb-steps"><li><b>Check</b>Pick your region above to see who needs a permit.</li><li><b>Apply</b>Apply on the official portal or through a registered agent, before you travel.</li><li><b>Carry</b>Carry the printout and your photo ID. It is checked at posts and gates.</li></ol></div>'+
      '<div class="tool-result"><h3>Documents to carry on every trip</h3><div id="toolPermitsDocs"></div></div>'+
      '<p class="tool-note">Permit rules change often and are enforced strictly at checkposts. This guide was checked on 8 Dec 2026. Re-check the official portal or your operator before you travel, and never pay an agent for a permit the government issues free.</p>';
    var picked="ladakh";
    function drawDocs(){
      var h="";
      TOOL_DOCS.forEach(function(d){ h+='<div class="game-card">'+toolFactsHTML(d)+'</div>'; });
      document.getElementById("toolPermitsDocs").innerHTML=h;
    }
    function draw(){
      var pills=document.getElementById("toolPermitsPills");
      pills.innerHTML="";
      TOOL_PERMITS.forEach(function(p){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(picked===p.id?" active":"");
        b.setAttribute("aria-pressed", picked===p.id?"true":"false");
        b.textContent=p.name;
        b.addEventListener("click", function(){ picked=p.id; draw(); });
        pills.appendChild(b);
      });
      var p=null;
      TOOL_PERMITS.forEach(function(x){ if(x.id===picked) p=x; });
      var out=document.getElementById("toolPermitsOut");
      var h='<div class="tool-verdict info"><h3>'+toolEsc(p.head)+'</h3></div>';
      h+='<div class="tool-result"><h3>'+toolEsc(p.name)+' - who needs what</h3>';
      p.rows.forEach(function(r){
        h+='<div class="game-card"><h4>'+toolEsc(r.t)+'</h4>'+toolFactsHTML(r.d)+'</div>';
      });
      h+='</div>';
      h+='<p class="tool-src"><a href="'+toolEsc(p.link)+'" target="_blank" rel="noopener" style="color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px">'+toolEsc(p.linkLabel)+' &rarr;</a></p>';
      if(p.note) h+='<p class="tool-note">'+toolEsc(p.note)+'</p>';
      out.innerHTML=h;
    }
    drawDocs();
    draw();
    window.__bpbToolRefresh.permits = function(){ draw(); };
  }

  /* Temple darshan: only verified timings and official booking links.
     Conflicts are flagged on screen (Kashi Sugam Rs 250 vs 300, Meenakshi
     close 9:30 vs 10:00 PM, Vaishno Devi card start limit 6/10/12 hours). */
  var TOOL_TEMPLES=[
    {id:"tirupati", name:"Tirupati", full:"Sri Venkateswara Temple, Tirumala (TTD)",
     rows:[
       {t:"Special Entry Darshan", d:"Rs 300 per person. Book only on the official TTD portal ttdevasthanams.ap.gov.in. No authorised third-party agent exists. The quota opens about 3 months ahead - the January 2027 quota opened on 24 Oct 2026 at 10 am. Watch TTD's release notice for the next month."},
       {t:"Free darshan", d:"Free Sarva Darshan is also available, with a much longer wait (often 4 to 8 hours on busy days). Slotted Sarva Darshan tokens are issued online and at counters in Tirupati."},
       {t:"Temple hours", d:"The temple opens about 2:30 to 3:00 AM for Suprabhatam and darshan runs till about 11 PM. TTD helpline: 155257."}
     ],
     link:"https://ttdevasthanams.ap.gov.in/", linkLabel:"Official booking: ttdevasthanams.ap.gov.in"},
    {id:"kashi", name:"Kashi Vishwanath", full:"Shri Kashi Vishwanath Temple, Varanasi",
     rows:[
       {t:"General darshan", d:"Free for everyone, no ticket needed. The free queue can run 2 to 8 hours on Mondays and festivals."},
       {t:"Sugam Darshan", d:"Rs 300 per person. A temple Shastri escorts you past the general queue, with a free locker and prasad. Book on shrikashivishwanath.org (Online Services, Ticket Booking). Some listings show Rs 250 on regular days - go by the amount the portal shows when you book."},
       {t:"Mangala Aarti", d:"Rs 500, 3:00 to 4:00 AM, ticket only. Entry between 2:30 and 3:00 AM through Gate No. 1 or Gate 4B."},
       {t:"Temple hours and rules", d:"Open 2:30 AM to 11:00 PM. Darshan pauses during each of the five aartis. Phones, pens and leather items are not allowed past security - carry a printed ticket."}
     ],
     link:"https://shrikashivishwanath.org/", linkLabel:"Official booking: shrikashivishwanath.org"},
    {id:"vaishno", name:"Vaishno Devi", full:"Shri Mata Vaishno Devi, Katra",
     rows:[
       {t:"Registration - free and mandatory", d:"Every pilgrim needs a free RFID Yatra Access Card. Register online at online.maavaishnodevi.org (up to 60 days ahead) or at counters in Katra (bus stand, railway station, Niharika). Collect the physical card in Katra with your printout and original ID. Never pay an agent for it - registration is free."},
       {t:"The trek", d:"About 12 to 13 km one way from Katra to the Bhawan (holy cave). Start the climb within the time limit printed on your RFID card - sources report 6, 10 or 12 hours, so go by what your card says."},
       {t:"Darshan hours", d:"The yatra runs 24 hours a day, all year. Darshan at the Bhawan pauses for about 2 hours twice a day, for the morning aarti (around sunrise) and the evening aarti (around sunset). The Shrine Board does not publish clock times for the aarti."},
       {t:"Other bookings", d:"Helicopter, battery car, ropeway and Atka Aarti tickets are sold only by the Shrine Board, on online.maavaishnodevi.org or at Shrine Board counters."}
     ],
     link:"https://www.maavaishnodevi.org/", linkLabel:"Official site: maavaishnodevi.org"},
    {id:"golden", name:"Golden Temple", full:"Sri Harmandir Sahib, Amritsar",
     rows:[
       {t:"Hours and entry", d:"Open 24 hours, every day. Entry is free for everyone, of any faith. No booking is needed."},
       {t:"Langar", d:"The free community kitchen serves a vegetarian meal to everyone, day and night. Sit on the floor with strangers and share a meal - it is the heart of the visit."},
       {t:"Rules", d:"Cover your head (free scarves are given at the entrance), remove your shoes, wash your feet at the gate. Tobacco and alcohol are strictly barred."}
     ],
     link:"https://sgpc.net/sri-harmandir-sahib/", linkLabel:"SGPC: sgpc.net/sri-harmandir-sahib"},
    {id:"meenakshi", name:"Meenakshi, Madurai", full:"Meenakshi Amman Temple, Madurai",
     rows:[
       {t:"Darshan hours", d:"Open 5:00 AM to 12:30 PM and 4:00 PM to 9:30 PM, closed in the middle of the day. Some listings give the evening close as 10:00 PM - check at the temple."},
       {t:"Entry", d:"Non-Hindus may walk the outer corridors and the 1,000-pillar hall. The two main sanctums are reserved for Hindus. No shorts or sleeveless tops. Phones are not allowed inside - use the paid locker outside."},
       {t:"Faster darshan", d:"Paid special-darshan tickets are sold at temple counters."}
     ],
     link:"", linkLabel:""},
    {id:"rameswaram", name:"Rameswaram", full:"Ramanathaswamy Temple, Rameswaram",
     rows:[
       {t:"Darshan hours", d:"Open 5:00 AM to 1:00 PM and 3:00 PM to 9:00 PM, closed in the middle of the day."},
       {t:"Entry", d:"Outer areas are open to all visitors. Worship inside the sanctum is reserved for Hindus. Men wear a dhoti (bare torso) for sparsha darshan and the 22-well ritual bath."},
       {t:"Faster darshan", d:"Paid special-darshan counters are inside the temple."}
     ],
     link:"https://rameswaramramanathar.hrce.tn.gov.in/hrcehome/index_temple.php?tid=35671", linkLabel:"Official site (TN HR and CE): rameswaramramanathar.hrce.tn.gov.in"},
    {id:"jagannath", name:"Jagannath, Puri", full:"Shree Jagannath Temple, Puri (SJTA)",
     rows:[
       {t:"Darshan hours", d:"Doors open about 5:00 AM and close about 11:00 PM, open every day. Darshan pauses during bhog and rituals, so the best windows are early morning (about 5:30 to 7:30 AM) and after 7:00 PM. Sources disagree on the exact closed windows, so check at the temple on the day."},
       {t:"Entry - free, no VIP ticket", d:"General darshan is free for everyone, walk in through the Lion Gate (Singhadwara). The temple administration (SJTA) says there is no official VIP ticket, so ignore anyone selling one online. A closer Parimanik Darshan (about Rs 100 when sold) is only on some days at the temple counter."},
       {t:"Rules", d:"Hindus only inside the complex. Non-Hindus can see the tower and the Patitapabana image above the Lion Gate from outside. Decent clothes only since 1 Jan 2024, no shorts, torn jeans, skirts or sleeveless tops. Phones, cameras and all electronics are banned inside since 1 Jan 2023, use the free cloakroom near the gate. Leather items, alcohol, tobacco and plastic are also banned."},
       {t:"Mahaprasad", d:"The temple kitchen Mahaprasad is served at Anand Bazar inside the complex, generally after 2:00 PM."}
     ],
     link:"https://www.shreejagannatha.in/", linkLabel:"Official site: shreejagannatha.in"},
    {id:"somnath", name:"Somnath", full:"Shree Somnath Temple, Gujarat (Somnath Trust)",
     rows:[
       {t:"Darshan hours", d:"Open 6:00 AM to 10:00 PM every day, no afternoon closure. Aartis at 7:00 AM, 12:00 noon and 7:00 PM. Source: the Trust FAQ on somnath.org."},
       {t:"Entry - free", d:"Entry is free, no ticket or booking needed for darshan. Book only sevas, guest-house rooms and prasad on somnath.org. The Trust warns it never takes bookings by WhatsApp, private number or UPI. No paid VIP darshan line is listed by the Trust, so verify at the counter before paying anyone."},
       {t:"Rules", d:"Indian sarees, dhotis, pants, T-shirts and skirts are allowed. Mini skirts and disrespectful dress are not allowed. All electronics (phones, cameras, smartwatches, laptops) are strictly banned inside, free cloakroom lockers are available. Photography is strictly banned. Wheelchairs and a lift are available for senior citizens."},
       {t:"Light and sound show", d:"The Jay Somnath show runs in the evening (the Trust FAQ says 8:00 to 9:00 PM, its Darshan page says 7:45 to 8:45 PM). Ticket about Rs 30 adult and Rs 15 child as per guides, verify at the counter. The show is suspended in the monsoon."}
     ],
     link:"https://somnath.org/", linkLabel:"Official site: somnath.org"},
    {id:"kedarnath", name:"Kedarnath", full:"Shri Kedarnath Temple, Uttarakhand (BKTC)",
     rows:[
       {t:"Season - closed in winter", d:"Closed right now for winter. In 2026 it opened on 22 April and closed on 11 November (Bhai Dooj). The winter seat is Omkareshwar Temple, Ukhimath. The 2027 opening date is announced on Maha Shivratri and was not yet announced on 8 Dec 2026."},
       {t:"Darshan hours (in season)", d:"General darshan from about 6:00 AM to 3:00 PM, closed 3:00 to 5:00 PM every day, then evening darshan. Closing time is given as 7:00, 8:30 or 9:00 PM by different guides, so check on the day. Touching the linga is allowed only till 3:00 PM."},
       {t:"Registration - free and mandatory", d:"Char Dham registration is free and mandatory at registrationandtouristcare.uk.gov.in. Carry a printed QR e-pass, mobile signal is unreliable at Sonprayag. Collect a free slot token at the Dham counter. Helicopter booking only on heliyatra.irctc.co.in."},
       {t:"Rules", d:"Phones, cameras and photography are banned inside the temple premises in the 2026 season. No official dress code is published, but warm layers, a windproof jacket, a raincoat and gripped trekking shoes are essential at 3,583 m. Paid puja fees vary by source (Maha Abhishek quoted Rs 9,500 to Rs 11,500), so check the BKTC portal before paying."}
     ],
     link:"https://badrinath-kedarnath.gov.in/", linkLabel:"Official site (BKTC): badrinath-kedarnath.gov.in"},
    {id:"badrinath", name:"Badrinath", full:"Shri Badrinath Temple, Uttarakhand (BKTC)",
     rows:[
       {t:"Season - closed in winter", d:"Closed right now for winter. In 2026 it opened on 23 April and closed on 16 November. The winter seats are at Pandukeshwar and Narsingh Temple, Jyotirmath (Joshimath). The 2027 opening date is announced on Basant Panchami and was not yet announced on 8 Dec 2026."},
       {t:"Darshan hours (in season)", d:"General darshan about 7:00 or 7:30 AM to 1:00 PM, closed in the afternoon (1:00 to 4:00 PM in most guides, 1:00 to 3:00 PM in others), then 4:00 to 9:00 PM. Shayan Aarti about 8:30 PM."},
       {t:"Registration - free and mandatory", d:"Char Dham registration is free and mandatory at registrationandtouristcare.uk.gov.in, with a QR e-pass. Collect a slot token at the counter. Queues of 2 to 5 hours are reported in May and June. Paid pujas only on the BKTC portal or temple counter, and all BKTC bookings are non-refundable."},
       {t:"Rules", d:"Phones and cameras are strictly banned inside the complex. Modest dress (cover arms and legs) plus heavy woollens and windproof layers at 3,133 m. Puja fees vary by source (Maha Abhishek quoted Rs 4,300 to Rs 4,700), so check the BKTC portal before paying."}
     ],
     link:"https://badrinath-kedarnath.gov.in/", linkLabel:"Official site (BKTC): badrinath-kedarnath.gov.in"},
    {id:"dwarka", name:"Dwarkadhish", full:"Shree Dwarkadhish Temple (Jagat Mandir), Dwarka",
     rows:[
       {t:"Darshan hours", d:"Morning 6:30 AM to 1:00 PM, evening 5:00 to 9:30 PM. Closed 1:00 to 5:00 PM every day for Anosar, the midday rest of the Lord. Aartis: Mangla 6:30 AM, Shringar 10:30 AM, Sandhya 7:30 PM, Shayan 8:30 PM. Timings extend on Janmashtami, Holi and Diwali."},
       {t:"Entry - free, no VIP darshan", d:"General darshan is free for everyone, no ticket, no booking and no paid VIP darshan, so ignore anyone offering a special entry for money. Paid items are only sevas (bhog and dhwaja flag offerings), booked through dwarkadhish.org. No seva price was verified from the official site, so do not pay a quoted price without checking there."},
       {t:"Rules", d:"Modest traditional dress covering shoulders and knees. Shorts, bermudas, mini skirts, sleeveless tops, night suits and ripped jeans are barred since July 2023. Phones, cameras, smartwatches and electronics are banned inside, deposit at lockers near the gates. Leather belts, wallets and bags are also not allowed inside."},
       {t:"Gates", d:"Enter generally through Swarga Dwar (56 steps from Gomti Ghat) and exit through Moksha Dwar (market side). Separate men and women queues at peak times."}
     ],
     link:"https://www.dwarkadhish.org/", linkLabel:"Official site: dwarkadhish.org"},
    {id:"shirdi", name:"Shirdi Sai Baba", full:"Shri Sai Baba Samadhi Mandir, Shirdi",
     rows:[
       {t:"Darshan hours", d:"Temple opens 4:45 AM. Kakad Aarti 5:15 AM, darshan begins 6:25 AM, Madhyan Aarti 12:00 noon, Dhoop Aarti at sunset, Shej Aarti 10:00 PM, then the temple closes. General darshan queue hours are given as 6:00 AM to 9:30 PM. No midday closure."},
       {t:"Entry - free", d:"General darshan is free, walk in, no booking needed. A paid quick-darshan pass (about Rs 200 per person as per guides) and aarti passes (Kakad about Rs 600, other aartis about Rs 400 as per guides) are booked only on online.sai.org.in. These prices could not be verified on the official portal today, so check the portal before paying. No authorised agents exist. The Trust warns only sai.org.in and online.sai.org.in are official."},
       {t:"Rules", d:"No compulsory dress code, but the Trust requests modest dress covering legs below the knees and arms to the elbows. Shorts, sleeveless and revealing clothes are discouraged. Phones and cameras are not allowed inside the Samadhi Mandir and darshan queue, deposit at cloakrooms near the gates. Flowers, garlands and prasad offerings were barred inside from May 2025 until further notice."}
     ],
     link:"https://www.sai.org.in/", linkLabel:"Official site: sai.org.in"},
    {id:"siddhivinayak", name:"Siddhivinayak", full:"Shree Siddhivinayak Ganapati Temple, Mumbai",
     rows:[
       {t:"Darshan hours", d:"Wednesday to Monday 5:30 AM to 9:50 PM. Kakad Aarti 5:30 to 6:00 AM, darshan 6:00 AM to 12:15 PM, Naivedya closure 12:15 to 12:30 PM, darshan 12:30 to 7:20 PM, evening aartis 7:20 to 8:00 PM, darshan 8:00 to 9:30 PM, Shej Aarti 9:30 to 9:50 PM. Tuesdays open at 3:15 AM with extended hours (closing time varies by source, about 11:30 PM to 12:30 AM)."},
       {t:"Entry - free, no VIP ticket", d:"General darshan is free, walk in, no booking or ticket. The Trust sells no paid VIP darshan ticket, so ignore third-party sites charging for a darshan slot. Poojas can be booked on siddhivinayak.org or the official app, pooja counter open 7:00 AM to 7:00 PM."},
       {t:"Rules", d:"Dress code in force since 31 Jan 2025: decent, body-covering clothes, preferably Indian. Torn or cut trousers, short skirts and revealing clothes are not permitted inside. Jeans are fine if fully covering. Footwear off before entering. Switch phones off before entering, photography inside is not allowed."}
     ],
     link:"https://www.siddhivinayak.org/", linkLabel:"Official site: siddhivinayak.org"},
    {id:"mahakal", name:"Mahakaleshwar", full:"Shri Mahakaleshwar Temple, Ujjain (MP Govt)",
     rows:[
       {t:"Darshan hours (winter)", d:"Temple about 4:00 AM to 11:00 PM daily. Bhasma Aarti 4:00 to 6:00 AM year round. Bhog Aarti 10:30 to 11:15 AM in winter. Shayan Aarti 10:30 to 11:00 PM, then closes. Brief pauses during aartis. Summer timings shift by about 30 minutes."},
       {t:"Bhasma Aarti - book early", d:"Bhasma Aarti pass about Rs 200 per person as per guides (not verified on the official site today). Online only on shrimahakaleshwar.mp.gov.in. Regular booking opens on the 1st of the previous month at 8:00 AM, Tatkal opens 1 day before at 8:00 AM. Report at 1:00 to 3:00 AM with original photo ID. Seats sell out fast."},
       {t:"Entry - free", d:"General darshan is free, walk in. Quick (Sheeghra) Darshan about Rs 250 per person as per guides (not verified on the official site today). General entry into the garbhagriha has been restricted since 2023 except on certain occasions, most devotees see the linga from the hall."},
       {t:"Rules", d:"Modest dress for general darshan, shoulders and knees covered. Bhasma Aarti and sanctum seating need strict traditional dress: men dhoti and angavastram, women saree. Phones, cameras, bags and leather belts are not allowed inside, use lockers near entry."}
     ],
     link:"https://shrimahakaleshwar.mp.gov.in/", linkLabel:"Official site: shrimahakaleshwar.mp.gov.in"},
    {id:"kamakhya", name:"Kamakhya", full:"Maa Kamakhya Devalaya, Guwahati",
     rows:[
       {t:"Darshan hours", d:"Doors open for devotees 8:00 AM to 1:00 PM, closed 1:00 to 2:30 PM for bhog, reopen 2:30 to 5:15 PM. Evening aarti 7:30 PM. Closed 3 days during Ambubachi Mela (in 2026, closed 22 June night to 26 June morning). During Durga Puja, doors open 9:00 AM and close at sunset."},
       {t:"Entry - free, special darshan Rs 501", d:"General darshan is free, with a free online general-queue token via the portal linked from maakamakhya.org. Special Darshan is Rs 501 per person, confirmed in the Devalaya Ambubachi 2026 notice. Online only at mkdonline.co.in, offline counter booking was discontinued from 15 June 2026. Queues can run 3 to 10 hours on weekends and festivals."},
       {t:"Rules", d:"Modest traditional dress is expected. Avoid shorts, sleeveless tops, short skirts and ripped jeans. Footwear and leather items are removed before the sanctum. Photography and phones are banned inside the inner cave sanctum (garbhagriha). The sanctum is a narrow, dark, wet cave down steps, so it is slippery. The Devalaya warns it has only two official websites (maakamakhya.org and maakamakhyadevalaya.org) and no online pujas are authorised."}
     ],
     link:"https://maakamakhya.org/", linkLabel:"Official site: maakamakhya.org"},
    {id:"padmanabha", name:"Padmanabhaswamy", full:"Sree Padmanabhaswamy Temple, Trivandrum",
     rows:[
       {t:"Darshan hours", d:"Seven darshan windows, not continuous opening. Morning: 3:30 to 4:45 AM, 6:30 to 7:00 AM, 8:30 to 10:00 AM, 10:30 to 11:10 AM, 11:45 AM to 12:00 noon. Evening: 4:30 to 6:15 PM, 6:45 to 7:20 PM. Closed 12:00 to 4:30 PM. Timings change during festivals. Source: Kerala Tourism."},
       {t:"Entry - Hindus only", d:"Entry is strictly for Hindus. Foreign Hindu nationals must carry a passport and sign a self-declaration as per guides. General darshan is free. A special darshan of Rs 150 without prasadam or Rs 180 with prasadam is reported by one guide only and could not be verified, so do not rely on it."},
       {t:"Dress - famously strict", d:"Men: mundu or dhoti to the heels, no shirt of any kind inside (an upper cloth over the shoulders is allowed). Women: saree, set-mundu, skirt and blouse, or half-saree. Salwar kameez is refused for adult women. Dhotis are available for rent at the entrance. Phones, cameras, smartwatches, big bags and footwear are not allowed past the gate."}
     ],
     link:"https://spst.in/", linkLabel:"Official site: spst.in"},
    {id:"guruvayur", name:"Guruvayur", full:"Sree Guruvayur Temple, Kerala (Guruvayur Devaswom)",
     rows:[
       {t:"Darshan hours", d:"Morning 3:00 AM to 12:30 PM, evening 4:30 to 9:15 PM, closed in the middle of the day. Some guides give the noon close as 1:30 PM, so the exact noon cut-off could not be verified from the official site. Ritual windows shift on festival and Ekadasi days."},
       {t:"Entry - free", d:"General darshan is free, join the queue, no booking needed. A free Virtual Queue token can also be booked online on guruvayurdevaswom.in with an OTP login. A faster route is available through the Neyvilakku ghee-lamp offering, Rs 1,000 per person (Rs 4,500 for a group of 5) as per guides, not confirmed on the official homepage today."},
       {t:"Dress - strict", d:"Men: dhoti or mundu with an upper cloth, no shirt or vest. Women: saree, set-mundu or half-saree, or churidar with dupatta. No jeans, shorts, trousers, lungis or footwear inside. Entry is restricted to Hindus only. Phones and cameras are banned inside the inner shrine area, lockers are available."}
     ],
     link:"https://guruvayurdevaswom.in/", linkLabel:"Official site: guruvayurdevaswom.in"},
    {id:"sabarimala", name:"Sabarimala", full:"Sabarimala Sree Dharma Sastha Temple, Kerala (TDB)",
     rows:[
       {t:"Season - not open all year", d:"Opens for the Mandala-Makaravilakku season (mid-November to about 20 January), the first days of each Malayalam month, and Vishu and festivals. It is closed the rest of the year, so check the dates before you plan."},
       {t:"Booking - Virtual Q is mandatory", d:"Virtual Q booking is free and mandatory in season on sabarimalaonline.org, with Aadhaar or ID. Children under 5 are exempt. Limited spot booking exists at Nilakkal, Erumeli and Vandiperiyar, but no spot booking at Pamba. No entry fee. The trek is about 4 to 5 km uphill from Pamba to Sannidhanam, barefoot after the checkpoint."},
       {t:"Darshan hours - check on the day", d:"Sources disagree: most-cited is 3:00 AM to 1:00 PM and 3:00 to 11:00 PM, while the Board published opening is reported as 5:00 AM in some guides, with evening close 9:50 PM in others. Do not rely on one timing, check sabarimalaonline.org on the day."},
       {t:"Women entry - tradition vs law", d:"By temple tradition, women aged 10 to 50 are not permitted, as Lord Ayyappa is worshipped as an eternal celibate. The Supreme Court struck down the ban in Sep 2018, but review petitions were referred to a larger bench and the traditional restriction continues to be followed on the ground. Girls under 10 and women over 50 are permitted."},
       {t:"Rules", d:"Men traditionally wear a black, blue or saffron mundu (dhoti), bare upper body on the 18 sacred steps, which are climbed only with an Irumudi kettu after the customary 41-day vratham. Phones and photography are strictly banned at Sannidhanam and on the 18 steps."}
     ],
     link:"https://sabarimalaonline.org/", linkLabel:"Official Virtual Q portal: sabarimalaonline.org"},
    {id:"akshardham", name:"Akshardham, Delhi", full:"Swaminarayan Akshardham, Delhi (BAPS)",
     rows:[
       {t:"Hours - closed Mondays", d:"Tuesday to Sunday, first entry 10:00 AM, last entry 6:30 PM. Mandir darshan 10:00 AM to 8:00 PM, aarti 10:30 AM and 6:00 PM. Closed every Monday. Exhibition ticket window 11:00 AM to 6:00 PM. Sahaj Anand water show after sunset (about 7:30 PM). Delhi Tourism still lists 9:30 AM entry, but the temple site says 10:00 AM."},
       {t:"Entry - free", d:"Entry to the complex, gardens and mandir darshan is free, no ticket and no prior booking. Exhibitions (combined ticket for all 3 halls): adult Rs 260, senior (60+) Rs 210, child (4 to 11) Rs 160, under 4 free. Water show: adult and senior Rs 110, child Rs 80, under 4 free."},
       {t:"Rules", d:"Modest dress is mandatory: upper wear must cover shoulders, chest, back and upper arms, lower wear below the knee. No sleeveless or low-cut tops, shorts or short skirts. Sarongs are available at the gate for Rs 100. No phones, cameras, electronics, bags, food, umbrellas or drones inside, free cloakroom before security. Photography is not allowed."},
       {t:"Time needed", d:"Allow 1.5 hours for the mandir and gardens alone, 4 to 5 hours with exhibitions and the water show. Arriving after about 6:00 PM is effectively not a visit."}
     ],
     link:"https://akshardham.com/", linkLabel:"Official site: akshardham.com"},
    {id:"brihadeeswara", name:"Brihadeeswara", full:"Brihadeeswara Temple (Big Temple), Thanjavur",
     rows:[
       {t:"Darshan hours", d:"Morning 6:00 AM to 12:30 PM, evening 4:00 to 8:30 PM, open all days. The sanctum is closed in the afternoon (12:30 to 4:00 PM), while the grounds stay open. Pooja clock times differ between the tourism site and the HR and CE page, so the darshan windows above are the agreed ones."},
       {t:"Entry - free", d:"Free entry for all visitors, Indian and foreign, no ticket counter and no booking. It is a living, actively worshipped temple and a UNESCO and ASI protected monument, with no separate monument ticket."},
       {t:"Rules", d:"Traditional attire is preferred: men dhoti or kurta, or formal pants and shirt, women saree or churidar or modest western wear. Avoid shorts, sleeveless and revealing clothes. Footwear is removed before entry. Photography is allowed in outer areas but not inside the sanctum, no flash near murals. Tripods need permission. Non-Hindus may enter but must respect the protocols. A camera fee (Rs 50 still, Rs 100 video) is listed on the tourism site, but newer guides say handheld cameras and phones are now free, so check at the gate."}
     ],
     link:"https://www.brihadeeswaratemple.com/", linkLabel:"Official site (TN Tourism): brihadeeswaratemple.com"},
    {id:"konark", name:"Konark Sun Temple", full:"Konark Sun Temple, Odisha (ASI, UNESCO)",
     rows:[
       {t:"Not a living temple", d:"Konark is a UNESCO World Heritage monument (13th century), not a darshan temple. The main sanctum holds no deity and there is no daily aarti or darshan queue. Worship happens only at the Navagraha shrine on the premises and at Chandrabhaga during Magha Saptami."},
       {t:"Hours", d:"Open about 6:00 AM to 8:00 PM daily, no midday break. ASI states open from sunrise to sunset, Odisha Tourism lists 6:00 AM to 8:00 PM. Light and Sound Show in the evening (about 6:30 and 7:30 PM in winter), closed Mondays. The show price (about Rs 30 to 50 as per guides) and whether it is running could not be confirmed, so check locally."},
       {t:"Entry ticket", d:"ASI monument ticket, buy at the counter or online by QR: Indian, SAARC and BIMSTEC Rs 40 cash or Rs 35 online, foreign nationals Rs 600 cash or Rs 550 online, children under 15 free. No dress code and no faith restriction, anyone may enter with a ticket."},
       {t:"Rules", d:"Still photography is generally permitted, filming needs permission. Do not climb on the platform, wheels, sculptures or Nata Mandir."}
     ],
     link:"https://asi.nic.in/", linkLabel:"Monument authority (ASI): asi.nic.in"},
    {id:"lingaraj", name:"Lingaraj", full:"Shree Lingaraj Temple, Bhubaneswar",
     rows:[
       {t:"Darshan hours - confirm locally", d:"Sources disagree: about 5:00 AM to 9:30 PM with a midday closure (12:00 to 3:00 PM in one source, 12:30 to 3:30 PM in another), and one guide says 6:00 AM to 9:00 PM. Guide-safe line: morning about 5 or 6 AM to about 12 or 12:30 PM, closed midday, evening to about 9 or 9:30 PM. Festival days differ."},
       {t:"Entry - free", d:"Entry is free. No online darshan booking exists. Special darshan passes for senior citizens and differently-abled people are reported at the trust counter, but the fee could not be verified. Some aggregators list a Rs 250 fee, but that is for guided or extra services, not entry, so do not pay touts for quick darshan."},
       {t:"Rules", d:"Only practising Hindus may enter the compound. Non-Hindus view from the raised Lord Curzon platform outside the wall. Men: dhoti or kurta-pyjama, women: saree or salwar suit, western clothing is not permitted. Phones, cameras, smartwatches, footwear and leather belts are barred inside and must be deposited at outer cloakrooms. Paan, gutkha, tobacco and polythene are banned."}
     ],
     link:"http://lordlingaraj.org.in/", linkLabel:"Trust site: lordlingaraj.org.in"},
    {id:"salasar", name:"Salasar Balaji", full:"Shree Salasar Balaji Temple, Rajasthan",
     rows:[
       {t:"Darshan hours", d:"Public darshan 6:00 AM to 9:00 PM daily as per the official timing page, no midday closure. Winter aartis: Mangala 5:30 AM, Rajbhog 10:15 AM, Sandhya 6:00 PM, Shayan 9:00 PM. Summer: Mangala 5:00 AM, Shayan 10:00 PM. Other guides say 4:00 AM to 10:00 PM, but the official 6 AM to 9 PM is used here."},
       {t:"Entry - free", d:"General darshan is free, no compulsory online booking. The official site has a Schedule Darshan registration page, but it still shows old COVID-era fields, so confirm whether registration is currently required before travelling. No VIP price could be verified: one guide claims Rs 200 to 500, another says there is no VIP darshan and everyone stands in the same queue, so do not pay agents."},
       {t:"Rules", d:"Modest traditional dress is expected (dhoti or kurta for men, saree or salwar kameez for women, avoid shorts and sleeveless tops). Since July 2026, an SDM order bans mobile phones and smartwatches inside the temple premises. Photography is banned in the sanctum. Lockers are available at a nominal Rs 10 to 20. Footwear is removed before entering."},
       {t:"Busy days", d:"Tuesdays and Saturdays are the busiest days. The two big melas are Sharad Purnima and Chaitra Purnima (Hanuman Janmotsav)."}
     ],
     link:"https://shreesalasarbalajimandir.com/", linkLabel:"Official site: shreesalasarbalajimandir.com"},
    {id:"khatu", name:"Khatu Shyam", full:"Shri Khatu Shyam Ji Temple, Rajasthan",
     rows:[
       {t:"Darshan hours", d:"Winter (November to February, now): morning 5:30 AM to 1:00 PM, evening 5:00 to 9:00 PM. Summer (March to June): morning 4:30 AM to 12:30 PM, evening 4:00 to 10:00 PM. Midday closure about 12:30 or 1:00 PM to 4:00 or 5:00 PM. Aartis: Mangla 5:30 AM, Shringar 8:00 AM, Bhog 12:30 PM, Sandhya 6:30 PM, Shayan 9:00 PM (winter). Timings are published as images on the official site, so they are taken from guides that agree with each other."},
       {t:"Entry - free, no VIP price published", d:"General darshan is free, walk in, no booking needed for regular devotees. Free online registration exists mainly for Divyangjan (disability above 40 percent) and senior citizens (above 70). VIP prices claimed by third parties contradict each other (Rs 100 to Rs 1,500 or more), and one guide says no official paid VIP ticket is sold at all, so no VIP fee is published here. Beware of touts selling counterfeit fast-track tokens outside Toran Dwar."},
       {t:"Rules", d:"Modest dress is expected (shoulders and knees covered, women often carry a dupatta), no strictly enforced dress code as per guides. Phones, cameras and large bags are not allowed inside the sanctum, deposit at locker counters near the gate (about Rs 10 to 30). Photography and videography are banned inside. Footwear is removed at the entrance, leather items are deposited outside."}
     ],
     link:"https://www.shrishyammandir.com/", linkLabel:"Official site: shrishyammandir.com"},
    {id:"iskcon", name:"ISKCON Bangalore", full:"ISKCON Sri Radha Krishna Temple, Bangalore",
     rows:[
       {t:"Darshan hours", d:"Weekdays: morning 4:30 to 5:20 AM and 7:15 AM to 1:00 PM, evening 4:15 to 8:20 PM. Weekends and public holidays: 4:30 to 5:20 AM and 7:15 AM to 8:20 PM, no afternoon break. Darshan takes 1 to 2 hours. Aartis: Mangala 4:30 AM, Shringara 7:15 AM, Rajbhog 12:30 PM, Dhupa 4:15 PM, Sandhya 7:00 PM, Shayana 8:15 PM. Timings change on festival days like Janmashtami. The Vaikuntha Hill temple (Kanakapura Road) has different timings, check the same page."},
       {t:"Entry - free", d:"Entry is free. Nominal charges only for parking and the footwear stand (amounts not stated on the official site). No booking needed, walk in. Open to visitors of all backgrounds and religions."},
       {t:"Rules", d:"Formal or traditional attire as a mark of respect, avoid shorts and casual clothing. Photography is not allowed inside the temple, photos may be taken outside. Only small bags are allowed inside. Phones are not banned, but keep them silent. No non-veg food, alcohol or tobacco on campus."}
     ],
     link:"https://www.iskconbangalore.org/", linkLabel:"Official site: iskconbangalore.org"},
    {id:"virupaksha", name:"Virupaksha, Hampi", full:"Virupaksha Temple, Hampi (Vijayanagara)",
     rows:[
       {t:"Darshan hours - confirm locally", d:"Most guides agree: 6:00 AM to 1:00 PM and 5:00 to 9:00 PM daily. Other versions give 6:30 AM to 12:30 PM and 3:30 to 6:30 PM, or evening 4:00 to 9:00 PM. Guide-safe line: morning about 6 AM to 1 PM, evening about 5 to 9 PM. Reconfirm locally."},
       {t:"Entry - free", d:"General entry is free for everyone. Special (closer) darshan Rs 25 per person and a still-camera permit Rs 50 are cited by several guides, but not confirmed on any official source, so confirm at the counter. Tickets are sold only at the counter inside the temple. Any website or person selling Virupaksha darshan or seva online is not official. No online booking. The ASI monument ticket (Rs 40 Indian, Rs 600 foreign) covers other Hampi monuments, not Virupaksha."},
       {t:"Rules", d:"Modest traditional clothing covering shoulders and knees. Footwear is removed before entering, leather belts and bags are left outside. Photography is allowed in the courtyards (camera fee applies) but banned inside the sanctum, no flash. Drones are restricted in the heritage zone. Non-Hindus are allowed to visit the complex. Do not miss the pinhole-camera effect: the inverted shadow of the gopuram falls on a chamber wall."}
     ],
     link:"https://vijayanagara.nic.in/tourist-place/virupaksha-temple/", linkLabel:"District portal: vijayanagara.nic.in"}
  ];

  function renderTempleTool(){
    var body=document.getElementById("toolTempleBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label>Temple</label><div class="mood-pills" id="toolTemplePills"></div></div>'+
      '</div>'+
      '<div id="toolTempleOut"></div>'+
      '<p class="tool-note">Timings and prices were checked on 8 Dec 2026 from the sources listed in our research notes. Temples change them on festival days - confirm on the temple\u2019s own site before you travel. Book only on the official site named here; look-alike sites sell the same tickets at a markup or sell nothing.</p>';
    var picked="tirupati";
    function draw(){
      var pills=document.getElementById("toolTemplePills");
      pills.innerHTML="";
      TOOL_TEMPLES.forEach(function(t){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(picked===t.id?" active":"");
        b.setAttribute("aria-pressed", picked===t.id?"true":"false");
        b.textContent=t.name;
        b.addEventListener("click", function(){ picked=t.id; draw(); });
        pills.appendChild(b);
      });
      var t=null;
      TOOL_TEMPLES.forEach(function(x){ if(x.id===picked) t=x; });
      var out=document.getElementById("toolTempleOut");
      var h='<div class="tool-result"><h3>'+toolEsc(t.full)+'</h3>';
      t.rows.forEach(function(r){
        h+='<div class="game-card"><h4>'+toolEsc(r.t)+'</h4>'+toolFactsHTML(r.d)+'</div>';
      });
      h+='</div>';
      if(t.link) h+='<p class="tool-src"><a href="'+toolEsc(t.link)+'" target="_blank" rel="noopener" style="color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px">'+toolEsc(t.linkLabel)+' &rarr;</a></p>';
      out.innerHTML=h;
    }
    draw();
    window.__bpbToolRefresh.temple = function(){ draw(); };
  }

  /* Food Finder: dishes from TOOL_FOOD (data.js). Per-meal budget is derived
     from the site's researched HOTEL_FOOD_RATES daily food budget / 3 meals,
     and the tool says so - it is an estimate, not a researched price. */
  function renderFoodTool(){
    var body=document.getElementById("toolFoodBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolFoodDest">Destination</label><select id="toolFoodDest"></select></div>'+
      '</div>'+
      '<div id="toolFoodOut"></div>';
    var destSel=document.getElementById("toolFoodDest");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    destSel.value="Goa";
    var foodFilter="all";
    function mealRange(name){
      if(typeof HOTEL_FOOD_RATES==="undefined") return null;
      var r=HOTEL_FOOD_RATES[name];
      if(!r || !r.food || !r.food.budget) return null;
      var lo=r.food.budget[0], hi=r.food.budget[1];
      if(!lo || !hi) return null;
      var mlo=Math.max(50, Math.round(lo/3/10)*10);
      var mhi=Math.max(mlo+10, Math.round(hi/3/10)*10);
      return {lo:lo, hi:hi, mlo:mlo, mhi:mhi};
    }
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolFoodOut");
      if(typeof TOOL_FOOD==="undefined"){
        out.innerHTML=toolLoadingHTML();
        return;
      }
      var e=TOOL_FOOD[name];
      if(!e){ out.innerHTML=toolNoDataHTML("No food guide listed", name); return; }
      var h="";
      if(e.note) h+='<p class="tool-note">'+toolEsc(e.note)+'</p>';
      var mr=mealRange(name);
      if(mr){
        h+='<div class="tool-verdict ok"><h3>One meal: about Rs '+mr.mlo+' to Rs '+mr.mhi+'</h3><p>Estimated from our researched daily food budget for '+toolEsc(name)+' (Rs '+mr.lo+' to Rs '+mr.hi+' a day), divided by 3 meals. Street food is cheaper, a sit-down restaurant costs more.</p></div>';
      }
      h+='<div class="tool-form"><div class="tool-field"><label>Show dishes</label><div class="mood-pills" id="toolFoodPills">'+
        '<button type="button" class="mood-pill'+(foodFilter==="all"?" active":"")+'" data-food-filter="all" aria-pressed="'+(foodFilter==="all")+'">All</button>'+
        '<button type="button" class="mood-pill'+(foodFilter==="veg"?" active":"")+'" data-food-filter="veg" aria-pressed="'+(foodFilter==="veg")+'">Veg only</button>'+
        '<button type="button" class="mood-pill'+(foodFilter==="non-veg"?" active":"")+'" data-food-filter="non-veg" aria-pressed="'+(foodFilter==="non-veg")+'">Non-veg only</button>'+
        '</div></div></div>';
      var shown=e.dishes.filter(function(d){
        if(foodFilter==="veg") return d.v==="veg"||d.v==="both";
        if(foodFilter==="non-veg") return d.v==="non-veg"||d.v==="both";
        return true;
      });
      h+='<div class="tool-result"><h3>Signature dishes in '+toolEsc(name)+'</h3>';
      if(!shown.length){
        h+='<p>'+(foodFilter==="non-veg"?"No non-veg dishes listed here":"No veg dishes listed here")+'</p>';
      }
      shown.forEach(function(d){
        var tag=d.v==="veg"?"Veg":(d.v==="non-veg"?"Non-veg":"Veg and non-veg");
        h+='<div class="game-card">'+(d.img?'<img class="food-dish-img" loading="lazy" src="'+toolEsc(d.img)+'" alt="'+toolEsc(d.n)+'" onerror="this.style.display=\'none\'">':'')+'<h4>'+toolEsc(d.n)+' <span class="tool-dest-tag">'+tag+'</span></h4><p>'+toolEsc(d.d)+'</p></div>';
      });
      h+='</div>';
      h+='<div class="tool-result"><h3>Where to eat in '+toolEsc(name)+'</h3>';
      if(e.shops && e.shops.length){
        e.shops.forEach(function(s){
          h+='<div class="game-card">'+(s.img?'<div class="fillwrap"><img class="food-dish-img" src="'+toolEsc(s.img)+'" alt="'+toolEsc(s.alt||"")+'" loading="lazy" decoding="async" onerror="this.parentNode.style.display=\'none\'" />'+(s.cap?'<span class="fillcap">'+toolEsc(s.cap)+'</span>':"")+'</div>':"")+'<h4>'+toolEsc(s.name)+'</h4><p>'+toolEsc(s.area)+'</p><p>Try: '+s.dishes.map(function(x){ return toolEsc(x); }).join(", ")+'</p>'+(s.maps?'<p><a href="'+toolEsc(s.maps)+'" target="_blank" rel="noopener">View on Google Maps</a></p>':'')+'</div>';
        });
      } else {
        h+='<p>No verified famous shop listed for this place yet</p>';
      }
      h+='</div>';
      h+=toolSrcHTML(e.src);
      out.innerHTML=h;
      var pills=document.getElementById("toolFoodPills");
      if(pills){
        var btns=pills.querySelectorAll("button[data-food-filter]");
        for(var i=0;i<btns.length;i++){
          btns[i].addEventListener("click", function(){
            foodFilter=this.getAttribute("data-food-filter");
            draw();
          });
        }
      }
    }
    destSel.addEventListener("change", function(){ toolLoadDest(destSel.value, draw); });
    toolWhenDataReady(draw, destSel.value);
    window.__bpbToolRefresh.food = function(){ toolLoadDest(destSel.value, draw); };
  }

  /* Solo Female Safety: helplines verified from india.gov.in (National Portal
     of India). Tips drawn from Lonely Planet, Hostelworld, Times of India and
     IndiaTourBlog guides. No place is ranked or guaranteed safe. */
  var TOOL_SAFETY_LINES=[
    {n:"112", d:"Emergency (police, fire, ambulance) - one number for everything, works anywhere in India"},
    {n:"181", d:"Women Helpline - 24x7, toll-free, links to police, One Stop Centres, hospitals and legal help"},
    {n:"1091", d:"Women in Distress - police helpline for street harassment and stalking"},
    {n:"100", d:"Police (older direct number, in most states it reaches the same 112 control room)"},
    {n:"108", d:"Ambulance (medical emergency in most states)"},
    {n:"1363", d:"Tourist helpline (Ministry of Tourism) - 24x7, for tourists in trouble"}
  ];
  var TOOL_SAFETY_TYPES=[
    {id:"city", name:"City", tips:[
      "Arrive in daylight and pre-book your airport or station pickup. Do not land late at night in a city you do not know.",
      "Use app taxis (Uber, Ola, Rapido) after dark, never a hailed cab. Share the trip live with a friend.",
      "Stay in a central, well-reviewed area. Hostels with female-only dorms are a good first stay - you get company and local advice.",
      "On the Delhi Metro, the first coach is reserved for women. Mumbai local trains have ladies compartments.",
      "Split cash, cards and ID copies across bags. Keep offline maps and the helpline numbers saved on your phone."
    ], stay:"Pick a stay with 24-hour reception, a lockable door and recent reviews from solo women. A door stopper or portable lock fits in a day bag."},
    {id:"hills", name:"Hills and mountains", tips:[
      "Plan transport so you are never stranded after dark on a mountain road. Book the return taxi before you leave, not after.",
      "Tell your stay where you are going and when you expect to be back. Phone signal fails in the hills - download offline maps first.",
      "On treks, go with a group or a registered guide. Do not trek alone on a quiet trail.",
      "Carry a charged phone and a power bank. Cold drains batteries fast at altitude.",
      "Dress for the weather and the place. A scarf covers you at monasteries and temples, and keeps the cold out too."
    ], stay:"Small family-run stays and hostels in hill towns are usually the safest bet - the owner knows the area and the drivers. Ask them which routes to avoid after dark."},
    {id:"beach", name:"Beach", tips:[
      "South Goa is quieter than North Goa, with longer beaches and fewer touts. Pick the quieter stretch for a first solo trip.",
      "Do not ride a scooter at night, and never after drinking. Wear a helmet - it is the law and it matters on beach roads.",
      "Swim only where others are swimming, in daylight. Few Indians wear swimwear on beaches - take your cue from the locals around you.",
      "Keep your bag and phone where you can see them. Do not leave valuables on the sand while you swim.",
      "Do not post your live location. Share photos after you have left the place."
    ], stay:"Stay on a busy lane near the beach, not a lonely stretch. A stay with a restaurant or reception open late means someone is always around."},
    {id:"pilgrim", name:"Pilgrimage town", tips:[
      "Temple towns are crowded and the queues are long. Go early in the morning - the crowds are calmer and the heat is lower.",
      "Dress modestly and carry a scarf: it is needed at temples, gurdwaras and mosques, and it helps you blend in.",
      "Do not accept help from strangers who offer to skip the queue or arrange a special darshan. Book only on the temple's own site.",
      "Keep your phone and cash in a front pocket or a money belt in a crush of people.",
      "Some temple towns are strictly vegetarian and dry (Pushkar, for example). Respect the local rules - they are enforced."
    ], stay:"Stay near the temple or the ghats, in a place with a known name. Ask the stay for the safest walking route - the old-city lanes can be confusing at night."},
    {id:"remote", name:"Remote and wildlife", tips:[
      "Remote places need the most planning. Book your stay, your transport and your permits before you go - do not arrive hoping to sort it out there.",
      "Travel in daylight only. On forest and desert roads, start early and be back before dark.",
      "Go with a registered guide or a group for safaris, treks and border areas. Solo walks in wildlife areas are not safe.",
      "Carry cash - ATMs and UPI are patchy in remote areas, and you cannot count on a network.",
      "Share your full plan (where, with whom, when back) with someone at home and with your stay, every day."
    ], stay:"In remote areas, a known homestay or a resort with its own transport is safer than a cheap unknown lodge. Check that the stay has a working phone."},
    {id:"train", name:"Overnight train", tips:[
      "Chain your bag to the metal ring under the lower berth. A light steel cable and a padlock cost a few hundred rupees at a big station.",
      "Sleep with your valuables in a small bag you use as a pillow: phone, wallet, cards and passport.",
      "Pick an upper berth if you can. Nobody sits on it in the day and nobody passes it at night.",
      "Do not accept food or drink from strangers on the train.",
      "Watch your bags most at station halts. That is when thieves get on and off. Keep a hand on your daypack.",
      "Share your PNR and live train status with someone at home. Save the Railway Protection Force helpline 182 on your phone."
    ], stay:"On an overnight train, your berth is your stay. Pick an upper berth for privacy and keep your small bag with your valuables beside you."}
  ];

  function renderSafetyTool(){
    var body=document.getElementById("toolSafetyBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-result"><h3>Numbers to save first</h3><div id="toolSafetyLines"></div></div>'+
      '<div class="tool-form">'+
      '<div class="tool-field"><label>What kind of place are you going to?</label><div class="mood-pills" id="toolSafetyPills"></div></div>'+
      '</div>'+
      '<div id="toolSafetyOut"></div>'+
      '<p class="tool-note">No place can be guaranteed safe, and safety varies from street to street. These tips reduce risk - they do not remove it. If you feel unsafe, trust your gut, move to a public place and call 112. Helplines verified from india.gov.in (National Portal of India).</p>';
    var h="";
    TOOL_SAFETY_LINES.forEach(function(l){
      h+='<div class="tool-row"><span>'+toolEsc(l.d)+'</span><b>'+toolEsc(l.n)+'</b></div>';
    });
    document.getElementById("toolSafetyLines").innerHTML=h;
    var picked="city";
    function draw(){
      var pills=document.getElementById("toolSafetyPills");
      pills.innerHTML="";
      TOOL_SAFETY_TYPES.forEach(function(t){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(picked===t.id?" active":"");
        b.setAttribute("aria-pressed", picked===t.id?"true":"false");
        b.textContent=t.name;
        b.addEventListener("click", function(){ picked=t.id; draw(); });
        pills.appendChild(b);
      });
      var t=null;
      TOOL_SAFETY_TYPES.forEach(function(x){ if(x.id===picked) t=x; });
      var out=document.getElementById("toolSafetyOut");
      var hh='<div class="tool-result"><h3>Tips for a '+toolEsc(t.name.toLowerCase())+' trip</h3>';
      t.tips.forEach(function(tip){ hh+='<div class="game-card">'+toolFactsHTML(tip)+'</div>'; });
      hh+='</div>';
      hh+='<div class="tool-result"><h3>Safe stays</h3>'+toolFactsHTML(t.stay)+'</div>';
      out.innerHTML=hh;
    }
    draw();
    window.__bpbToolRefresh.safety = function(){ draw(); };
  }

  /* Altitude Sickness: medical facts ONLY from the CDC (Yellow Book and
     Travelers' Health pages). No doses given - the tool says "ask your
     doctor". Altitudes are approximate; the tool says "about". */
  var TOOL_ALTITUDE=[
    {n:"Leh-Ladakh", alt:3500, high:"Khardung La, 5,359 m", risk:"high",
     note:"Flying straight from Delhi to Leh gains about 3,300 m in a few hours. Rest in Leh for 2 full days before going higher. Ladakh Tourism asks travellers to rest 48 hours in Leh."},
    {n:"Spiti Valley", alt:3650, high:"Kunzum La, 4,551 m; Komic village, about 4,500 m", risk:"high",
     note:"Kaza town is about 3,650 m (some sources say 3,800 m). Villages around it are higher. Acclimatise via Shimla and Kinnaur, not by a fast climb from Manali over Kunzum La."},
    {n:"Auli", alt:2800, high:"Auli top, about 3,000 m", risk:"medium",
     note:"Auli sits at about 2,800 m, just above the altitude where sickness starts. Most people feel fine, but take the first day slow if you came straight from the plains."},
    {n:"Manali", alt:2050, high:"Rohtang Pass, 3,978 m", risk:"low",
     note:"Manali town at 2,050 m is below the risk line for most people. The risk is a day trip to Rohtang Pass at 3,978 m - go up and come back down the same day, and do not sleep at the pass."},
    {n:"Gangtok", alt:1650, high:"Nathula Pass, 4,310 m; Tsomgo Lake, 3,800 m", risk:"low",
     note:"Gangtok at 1,650 m is safe for most people. The risk is the day trip to Tsomgo Lake and Nathula Pass - both are above 3,800 m, so go up and come back down the same day."},
    {n:"Darjeeling", alt:2042, high:"Tiger Hill, 2,590 m", risk:"low",
     note:"Darjeeling at 2,042 m is below the risk line for most people. Tiger Hill at 2,590 m is a short morning trip - you are back down for breakfast."},
    {n:"Shimla", alt:2200, high:"Kufri, 2,700 m", risk:"low",
     note:"Shimla at 2,200 m is below the risk line for most people. Kufri at 2,700 m is a short day trip."},
    {n:"Ooty", alt:2240, high:"Doddabetta Peak, 2,637 m", risk:"low",
     note:"Ooty at 2,240 m is below the risk line for most people."},
    {n:"Kodaikanal", alt:2133, high:"Coaker's Walk area, about 2,100 m", risk:"low",
     note:"Kodaikanal at 2,133 m is below the risk line for most people."},
    {n:"Munnar", alt:1600, high:"Top Station, about 1,700 m", risk:"low",
     note:"Munnar at 1,600 m is well below the risk line."},
    {n:"Dharamshala", alt:1450, high:"Triund, 2,850 m", risk:"low",
     note:"Dharamshala and McLeod Ganj are below the risk line. Triund at 2,850 m is a trek - if you sleep there, take it slow."},
    {n:"Kasol", alt:1580, high:"Kheerganga, about 3,000 m", risk:"low",
     note:"Kasol at 1,580 m is well below the risk line. Kheerganga at about 3,000 m is a trek with an overnight stay - ascend slowly."},
    {n:"Mount Abu", alt:1220, high:"Guru Shikhar, 1,722 m", risk:"low",
     note:"Mount Abu at 1,220 m is well below the risk line."}
  ];

  function renderAltitudeTool(){
    var body=document.getElementById("toolAltBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolAltDest">Destination</label><select id="toolAltDest"></select></div>'+
      '</div>'+
      '<div id="toolAltOut"></div>'+
      '<div class="tool-result"><h3>What altitude sickness is</h3><div id="toolAltWhat"></div></div>'+
      '<div class="tool-result"><h3>How to prevent it</h3><div id="toolAltPrev"></div></div>'+
      '<div class="tool-result"><h3>What to pack for high places</h3><div id="toolAltPack"></div></div>'+
      '<div class="tool-verdict bad"><h3>Seek medical help immediately if...</h3>'+toolFactsHTML("Confusion, drowsiness, loss of coordination, extreme fatigue, shortness of breath at rest, or a cough with frothy spit. These can mean brain swelling (HACE) or fluid in the lungs (HAPE) - both can kill. Do NOT wait, do NOT go higher. Go down to a lower altitude at once and call 112 or 108 for help.")+'</div>'+
      '<p class="tool-note">This is general information from the CDC (Centers for Disease Control and Prevention), not medical advice. If you have a heart or lung condition, asthma, or you had altitude sickness before, talk to your doctor before high-altitude travel. A doctor may prescribe preventive medicine - ask, do not self-medicate. Sources: cdc.gov Yellow Book and CDC Travelers\u2019 Health pages (checked Dec 2026).</p>';
    var destSel=document.getElementById("toolAltDest");
    toolFillSelect(destSel, TOOL_ALTITUDE.map(function(p){ return {v:p.n, l:p.n+" - about "+p.alt+" m"}; }));
    destSel.value="Leh-Ladakh";
    function drawWhat(){
      var h='<div class="alt-sev"><div class="alt-sev-step mild"><span class="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span><b>Mild</b><span>AMS: headache, nausea. Rest, do not go higher.</span></div><div class="alt-sev-step serious"><span class="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span><b>Serious</b><span>HACE: confusion, loss of coordination. Go down at once.</span></div><div class="alt-sev-step severe"><span class="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span><b>Emergency</b><span>HAPE: breathless at rest, cough. Go down at once.</span></div></div>';
      h+='<div class="game-card"><h4>Acute mountain sickness (AMS) - the mild form</h4>'+toolFactsHTML("Headache, tiredness, lack of appetite, nausea, vomiting. It usually starts a few hours after you go up and gets better in 1 to 2 days if you do not go higher. Do not go higher until the symptoms are gone.")+'</div>';
      h+='<div class="game-card"><h4>Brain swelling (HACE) - rare, can kill</h4>'+toolFactsHTML("Extreme fatigue, drowsiness, confusion, loss of coordination. The person must move to a lower altitude immediately.")+'</div>';
      h+='<div class="game-card"><h4>Fluid in the lungs (HAPE) - can kill quickly</h4>'+toolFactsHTML("Shortness of breath (even at rest), weakness, cough. The person must move to a lower altitude immediately and will likely need oxygen.")+'</div>';
      document.getElementById("toolAltWhat").innerHTML=h;
    }
    function drawPrev(){
      var h='<ol class="alt-timeline">'
        +'<li><b>Arrive slow</b>Go up slowly. Do NOT go from the plains (below 1,200 m) to a sleeping altitude above 2,750 m in one day.</li>'
        +'<li><b>Rest first</b>Spend 2 to 3 nights at 2,450 to 2,750 m first.</li>'
        +'<li><b>Climb 500 m a day</b>Above 3,000 m, raise your sleeping altitude by no more than 500 m per day, and take an extra rest day for every 1,000 m you gain.</li>'
        +'<li><b>Feeling worse? Go down</b>If symptoms get worse while you rest, go DOWN. Going down is the treatment - medicine is not a substitute for descent.</li>'
        +'</ol>';
      ["No alcohol and no heavy exercise for the first 48 hours at altitude.",
       "Drink water and eat normally. Being fit does NOT protect you - altitude sickness can hit anyone.",
       "Sleep low, climb high: day trips to a higher pass are fine if you come back down to sleep."
      ].forEach(function(t){ h+=toolFactsHTML(t); });
      document.getElementById("toolAltPrev").innerHTML=h;
    }
    function drawPack(){
      var items=[
        "Sunscreen and lip balm with sun protection. The sun is stronger up high.",
        "Sunglasses. Bright sun on snow can hurt your eyes.",
        "A water bottle. Drink water through the day at altitude.",
        "Warm layers. Nights are cold even when the day is warm.",
        "Any medicine your doctor prescribed for altitude. Ask your doctor before the trip, do not self-medicate."
      ];
      var h='<ul class="facts">';
      items.forEach(function(t){ toolSplitSentences(t).forEach(function(x){ h+='<li><span>'+toolLeadHTML(toolEsc(x))+'</span></li>'; }); });
      h+='</ul>';
      document.getElementById("toolAltPack").innerHTML=h;
    }
    function draw(){
      var name=destSel.value;
      var out=document.getElementById("toolAltOut");
      var p=null;
      TOOL_ALTITUDE.forEach(function(x){ if(x.n===name) p=x; });
      if(!p){ out.innerHTML=toolNoDataHTML("No altitude guide listed", name); return; }
      var risk=p.risk==="high"?["bad","High risk - plan for it","This place is high enough that altitude sickness is common. Flying in or driving up fast is the classic way to get it. Rest 2 full days on arrival, go up slowly, and do not sleep higher than 500 m above the night before."]
        :p.risk==="medium"?["warn","Some risk - take the first day slow","This place is just above the altitude where sickness starts. Most people feel fine, but take the first day easy and watch for a headache."]
        :["ok","Low risk at the town itself","This town is below the altitude where sickness usually starts. The risk is only on day trips to the high pass listed below - go up and come back down the same day."];
      var h='<div class="tool-verdict '+risk[0]+'"><h3>'+risk[1]+'</h3>'+toolFactsHTML(risk[2])+'</div>';
      var pct=Math.min(100, Math.round(p.alt/5500*100));
      h+='<div class="tool-result"><h3>'+toolEsc(p.n)+' - about '+p.alt+' m</h3>';
      h+='<div class="alt-gauge-wrap"><div class="alt-gauge" role="img" aria-label="Altitude bands: below 2,500 metres low risk, 2,500 to 3,500 metres some risk, above 3,500 metres high risk"><div class="alt-band alt-band-high">High risk</div><div class="alt-band alt-band-mid">Some risk</div><div class="alt-band alt-band-low">Low risk</div><div class="alt-marker" style="bottom:'+pct+'%"></div></div>';
      h+='<div class="alt-gauge-side"><div class="alt-big">about '+p.alt+' m</div>';
      h+='<p><b>Highest point on a day trip:</b> '+toolEsc(p.high)+'</p>';
      h+='<ul class="facts"><li><span><b>Below 2,500 m:</b> low risk for most people.</span></li><li><span><b>2,500 to 3,500 m:</b> some risk, take the first day slow.</span></li><li><span><b>Above 3,500 m:</b> high risk, plan rest days.</span></li></ul></div></div>';
      h+=toolFactsHTML(p.note)+'</div>';
      out.innerHTML=h;
    }
    drawWhat();
    drawPrev();
    drawPack();
    destSel.addEventListener("change", draw);
    draw();
    window.__bpbToolRefresh.altitude = function(){ draw(); };
  }

  /* ---------- Batch D (8 Dec 2026): Group Trip Planner, Luggage and
     Flight Rules, Travel Insurance Guide, Road Trip Playlist, Best Time
     to Book. Group reuses the Budget Calculator helpers (cheapest fare,
     hotel range, food per day). Best Time to Book reuses BEST_TIME.
     Luggage, insurance and playlist facts are static, researched 8 Dec
     2026 (see ~/workspace/tp-tools/batch567-research.md). Where sources
     differ, the tool says so on screen. ---------- */

  /* Group Trip Planner: same maths as the Budget Calculator, shown as a
     per-person split, plus group size transport bands and money rules
     from published group travel guides. */
  var TOOL_GROUP_RULES=[
    "Agree a per-person budget out loud before anyone books. Plan for the lowest budget in the group, and let people add extras on their own.",
    "Collect each person\u2019s share of the stay before you pay, so one person does not carry the whole booking on their card.",
    "Split shared costs equally. Split activities only among the people who joined them - the three who went scuba diving split the scuba, the rest do not pay for it.",
    "Keep a kitty for small cash: everyone puts in Rs 1,000, one person spends from it, and you split what is left at the end.",
    "Agree the cancellation rule before booking: if someone drops out, they still owe their share of anything already paid and non-refundable, unless someone takes their place.",
    "Settle up within a week of getting home, with the fewest payments possible."
  ];
  function renderGroupTool(){
    var body=document.getElementById("toolGroupBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolGrpFrom">From</label><select id="toolGrpFrom"></select></div>'+
      '<div class="tool-field"><label for="toolGrpTo">To</label><select id="toolGrpTo"></select></div>'+
      '<div class="tool-field"><label for="toolGrpDays">Days</label><input id="toolGrpDays" type="number" min="1" max="30" value="5"></div>'+
      '<div class="tool-field"><label for="toolGrpPax">Group size</label><input id="toolGrpPax" type="number" min="2" max="30" value="6"></div>'+
      '<div class="tool-field"><label for="toolGrpTier">Comfort tier</label><select id="toolGrpTier"><option value="budget">Budget</option><option value="comfort" selected>Comfort</option><option value="luxury">Luxury</option></select></div>'+
      '<div class="tool-field"><label for="toolGrpNights">Nights (hotel)</label><input id="toolGrpNights" type="number" min="0" value="4"><div class="fld-note">A 5-day trip usually means 4 nights.</div></div>'+
      '<div class="tool-field"><label for="toolGrpRooms">Rooms</label><input id="toolGrpRooms" type="number" min="1" value="3"><div class="fld-note">Two people per room is the usual plan. Change it if your group shares differently.</div></div>'+
      '<div class="tool-field"><label for="toolGrpTravel">Travel per person, one-way (\u20b9)</label><input id="toolGrpTravel" type="number" min="0" placeholder="Cheapest fare"><div class="fld-note" id="toolGrpTravelNote"></div></div>'+
      '<div class="tool-field"><label for="toolGrpHotel">Hotel per room per night (\u20b9)</label><input id="toolGrpHotel" type="number" min="0" placeholder="Per night"><div class="fld-note" id="toolGrpHotelNote"></div></div>'+
      '<div class="tool-field"><label for="toolGrpFood">Food per person per day (\u20b9)</label><input id="toolGrpFood" type="number" min="0" placeholder="Per day"><div class="fld-note" id="toolGrpFoodNote"></div></div>'+
      '</div>'+
      '<div class="tool-actions"><button class="btn" id="toolGrpCalc" type="button">Calculate group split</button></div>'+
      '<div id="toolGrpOut"></div>'+
      '<div class="tool-result"><h3>How a group this size usually moves</h3><div id="toolGrpMove"></div></div>'+
      '<div class="tool-result"><h3>Money rules that keep friends friends</h3><div id="toolGrpRules"></div></div>'+
      '<p class="tool-note">Figures come from this site own researched travel, hotel and food data (December 2026 guide estimates, not live prices). Travel is the cheapest all-legs fare, doubled for the return. Edit any figure to match what you actually find. Tempo traveller quotes are typical operator rates from a travel blog, Dec 2026, and vary by city and season.</p>';
    var fromSel=document.getElementById("toolGrpFrom"), toSel=document.getElementById("toolGrpTo");
    toolFillSelect(fromSel, FROM_CITIES.map(function(c){ return {v:c.n, l:c.n}; }));
    toolFillSelect(toSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    fromSel.value="Mumbai"; toSel.value="Goa";
    function drawRules(){
      var h="";
      TOOL_GROUP_RULES.forEach(function(t){ h+='<div class="game-card">'+toolFactsHTML(t)+'</div>'; });
      document.getElementById("toolGrpRules").innerHTML=h;
    }
    function drawMove(){
      var pax=toolNum(document.getElementById("toolGrpPax").value, 6);
      var to=toSel.value;
      var tag=toolPlaceTag(to);
      var h="";
      if(pax<=3){
        h+='<div class="game-card"><h4>2 to 3 people: one car or cab</h4>'+toolFactsHTML("Self-drive cars, airport cabs and local taxis are the cheapest way to move a small group. No need for a big vehicle.")+'</div>';
      } else if(pax<=6){
        h+='<div class="game-card"><h4>4 to 6 people: one SUV or two cars</h4>'+toolFactsHTML("For stays, ask for triple rooms, a cottage or a whole homestay, usually cheaper per head than separate doubles.")+'</div>';
      } else if(pax<=12){
        h+='<div class="game-card"><h4>7 to 12 people: one tempo traveller</h4>'+toolFactsHTML("Usually the cheapest way to move together. Typical operator quotes are Rs 20 to Rs 25 per km for a 12-seater, with a 250 km per day minimum billing and a driver allowance of about Rs 400 to Rs 600 per day extra. Book the whole group on one train or bus booking so you sit together.")+'</div>';
      } else {
        h+='<div class="game-card"><h4>13 or more: two tempo travellers, or a mini bus</h4>'+toolFactsHTML("Book stays early. Large groups need whole villas, dorm takeovers or a hotel block, and they sell out first on long weekends.")+'</div>';
      }
      if(/mountain|Hill|High|Snow/i.test(tag)){
        h+='<div class="game-card"><h4>Hill roads are narrow</h4>'+toolFactsHTML("A tempo traveller cannot reach some lanes in the hills. Plan a local taxi from the main road for the last stretch.")+'</div>';
      } else if(/Beach/i.test(tag)){
        h+='<div class="game-card"><h4>Beach stays for groups</h4>'+toolFactsHTML("A private villa or a hostel dorm takeover suits a group better than separate hotel rooms, and everyone stays together.")+'</div>';
      } else {
        h+='<div class="game-card"><h4>Keep the group together</h4>'+toolFactsHTML("Book stays that keep everyone in one place: one villa, one homestay or one dorm, not scattered rooms across town.")+'</div>';
      }
      document.getElementById("toolGrpMove").innerHTML=h;
    }
    function prefillNow(soft){
      var from=fromSel.value, to=toSel.value, tier=document.getElementById("toolGrpTier").value;
      var days=toolNum(document.getElementById("toolGrpDays").value, 5);
      var pax=toolNum(document.getElementById("toolGrpPax").value, 6);
      if(!soft){ document.getElementById("toolGrpNights").value=Math.max(0, Math.round(days)-1); document.getElementById("toolGrpRooms").value=Math.max(1, Math.ceil(pax/2)); }
      var tr=document.getElementById("toolGrpTravel"), trNote=document.getElementById("toolGrpTravelNote");
      var tc=toolTravelCheapest(from, to);
      if(normCity(from)===normCity(to)){
        if(!soft){ tr.value=""; trNote.textContent="Same city, no travel needed."; }
      } else if(tc){
        if(!soft || tr.value===""){ tr.value=tc.low; trNote.textContent=(tc.high>tc.low?("Cheapest "+toolInr(tc.low)+" to "+toolInr(tc.high)+" one-way per person. "):("Cheapest "+toolInr(tc.low)+" one-way per person. "))+tc.note; }
      } else {
        if(!soft){ tr.value=""; trNote.textContent="No travel fare in our data for this pair, enter your own."; }
      }
      var hr=document.getElementById("toolGrpHotel"), hrNote=document.getElementById("toolGrpHotelNote");
      var range=toolHotelRange(to);
      if(range){
        if(!soft || hr.value===""){ hr.value=tier==="budget"?range.lo:(tier==="luxury"?range.hi:range.mid); hrNote.textContent="Listed stays range "+toolInr(range.lo)+" to "+toolInr(range.hi)+" per night. Budget "+toolInr(range.lo)+" \u00b7 Comfort "+toolInr(range.mid)+" \u00b7 Luxury "+toolInr(range.hi)+"."; }
      } else {
        if(!soft){ hr.value=""; hrNote.textContent="No hotel prices in our data for this place, enter your own."; }
      }
      var fd=document.getElementById("toolGrpFood"), fdNote=document.getElementById("toolGrpFoodNote");
      var fpd=toolFoodPerDay(to);
      if(fpd!==null){
        if(!soft || fd.value===""){ fd.value=fpd; fdNote.textContent="Average listed dish price x 3 meals a day, from this place food list."; }
      } else {
        if(!soft){ fd.value=""; fdNote.textContent="No food prices in our data for this place, enter your own."; }
      }
      drawMove();
      calc();
    }
    function prefill(soft){ toolLoadDest(toSel.value, function(){ prefillNow(soft); }); }
    function calc(){
      var days=toolNum(document.getElementById("toolGrpDays").value, 0);
      var pax=toolNum(document.getElementById("toolGrpPax").value, 0);
      var nights=toolNum(document.getElementById("toolGrpNights").value, 0);
      var rooms=toolNum(document.getElementById("toolGrpRooms").value, 0);
      var travel=toolNum(document.getElementById("toolGrpTravel").value, NaN);
      var hotel=toolNum(document.getElementById("toolGrpHotel").value, NaN);
      var food=toolNum(document.getElementById("toolGrpFood").value, NaN);
      var rows=[], total=0, missing=[];
      if(!isNaN(travel) && travel>0 && pax>0){
        var tc=travel*pax*2; rows.push(["Travel (return, "+pax+" people, "+toolInr(travel)+" x 2 each)", tc]); total+=tc;
      } else missing.push("travel");
      if(!isNaN(hotel) && hotel>0 && nights>0 && rooms>0){
        var hc=hotel*nights*rooms; rows.push(["Stay ("+nights+" night"+(nights>1?"s":"")+" x "+rooms+" room"+(rooms>1?"s":"")+", "+toolInr(hotel)+" a night)", hc]); total+=hc;
      } else missing.push("stay");
      if(!isNaN(food) && food>0 && days>0 && pax>0){
        var fc=food*days*pax; rows.push(["Food ("+days+" day"+(days>1?"s":"")+" x "+pax+" people, "+toolInr(food)+" a day)", fc]); total+=fc;
      } else missing.push("food");
      var out=document.getElementById("toolGrpOut");
      if(!rows.length){
        out.innerHTML='<div class="tool-verdict info"><h3>Fill in the figures</h3><p>Enter a travel fare, a hotel rate or a food figure above, then tap Calculate group split.</p></div>';
        return;
      }
      var h='<div class="tool-result"><h3>Group split - the maths</h3>';
      rows.forEach(function(r){ h+='<div class="tool-row"><span>'+toolEsc(r[0])+'</span><b>'+toolInr(r[1])+'</b></div>'; });
      h+='<div class="tool-row"><span>Group total ('+pax+' people)</span><b>'+toolInr(total)+'</b></div>';
      if(pax>0) h+='<div class="tool-row"><span>Each person pays</span><b>'+toolInr(Math.round(total/pax))+'</b></div>';
      h+='</div>';
      h+='<div class="tool-verdict ok"><h3>Each person pays '+toolInr(pax>0?Math.round(total/pax):0)+'</h3>'+toolFactsHTML('Group total '+toolInr(total)+' divided by '+pax+' people. This is an equal split of the shared costs above.')+'</div>';
      if(missing.length) h+='<p class="tool-note">Not included: '+missing.join(", ")+'. Add a figure above if you want it in the split.</p>';
      out.innerHTML=h;
    }
    ["toolGrpFrom","toolGrpTo","toolGrpDays","toolGrpPax","toolGrpTier","toolGrpNights","toolGrpRooms","toolGrpTravel","toolGrpHotel","toolGrpFood"].forEach(function(id){
      var el=document.getElementById(id);
      if(el) el.addEventListener("change", function(){ prefill(true); });
    });
    document.getElementById("toolGrpCalc").addEventListener("click", function(){ prefill(false); });
    drawRules();
    prefill(false);
    window.__bpbToolRefresh.group = function(){ prefill(true); };
  }

  /* Luggage and Flight Rules: free allowances only, from each airline own
     published baggage page (checked 8 Dec 2026). Prohibited items are
     general DGCA / BCAS guidance, cross-checked on the airline pages. */
  var TOOL_LUGGAGE=[
    {id:"indigo", name:"IndiGo",
     cabin:"One cabin bag up to 7 kg, 55 x 35 x 25 cm (115 cm total), plus one personal item up to 3 kg, such as a purse or a small laptop bag.",
     checked:"15 kg in one piece on domestic flights, max 158 cm total. Stretch fares: 30 kg in 2 pieces with a 12 kg cabin bag. Stretch+: 40 kg in 2 pieces.",
     note:"Pre-book extra baggage online up to 1 hour before departure, it costs less than at the airport. Oversize or special baggage, such as sports gear, a TV or a cycle, costs Rs 1,200 on domestic flights.",
     link:"https://www.goindigo.in/content/indigo/in/en/travel-information/en/baggage-allowance.en-55043199a7d74f3bb689fdc8858525a7.html", linkLabel:"Official baggage page: goindigo.in"},
    {id:"airindia", name:"Air India",
     cabin:"Economy and Premium Economy: one cabin bag up to 7 kg, 55 x 40 x 20 cm, plus one personal item up to 3 kg (40 x 30 x 20 cm). Business and First: cabin bag up to 10 kg.",
     checked:"Economy: Basic and Value 15 kg, Classic 20 kg, Flex 25 kg. Premium Economy: Value 15 kg, Flex 25 kg. Business: Value 30 kg, Flex 40 kg. First: 40 kg. Under 25 kg means 1 piece only, 25 kg or more means up to 2 pieces. No single piece over 32 kg.",
     note:"The allowance printed on your ticket is final. These figures apply to Air India-operated flights only, not Air India Express or codeshare flights.",
     link:"https://www.airindia.com/in/en/travel-information/baggage-guidelines/checked-baggage-allowance.html", linkLabel:"Official baggage page: airindia.com"},
    {id:"spicejet", name:"SpiceJet",
     cabin:"One cabin bag up to 7 kg. The 7 kg INCLUDES your laptop bag or purse, unlike the other airlines here. Boeing: 55 x 35 x 25 cm. Q400 small turboprop: 50 x 35 x 23 cm.",
     checked:"15 kg in one piece on domestic flights, max 158 cm total. Passengers on the same booking can club their checked bags, but no single bag over 32 kg.",
     note:"Excess baggage at the airport costs Rs 775 per kg. Pre-book online, it is cheaper. A cabin bag over the limit is charged Rs 750 per kg at the gate, up to 5 kg extra.",
     link:"https://corporate.spicejet.com/Baggage.aspx", linkLabel:"Official baggage page: spicejet.com"},
    {id:"akasa", name:"Akasa Air",
     cabin:"One cabin bag up to 7 kg, 115 cm total (55 x 35 x 25 cm), plus one personal item up to 3 kg that fits under the seat.",
     checked:"15 kg in one piece on domestic flights, max 158 cm total. No single bag over 32 kg.",
     note:"The same 15 kg applies on Saver and Flexi fares. Student fares include extra checked baggage, check the fare details on your ticket.",
     link:"https://www.akasaair.com/quick-links/baggage", linkLabel:"Official baggage page: akasaair.com"},
    {id:"aix", name:"Air India Express",
     cabin:"One cabin bag up to 7 kg, 55 x 35 x 25 cm, plus one personal item, on every fare.",
     checked:"Lite fare: cabin bag only, no free checked bag. Value and Classic: 15 kg in one piece. Flex: 15 to 20 kg depending on the route. Business: 25 kg in 2 pieces.",
     note:"The allowance printed on your ticket is final. Checked baggage can be bought extra online before you fly.",
     link:"https://www.airindiaexpress.com/en-in/book-flights/bengaluru-to-delhi-flights", linkLabel:"Official site: airindiaexpress.com (baggage table)"}
  ];
  var TOOL_LUGGAGE_CABINONLY=[
    "Power banks and spare lithium batteries: cabin bag only, never in checked baggage. Up to 100 Wh needs no approval, 100 to 160 Wh needs airline approval, over 160 Wh is banned.",
    "Do not use a power bank to charge a phone during the flight, and do not charge the power bank from the seat socket. This is a DGCA advisory after battery fires on board.",
    "Medicines and baby food: allowed in the cabin in reasonable quantities, even over 100 ml. Tell security at the checkpoint.",
    "Valuables, cash, jewellery, camera and laptop: keep them in your cabin bag. Airlines do not accept responsibility for these in checked baggage."
  ];
  var TOOL_LUGGAGE_CABINBAN=[
    "Liquids, gels and aerosols over 100 ml per container. All containers must fit in one clear, resealable 1-litre bag.",
    "Knives, scissors, blades, box cutters and other sharp objects.",
    "Cricket bats, golf clubs, hockey sticks and other blunt instruments.",
    "Tools such as hammers, drills, crowbars, wrenches and pliers.",
    "Toy guns and realistic replica firearms."
  ];
  var TOOL_LUGGAGE_BANNEDALL=[
    "Explosives, fireworks, crackers, flares and detonators.",
    "Flammable liquids and gases: petrol, lighter fuel, paint thinner, gas cylinders.",
    "Corrosives such as acids, wet cell batteries and drain cleaners.",
    "Poisons, insecticides and infectious substances.",
    "Lighters and strike-anywhere matches."
  ];
  function renderLuggageTool(){
    var body=document.getElementById("toolLuggageBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label>Airline</label><div class="mood-pills" id="toolLuggagePills"></div></div>'+
      '</div>'+
      '<div id="toolLuggageOut"></div>'+
      '<div class="tool-result"><h3><span class="bpb-tile t-bag"><svg aria-hidden="true"><use href="#g-bag"/></svg></span> Keep in your cabin bag, never in checked baggage</h3><div id="toolLugCabinOnly"></div></div>'+
      '<div class="tool-result"><h3><span class="bpb-tile t-alert"><svg aria-hidden="true"><use href="#g-alert"/></svg></span> Not allowed in the cabin - put it in checked baggage</h3><div id="toolLugCabinBan"></div></div>'+
      '<div class="tool-result"><h3><span class="bpb-tile t-alert"><svg aria-hidden="true"><use href="#g-alert"/></svg></span> Banned from the aircraft completely</h3><div id="toolLugBannedAll"></div></div>'+
      '<p class="tool-note">Limits checked on 8 Dec 2026 on each airline own baggage page. Airlines change these rules, and the allowance on your ticket is final. Re-check the airline page before you pack. Prohibited items follow DGCA and BCAS guidance.</p>';
    var picked="indigo";
    function drawLists(){
      function fill(id, arr){
        var h="";
        arr.forEach(function(t){ h+='<div class="game-card">'+toolFactsHTML(t)+'</div>'; });
        document.getElementById(id).innerHTML=h;
      }
      fill("toolLugCabinOnly", TOOL_LUGGAGE_CABINONLY);
      fill("toolLugCabinBan", TOOL_LUGGAGE_CABINBAN);
      fill("toolLugBannedAll", TOOL_LUGGAGE_BANNEDALL);
    }
    function draw(){
      var pills=document.getElementById("toolLuggagePills");
      pills.innerHTML="";
      TOOL_LUGGAGE.forEach(function(a){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(picked===a.id?" active":"");
        b.setAttribute("aria-pressed", picked===a.id?"true":"false");
        b.textContent=a.name;
        b.addEventListener("click", function(){ picked=a.id; draw(); });
        pills.appendChild(b);
      });
      var a=null;
      TOOL_LUGGAGE.forEach(function(x){ if(x.id===picked) a=x; });
      var h='<div class="tool-result"><h3>'+toolEsc(a.name)+' - domestic flights</h3>';
      h+='<div class="game-card"><h4>Cabin bag</h4>'+toolFactsHTML(a.cabin)+'</div>';
      h+='<div class="game-card"><h4>Checked baggage (free)</h4>'+toolFactsHTML(a.checked)+'</div>';
      h+=toolFactsHTML(a.note)+'</div>';
      h+='<p class="tool-src"><a href="'+toolEsc(a.link)+'" target="_blank" rel="noopener" style="color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px">'+toolEsc(a.linkLabel)+' &rarr;</a></p>';
      document.getElementById("toolLuggageOut").innerHTML=h;
    }
    drawLists();
    draw();
    window.__bpbToolRefresh.luggage = function(){ draw(); };
  }

  /* Travel Insurance Guide: general guidance only. No insurer is named
     or recommended. Cover limits and premiums are indicative ranges from
     published guides, Dec 2026, and vary by insurer, age and trip. */
  var TOOL_INSURANCE_TYPES=[
    {id:"short", name:"Short trip (2 to 4 days)", d:"A basic comprehensive plan is enough. Medical and cancellation cover matter most on a short trip, because one cancelled flight can eat the whole holiday."},
    {id:"week", name:"One week (5 to 7 days)", d:"The standard 5 to 7 day policy. Check the medical limit is at least Rs 2 lakh and that cancellation covers the full cost of your tickets and stay."},
    {id:"long", name:"Long trip (8 days or more)", d:"Check the policy covers the full trip length. Some cheap plans cap cover at 7 or 10 days, and a trip longer than the cap is not covered at all."},
    {id:"adventure", name:"Adventure trip (trek, rafting, scuba)", d:"Add adventure sports cover. Standard plans exclude rafting, paragliding, scuba and treks above a set altitude. Ask the insurer in writing what is covered before you pay."},
    {id:"family", name:"Family with kids", d:"One family policy can cover everyone, but check the per-person medical limit, not just the family total. Kids need the same accident cover as adults."},
    {id:"senior", name:"Senior travellers", d:"Premiums rise with age and pre-existing illness is usually excluded. Declare every condition honestly, a hidden condition can void a claim."}
  ];
  var TOOL_INSURANCE_COVERS=[
    {t:"Medical hospitalisation", d:"Hospital bills and treatment if you fall ill or get hurt on the trip. Typical limit: up to Rs 1 lakh to Rs 5 lakh."},
    {t:"Emergency evacuation", d:"Ambulance or air evacuation to the nearest hospital. Typical limit: up to Rs 2 lakh. This matters most in Leh, Spiti and other remote places."},
    {t:"Accidental death and disability", d:"A lump sum to the nominee, or for permanent disability. Typical cover: Rs 1 lakh to Rs 10 lakh."},
    {t:"Trip cancellation", d:"Pays back non-refundable tickets and hotel bookings if you must cancel for a covered reason, such as sudden illness, a death in the family or a natural disaster at the destination. Typical limit: up to Rs 25,000 to Rs 50,000."},
    {t:"Baggage loss and delay", d:"Compensation if the airline loses your checked-in bag, or pays for essentials if it arrives very late, usually beyond 12 hours. Typical limit: up to Rs 10,000 to Rs 25,000. Cabin bags and unattended valuables are not covered."},
    {t:"Flight and trip delay", d:"Pays for extra food or a hotel night if a flight is delayed beyond 6 to 12 hours. Typical limit: up to Rs 3,000 to Rs 5,000."}
  ];
  var TOOL_INSURANCE_EXCL=[
    "Pre-existing illness, unless the policy says it is covered.",
    "Adventure sports such as river rafting, paragliding, scuba and high-altitude treks, unless you add adventure cover.",
    "Unattended bags and valuables left in a vehicle or on the beach.",
    "Cancelling because you changed your mind. Cancellation pays only for a covered reason.",
    "Travelling against a doctor\u2019s advice, or treatment for a condition you knew about before the trip.",
    "Claims without proof: keep every bill, boarding pass, police report and hospital paper."
  ];
  function renderInsuranceTool(){
    var body=document.getElementById("toolInsuranceBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label>Your trip</label><div class="mood-pills" id="toolInsPills"></div></div>'+
      '</div>'+
      '<div id="toolInsOut"></div>'+
      '<div class="tool-result"><h3>What a domestic policy usually covers</h3><div id="toolInsCovers"></div></div>'+
      '<div class="tool-result"><h3>Two kinds of policy</h3><div id="toolInsKinds"></div></div>'+
      '<div class="tool-result"><h3>What it usually does NOT cover</h3><div id="toolInsExcl"></div></div>'+
      '<p class="tool-note">General guidance only. We name no insurer and recommend no policy. Compare the policy wording on the insurer own site before you pay. Cover limits are indicative ranges from published guides, Dec 2026, and vary by insurer, age and trip length. Sources: smcinsurance.com, hellosafe.in and reshguide.dpdns.org (IRDAI standard product guidance).</p>';
    var picked="week";
    var TOOL_INS_ICONS={"Medical hospitalisation":"i-shield","Emergency evacuation":"i-plane","Accidental death and disability":"i-people","Trip cancellation":"i-cal","Baggage loss and delay":"i-bag","Flight and trip delay":"i-clock"};
    function toolInsIcon(t){ var m={"i-shield":["g-shield","t-shield"],"i-plane":["g-flight","t-flight"],"i-people":["g-people","t-people"],"i-cal":["g-cal","t-cal"],"i-bag":["g-bag","t-bag"],"i-clock":["g-clock","t-clock"]}[TOOL_INS_ICONS[t]||"i-shield"]||["g-shield","t-shield"]; return '<span class="bpb-tile '+m[1]+'"><svg aria-hidden="true"><use href="#'+m[0]+'"/></svg></span> '; }
    function drawStatic(){
      var h="";
      TOOL_INSURANCE_COVERS.forEach(function(c){ h+='<div class="game-card"><h4>'+toolInsIcon(c.t)+toolEsc(c.t)+'</h4>'+toolFactsHTML(c.d)+'</div>'; });
      document.getElementById("toolInsCovers").innerHTML=h;
      h='<div class="game-card"><h4><span class="bpb-tile t-doc"><svg aria-hidden="true"><use href="#g-doc"/></svg></span> Standard plan (Bharat Yatra Suraksha)</h4>'+toolFactsHTML("The IRDAI standard domestic travel product. Accident-only: it pays for accidental hospitalisation, accidental death and disability. It does NOT pay for illness such as fever, food poisoning or a heart problem on the trip. Sum insured Rs 1 lakh to Rs 10 lakh, you pay the first Rs 500 of a claim yourself.")+'</div>';
      h+='<div class="game-card"><h4><span class="bpb-tile t-shield"><svg aria-hidden="true"><use href="#g-shield"/></svg></span> Comprehensive plan</h4>'+toolFactsHTML("Adds what the standard plan leaves out: illness on the trip, trip cancellation, flight delays and lost or delayed baggage. It costs more, but it is the one that covers a cancelled flight or a hospital stay for food poisoning. Read the policy wording before you buy, cover varies by insurer.")+'</div>';
      document.getElementById("toolInsKinds").innerHTML=h;
      h="";
      TOOL_INSURANCE_EXCL.forEach(function(t){ h+='<div class="game-card">'+toolFactsHTML(t)+'</div>'; });
      document.getElementById("toolInsExcl").innerHTML=h;
    }
    function draw(){
      var pills=document.getElementById("toolInsPills");
      pills.innerHTML="";
      TOOL_INSURANCE_TYPES.forEach(function(t){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(picked===t.id?" active":"");
        b.setAttribute("aria-pressed", picked===t.id?"true":"false");
        b.textContent=t.name;
        b.addEventListener("click", function(){ picked=t.id; draw(); });
        pills.appendChild(b);
      });
      var t=null;
      TOOL_INSURANCE_TYPES.forEach(function(x){ if(x.id===picked) t=x; });
      var h='<div class="tool-verdict info"><h3>'+toolEsc(t.name)+'</h3>'+toolFactsHTML(t.d)+'</div>';
      h+='<div class="tool-result"><h3>What it usually costs</h3>';
      h+='<div class="tool-row"><span>A 5 to 7 day trip, per person</span><b>About Rs 100 to Rs 800</b></div>';
      h+=toolFactsHTML("Two published guides differ: one puts a 5 to 7 day trip at Rs 100 to Rs 500, another puts a one-week policy at Rs 400 to Rs 800. Roughly 1 to 3 percent of the trip cost. The price depends on your age, the trip length and the cover you pick.")+'</div>';
      h+='<div class="tool-result"><h3>When to buy</h3>'+toolFactsHTML("Buy before the trip starts, not after a problem happens. Cancellation cover only counts for events after you buy the policy. For treks in Leh, Spiti or Auli, check that the policy covers high-altitude travel and evacuation.")+'</div>';
      document.getElementById("toolInsOut").innerHTML=h;
    }
    drawStatic();
    draw();
    window.__bpbToolRefresh.insurance = function(){ draw(); };
  }

  /* Road Trip Playlist: famous songs only, no invented tracks. Spotify
     is not connected, so each mood links to a Spotify search (verified
     HTTP 200 on 8 Dec 2026), not to one playlist. */
  var TOOL_PLAYLISTS=[
    {id:"chill", name:"Chill", best:"Sunset drives and slow hill roads.", link:"https://open.spotify.com/search/chill%20road%20trip",
     songs:[["Ilahi","Yeh Jawaani Hai Deewani"],["Kun Faya Kun","Rockstar"],["Phir Se Ud Chala","Rockstar"],["Hawayein","Jab Harry Met Sejal"],["Iktara","Wake Up Sid"],["Tum Se Hi","Jab We Met"],["Zara Sa","Jannat"],["Aaj Din Chadheya","Love Aaj Kal"]]},
    {id:"energetic", name:"Energetic", best:"Morning starts and long highway stretches.", link:"https://open.spotify.com/search/energetic%20road%20trip",
     songs:[["Chaiyya Chaiyya","Dil Se"],["Kala Chashma","Baar Baar Dekho"],["Badtameez Dil","Yeh Jawaani Hai Deewani"],["Kar Gayi Chull","Kapoor and Sons"],["Zinda","Bhaag Milkha Bhaag"],["Ainvayi Ainvayi","Band Baaja Baaraat"],["Gallan Goodiyaan","Dil Dhadakne Do"],["Malhari","Bajirao Mastani"]]},
    {id:"classic", name:"Classic", best:"Family drives, everyone knows the words.", link:"https://open.spotify.com/search/old%20bollywood%20classics",
     songs:[["Yeh Dosti Hum Nahin Todenge","Sholay"],["Zindagi Ek Safar Hai Suhana","Andaz"],["Aaj Phir Jeene Ki Tamanna Hai","Guide"],["Mere Sapno Ki Rani","Aradhana"],["Chala Jata Hoon","Mere Jeevan Saathi"],["Pal Pal Dil Ke Paas","Blackmail"],["Yeh Sham Mastani","Kati Patang"],["Rote Hue Aate Hain Sab","Muqaddar Ka Sikandar"]]},
    {id:"devotional", name:"Devotional", best:"Pilgrim routes and early morning starts.", link:"https://open.spotify.com/search/devotional%20hindi",
     songs:[["Om Namah Shivaya","Shiva chant"],["Shiv Tandav Stotram","Traditional stotram"],["Jai Ganesh Jai Ganesh Deva","Ganesh aarti"],["Om Jai Jagdish Hare","Vishnu aarti"],["Aigiri Nandini","Mahishasura Mardini Stotram"],["Hanuman Chalisa","Traditional chalisa"],["Govind Bolo Hari Gopal Bolo","Krishna bhajan"],["Shri Krishna Govind Hare Murari","Krishna bhajan"]]},
    {id:"party", name:"Party", best:"Friends trips and the last hour before you reach.", link:"https://open.spotify.com/search/bollywood%20party",
     songs:[["Balam Pichkari","Yeh Jawaani Hai Deewani"],["London Thumakda","Queen"],["Abhi Toh Party Shuru Hui Hai","Khoobsurat"],["The Breakup Song","Ae Dil Hai Mushkil"],["Kar Gayi Chull","Kapoor and Sons"],["Kala Chashma","Baar Baar Dekho"],["Afghan Jalebi","Phantom"],["Baby Doll","Ragini MMS 2"]]}
  ];
  function renderPlaylistTool(){
    var body=document.getElementById("toolPlaylistBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label>Mood</label><div class="mood-pills" id="toolPlaylistPills"></div></div>'+
      '</div>'+
      '<div id="toolPlaylistOut"></div>'+
      '<p class="tool-note">These are famous tracks, not a playlist we made. Spotify is not connected here, so we link to a search, not to one playlist. Tap the link, then pick a playlist you like. Download the songs before you leave, mobile signal drops in the hills.</p>';
    var picked="energetic";
    function draw(){
      var pills=document.getElementById("toolPlaylistPills");
      pills.innerHTML="";
      TOOL_PLAYLISTS.forEach(function(m){
        var b=document.createElement("button");
        b.type="button";
        b.className="mood-pill"+(picked===m.id?" active":"");
        b.setAttribute("aria-pressed", picked===m.id?"true":"false");
        b.textContent=m.name;
        b.addEventListener("click", function(){ picked=m.id; draw(); });
        pills.appendChild(b);
      });
      var m=null;
      TOOL_PLAYLISTS.forEach(function(x){ if(x.id===picked) m=x; });
      var h='<div class="tool-verdict info"><h3>'+toolEsc(m.name)+' - best for '+toolEsc(m.best)+'</h3></div>';
      h+='<div class="tool-result"><h3>'+toolEsc(m.songs.length)+' songs to start with</h3>';
      m.songs.forEach(function(s, i){
        h+='<div class="game-card"><h4>'+(i+1)+'. '+toolEsc(s[0])+'</h4><p>'+toolEsc(s[1])+'</p></div>';
      });
      h+='</div>';
      h+='<p class="tool-src"><a href="'+toolEsc(m.link)+'" target="_blank" rel="noopener" style="color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px">Open this mood on Spotify &rarr;</a></p>';
      document.getElementById("toolPlaylistOut").innerHTML=h;
    }
    draw();
    window.__bpbToolRefresh.playlist = function(){ draw(); };
  }

  /* Best Time to Book: general guidance from published fare guides, Dec
     2026. Never a fare promise. The month verdict uses this site own
     BEST_TIME best / peak / avoid months for each place. */
  var TOOL_BOOK_MONTHS=[["Jan","January"],["Feb","February"],["Mar","March"],["Apr","April"],["May","May"],["Jun","June"],["Jul","July"],["Aug","August"],["Sep","September"],["Oct","October"],["Nov","November"],["Dec","December"]];
  var TOOL_BOOK_GUIDE=[
    {t:"Flights: book 3 to 8 weeks ahead", d:"That is the window most fare guides agree on for domestic India flights. Book as soon as your dates are fixed rather than waiting for a last-minute drop, which rarely comes."},
    {t:"Festivals and holidays: book 8 to 12 weeks ahead", d:"Diwali, Christmas and New Year, and the summer school holidays. Fares climb steadily as the date nears and rarely fall."},
    {t:"Trains: 60 days ahead, at 8 AM", d:"Train tickets open 60 days before the journey (not counting the journey day), at 8 AM. Tatkal opens 1 day before: 10 AM for AC classes, 11 AM for non-AC."},
    {t:"Cheapest months to fly", d:"July, August and September are usually the cheapest (monsoon, low demand). January and February are also affordable, after the New Year rush."},
    {t:"Cheapest days to fly", d:"Tuesday, Wednesday and Thursday departures are usually cheapest. Friday evening, Saturday morning and Sunday flights cost more. Early morning flights before 6 AM are often the cheapest of the day."},
    {t:"Set a price alert", d:"Set a fare alert on Google Flights or Skyscanner for your route and watch it for a week before you book. Compare the airline own site too, some fares are cheaper there."}
  ];
  function renderBookWhenTool(){
    var body=document.getElementById("toolBookWhenBody");
    if(!body) return;
    body.innerHTML =
      '<div class="tool-form">'+
      '<div class="tool-field"><label for="toolBwDest">Destination</label><select id="toolBwDest"></select></div>'+
      '<div class="tool-field"><label for="toolBwMonth">Travel month</label><select id="toolBwMonth"></select></div>'+
      '</div>'+
      '<div id="toolBwOut"></div>'+
      '<div class="tool-result"><h3>Booking windows that usually work</h3><div id="toolBwGuide"></div></div>'+
      '<p class="tool-src"><a href="https://www.google.com/travel/flights" target="_blank" rel="noopener" style="color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px">Google Flights &rarr;</a> &nbsp; <a href="https://www.skyscanner.co.in/" target="_blank" rel="noopener" style="color:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px">Skyscanner &rarr;</a></p>'+
      '<p class="tool-note">General guidance from published fare guides, Dec 2026. Fares change by the hour and no guide can promise a price. The month verdict uses this site own best and peak months for each place.</p>';
    var destSel=document.getElementById("toolBwDest"), monthSel=document.getElementById("toolBwMonth");
    toolFillSelect(destSel, TO_PLACES.map(function(p){ return {v:p.n, l:p.n}; }));
    toolFillSelect(monthSel, TOOL_BOOK_MONTHS.map(function(m){ return {v:m[0], l:m[1]}; }));
    destSel.value="Goa";
    monthSel.value=TOOL_BOOK_MONTHS[new Date().getMonth()][0];
    function drawGuide(){
      var h="";
      TOOL_BOOK_GUIDE.forEach(function(g){ h+='<div class="game-card"><h4>'+toolEsc(g.t)+'</h4>'+toolFactsHTML(g.d)+'</div>'; });
      document.getElementById("toolBwGuide").innerHTML=h;
    }
    function monthName(code){
      for(var i=0;i<TOOL_BOOK_MONTHS.length;i++){ if(TOOL_BOOK_MONTHS[i][0]===code) return TOOL_BOOK_MONTHS[i][1]; }
      return code;
    }
    function draw(){
      var name=destSel.value, code=monthSel.value;
      var out=document.getElementById("toolBwOut");
      if(typeof BEST_TIME==="undefined" || !BEST_TIME[name]){
        out.innerHTML=toolNoDataHTML("No best-time data listed", name);
        return;
      }
      var bt=BEST_TIME[name];
      var mName=monthName(code);
      var h="";
      if(bt.peak && bt.peak.indexOf(code)>=0){
        h+='<div class="tool-verdict warn"><h3>'+toolEsc(mName)+' is a peak month for '+toolEsc(name)+'</h3>'+toolFactsHTML("Expect the highest fares and the most crowded flights and stays. Book 8 to 12 weeks ahead, and set a price alert the day your dates are fixed.")+'</div>';
      } else if(bt.best && bt.best.indexOf(code)>=0){
        h+='<div class="tool-verdict ok"><h3>'+toolEsc(mName)+' is a good month for '+toolEsc(name)+'</h3>'+toolFactsHTML("Good weather and usually cheaper fares than the peak months. The 3 to 8 week booking window still applies.")+'</div>';
      } else if(bt.avoid && bt.avoid.indexOf(code)>=0){
        h+='<div class="tool-verdict warn"><h3>'+toolEsc(mName)+' is a month to avoid for '+toolEsc(name)+'</h3>'+toolFactsHTML("Fares can be low because few people travel then, but the weather or the road conditions are the reason. Check the Best Time to Visit tool before you book.")+'</div>';
      } else {
        h+='<div class="tool-verdict info"><h3>'+toolEsc(mName)+' is a shoulder month for '+toolEsc(name)+'</h3>'+toolFactsHTML("Fares are usually in the middle, neither peak nor off-season. Book 3 to 8 weeks ahead.")+'</div>';
      }
      h+='<div class="tool-result"><h3>'+toolEsc(name)+' - months at a glance</h3>';
      h+=toolMonthStrip(TOOL_BOOK_MONTHS.map(function(mm){ var c="ok"; if(bt.best&&bt.best.indexOf(mm[0])>=0)c="best"; else if(bt.peak&&bt.peak.indexOf(mm[0])>=0)c="peak"; else if(bt.avoid&&bt.avoid.indexOf(mm[0])>=0)c="avoid"; return [mm[0],c]; }));
      h+='<p class="ms-legend">Green: best · Amber: peak (costliest) · Red: avoid · Grey: other months.</p>';
      if(bt.best) h+='<div class="tool-row"><span>Best months</span><b>'+toolEsc(bt.best.join(", "))+'</b></div>';
      if(bt.peak) h+='<div class="tool-row"><span>Peak months (costliest)</span><b>'+toolEsc(bt.peak.join(", "))+'</b></div>';
      if(bt.avoid) h+='<div class="tool-row"><span>Months to avoid</span><b>'+toolEsc(bt.avoid.join(", "))+'</b></div>';
      h+='</div>';
      out.innerHTML=h;
    }
    drawGuide();
    destSel.addEventListener("change", draw);
    monthSel.addEventListener("change", draw);
    draw();
    window.__bpbToolRefresh.bookwhen = function(){ draw(); };
  }

  renderScamTool();
  renderBudgetTool();
  renderPackTool();
  renderFuelTool();
  renderSplitTool();
  renderSurpriseTool();
  renderWeekendTool();
  renderMoodTool();
  renderCompareTool();
  renderWeatherTool();
  renderGoldenTool();
  renderDistanceTool();
  renderCountdownTool();
  renderBucketTool();
  renderExpenseTool();
  renderGamesTool();
  renderBudgetSearchTool();
  renderPerDayTool();
  renderPosesTool();
  renderCaptionsTool();
  renderBestTimeTool();
  renderOutfitTool();
  renderTippingTool();
  renderHoneymoonTool();
  renderFirstTimerTool();
  renderFamilyTool();
  renderGemsTool();
  renderAtmTool();
  renderCoachTool();
  renderStationTool();
  renderReelsTool();
  renderJournalTool();
  renderPermitsTool();
  renderTempleTool();
  renderFoodTool();
  renderSafetyTool();
  renderAltitudeTool();
  renderGroupTool();
  renderLuggageTool();
  renderInsuranceTool();
  renderPlaylistTool();
  renderBookWhenTool();
  renderTrendRow(document.getElementById("toolsTrendRow"));
  renderToolCards(document.getElementById("toolsPageGrid"));
  /* Tools deep links: /tools, /tools?tool=<id>, #/tools. The entry path and
     hash were saved in window.__bpbEntry before the app rewrote the hash
     to #/from/to at startup. */
  try{
    var __entry=window.__bpbEntry||{path:location.pathname, search:location.search, hash:location.hash};
    var __qp=new URLSearchParams(__entry.search||"");
    var __tool=__qp.get("tool");
    if(!__tool && (__entry.hash||"").indexOf("#/tools")===0){
      var __hm=(__entry.hash.match(/tool=([A-Za-z]+)/)||[])[1];
      if(__hm) __tool=__hm;
    }
    if(__tool && !__qp.get("to")){
      if(toolNames[__tool]) openTool(__tool);
      else openToolsPage();
    } else if(__entry.path==="/tools" || __entry.path==="/tools/" || (__entry.hash||"")==="#/tools"){
      openToolsPage();
    }
  }catch(e){}
})();
