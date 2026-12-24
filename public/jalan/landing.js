(()=>{
const F="https://commons.wikimedia.org/wiki/",pics=[
["Southern Ridges","HendersonWaves-Singapore-externalview-20090220.jpg","Henderson Waves by Kok Leng Yeo, CC BY 2.0"],
["MacRitchie TreeTop Walk","Treetop_Walk_in_MacRitchie_Nature_Trail,_Singapore.jpg","TreeTop Walk by Drew Tarvin, CC BY 2.0"],
["Coney Island","Entrance_to_Pulau_Serangoon_from_Punggol_Promenade_Nature_Walk.jpg","Coney Island entrance by Jianhui67"]];
for(const [n,f] of pics){const t=T.find(t=>t.n==n);if(t)t.media=[{"Southern Ridges": "/__l5e/assets-v1/846c176b-2cf6-49f3-934a-49a24a5afd44/southern-ridges.jpg", "MacRitchie TreeTop Walk": "/__l5e/assets-v1/7985d539-0a8a-465e-9a02-15983eb14d8d/macritchie.jpg", "Coney Island": "/__l5e/assets-v1/dbf5946a-34fb-43f3-ad77-1a80a40712b3/coney-island.jpg"}[n]]}
document.getElementById("jalan-intro")?.remove();const home=document.createElement("section");home.id="home";
home.innerHTML=`<div class="hero"><img class="hero-photo" src="/__l5e/assets-v1/7985d539-0a8a-465e-9a02-15983eb14d8d/macritchie.jpg" alt="" width="1600" height="1067" fetchpriority="high"><div><h1>Find your next trail in Singapore.</h1><p>Discover hikes, keep a photo log and bring your friends along.</p><button class="btn" data-go="Trails">Explore trails</button></div></div>
<h2>Start with these</h2><div class="tri">${pics.map(([n])=>{const t=T.find(t=>t.n==n);return `<button class="feat" data-go="${n}"><img src="${t.media[0]}" alt="${n}" width="1200" height="900" loading="lazy"><b>${n}</b><br><small>${t.level} · ${t.km}</small></button>`}).join("")}</div>
<h2>How it works</h2><div class="tri"><div class="step"><b>1. Pick a trail</b><p>Filter by difficulty, distance and climb.</p></div><div class="step"><b>2. Invite friends</b><p>Send a share card on any chat app.</p></div><div class="step"><b>3. Log your hike</b><p>Review it with photos and earn badges.</p></div></div>
<footer>Photos via Wikimedia Commons: ${pics.map(([,f,c])=>`<a href="${F}File:${f}" target="_blank" rel="noopener">${c}</a>`).join(" · ")}</footer>`;
document.querySelector("main").prepend(home);
const names=["Home","Trails","My hikes","Hike log","Party","Badges"],slug=v=>v=="Home"?"index":v.toLowerCase().replace(" ","-"),from=()=>names.find(v=>slug(v)==(location.pathname.split("/").pop().replace(".html","")||"index"))||"Home";
const d0=draw;
draw=()=>{d0();const h=view=="Home";
 home.style.display=h?"block":"none";for(const id of["q","h","s","g"])$(id).style.display=h?"none":"";if(h)$("f").style.display="none";
 
 document.title=h?"Jalan: hike Singapore":view+" · Jalan"};
$("q").oninput=draw;
addEventListener("popstate",()=>{view=from();draw()});
home.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b)return;const i=T.findIndex(t=>t.n==b.dataset.go);if(i>=0)sheet(i);else{view=b.dataset.go;draw();scrollTo(0,0)}});
view=from();draw();
})();
