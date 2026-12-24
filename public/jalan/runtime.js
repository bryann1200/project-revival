window.bootJalan=function(){
// one example trail; status and weather need live data
const mk=(n,where,level,km,about,notes)=>({n,where,level,km,about,notes,st:"Check NParks for closures",e:[]});
const T=[
mk("Southern Ridges","Mount Faber Park, near HarbourFront MRT","Easy to moderate","About 10 km","Linked parks and elevated walkways, including the Henderson Waves bridge.","Little shade in parts. Start early or late in the day."),
mk("MacRitchie TreeTop Walk","Windsor Nature Park","Moderate to hard","About 7 km","Forest hike to a 250 m suspension bridge above the canopy. Allow 3 to 4 hours.","Bridge closed Mondays except public holidays. Tue to Fri 9am to 5pm, weekends and holidays 8.30am to 5pm, last entry 4.45pm. Watch for monkeys."),
mk("Coney Island","West entrance, off Punggol Promenade Nature Walk","Easy, beginner friendly","About 2.5 km one way","Coastal park trail with boardwalks and beach areas.","Open 7am to 7pm. Bring water and insect repellent.")];
let data={saved:[],log:[],party:[],routes:{},stops:{}};
let view="Trails";
const $=id=>document.getElementById(id),esc=t=>String(t).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
const save=()=>{window.persistJalan?.();return true};
const card=h=>`<div class="card">${h}</div>`,empty=t=>`<p>${t}</p>`;
const photo=t=>t&&((t.media||[]).find(m=>!/^data:video|\.(mp4|mov|webm)$/.test(m))||data.log.filter(x=>x.n==t.n).flatMap(x=>x.pics)[0]);
const fits=t=>{const l=$("fl").value,k=+$("fk").value,g=+$("fg").value;return(!l||(t.level||"").startsWith(l))&&(!k||parseFloat(String(t.km).replace(/[^\d.]/g,""))<=k)&&(!g||(t.gain&&+t.gain<=g))};
const hz=t=>(data.haz||[]).filter(x=>x.n==t.n);
const pop=t=>data.log.filter(x=>x.n==t.n).length+data.party.filter(x=>x.n==t.n).length;
const trail=(t,i)=>`<button class="card open" data-a="detail" data-i="${i}" style="font:inherit;min-height:${190+60*Math.min(pop(t),3)}px;${pop(t)>=3?"grid-column:1/-1;":""}border-radius:24px;text-align:left;justify-content:flex-end;background:${photo(t)?`linear-gradient(#0002,#000b),url(${photo(t)}) center/cover`:"linear-gradient(150deg,#2f9e63,#14607a)"};color:#fff"><b style="font-size:22px">${esc(t.n)}</b><span>${[t.level,t.km,t.where].filter(Boolean).map(esc).filter(Boolean).join(" · ")}</span><span>🚧 ${t.st}</span>${window.wx?`<span>${wx(t)}</span>`:""}${hz(t).length?`<span>⚠️ ${hz(t).length} hazard reported</span>`:""}</button>`;
function sheet(i){const t=T[i],r=(data.all||[]).filter(x=>x.n==t.n),d=$("sheet");
 d.innerHTML=`<button class="btn" data-a="close">Close</button><h1>${esc(t.n)}</h1><p>${[t.level,t.km,t.gain&&t.gain+" m climb"].filter(Boolean).map(esc).join(" · ")}</p>${t.where?`<div>📍 ${esc(t.where)}</div><a style="color:var(--blue)" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.where+", Singapore")}">Open start point in Maps</a>`:""}<div class="media">${(t.media||[]).map(m=>m.match(/^data:video|\.(mp4|mov|webm)$/)?`<video src="${m}" controls playsinline></video>`:`<img src="${m}" alt="Trail photo">`).join("")}</div><p></p><div style="white-space:pre-line">${esc(t.about)}</div>${t.high?`<h2>Highlights</h2><div style="white-space:pre-line">${esc(t.high)}</div>`:""}${t.notes?`<h2>Take note</h2><div style="white-space:pre-line">${esc(t.notes)}</div>`:""}<h2>Trail status</h2><div>🚧 ${t.st}</div><h2>Essentials</h2><div>${(t.e||[]).join("<br>")}<br>Bring water, sunscreen, insect repellent and a poncho.</div><h2>Weather</h2><p>${window.wx&&wx(t)||"Live forecast unavailable here."} <a style="color:var(--blue)" target="_blank" rel="noopener" href="https://www.weather.gov.sg">Check NEA weather</a></p><button class="btn" data-a="offline" data-i="${i}">Save offline card</button><h2>Hazard reports</h2>${hz(t).map(x=>`<p>⚠️ ${esc(x.kind)}, ${x.date}. ${esc(x.note)} ${window.mine&&mine(x)?`<button class="btn" data-a="rmh" data-i="${i}" data-j="${x.id}">Remove</button>`:""}</p>`).join("")||"<p>No hazards reported.</p>"}<button class="btn" data-a="haz" data-i="${i}">Report hazard</button><h2>Reviews</h2>${r.map(x=>`<p>${"★".repeat(x.stars)} ${x.date}<br>${esc(x.text)} ${window.mine&&mine(x)?`<button class="btn" data-a="rmr" data-i="${i}" data-j="${x.id}">Delete</button>`:""}</p><div class="row pics">${x.pics.map(p=>`<img src="${p}" alt="Hike photo">`).join("")}</div>`).join("")||"<p>No reviews yet.</p>"}<div class="row" style="margin-top:20px"><button class="btn" data-a="invite" data-i="${i}">Create party invite</button><button class="btn" data-a="review" data-i="${i}">Review hike</button><button class="btn" data-a="save" data-i="${i}">${data.saved.includes(t.n)?"Saved ✓":"Save"}</button>${window.can&&can(t)?`<button class="btn" data-a="edit" data-i="${i}">Edit trail</button><button class="btn" data-a="del" data-i="${i}">Delete trail</button>`:""}</div>`;
 if(!d.open)d.showModal()}
