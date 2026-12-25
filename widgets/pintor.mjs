// pintor.mjs · Qué piezas de la página se tocan en cada cambio (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Cada versión es una página de verdad de paginas/, compilada desde proyectos/. Un MutationObserver mira qué elementos pone o cambia, los enciende un momento y los cuenta.
// Directiva: titulo, etiqueta, idea, guion ("marta" | "let" | "clave"), accion (el rótulo del botón), alto, versiones [{nombre, archivo, codigo: [[archivo, texto]], js (KB), nota}].
const ESTILOS = `
.pt{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pt *{ box-sizing:border-box; min-width:0; } .pt p{ margin:0; } .pt-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pt-tit{ font:700 18px/1.2 var(--titulo); } .pt-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pt-idea{ color:var(--sub); max-width:72ch; } .pt code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pt-ops{ display:flex; flex-wrap:wrap; gap:8px; } .pt-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:44px; cursor:pointer; } .pt-ops button:hover{ background:var(--suave); } .pt-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pt :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pt pre{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); }
.pt-esc{ background:var(--fondo); background-image:radial-gradient(#d9d2d4 1px,transparent 1px); background-size:14px 14px; border-radius:8px; padding:14px; } .pt iframe{ display:block; width:100%; border:1px solid var(--fila); border-radius:6px; background:#fff; }
.pt-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pt-narr{ min-height:7.8em; } }
.pt-bot{ display:flex; flex-wrap:wrap; gap:8px; } .pt-bot button{ font:600 14px/1.2 var(--titulo); border:1px solid var(--acento); border-radius:8px; padding:8px 15px; min-height:44px; cursor:pointer; color:var(--acento); background:#fff; } .pt .pt-bot .pt-si{ color:#fff; background:var(--acento); } .pt .pt-bot button:hover{ background:var(--suave); } .pt .pt-bot .pt-si:hover{ background:#5A1628; }
.pt-bar{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:6px 10px; align-items:center; font-size:14px; margin:0; } .pt-bar b{ font:600 13.5px var(--titulo); } .pt-bar i{ display:block; height:16px; background:#C9B9BD; border-radius:3px; min-width:2px; } .pt-bar .ya{ background:var(--acento); }
.pt details{ border:1px solid var(--fila); border-radius:8px; padding:0 14px; } .pt summary{ font:600 14px/1.3 var(--titulo); padding:12px 0; cursor:pointer; } .pt details pre{ margin:0 0 14px; } .pt details p{ font:600 13px var(--titulo); margin:0 0 6px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const raiz = () => (location.pathname.includes("/capitulos/") ? location.origin + location.pathname.split("/capitulos/")[0] + "/paginas/" : new URL("paginas/", document.baseURI).href);
const num = n => String(n).replace(".", ","), piezas = n => n === 0 ? "No se ha tocado **ninguna** pieza." : n === 1 ? "Se ha tocado **1** pieza." : "Se han tocado **" + n + "** piezas.";
const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// Escribe como lo haría una persona: cambia el valor y avisa
const escribe = (x, t) => { Object.getOwnPropertyDescriptor(x.ownerDocument.defaultView.HTMLInputElement.prototype, "value").set.call(x, t); x.dispatchEvent(new x.ownerDocument.defaultView.Event("input", { bubbles: true })); };
const caja = (D, n) => [...D.querySelectorAll(".clase")].find(c => c.querySelector("h2").textContent === n);
const GUION = {
  marta: { pon: D => escribe(caja(D, "Finales").querySelector("input"), "Marta"), haz: D => caja(D, "Rápidas").querySelector("button").click(),
    cuenta(D, n, S) {
      const s = [...D.querySelectorAll(".clase b")].reduce((a, b) => a + +b.textContent, 0), t = +D.querySelector(".total b").textContent, esta = [...D.querySelectorAll("input")].some(i => i.value === S.texto);
      return piezas(n) + (S.texto ? " «" + S.texto + "» " + (esta ? "**sigue ahí**." : "**ha desaparecido**.") : "") + (s === t ? " Arriba pone " + t + ", y cuadra." : " Arriba pone " + t + ", y las tarjetas suman " + s + ": **no cuadra**.");
    } },
  let: { pon() {}, haz: D => D.querySelector("button").click(), cuenta(D, n, S) { const v = D.querySelector("b").textContent; return piezas(n) + (S.dentro !== null ? " La variable ya vale **" + S.dentro + "**, y la página sigue diciendo **" + v + "**." : " La página dice **" + v + "**."); } },
  clave: { pon: D => { const i = D.querySelector("input"); if (!i.value) escribe(i, "traer el reloj"); }, haz: D => D.querySelector("button").click(),
    cuenta(D, n, S) { const l = [...D.querySelectorAll("li")].find(x => x.querySelector("input").value === S.texto); return "Lo habías escrito al lado de **" + S.donde + "**. " + (!S.texto || !l ? "" : l.textContent.split(":")[0] === S.donde ? "Y ahí sigue." : "Ahora está al lado de **" + l.textContent.split(":")[0] + "**."); } },
};
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), K = g("versiones"), G = GUION[g("guion")], S = MEMO.get(T) || { k: 0 }; MEMO.set(T, S); let obs, turno = 0;
  const barras = K.some(v => v.js !== undefined), tope = Math.max(...K.map(v => v.js || 0));
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pt"><div class="pt-cab"><span class="pt-tit"></span><span class="pt-etq"></span></div><p class="pt-idea"></p>' + (K.length > 1 ? '<div class="pt-ops" role="group" aria-label="Versión">' + K.map((v, i) => '<button type="button" data-k="' + i + '">' + esc(v.nombre) + "</button>").join("") + "</div>" : "")
    + '<div class="pt-esc"><iframe></iframe></div><div class="pt-bot">' + (G ? '<button type="button" class="pt-si" data-haz></button>' : "") + '<button type="button" data-otra>Empezar de nuevo</button></div><div class="pt-narr" aria-live="polite"></div>'
    + (barras ? '<div class="pt-bar" role="group" aria-label="Programa que se descarga, comprimido">' + K.map((v, i) => "<b>" + esc(v.nombre) + '</b><i data-b="' + i + '" style="width:' + (v.js / tope * 100) + '%"></i><span>' + num(v.js) + " KB</span>").join("") + "</div>" : "") + '<details hidden><summary>Ver su código</summary><div class="pt-cod"></div></details></div>';
  const q = s => el.querySelector(s), f = q("iframe"), di = t => { q(".pt-narr").innerHTML = md(t); };
  q(".pt-tit").textContent = T; q(".pt-etq").textContent = g("etiqueta") || ""; q(".pt-idea").innerHTML = md(g("idea") || ""); f.style.height = (g("alto") || 420) + "px"; if (G) q("[data-haz]").textContent = g("accion");
  const mide = () => { const D = f.contentDocument; if (D && D.body && D.body.scrollHeight) { const h = Math.ceil(D.documentElement.getBoundingClientRect().height); if (Math.abs(h - f.clientHeight) > 1) f.style.height = h + 2 + "px"; } };
  function carga() {
    const v = K[S.k], yo = ++turno; el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.k === S.k)); el.querySelectorAll("[data-b]").forEach(b => b.classList.toggle("ya", +b.dataset.b === S.k));
    if (obs) obs.disconnect(); Object.assign(S, { texto: "", donde: "", dentro: null }); f.title = T + ": " + v.nombre; di(v.nota || "Pulsa el botón de color, o hazlo tú en la página."); const d = q("details"); d.hidden = !v.codigo; if (v.codigo) q(".pt-cod").innerHTML = v.codigo.map(([n, t]) => "<p>" + esc(n) + "</p><pre>" + esc(t) + "</pre>").join("");
    f.onload = () => {
      if (yo !== turno || !f.contentDocument) return; const D = f.contentDocument, W = f.contentWindow, listo = (n = 0) => { if (yo !== turno) return; if (!D.querySelector("h2,li,button") && n < 60) return setTimeout(listo, 50, n + 1); mide(); mira(D, W, yo); f.dataset.listo = S.k; }; listo();
    };
    delete f.dataset.listo; f.src = raiz() + v.archivo;
  }
  function mira(D, W, yo) {
    const log = W.console.log.bind(W.console); W.console.log = (...a) => { S.dentro = a.at(-1); log(...a); if (G) setTimeout(() => yo === turno && di(G.cuenta(D, tocadas.size, S)), 60); };
    D.addEventListener("input", e => { S.texto = e.target.value; const l = e.target.closest("li"); S.donde = l ? l.textContent.split(":")[0] : ""; });
    let tocadas = new Set(), espera; const E = W.Element;
    obs = new W.MutationObserver(l => {
      for (const m of l) if (m.type === "childList") for (const x of m.addedNodes) { if (x instanceof E) { tocadas.add(x); x.querySelectorAll("*").forEach(y => tocadas.add(y)); } else tocadas.add(m.target); } else tocadas.add(m.type === "characterData" ? m.target.parentElement : m.target);
      clearTimeout(espera); espera = setTimeout(() => { if (yo !== turno) return; const t = [...tocadas].filter(x => x.isConnected); tocadas = new Set(); t.forEach(x => x.animate([{ outline: "3px solid #0b6b62", outlineOffset: "1px", background: "#CDEAE5" }, { outline: "3px solid #0b6b62", outlineOffset: "1px" }], { duration: quieto() ? 700 : 1300 })); mide(); if (G) di(G.cuenta(D, t.length, S)); }, 40);
    });
    obs.observe(D.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["disabled"] });
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S.k = +b.dataset.k; carga(); }); q("[data-otra]").onclick = carga;
  if (G) q("[data-haz]").onclick = () => { const D = f.contentDocument; if (!f.dataset.listo) return; G.pon(D); setTimeout(() => D === f.contentDocument && G.haz(D), 350); };
  let w = 0; const o = new ResizeObserver(() => { const x = q(".pt-esc").clientWidth; if (x !== w) { w = x; requestAnimationFrame(() => el.isConnected && mide()); } }); o.observe(q(".pt-esc")); carga(); return () => { turno++; o.disconnect(); if (obs) obs.disconnect(); };
}
export default { render };
