/* The Yuvi's Cafe – Counter: floating bottom menu (mobile) / side menu (desktop). Purane buttons ko hataye bina unhe menu mein rakhta hai. */
(function(){
var SITE="https://anuj77213.github.io/YSMC/";
var $=function(i){return document.getElementById(i)};
var P={
home:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
bill:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
items:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
hist:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
web:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
};
function ic(k){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+P[k]+'</svg>'}
var N=[["home","Orders"],["bill","Naya Bill"],["items","Items"],["hist","History"],["web","Website"],["set","Settings"]];
var css='header #nb,header #itb,header #hv,header a.gl{display:none!important}'
+'#nv{position:fixed;z-index:45;display:flex}'
+'#nv button{background:none;border:0;color:var(--nvtx);font:inherit;font-weight:600;cursor:pointer;border-radius:14px;display:flex;align-items:center;gap:10px;padding:12px 14px;text-align:left;position:relative;box-shadow:none}'
+'#nv button .i{display:flex}'
+'#nv button.on{background:rgba(255,138,31,.1);color:var(--or);box-shadow:inset 0 0 0 1px rgba(255,138,31,.55)}'
+'#nv .bg{background:#ff8a1f;color:#fff;border-radius:99px;padding:0 7px;font-size:11px;line-height:17px;margin-left:auto}#nv .bg:empty{display:none}'
+'#nv small{display:none}'
+'#nvs{display:none;position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.6);align-items:flex-end;justify-content:center}#nvs.on{display:flex}'
+'#nvp{background:var(--sheet);color:var(--tx);border:1px solid var(--line);width:min(100%,420px);box-sizing:border-box;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));display:grid;gap:10px}'
+'#nvp button{box-sizing:border-box}#nvset{display:grid;gap:10px}#nvset label{display:flex;gap:8px;align-items:center}#nvm button{width:100%;text-align:left}'
+'@media(min-width:900px){#nv{left:0;top:0;bottom:0;width:200px;flex-direction:column;padding:14px 10px;gap:4px;background:var(--nvside);border-right:1px solid var(--line)}body{padding-left:200px}#nvm{display:none}#nv small{display:block;color:var(--tx);font-weight:800;padding:4px 14px 14px;font-size:14px}#nvs{align-items:center}#nvp{border-radius:22px;padding-bottom:18px}}'
+'@media(max-width:899px){#nv{left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));height:66px;border-radius:24px;justify-content:space-around;align-items:center;padding:0 6px;background:var(--nvbg);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid var(--line);box-shadow:var(--nvsh)}'
+'#nv button{flex:1;flex-direction:column;gap:3px;font-size:11px;padding:6px 2px;height:52px;margin:0 2px;justify-content:center;text-align:center;min-width:0}'
+'#nv .dsk{display:none}'
+'#nv .bg{position:absolute;top:3px;right:8px;margin:0}body{padding-bottom:104px}}'
+'@media print{#nv,#nvs{display:none!important}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var nv=document.createElement("nav");nv.id="nv";
nv.innerHTML='<small>The Yuvi\'s Cafe</small>'+N.map(function(x){
  var c=(x[0]==="bill"?"pri ":"")+(x[0]==="web"?"dsk":"");
  return '<button type="button" class="'+c+'" data-n="'+x[0]+'"><span class="i">'+ic(x[0])+'</span><span>'+x[1]+'</span><b class="bg" id="bg-'+x[0]+'"></b></button>';
}).join("");
document.body.appendChild(nv);
var sh=document.createElement("div");sh.id="nvs";
sh.innerHTML='<div id="nvp"><b>Settings</b><div id="thm"><span class="n">Theme</span><div class="seg"><button type="button" class="g" data-th="auto">Auto</button><button type="button" class="g" data-th="light">☀️ Light</button><button type="button" class="g" data-th="dark">🌙 Dark</button></div></div><div id="nvm"><button type="button" class="g" data-n="web">🌐 Website kholo</button></div><div id="nvset"></div><button type="button" class="g" id="nvx">Band karein</button></div>';
document.body.appendChild(sh);
[$("auto")&&$("auto").parentNode,$("rb")&&$("rb").parentNode,$("pr"),$("test")].forEach(function(e){if(e)$("nvset").appendChild(e)});
if($("itk")){$("nvset").appendChild($("itk"));$("itk").addEventListener("click",function(){sh.classList.remove("on")})}
function thMark(){var m=window.CTM||"dark";[].forEach.call(sh.querySelectorAll("[data-th]"),function(b){b.classList.toggle("on",b.getAttribute("data-th")===m)})}
sh.addEventListener("click",function(e){var b=e.target.closest("[data-th]");if(b&&window.setCT){window.setCT(b.getAttribute("data-th"));thMark()}});
function closeAll(){["mb","im","ifm","gh"].forEach(function(i){var e=$(i);if(e){e.classList.remove("on");if(i==="gh")e.style.display="none"}});sh.classList.remove("on")}
function click(id){var b=$(id);if(b)b.click()}
function mark(){
  try{var h=view==="hist";
    nv.querySelector('[data-n="home"]').classList.toggle("on",!h);nv.querySelector('[data-n="hist"]').classList.toggle("on",h);
    $("bg-home").textContent=orders.length||"";$("bg-hist").textContent=hist.length||"";
  }catch(e){}
}
function go(n){
  if(n==="home"){closeAll();if(view==="hist")click("hv")}
  else if(n==="bill"){closeAll();click("nb")}
  else if(n==="items"){closeAll();click("itb")}
  else if(n==="hist"){closeAll();if(view!=="hist")click("hv")}
  else if(n==="web"){window.open(SITE,"_blank","noopener")}
  else{thMark();sh.classList.add("on")}
  mark();
}
nv.onclick=function(e){var b=e.target.closest("[data-n]");if(b)go(b.getAttribute("data-n"))};
sh.onclick=function(e){if(e.target===sh||e.target.id==="nvx"){sh.classList.remove("on");return}var b=e.target.closest("[data-n]");if(b){sh.classList.remove("on");go(b.getAttribute("data-n"))}};
setInterval(mark,800);mark();
})();