function draw(){
 const L=data.log,km=L.reduce((a,x)=>a+x.km,0),k=$("q").value.toLowerCase();
 const I={Home:"M3 11l9-8 9 8M5 10v10h14V10",Trails:"M3 20l6-12 4 7 3-4 5 9z","My hikes":"M6 3h12v18l-6-4-6 4z","Hike log":"M6 3h12v18H6zM9 8h6M9 12h6",Party:"M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-7 12-7 12 0M17 8v6M14 11h6",Badges:"M12 15a6 6 0 100-12 6 6 0 000 12zM9 14l-2 7 5-3 5 3-2-7"};
 $("nav").innerHTML=Object.keys(I).map(v=>`<button data-v="${v}" aria-pressed="${view==v}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[v]}"/></svg>${v}</button>`).join("");
 $("h").textContent=view;
 $("s").textContent=`${L.length} hikes logged, ${+km.toFixed(1)} km`;
 let h="";
 if(view=="Trails"||view=="My hikes")h=(view=="Trails"?`<button class="btn" data-a="add" style="grid-column:1/-1;justify-self:start">＋ Add trail</button>`:"")+([...T].sort((a,b)=>pop(b)-pop(a)).map(t=>{const i=T.indexOf(t);return t.n.toLowerCase().includes(k)&&fits(t)&&(view=="Trails"||data.saved.includes(t.n))?trail(t,i):""}).join("")||empty("No trails here yet."));
 if(view=="Hike log")h=L.filter(x=>x.n.toLowerCase().includes(k)).map(x=>card(`<div><b>${esc(x.n)}</b><small>${x.date}, ${x.km} km, ${"★".repeat(x.stars)}</small></div><div>${esc(x.text)}</div><div class="row pics">${x.pics.map(p=>`<img src="${p}" alt="Hike photo">`).join("")}</div>`)).join("")||empty("Review a hike with a photo and it appears here.");
 if(view=="Party")h=data.party.map((x,j)=>plan(x,`<button data-a="see" data-i="${j}">Get share card</button><button data-a="rmp" data-i="${j}">Delete</button>`)).join("")||empty("Open a trail to create an invite.");
 if(view=="Badges")h=[["🥾","First steps","Log 1 hike",L.length,1],["📸","Trail photographer","Share 5 photos",L.reduce((a,x)=>a+x.pics.length,0),5],["📏","10 km club","Hike 10 km",km,10],["🎉","Party starter","Plan 1 group hike",data.party.length,1]].map(([i,n,d,v,g])=>card(`<div style="font-size:40px;${v>=g?"":"filter:grayscale(1);opacity:.4"}">${i}</div><div><b>${n}</b><small>${d}: ${v>=g?"earned":+v.toFixed(1)+" of "+g}</small></div>`)).join("");
 $("g").innerHTML=h;
}
const shrink=f=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const r=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*r;c.height=im.height*r;c.getContext("2d").drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.7))};im.onerror=()=>{URL.revokeObjectURL(im.src);no(new Error("Couldn’t read photo"))};im.addEventListener("load",()=>URL.revokeObjectURL(im.src),{once:true});im.src=URL.createObjectURL(f)});
function open(kind,t){
 const d=$("d"),review=kind=="review";
 d.innerHTML=`<form><b>${review?"Review":"Invite friends to"} ${esc(t.n)}</b>${review?`<label>Rating<select name="stars"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label><label>Distance (km)<input name="km" type="number" min="0.1" step="0.1" required></label><label>How was it?<textarea name="text" rows="3" required></textarea></label><label>Photos (up to 3)<input name="pics" type="file" accept="image/*" multiple required></label>`:`<label>When<input name="when" type="datetime-local" required></label><label>Where to meet<input name="where" maxlength="80" placeholder="e.g. HarbourFront MRT" required></label>`}<p id="err" role="alert"></p><div class="row"><button class="btn">${review?"Share review":"Create invite"}</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;
  if(review){try{const pics=await Promise.all([...f.pics.files].slice(0,3).map(shrink));data.log.unshift({n:t.n,date:new Date().toLocaleDateString("en-SG"),stars:+f.stars.value,km:+f.km.value,text:f.text.value,pics});if(!save()){data.log.shift();$("err").textContent="Couldn’t save. Try fewer photos.";return}view="Hike log";$("sheet").close()}catch(x){$("err").textContent="Couldn’t read that photo.";return}}
  else{data.party.unshift({i:T.indexOf(t),n:t.n,when:f.when.value,where:f.where.value});save();view="Party";d.close();$("sheet").close();draw();showCard(data.party[0]);return}
  d.close();draw()};
 d.showModal();
}
const nice=w=>new Date(w).toLocaleString("en-SG",{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
const plan=(x,btns)=>`<div class="card" style="background:${photo(T.find(t=>t.n==x.n))?`linear-gradient(#0002,#000b),url(${photo(T.find(t=>t.n==x.n))}) center/cover`:"linear-gradient(150deg,#2f9e63,#14607a)"};color:#fff;min-height:190px"><div>🥾 Hike with me</div><div><b style="font-size:24px">${esc(x.n)}</b><div>📍 ${esc(x.where||"To be confirmed")}</div><div>🗓 ${esc(nice(x.when))}</div></div><div class="row">${btns}</div></div>`;
async function showCard(x){const c=document.createElement("canvas"),g=c.getContext("2d");c.width=1080;c.height=1350;
 const bg=g.createLinearGradient(0,0,1080,1350);bg.addColorStop(0,"#2f9e63");bg.addColorStop(1,"#14607a");g.fillStyle=bg;g.fillRect(0,0,1080,1350);g.fillStyle="#fff";
 let y=170;const line=(text,size,gap)=>{g.font=`${size>50?"bold ":""}${size}px -apple-system,sans-serif`;let row="";for(const ch of text){if(g.measureText(row+ch).width>900){const k=row.lastIndexOf(" ");g.fillText(k>0?row.slice(0,k):row,90,y);row=k>0?row.slice(k+1):"";y+=size*1.2}row+=ch}g.fillText(row,90,y);y+=gap};
 const t=T.find(t=>t.n==x.n)||T[0],src=photo(t);
 if(src){const im=new Image();im.crossOrigin="anonymous";im.src=src;try{await im.decode();const k=Math.max(1080/im.width,1350/im.height);g.drawImage(im,(1080-im.width*k)/2,(1350-im.height*k)/2,im.width*k,im.height*k);g.fillStyle="#0008";g.fillRect(0,0,1080,1350);g.fillStyle="#fff"}catch(e){}}
 line("🥾 Hike with me",48,160);line(x.n,88,150);line("📍 "+(x.where||"To be confirmed"),48,100);line("🗓 "+nice(x.when),48,100);line("📏 "+t.km,48,160);line("Bring water, sunscreen and a poncho.",40,80);line("Are you in? Reply to me!",64,0);
 const d=$("d");d.innerHTML=`<img src="${c.toDataURL("image/png")}" alt="Invite: ${esc(x.n)}, ${esc(x.where||"")}, ${esc(nice(x.when))}" style="width:100%;border-radius:20px"><p>Press and hold the card to save or share it.</p><form method="dialog"><button class="btn">Done</button></form>`;d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.v){view=b.dataset.v;draw()}
 const a=b.dataset.a;if(!a)return;const t=T[b.dataset.i];
 if(a=="detail"){sheet(b.dataset.i);return}
 if(["add","del","edit","haz","rmr","rmp","rmh","offline"].includes(a))return;
 if(a=="close"){$("sheet").close();return}
 if(a=="see"){showCard(data.party[b.dataset.i]);return}
 if(a=="save"){const i=data.saved.indexOf(t.n);i<0?data.saved.push(t.n):data.saved.splice(i,1);save();draw();if($("sheet").open)sheet(b.dataset.i)}else open(a,t)});
