/* DATOS DE EJEMPLO: reemplazar por llamadas a tu API */
const PROPS=[
 {id:1,titulo:"Apartamento moderno",zona:"El Poblado",tipo:"Apartamento",precio:620,hab:3,banos:2,m2:95,icon:"🏢"},
 {id:2,titulo:"Casa con jardín",zona:"Envigado",tipo:"Casa",precio:780,hab:4,banos:3,m2:160,icon:"🏡"},
 {id:3,titulo:"Apartaestudio",zona:"Laureles",tipo:"Apartamento",precio:240,hab:1,banos:1,m2:38,icon:"🏙️"},
 {id:4,titulo:"Local comercial",zona:"Centro",tipo:"Local",precio:410,hab:0,banos:1,m2:70,icon:"🏬"},
 {id:5,titulo:"Casa familiar",zona:"Sabaneta",tipo:"Casa",precio:520,hab:3,banos:2,m2:120,icon:"🏠"},
 {id:6,titulo:"Apartamento con vista",zona:"Laureles",tipo:"Apartamento",precio:350,hab:2,banos:2,m2:68,icon:"🌇"}];
const ZONAS=[["El Poblado",9.8],["Laureles",7.2],["Envigado",6.1],["Sabaneta",5.4],["Centro",3.9]];
const favs=new Set(), visitas=[]; /* estado en memoria */
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const money=m=>"$"+m.toLocaleString("es-CO")+" millones";

/* ROUTER: muestra una vista y sincroniza TopNav + BottomNav */
function showView(name){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));
  $$("[data-target]").forEach(el=>{const on=el.dataset.target===name;el.classList.toggle("active",on);on?el.setAttribute("aria-current","page"):el.removeAttribute("aria-current")});
  const menu=$("#menu");if(menu.classList.contains("show"))bootstrap.Collapse.getOrCreateInstance(menu).hide();
  if(name==="favoritos")renderFavs(); window.scrollTo(0,0); $("#msg").innerHTML="";
}
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-target]"); if(t){e.preventDefault();showView(t.dataset.target)}
  const a=e.target.closest("[data-action]"); if(a){e.preventDefault();showView("inicio");msg("Sesión cerrada (simulado).","info")}
});

/* COMPONENTE: PropertyCard */
function card(p){return `<div class="col-12 col-md-6 col-lg-4"><article class="hb-card h-100">
 <div class="prop-thumb" aria-hidden="true">${p.icon}</div>
 <div class="p-3"><h3 class="h6 mb-1">${p.titulo}</h3><div class="small text-muted">${p.tipo} · ${p.zona}</div>
 <div class="prop-price my-1">${money(p.precio)}</div>
 <div class="small mb-2">${p.hab} hab · ${p.banos} baños · ${p.m2} m²</div>
 <div class="d-flex gap-2"><button class="btn btn-hb btn-sm flex-fill" data-agendar="${p.id}">Agendar visita</button>
 <button class="btn btn-outline-secondary btn-sm fav-btn" data-fav="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="Favorito: ${p.titulo}">♥</button></div></div></article></div>`}
function renderList(sel,list,empty){$(sel).innerHTML=list.length?list.map(card).join(""):`<p class="text-muted">${empty}</p>`}
function renderFavs(){renderList("#list-favoritos",PROPS.filter(p=>favs.has(p.id)),"Aún no tienes favoritos. Toca ♥ en una propiedad.")}
function stats(){$("#stat-props").textContent=PROPS.length;$("#stat-visitas").textContent=visitas.length;$("#stat-favs").textContent=favs.size}
function msg(t,type){$("#msg").innerHTML=`<div class="alert alert-${type} alert-dismissible" role="alert">${t}<button class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button></div>`}

/* FILTROS */
function applyFilters(){
  const tipo=$("#f-tipo").value,zona=$("#f-zona").value,max=+$("#f-precio").value;$("#o-precio").textContent=max;
  renderList("#list-propiedades",PROPS.filter(p=>(!tipo||p.tipo===tipo)&&(!zona||p.zona===zona)&&p.precio<=max),"Ninguna propiedad coincide. Prueba subir el precio máximo.");
}
$("#filtros").addEventListener("input",applyFilters);

/* FAVORITOS y AGENDAR desde las tarjetas */
document.addEventListener("click",e=>{
  const f=e.target.closest("[data-fav]");
  if(f){const id=+f.dataset.fav;favs.has(id)?favs.delete(id):favs.add(id);f.setAttribute("aria-pressed",favs.has(id));stats();if($("#view-favoritos").classList.contains("active"))renderFavs()}
  const a=e.target.closest("[data-agendar]");
  if(a){$("#v-prop").value=a.dataset.agendar;showView("visitas")}
});

/* FORMULARIO DE VISITA: validación Bootstrap + spinner simulado */
$("#form-visita").addEventListener("submit",e=>{
  e.preventDefault();const form=e.target;form.classList.add("was-validated");
  if(!form.checkValidity())return;
  if(new Date($("#v-fecha").value+"T00:00").getDay()===0){msg("No atendemos los domingos. Elige otra fecha.","danger");return}
  const btn=$("#btn-visita");btn.disabled=true;btn.querySelector(".spinner-border").classList.remove("d-none");btn.querySelector(".txt").textContent="Confirmando…";
  setTimeout(()=>{
    const p=PROPS.find(x=>x.id==$("#v-prop").value);
    visitas.push(`${p.titulo} — ${$("#v-fecha").value} a las ${$("#v-hora").value}`);
    $("#list-visitas").innerHTML=visitas.map(v=>`<li class="list-group-item">${v}</li>`).join("");
    btn.disabled=false;btn.querySelector(".spinner-border").classList.add("d-none");btn.querySelector(".txt").textContent="Confirmar visita";
    form.reset();form.classList.remove("was-validated");stats();msg("Visita confirmada. Te escribiremos para recordártela.","success");
  },1300);
});

/* INIT */
ZONAS.forEach(([z])=>0);
[...new Set(PROPS.map(p=>p.zona))].forEach(z=>$("#f-zona").insertAdjacentHTML("beforeend",`<option>${z}</option>`));
PROPS.forEach(p=>$("#v-prop").insertAdjacentHTML("beforeend",`<option value="${p.id}">${p.titulo} — ${p.zona}</option>`));
$("#chart").innerHTML=ZONAS.map(([z,v])=>`<div class="bar-row"><span>${z}</span><div class="bar" style="width:${v*8}%"></div><span>${v}</span></div>`).join("");
$("#v-fecha").min=new Date().toISOString().slice(0,10);
renderList("#list-destacadas",PROPS.slice(0,3),"");applyFilters();stats();showView("inicio");
