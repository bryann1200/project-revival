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

window.addEventListener("click",e=>{const button=e.target.closest("[data-go]");if(button && !["Home","Trails","My hikes","Hike log","Party","Badges"].includes(button.dataset.go) && !window.jalanUser){e.stopImmediatePropagation();window.jalanAuth()}},true);