$("q").oninput=draw;draw();

// liquid selector that flows with your finger
const nav=$("nav"),pill=document.createElement("i"),base=draw;
pill.className="pill";pill.setAttribute("aria-hidden","true");
let held=null,dragging=false;
function flow(b){if(!b)return;
 const moved=pill.dataset.at!=b.dataset.v;pill.dataset.at=b.dataset.v;
 Object.assign(pill.style,{left:b.offsetLeft+"px",top:b.offsetTop+"px",width:b.offsetWidth+"px",height:b.offsetHeight+"px"});
 if(dragging&&!matchMedia("(prefers-reduced-motion:reduce)").matches)pill.animate([{transform:"scale(1)"},{transform:"scale(.92,1.25)"},{transform:"scale(1.04,.94)"},{transform:"scale(1)"}],450)}
const current=()=>nav.querySelector('[aria-pressed="true"]');
draw=()=>{base();nav.append(pill);pill.offsetWidth;flow(current())};
$("q").oninput=draw;
const under=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest("nav button");if(b){held=b;flow(b)}};
nav.onpointerdown=e=>{dragging=true;held=null;nav.setPointerCapture(e.pointerId);under(e)};
nav.onpointermove=e=>{if(!dragging&&e.pointerType!="mouse")return;
 if(dragging){const r=nav.getBoundingClientRect();if(e.clientX>r.right-36)nav.scrollLeft+=8;if(e.clientX<r.left+36)nav.scrollLeft-=8}
 under(e)};
nav.onpointerup=()=>{dragging=false;if(held){view=held.dataset.v;draw()}};
nav.onpointercancel=nav.onpointerleave=()=>{if(dragging&&nav.matches(":active"))return;dragging=false;flow(current())};
addEventListener("resize",()=>flow(current()));
draw();

