/* The Yuvi's Cafe – Counter: "Website par publish karo" (menu.json ko GitHub par save karta hai) */
(function(){
var OWNER="anuj77213",REPO="YSMC",PATH="menu.json",KEY="ghtok";
var API="https://api.github.com/repos/"+OWNER+"/"+REPO;
function tok(){try{return localStorage.getItem(KEY)||""}catch(e){return""}}
function H(t){return{"Authorization":"Bearer "+t,"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}}
function say(m,bad,html){var s=$("ipst");if(html)s.innerHTML=m;else s.textContent=m;s.style.color=bad?"#c0392b":"#1c8a5a"}
function b64(s){var b=new TextEncoder().encode(s),o="",i;for(i=0;i<b.length;i+=8192)o+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(o)}
function fail(r){
  if(r.status===401)throw new Error("Token galat ya expire ho gaya. 🔑 Token se naya paste karein.");
  if(r.status===403)throw new Error("GitHub ne mana kiya (403). Token mein Contents: Read and write permission dekhein.");
  throw new Error("GitHub error "+r.status);
}
function buildJson(){
  mReset();build();
  var by={};ITEMS.forEach(function(it){by[it.n]=it});
  var menu=MENU.map(function(m){return[m[0],m[1],m[2],m[3],m[4].split(";").map(function(s){var n=s.split("|")[0],it=by[n];return it?n+"|"+r2(gp(it)):s}).join(";")]});
  var g={};ST.add.forEach(function(a){var it=by[a.n];if(it)(g[a.c]=g[a.c]||[]).push(a.n+"|"+r2(gp(it)))});
  Object.keys(g).forEach(function(k){menu.push([k,k,"🍽️","",g[k].join(";")])});
  var images={},sold=[];
  ITEMS.forEach(function(it){if(it.img)images[it.n]=it.img;if(it.s!=null&&it.s<=0)sold.push(it.n)});
  return JSON.stringify({version:1,updated:new Date().toISOString(),menu:menu,images:images,soldout:sold});
}
function put(t,body,retry){
  return fetch(API+"/contents/"+PATH,{headers:H(t)}).then(function(r){
    if(r.status===404)return null;
    if(!r.ok)fail(r);
    return r.json();
  }).then(function(cur){
    var d={message:"Menu update from counter",content:b64(body)};if(cur&&cur.sha)d.sha=cur.sha;
    return fetch(API+"/contents/"+PATH,{method:"PUT",headers:Object.assign({"Content-Type":"application/json"},H(t)),body:JSON.stringify(d)});
  }).then(function(r){
    if((r.status===409||r.status===422)&&!retry)return put(t,body,true);
    if(r.status===404)throw new Error("Repo "+REPO+" nahi mila, ya token ko is repo ki access nahi hai.");
    if(!r.ok)fail(r);
    return true;
  });
}
function publish(){
  var t=tok();if(!t){openTok();return}
  var body=buildJson();
  if(body.length>900000){say("menu.json bahut bhaari ("+Math.round(body.length/1024)+" KB). Kuch images hatayein.",1);return}
  var b=$("ipub");b.disabled=true;say("Publish ho raha hai…");
  put(t,body).then(function(){say('✓ Publish ho gaya. 1–2 minute baad naya menu dikhega. <a href="https://anuj77213.github.io/YSMC/" target="_blank" rel="noopener" style="color:#e8590c;font-weight:700">🌐 Website kholo</a>',0,1)})
   .catch(function(e){say(e instanceof TypeError?"Internet nahi hai ya GitHub tak nahi pahunch pa raha.":e.message,1)})
   .then(function(){b.disabled=false});
}
function openTok(){var t=tok();$("ghm").textContent=t?"Token saved ✓ (…"+t.slice(-4)+")":"Abhi koi token save nahi hai.";$("ght").value="";$("ghr").style.display=t?"":"none";$("gh").style.display="block"}
function saveTok(){
  var t=$("ght").value.trim();if(!t){$("ghm").textContent="Pehle token paste karein.";return}
  if(!/^github_pat_/.test(t)&&!confirm("Ye fine-grained token (github_pat_…) nahi lagta. Purane classic token zyada khatarnak hote hain. Phir bhi save karein?"))return;
  $("ghm").textContent="Check ho raha hai…";
  fetch(API,{headers:H(t)}).then(function(r){
    if(r.status===401){$("ghm").textContent="Token galat ya expire hai.";return}
    if(r.status===404){$("ghm").textContent="Is token ko "+REPO+" repo ki access nahi hai.";return}
    if(!r.ok){$("ghm").textContent="GitHub error "+r.status;return}
    try{localStorage.setItem(KEY,t)}catch(e){$("ghm").textContent="Browser ne save nahi kiya.";return}
    $("ght").value="";$("ghm").textContent="✓ Token sahi hai aur save ho gaya (…"+t.slice(-4)+")";$("ghr").style.display="";
  }).catch(function(){$("ghm").textContent="Internet nahi hai."});
}
var f=$("mf");
f.insertAdjacentHTML("beforeend",'<button id="ipub">🌐 Website par publish karo</button><button class="g" id="itk">🔑 GitHub Token</button><div id="ipst" class="n"></div>');
document.body.insertAdjacentHTML("beforeend",'<div id="gh" style="display:none;position:fixed;inset:0;background:#fffaf1;z-index:60;overflow:auto"><div class="mh"><h2>🔑 GitHub Token</h2><button class="g" id="ghx">✕</button></div><div style="padding:16px;display:grid;gap:10px;max-width:480px"><p class="n">Fine-grained token paste karein (sirf YSMC repo, Contents: Read and write). Ye sirf is device ke browser mein save hota hai.</p><p class="n" style="color:#c0392b">⚠ Is token se repo ki files badli ja sakti hain. Sirf cafe ke counter device par rakhein.</p><input id="ght" type="password" autocomplete="off" placeholder="github_pat_…" style="font:inherit;padding:11px;border:1px solid #f3e5cd;border-radius:10px"><button id="ghs">Save</button><button class="g x" id="ghr" style="display:none">Token hatao</button><span id="ghm" class="n"></span></div></div>');
$("ipub").onclick=publish;$("itk").onclick=openTok;
$("ghx").onclick=function(){$("gh").style.display="none"};
$("ghs").onclick=saveTok;
$("ghr").onclick=function(){if(confirm("Is device se token hata dein?")){try{localStorage.removeItem(KEY)}catch(e){}openTok()}};
})();