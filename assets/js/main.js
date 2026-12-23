/* =========================================================
   CONFIGURACIÓN
   Pega aquí la URL de tu Google Apps Script (termina en /exec).
   Mientras esté vacía, los formularios funcionan en modo demo.
   ========================================================= */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyvwiGJCxU_xQLQ-0C_IlqosBEh-cUIz1O-sCBk5J2ciQ_UT0wj5aojmBBTYQSyCb9qPw/exec";

/* ---------- Animaciones de aparición ---------- */
const io = ("IntersectionObserver" in window) ? new IntersectionObserver(entries => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
}, {threshold:.12, rootMargin:"0px 0px -40px 0px"}) : null;
function armReveals(panel){
  panel.querySelectorAll(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));
}

/* ---------- Navegación por pestañas ---------- */
const TABS = ["inicio","gis-city","proyectos","recursos","cursos","contacto","sobre-mi"];
const TITLES = {"inicio":"Gis City","sobre-mi":"Sobre mí","gis-city":"Únete a Gis City","proyectos":"Proyectos","recursos":"Recursos","cursos":"Cursos","contacto":"Contacto"};
const panels = document.querySelectorAll(".panel");
const tabLinks = document.querySelectorAll(".tabs a");
const tabsEl = document.getElementById("tabs");
const ind = tabsEl.querySelector(".ind");
const burger = document.getElementById("burger");
const ANCHORS = {"registro":"gis-city","como-funciona":"inicio"};

function moveIndicator(){
  const a = tabsEl.querySelector("a.active");
  if(!a || getComputedStyle(ind).display === "none") return;
  ind.style.left = a.offsetLeft + "px";
  ind.style.width = a.offsetWidth + "px";
}
function route(){
  let id = location.hash.replace("#","");
  let anchor = null;
  if(ANCHORS[id]){ anchor = id; id = ANCHORS[id]; }
  if(!TABS.includes(id)) id = "inicio";
  const current = document.querySelector(".panel.active");
  const target = document.getElementById("tab-" + id);
  if(current !== target){
    panels.forEach(p => p.classList.toggle("active", p === target));
    if(!anchor) window.scrollTo(0,0);
  }
  tabLinks.forEach(a => a.classList.toggle("active", a.dataset.tab === id));
  moveIndicator();
  closeMenu();
  document.title = "Alexander Pomalaza · " + TITLES[id];
  armReveals(target);
  if(anchor){
    requestAnimationFrame(() => document.getElementById(anchor).scrollIntoView({behavior:"smooth", block:"start"}));
  }
}
function closeMenu(){ tabsEl.classList.remove("open"); burger.setAttribute("aria-expanded","false"); }
window.addEventListener("hashchange", route);
window.addEventListener("resize", moveIndicator);
document.fonts && document.fonts.ready.then(moveIndicator);
burger.addEventListener("click", () => {
  const open = tabsEl.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
/* Al volver a pulsar el mismo enlace (#registro), vuelve a desplazar */
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if(a && a.getAttribute("href") === location.hash){ e.preventDefault(); route(); }
});
route();

const header = document.getElementById("top");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 8), {passive:true});
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Acordeones ---------- */
document.querySelectorAll(".acc-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".acc-item");
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
});
/* Ficha técnica de proyectos */
document.querySelectorAll(".specs-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const body = btn.closest(".p-body");
    const open = body.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.querySelector(".lbl").textContent = open ? "Ocultar ficha técnica" : "Ver ficha técnica";
  });
});
/* Cursos: "Saber más" */
document.querySelectorAll(".more-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".ccard");
    const open = card.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.querySelector(".lbl").textContent = open ? "Ver menos" : "Saber más";
  });
});

/* ---------- Barra de niveles ---------- */
const lv = document.getElementById("levels");
if(io){ new IntersectionObserver((en, o) => { if(en[0].isIntersecting){ lv.classList.add("in"); o.disconnect(); } }, {threshold:.4}).observe(lv); }
else lv.classList.add("in");

/* ---------- Filtros de recursos ---------- */
document.querySelectorAll(".filter").forEach(f => {
  f.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x === f));
    const cat = f.dataset.f;
    document.querySelectorAll("#res-grid .res").forEach(card => {
      const show = cat === "todos" || card.dataset.cat === cat || card.dataset.cat === "extra";
      card.classList.toggle("hide", !show);
      card.classList.remove("pop");
      if(show){ void card.offsetWidth; card.classList.add("pop","in"); }
    });
  });
});

/* ---------- Formularios → Google Sheets ---------- */
function wireForm(formId, okText){
  const form = document.getElementById(formId);
  if(!form) return;
  const msg = form.querySelector(".form-msg");
  const btn = form.querySelector("button[type=submit]");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    msg.className = "form-msg";
    if(form.empresa_web.value) return;               // anti-spam (honeypot)
    if(!form.checkValidity()){
      msg.textContent = "Revisa los campos: falta algún dato o el correo no es válido.";
      void msg.offsetWidth; msg.className = "form-msg err";
      return;
    }
    const data = new URLSearchParams(new FormData(form));
    data.delete("empresa_web");
    data.append("pagina", location.href);
    btn.disabled = true; const label = btn.innerHTML; btn.textContent = "Enviando…";
    try{
      if(GOOGLE_SCRIPT_URL){
        await fetch(GOOGLE_SCRIPT_URL, {method:"POST", mode:"no-cors", body:data});
      } else {
        console.info("[Modo demo] Datos que se enviarían:", Object.fromEntries(data));
        await new Promise(r => setTimeout(r, 600));
      }
      msg.textContent = okText(form);
      msg.className = "form-msg ok";
      form.reset();
    }catch(err){
      msg.textContent = "No se pudo enviar. Inténtalo de nuevo en un momento.";
      msg.className = "form-msg err";
    }finally{
      btn.disabled = false; btn.innerHTML = label;
    }
  });
}
wireForm("form-registro", f => `¡Bienvenido(a) a Gis City, ${f.nombre.value.trim() || "urbanito(a)"}! Ya eres parte de la ciudad. Revisa tu correo en los próximos días.`);