// trails added on this device (IndexedDB holds photos and videos)
let db=null;
const req={}; /* Cloud storage replaces the old local trail store. */
req.onupgradeneeded=()=>req.result.createObjectStore("trails",{keyPath:"id"});
req.onsuccess=()=>{db=req.result;const q=db.transaction("trails").objectStore("trails").getAll();q.onsuccess=()=>{draw()}};
const read=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
function addForm(old){const d=$("d"),area=(n,l,r="")=>`<label>${l}<textarea name="${n}" rows="3" ${r}></textarea></label>`;
 d.innerHTML=`<form><b>Add a trail</b><label>Trail name<input name="n" maxlength="60" required></label><label>Location<input name="where" maxlength="80" placeholder="Where it starts" required></label><label>Difficulty<select name="level" required><option value="">Choose one</option><option>Easy, beginner friendly</option><option>Moderate, some experience</option><option>Hard, experienced hikers</option></select></label><label>Distance in km (recommended)<input name="km" type="number" min="0.1" step="0.1"></label><label>Elevation gain in m (optional)<input name="gain" type="number" min="0"></label>${area("about","About the trail","required")}${area("high","Highlights (views, wildlife and more)")}${area("notes","Essential things to note")}<label>Photos and videos (up to 4, videos under 15 MB)<input name="media" type="file" accept="image/*,video/*" multiple></label><p id="err" role="alert"></p><div class="row"><button class="btn">Add trail</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,fail=m=>$("err").textContent=m;
  const n=f.n.value.trim();if(!n)return fail("Give the trail a name.");
  if(!old&&T.some(t=>t.n.toLowerCase()==n.toLowerCase()))return fail("A trail with that name already exists.");
  const files=[...f.media.files].slice(0,4);if(files.some(x=>x.type.startsWith("video")&&x.size>15e6))return fail("That video is over 15 MB. Try a shorter clip.");
  if(!db)return fail("This browser can’t save trails right now.");
  try{const media=await Promise.all(files.map(x=>x.type.startsWith("video")?read(x):shrink(x)));
   const t={id:old?old.id:Date.now(),n,where:f.where.value,level:f.level.value,km:f.km.value?f.km.value+" km":"",gain:f.gain.value,about:f.about.value,high:f.high.value,notes:f.notes.value,st:"Status not checked",e:[],media:old&&!media.length?old.media:media};
   const tx=db.transaction("trails","readwrite");tx.objectStore("trails").put(t);
   tx.oncomplete=()=>{old?T.splice(T.indexOf(old),1,t):T.push(t);d.close();$("sheet").close();draw()};tx.onerror=tx.onabort=()=>fail("Couldn’t save. Try fewer or smaller files.")}
  catch(x){fail("Couldn’t read one of those files.")}};
 if(old){const f=d.querySelector("form").elements;for(const k of["n","where","level","gain","about","high","notes"])f[k].value=old[k]||"";f.km.value=parseFloat(old.km)||"";f.n.readOnly=true}
 d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest("button"),a=b&&b.dataset.a;
 if(a=="add")addForm();
 if(a=="del"){if(b.textContent!="Tap again to delete"){b.textContent="Tap again to delete";return}
  const t=T[b.dataset.i];db.transaction("trails","readwrite").objectStore("trails").delete(t.id);T.splice(b.dataset.i,1);$("sheet").close();draw()}});

function hazard(i){const d=$("d");d.innerHTML=`<form><b>Report a hazard</b><label>Type<select name="kind"><option>Closure</option><option>Fallen tree</option><option>Monkeys or wildlife</option><option>Slippery or flooded</option><option>Other</option></select></label><label>Details<input name="note" maxlength="120" required></label><div class="row"><button class="btn">Report</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=e=>{e.preventDefault();const f=e.target.elements;(data.haz??=[]).unshift({n:T[i].n,kind:f.kind.value,note:f.note.value,date:new Date().toLocaleDateString("en-SG")});save();d.close();draw();sheet(i)};d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest("button"),a=b&&b.dataset.a;if(!a)return;const i=b.dataset.i;
 if(a=="edit")addForm(T[i]);
 if(a=="haz")hazard(i);
 const list={rmr:data.log,rmh:data.haz,rmp:data.party}[a];
 if(list){if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Tap again";return}list.splice(a=="rmp"?i:b.dataset.j,1);save();draw();if($("sheet").open)sheet(i)}});
for(const id of["fl","fk","fg"])$(id).onchange=()=>draw();

(()=>{const f=$("f"),box=document.createElement("details"),sum=document.createElement("summary"),panel=document.createElement("div"),clear=document.createElement("button"),sels=[...f.querySelectorAll("select")];
panel.className="panel";clear.type="button";clear.className="btn";clear.textContent="Clear filters";
panel.append(...sels,clear);box.append(sum,panel);f.append(box);
const label=()=>{const n=sels.filter(s=>s.value).length;sum.textContent=`Filter${n?" ("+n+")":""} ▾`};
sels.forEach(s=>s.addEventListener("change",label));
clear.onclick=()=>{sels.forEach(s=>s.value="");label();draw()};
document.addEventListener("pointerdown",e=>{if(!box.contains(e.target))box.open=false});
const d0=draw;draw=()=>{d0();const show=view=="Trails"||view=="My hikes";f.style.display=show?"":"none";if(!show)box.open=false};
$("q").oninput=draw;label();draw()})();

// NEA 2-hour forecast: works once the app is hosted where it may call data.gov.sg
let forecast={};
const AREA={"Southern Ridges":"Bukit Merah","MacRitchie TreeTop Walk":"Central Water Catchment","Coney Island":"Punggol"};
function wx(t){const f=forecast[AREA[t.n]];return f?`⛅ Next 2 hours: ${esc(f)}`:""}
fetch("https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast").then(r=>r.json()).then(j=>{for(const x of j.data.items[0].forecasts)forecast[x.area]=x.forecast;draw()}).catch(()=>{});
// offline card: a picture of the trail essentials to keep in Photos
function offlineCard(t){const c=document.createElement("canvas"),g=c.getContext("2d");c.width=1080;c.height=1600;g.fillStyle="#14462f";g.fillRect(0,0,1080,1600);g.fillStyle="#fff";let y=120;
 const put=(text,size=40)=>{g.font=`${size>40?"bold ":""}${size}px -apple-system,sans-serif`;let row="";for(const word of String(text).split(/\s+/)){const next=row?row+" "+word:word;if(row&&g.measureText(next).width>920){g.fillText(row,80,y);y+=size*1.3;row=word}else row=next}g.fillText(row,80,y);y+=size*2.2};
 put(t.n,68);put("📍 "+(t.where||"Location not given"));put([t.level,t.km,t.gain&&t.gain+" m climb"].filter(Boolean).join(" · "));put(t.about||"");if(t.notes)put("Take note: "+t.notes);put("Bring water, sunscreen, repellent and a poncho.");put("Emergency: 995",56);
 const d=$("d");d.innerHTML=`<img src="${c.toDataURL("image/png")}" alt="Offline card for ${esc(t.n)}" style="width:100%;border-radius:20px"><p>Press and hold to save it to your photos.</p><form method="dialog"><button class="btn">Done</button></form>`;d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest('button[data-a="offline"]');if(b)offlineCard(T[b.dataset.i])});

// run the bounce from script so it replays on every tap
(()=>{const box=document.querySelector("#f details");if(!box)return;const panel=box.querySelector(".panel"),sum=box.querySelector("summary");panel.style.animation="none";
const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
sum.addEventListener("click",()=>{if(!still())sum.animate([{transform:"scale(1)"},{transform:"scale(.96)"},{transform:"scale(1.04)"},{transform:"scale(1)"}],{duration:380,easing:"ease-out"})});
box.addEventListener("toggle",()=>{if(box.open&&!still())panel.animate([{opacity:0,transform:"translateY(-8px) scale(.9)"},{opacity:1,transform:"translateY(2px) scale(1.025)",offset:.6},{transform:"none"}],{duration:420,easing:"cubic-bezier(.25,.8,.25,1)"})})})();

// exact routes drawn from a GPX file, kept on this device
(()=>{const routes=()=>data.routes||{};
function km(p){let d=0;for(let i=1;i<p.length;i++){const r=Math.PI/180,[a,b]=p[i-1],[c,e]=p[i],h=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((e-b)*r/2)**2;d+=12742*Math.asin(Math.sqrt(h))}return d}
function svg(p){const k=Math.cos(p[0][0]*Math.PI/180),q=p.map(([a,b])=>[b*k,-a]),xs=q.map(v=>v[0]),ys=q.map(v=>v[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,s=360/(Math.max(w,h)||1),pt=q.map(([a,b])=>[(a-x)*s+(400-w*s)/2,(b-y)*s+(400-h*s)/2]),dot=(v,c)=>`<circle cx="${v[0]}" cy="${v[1]}" r="8" fill="${c}" stroke="#fff" stroke-width="3"/>`;
 return `<svg viewBox="0 0 400 400" role="img" aria-label="Trail route, north at top" style="width:100%;max-height:55vh;background:var(--bg);border-radius:20px"><polyline points="${pt.join(" ")}" fill="none" stroke="var(--blue)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>${dot(pt[0],"#1f9d55")}${dot(pt[pt.length-1],"#e5484d")}<text x="370" y="28" fill="var(--ink)" font-size="16">N↑</text></svg>`}
const base=sheet;
sheet=i=>{base(i);const t=T[i],p=routes()[t.n],box=document.createElement("div");
 box.innerHTML=`<h2>Route map</h2>${p?svg(p)+`<p>${km(p).toFixed(1)} km along this file. Green is the start, red is the end.</p>`:"<p>No route added yet.</p>"}<label class="btn" style="display:inline-block">${p?"Replace":"Add"} GPX route<input type="file" accept=".gpx" hidden></label><p role="alert"></p>`;
 const d=$("sheet");d.insertBefore(box,d.querySelector("h2"));
 box.querySelector("input").onchange=async e=>{const msg=box.querySelector('[role="alert"]');try{if(!window.jalanUser){window.jalanAuth();return}const x=new DOMParser().parseFromString(await e.target.files[0].text(),"text/xml");let pts=[...x.querySelectorAll("trkpt,rtept")].map(n=>[+n.getAttribute("lat"),+n.getAttribute("lon")]).filter(v=>Number.isFinite(v[0])&&Number.isFinite(v[1])&&Math.abs(v[0])<=90&&Math.abs(v[1])<=180);if(pts.length<2)throw 0;
  const step=Math.ceil(pts.length/1500);pts=pts.filter((v,j)=>j%step==0||j==pts.length-1);data.routes[t.n]=pts;save();sheet(i)}catch(z){msg.textContent="Couldn’t read or save a route from that file."}}}})();

// Google map of the start point, where the host allows embeds (not inside claude.ai)
(()=>{if(/claude|anthropic/.test(location.hostname)||!location.hostname)return;const base=sheet;sheet=i=>{base(i);const t=T[i],f=document.createElement("iframe");f.title="Google map of the start point";f.loading="lazy";f.src="https://www.google.com/maps?output=embed&q="+encodeURIComponent(t.where+", Singapore");f.style.cssText="width:100%;aspect-ratio:4/3;border:0;border-radius:20px;margin-top:12px";const d=$("sheet");d.insertBefore(f,d.querySelector(":scope>h2"))}})();

// checkpoint route: no map files needed
(()=>{const mine=()=>data.stops||{};
const START={"Southern Ridges":["Mount Faber Park","Henderson Waves","Telok Blangah Hill Park","HortPark","Kent Ridge Park"],"MacRitchie TreeTop Walk":["Windsor Nature Park","MacRitchie TreeTop Walk","Windsor Nature Park"],"Coney Island":["Coney Island Park West Entrance","Coney Island Park East Entrance"]};
const base=sheet;
sheet=i=>{base(i);const t=T[i],s=mine()[t.n]||START[t.n]||[],box=document.createElement("div"),q=x=>encodeURIComponent(x+", Singapore");
 const link=s.length>1&&`https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${q(s[0])}&destination=${q(s[s.length-1])}&waypoints=${s.slice(1,-1).map(q).join("%7C")}`;
 box.innerHTML=`<h2>Checkpoints</h2>${s.map((x,j)=>`<div style="display:flex;gap:12px;align-items:stretch"><div style="display:flex;flex-direction:column;align-items:center"><span style="width:14px;height:14px;border-radius:50%;background:var(--blue);margin-top:4px;flex:none"></span>${j<s.length-1?'<span style="width:3px;flex:1;background:var(--blue);opacity:.35"></span>':""}</div><div style="padding-bottom:18px">${esc(x)}</div></div>`).join("")||"<p>No checkpoints yet.</p>"}${link?`<p><a class="btn" style="display:inline-block;text-decoration:none" target="_blank" rel="noopener" href="${link}">Walk it in Google Maps</a></p>`:""}<details><summary style="cursor:pointer;color:var(--blue)">Edit checkpoints</summary><textarea rows="5" aria-label="Checkpoints, one per line" placeholder="One place per line, from start to end" style="width:100%">${esc(s.join("\n"))}</textarea><button class="btn">Save checkpoints</button></details>`;
 const d=$("sheet");d.insertBefore(box,d.querySelector(":scope>h2"));
 box.querySelector("button").onclick=()=>{if(!window.jalanUser){window.jalanAuth();return}data.stops[t.n]=box.querySelector("textarea").value.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,10);save();sheet(i)}}})();

(()=>{
const F="https://commons.wikimedia.org/wiki/",pics=[
["Southern Ridges","HendersonWaves-Singapore-externalview-20090220.jpg","Henderson Waves by Kok Leng Yeo, CC BY 2.0"],
["MacRitchie TreeTop Walk","Treetop_Walk_in_MacRitchie_Nature_Trail,_Singapore.jpg","TreeTop Walk by Drew Tarvin, CC BY 2.0"],
["Coney Island","Entrance_to_Pulau_Serangoon_from_Punggol_Promenade_Nature_Walk.jpg","Coney Island entrance by Jianhui67"]];
for(const [n,f] of pics){const t=T.find(t=>t.n==n);if(t)t.media=[F+"Special:FilePath/"+f+"?width=1200"]}
document.getElementById("jalan-intro")?.remove();const home=document.createElement("section");home.id="home";
home.innerHTML=`<div class="hero"><div><h1>Find your next trail in Singapore.</h1><p>Discover hikes, keep a photo log and bring your friends along.</p><button class="btn" data-go="Trails">Explore trails</button></div></div>
<h2>Start with these</h2><div class="tri">${pics.map(([n])=>{const t=T.find(t=>t.n==n);return `<button class="feat" data-go="${n}"><img src="${t.media[0]}" alt="${n}" loading="lazy"><b>${n}</b><br><small>${t.level} · ${t.km}</small></button>`}).join("")}</div>
<h2>How it works</h2><div class="tri"><div class="step"><b>1. Pick a trail</b><p>Filter by difficulty, distance and climb.</p></div><div class="step"><b>2. Invite friends</b><p>Send a share card on any chat app.</p></div><div class="step"><b>3. Log your hike</b><p>Review it with photos and earn badges.</p></div></div>
<footer>Photos via Wikimedia Commons: ${pics.map(([,f,c])=>`<a href="${F}File:${f}" target="_blank" rel="noopener">${c}</a>`).join(" · ")}</footer>`;
document.querySelector("main").prepend(home);
const names=["Home","Trails","My hikes","Hike log","Party","Badges"],slug=v=>v=="Home"?"index":v.toLowerCase().replace(" ","-"),from=()=>names.find(v=>slug(v)==(location.pathname.split("/").pop().replace(".html","")||"index"))||"Home";
const d0=draw;
draw=()=>{d0();const h=view=="Home";
 home.style.display=h?"block":"none";for(const id of["q","h","s","g"])$(id).style.display=h?"none":"";if(h)$("f").style.display="none";
 if(!location.hash.includes("access_token")&&from()!=view)history.pushState(null,"",view=="Home"?"/":"/"+slug(view));
 document.title=h?"Jalan: hike Singapore":view+" · Jalan"};
$("q").oninput=draw;
addEventListener("popstate",()=>{view=from();draw()});
home.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b)return;const i=T.findIndex(t=>t.n==b.dataset.go);if(i>=0)sheet(i);else{view=b.dataset.go;draw();scrollTo(0,0)}});
view=from();draw();
})();

(()=>{const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let last=view;const d0=draw;
draw=()=>{d0();
 if(view!=last){last=view;if(!still())document.querySelector("main").animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.32,.72,0,1)"})}};
$("q").oninput=draw;draw();
// sheets slide away instead of vanishing
window.addEventListener("click",e=>{const b=e.target.closest('[data-a="close"]');if(!b||still())return;e.stopImmediatePropagation();const s=$("sheet");s.classList.add("bye");setTimeout(()=>{s.close();s.classList.remove("bye")},280)},true);
})();

(()=>{let last="";const d0=draw;
draw=()=>{d0();if(view=="Party"||view=="Badges")$("q").style.display="none";
 if(view!=last){last=view;const n=$("nav"),c=n.querySelector('[aria-pressed="true"]');if(c)n.scrollLeft=c.offsetLeft-(n.clientWidth-c.offsetWidth)/2;scrollTo(0,0)}};
$("q").oninput=draw;draw();
addEventListener("popstate",()=>{for(const id of["sheet","d"])if($(id).open)$(id).close()});
})();

(()=>{
const sb=window.JalanCloud;
let user=null,isAdmin=false;const admin=()=>!!isAdmin;
let urls={};const url=p=>urls[p]||"";
const ok=r=>{if(r.error)throw r.error;return r.data};
const d=$("d"),done=`<form method="dialog"><div class="row"><button class="btn">Done</button></div></form>`;
function say(t){d.innerHTML=`<p>${esc(t)}</p>`+done;if(!d.open)d.showModal()}
window.can=t=>!!(t.id&&user&&(t.owner==user.id||admin()));
window.mine=x=>!!(user&&(x.owner==user.id||admin()));
let pending=[];
async function readRows(name){const rows=[];let offset=0;for(;;){const page=ok(await sb.from(name).select("*").order("created_at",{ascending:false}).order("id").range(offset,offset+99));if(!page.length)return rows;rows.push(...page);offset+=page.length}}
async function load(){
 try{
 if(user){const role=await sb.rpc("has_role",{_user_id:user.id,_role:"admin"});isAdmin=!!role.data;const state=ok(await sb.from("hiker_state").select("*").eq("owner",user.id).maybeSingle());Object.assign(data,{saved:state?.saved||[],party:state?.party||[],routes:state?.routes||{},stops:state?.stops||{}})}else{isAdmin=false;Object.assign(data,{saved:[],party:[],routes:{},stops:{}})}const [tr,re,hz]=await Promise.all(["trails","reviews","hazards"].map(readRows));
  const paths=[...new Set([...tr,...re].flatMap(r=>r.media||[]))];urls={};for(let i=0;i<paths.length;i+=100){const signed=ok(await sb.storage.from("media").createSignedUrls(paths.slice(i,i+100),3600));for(const x of signed)if(x.signedUrl)urls[x.path]=x.signedUrl;}
  for(let i=T.length-1;i>=0;i--)if(T[i].id)T.splice(i,1);
  const all=tr.map(r=>({...r.data,id:r.id,n:r.name,owner:r.owner,status:r.status,paths:r.media||[],media:(r.media||[]).map(url),st:r.status=="pending"?"Waiting for approval":"Check NParks for closures",e:[]}));
  pending=admin()?all.filter(t=>t.status=="pending"):[];
  T.push(...all.filter(t=>t.status=="approved"||(user&&t.owner==user.id&&!admin())));
  data.all=re.map(r=>({id:r.id,owner:r.owner,n:r.trail,date:new Date(r.created_at).toLocaleDateString("en-SG"),stars:r.stars,km:+r.km,text:r.body,paths:r.media||[],pics:(r.media||[]).map(url)}));
  data.log=data.all.filter(x=>user&&x.owner==user.id);
  data.haz=hz.map(h=>({id:h.id,owner:h.owner,n:h.trail,kind:h.kind,note:h.note,date:new Date(h.created_at).toLocaleDateString("en-SG")}));
  $("rev").hidden=!admin();$("rev").textContent=`Review queue (${pending.length})`;draw();
 }catch(e){say("Couldn’t load shared trails. "+e.message)}}
async function upload(files){const out=[];try{
 for(const f of files){const vid=f.type.startsWith("video"),body=vid?f:await (await fetch(await shrink(f))).blob();
  const ext=vid?(f.type=="video/quicktime"?"mov":f.type=="video/webm"?"webm":"mp4"):"jpg",p=`${user.id}/${crypto.randomUUID()}.${ext}`;
  ok(await sb.storage.from("media").upload(p,body,{contentType:vid?f.type:"image/jpeg"}));out.push(p)}
 return out}catch(e){if(out.length)await sb.storage.from("media").remove(out);throw e}}
const unfile=async p=>{if(p.length)ok(await sb.storage.from("media").remove(p))};
function auth(){d.innerHTML=`<form><b>Sign in</b><p>Browsing is free. Sign in to add trails, review hikes and report hazards.</p><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Password<input name="pw" type="password" minlength="8" required autocomplete="current-password"></label><p id="err" role="alert"></p><div class="row"><button class="btn" value="in">Sign in</button><button class="btn" value="up">Create account</button><button class="btn" type="button" id="reset-password">Existing account / Reset password</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,c={email:f.email.value,password:f.pw.value};
  const r=e.submitter&&e.submitter.value=="up"?await sb.auth.signUp({...c,options:{emailRedirectTo:location.origin+location.pathname}}):await sb.auth.signInWithPassword(c);
  if(r.error)$("err").textContent=r.error.message;else if(!r.data.session)say("Check your email and tap the confirmation link, then sign in.");else d.close()};
 d.querySelector("#reset-password").onclick=async()=>{const email=d.querySelector('[name="email"]').value.trim();if(!email){$("err").textContent="Enter your email first.";return}const r=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+"/"});if(r.error)$("err").textContent=r.error.message;else say("If an account exists, an email will let you verify your address and choose a new password.")};
 if(!d.open)d.showModal()}
window.jalanAuth=auth;
$("acct").onclick=()=>user?sb.auth.signOut():auth();
function hook(submit){const form=d.querySelector("form");form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector("button");btn.disabled=true;
 try{await submit(form.elements);d.close();await load()}catch(x){$("err")?$("err").textContent=x.message:say(x.message);btn.disabled=false}}}
const add0=addForm;addForm=old=>{add0(old);hook(async f=>{
 const n=f.n.value.trim(),files=[...f.media.files].slice(0,4);
 if(!n)throw Error("Give the trail a name.");if(!old&&T.some(t=>t.n.toLowerCase()==n.toLowerCase()))throw Error("A trail with that name already exists.");
 if(files.some(x=>x.type.startsWith("video")&&x.size>15e6))throw Error("That video is over 15 MB.");
 const paths=files.length?await upload(files):null;
 const row={name:n,data:{where:f.where.value,level:f.level.value,km:f.km.value?f.km.value+" km":"",gain:f.gain.value,about:f.about.value,high:f.high.value,notes:f.notes.value},status:admin()?"approved":"pending",...(paths?{media:paths}:{})};
 const r=old?await sb.from("trails").update(row).eq("id",old.id):await sb.from("trails").insert({...row,media:paths||[]});
 if(r.error){await unfile(paths||[]);throw r.error}
 if(old&&paths)await unfile(old.paths||[]);
 $("sheet").close();if(!admin())setTimeout(()=>say("Sent for approval. It appears for everyone once approved."),300)})};
const open0=open;open=(kind,t)=>{open0(kind,t);if(kind!="review")return;hook(async f=>{
 const paths=await upload([...f.pics.files].slice(0,3));
 const r=await sb.from("reviews").insert({trail:t.n,stars:+f.stars.value,km:+f.km.value,body:f.text.value,media:paths});
 if(r.error){await unfile(paths);throw r.error}view="Hike log";$("sheet").close()})};
const haz0=hazard;hazard=i=>{haz0(i);hook(async f=>{ok(await sb.from("hazards").insert({trail:T[i].n,kind:f.kind.value,note:f.note.value}));$("sheet").close()})};
async function removeTrail(t){
 const rs=data.all.filter(x=>x.n==t.n);
 ok(await sb.rpc("delete_trail",{trail_id:t.id}));
 await unfile([...(t.paths||[]),...rs.filter(x=>admin()||x.owner==user.id).flatMap(x=>x.paths||[])])}
function queue(){d.innerHTML=`<b>Review queue</b>${pending.map((t,i)=>`<div style="margin:16px 0"><h3>${esc(t.n)}</h3><p>${esc([t.where,t.level,t.km,t.gain&&t.gain+" m"].filter(Boolean).join(" · "))}</p><p>${esc(t.about)}<br>${esc(t.high||"")}<br>${esc(t.notes||"")}</p><div class="media">${t.media.map(m=>/\.(mp4|mov|webm)$/.test(m)?`<video src="${m}" controls playsinline></video>`:`<img src="${m}" alt="Submitted photo">`).join("")}</div><div class="row"><button class="btn" data-q="ok" data-j="${i}">Approve</button><button class="btn" data-q="no" data-j="${i}">Reject and delete</button></div></div>`).join("")||"<p>Nothing waiting.</p>"}<p id="err" role="alert"></p>`+done;if(!d.open)d.showModal()}
$("rev").onclick=async()=>{await load();queue()};
d.addEventListener("click",async e=>{const b=e.target.closest("[data-q]");if(!b)return;b.disabled=true;const t=pending[b.dataset.j];
 try{if(b.dataset.q=="ok")ok(await sb.from("trails").update({status:"approved"}).eq("id",t.id));else await removeTrail(t);await load();queue()}catch(x){$("err").textContent=x.message}});
// shared actions take over from the on-device ones
window.addEventListener("click",async e=>{const b=e.target.closest("button[data-a]");if(!b)return;const a=b.dataset.a;
 if(!user&&["add","review","haz","edit","save","invite"].includes(a)){e.stopImmediatePropagation();auth();return}
 if(!["del","rmr","rmh"].includes(a))return;e.stopImmediatePropagation();
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Tap again";return}
 const i=b.dataset.i;
 try{if(a=="del"){await removeTrail(T[i]);$("sheet").close()}
  else if(a=="rmr"){const x=data.all.find(x=>x.id==b.dataset.j);ok(await sb.from("reviews").delete().eq("id",x.id));await unfile(x.paths||[])}
  else ok(await sb.from("hazards").delete().eq("id",b.dataset.j));
  await load();if(a!="del")sheet(i)}catch(x){say(x.message)}},true);
window.persistJalan=()=>{if(!user)return;const snapshot={owner:user.id,saved:[...data.saved],party:structuredClone(data.party),routes:structuredClone(data.routes),stops:structuredClone(data.stops),updated_at:new Date().toISOString()};pendingSave=pendingSave.then(async()=>{const r=await sb.from("hiker_state").upsert(snapshot);if(r.error){say("Couldn’t save your changes. Please try again.");await load()}}).catch(()=>say("Couldn’t save your changes. Please try again."))};let pendingSave=Promise.resolve();
window.reloadJalan=load;
sb.auth.onAuthStateChange((ev,s)=>{user=s&&s.user;window.jalanUser=user;if(ev=="PASSWORD_RECOVERY")setTimeout(passwordSetup,0);$("acct").textContent=user?"Sign out":"Sign in";setTimeout(load,0)});
function passwordSetup(){d.innerHTML=`<form><b>Choose a new password</b><label>New password<input name="pw" type="password" autocomplete="new-password" minlength="8" required></label><p id="err" role="alert"></p><button class="btn">Save password</button></form>`;d.querySelector("form").onsubmit=async e=>{e.preventDefault();const r=await sb.auth.updateUser({password:e.target.elements.pw.value});if(r.error)$("err").textContent=r.error.message;else say("Your password is ready. You’re signed in.")};if(!d.open)d.showModal()}
})();

// The original document owns its navigation; use full route transitions so
// TanStack and the legacy imperative DOM never share a partially replaced tree.
window.addEventListener("click", e => {
  const button=e.target.closest("[data-v],[data-go]");
  if(!button)return;
  const name=button.dataset.v||button.dataset.go;
  if(!["Home","Trails","My hikes","Hike log","Party","Badges"].includes(name))return;
  e.stopImmediatePropagation();
  const path=name=="Home"?"/":"/"+name.toLowerCase().replace(" ","-");
  if(location.pathname!==path)location.assign(path);
},true);
window.addEventListener("popstate",()=>location.reload());
window.jalanReady=true;

};
