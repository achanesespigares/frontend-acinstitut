// oye.mjs · La misma página, para el oído (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// De cada cosa saca lo que el navegador le cuenta a un lector de pantalla: cómo se llama, qué es y cómo está. Es una versión corta de las reglas de la norma, comprobada con las de Chrome. Cada lector lo dice después con sus palabras.
// Directiva: titulo, etiqueta, idea, casos [{nombre, codigo, html, js}], base, marco, modo ("todo" | "saltos" | "vivo") y lee.
const ESTILOS = `
.oy{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.oy *{ box-sizing:border-box; min-width:0; } .oy p{ margin:0; } .oy-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .oy-tit{ font:700 18px/1.2 var(--titulo); } .oy-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.oy-idea{ color:var(--sub); max-width:72ch; } .oy code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.oy-ops{ display:flex; flex-wrap:wrap; gap:8px; } .oy-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:44px; cursor:pointer; } .oy-ops button:hover{ background:var(--suave); } .oy-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .oy :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.oy pre{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); }
.oy-esc{ background:var(--fondo); background-image:radial-gradient(#d9d2d4 1px,transparent 1px); background-size:14px 14px; border-radius:8px; padding:14px; } .oy iframe{ display:block; width:100%; border:1px solid var(--fila); border-radius:6px; background:#fff; }
.oy-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .oy-narr{ min-height:7.8em; } }
.oy-dos{ display:grid; grid-template-columns:1fr 1fr; gap:14px; align-items:stretch; } @container (max-width:600px){ .oy-dos{ grid-template-columns:minmax(0,1fr); } }
.oy-voz{ background:#111; color:#fff; border-radius:8px; padding:12px 14px; display:flex; flex-direction:column; gap:10px; } .oy-voz b.r{ font:600 13px/1.3 var(--titulo); color:#ddd; } .oy-voz ol{ list-style:none; margin:0; padding:0; display:grid; gap:3px; align-content:start; } .oy-voz li{ margin:0; padding:3px 8px; border-radius:5px; font-size:14.5px; line-height:1.4; } .oy-voz li i{ font-style:normal; color:#f2c4d0; } .oy-voz li.mal i, .oy-voz li.nada{ color:#ffd76a; } .oy-voz li.ya{ background:#7A1F36; } .oy-voz .oy-ops button{ min-height:40px; border-color:#fff; background:#111; color:#fff; padding:6px 14px; } .oy-voz .oy-ops button:hover{ background:#333; } .oy-voz .oy-ops button[aria-pressed=true]{ background:#fff; color:#111; } .oy-voz :focus-visible{ outline-color:#fff; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const pega = t => t.replace(/\s+/g, " ").trim(), oculta = x => x.closest('[aria-hidden="true"]') || !x.getClientRects().length && x.localName !== "option" || x.ownerDocument.defaultView.getComputedStyle(x).visibility === "hidden";
const dentro = x => [...x.childNodes].map(n => n.nodeType === 3 ? n.data : n.nodeType === 1 && !oculta(n) ? nombra(n) || dentro(n) : "").join(" ");
// Lo que se dice por fuera (aria-label…) manda sobre lo de dentro
function nombra(x) { const r = x.getAttribute("aria-labelledby"); if (r) return pega(r.split(/\s+/).map(i => { const y = x.ownerDocument.getElementById(i); return y ? y.textContent : ""; }).join(" ")); const l = x.getAttribute("aria-label"); if (l && l.trim()) return pega(l); return x.localName === "img" ? pega(x.getAttribute("alt") || "") : ""; }
const NIVEL = /^h([1-6])$/, ZONA = { nav: "navegación", main: "contenido principal", header: "cabecera", footer: "pie", search: "búsqueda" }, ROL = { button: "botón", link: "enlace", heading: "título", status: "", img: "imagen", navigation: "navegación" };
export function rol(x) {
  const r = x.getAttribute("role"), t = x.localName; if (r && r in ROL) return ROL[r]; if (t === "a") return x.hasAttribute("href") ? "enlace" : ""; if (t === "button") return "botón"; if (t === "img") return "imagen"; if (NIVEL.test(t)) return "título de nivel " + t[1]; if (t === "select") return "desplegable"; if (t === "textarea") return "cuadro de texto";
  if (t === "input") return { checkbox: "casilla", radio: "opción", submit: "botón", range: "deslizador" }[x.type] || "cuadro de texto"; if (t in ZONA && !(/^(header|footer)$/.test(t) && x.closest("main,article,section,aside,nav"))) return ZONA[t]; return "";
}
export function nombre(x) {
  const n = nombra(x); if (n) return n; if (x.localName === "img") return ""; if (/^(input|select|textarea)$/.test(x.localName)) return pega(x.labels && x.labels.length ? [...x.labels].map(l => [...l.childNodes].map(c => c.nodeType === 3 ? c.data : c === x ? "" : c.textContent).join(" ")).join(" ") : "") || pega(x.title || x.placeholder || ""); return pega(dentro(x)) || pega(x.title || "");
}
export function estado(x) { const a = k => x.getAttribute("aria-" + k), s = []; if (a("pressed")) s.push(a("pressed") === "true" ? "pulsado" : "sin pulsar"); if (a("expanded")) s.push(a("expanded") === "true" ? "desplegado" : "plegado"); if (x.type === "checkbox") s.push(x.checked ? "marcada" : "sin marcar"); if (x.required) s.push("obligatorio"); if (a("current")) s.push("estás aquí"); return s.join(", "); }
const COSA = /^(a|button|input|select|textarea|img)$/;
// De arriba abajo: cada línea es una cosa que se oye
export function recorre(raiz) {
  const sal = []; let texto = ""; const suelta = () => { const t = pega(texto); if (/[\p{L}\p{N}]/u.test(t)) sal.push({ que: "texto", nombre: t, rol: "", estado: "" }); texto = ""; };
  (function baja(x) {
    for (const n of x.childNodes) {
      if (n.nodeType === 3) { texto += n.data; continue; } if (n.nodeType !== 1 || /^(script|style|svg)$/.test(n.localName) || oculta(n)) continue; const r = rol(n), t = n.localName;
      if (t === "img" && n.getAttribute("alt") === "") continue; if (t === "label" && n.control) { baja(n); continue; }
      if (COSA.test(t) && r || NIVEL.test(t) || /^(button|link|heading)$/.test(n.getAttribute("role"))) { if (t !== "img" && n.closest("label")) texto = ""; suelta(); sal.push({ que: NIVEL.test(t) || r === "título" ? "titulo" : r === "enlace" ? "enlace" : r === "botón" ? "boton" : "otro", nombre: nombre(n), rol: r, estado: estado(n), x: n }); continue; }
      const bloque = getComputedStyle(n).display !== "inline"; if (bloque) suelta(); if (r && !n.hasAttribute("role")) sal.push({ que: "zona", nombre: nombra(n), rol: r, estado: "", x: n }); baja(n); if (bloque) suelta();
    }
  })(raiz); suelta(); return sal;
}
export const frase = o => [o.nombre, o.rol, o.estado, !o.nombre && o.que !== "zona" ? "sin nombre" : ""].filter(Boolean).join(", ");
const linea = o => o.nada ? '<li class="nada">(silencio)</li>' : "<li" + (!o.nombre && o.que !== "zona" ? ' class="mal"' : "") + ">" + (o.nombre ? esc(o.nombre) + (o.rol || o.estado ? ", " : "") : "") + (o.rol || o.estado ? "<i>" + esc([o.rol, o.estado].filter(Boolean).join(", ")) + (!o.nombre && o.que !== "zona" ? ", sin nombre" : "") + "</i>" : "") + "</li>";
const N = (n, a, b) => n + " " + (n === 1 ? a : b), VISTA = { todo: ["Todo", () => 1], titulo: ["Títulos", o => o.que === "titulo"], enlace: ["Enlaces", o => o.que === "enlace"], zona: ["Zonas", o => o.que === "zona"] };
const LEE = {
  ficha(l) { const m = l.filter(o => o.que !== "texto" && o.que !== "zona" && (!o.nombre || /^(aquí|ver más|leer más)$/i.test(o.nombre))); return m.length ? "Hay **" + N(m.length, "cosa", "cosas") + "** que no dicen para qué sirven: " + m.map(o => o.nombre ? "un " + o.rol + " que se llama «" + o.nombre + "»" : (o.rol === "imagen" ? "una " : "un ") + o.rol + " sin nombre").join(", ") + "." : "Cada cosa dice **cómo se llama y qué es**. La imagen era un adorno, y se calla."; },
  saltos(l, S) { const n = k => l.filter(VISTA[k][1]).length, v = l.filter(VISTA[S.v][1]).length; return S.v === "todo" ? "De arriba abajo son **" + N(l.length, "cosa", "cosas") + "** seguidas. Nadie se las traga todas: se salta. Prueba con **Títulos**." : v ? "Con " + VISTA[S.v][0].toLowerCase() + ", **" + N(v, "salto", "saltos") + "** para recorrer la página entera." : "**Ninguno.** Se ven en grande y en negrita, pero nadie ha dicho que lo sean. No hay adónde saltar."; },
  vivo(l, S) { return !S.ev ? "Pulsa «Apuntarme» y mira qué se oye." : S.log.at(-1).nada ? "En la pantalla ha salido un aviso. Quien no la ve **no se ha enterado**: no sabe si se ha apuntado." : "Lo que ha cambiado **se dice solo**, sin que nadie tenga que ir a buscarlo."; },
};
const MEMO = new Map(), voz = () => typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), K = g("casos"), modo = g("modo"), S = MEMO.get(T) || { k: 0, v: "todo" }; MEMO.set(T, S); S.log = []; S.ev = false;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="oy"><div class="oy-cab"><span class="oy-tit"></span><span class="oy-etq"></span></div><p class="oy-idea"></p><div class="oy-ops" role="group">' + K.map((c, i) => '<button type="button" data-k="' + i + '">' + esc(c.nombre) + "</button>").join("") + '</div><div class="oy-dos"><div class="oy-esc"></div><div class="oy-voz"><b class="r">Lo que se oye</b>' + (modo === "saltos" ? '<div class="oy-ops" role="group">' + Object.entries(VISTA).map(([k, v]) => '<button type="button" data-v="' + k + '">' + v[0] + "</button>").join("") + "</div>" : "") + "<ol></ol>" + (voz() && modo !== "vivo" ? '<div class="oy-ops"><button type="button" class="oy-oir">▶ Oírlo</button></div>' : "") + '</div></div><p class="oy-narr" aria-live="polite"></p><pre></pre></div>';
  const q = s => el.querySelector(s); q(".oy-tit").textContent = T; q(".oy-etq").textContent = g("etiqueta") || ""; q(".oy-idea").innerHTML = md(g("idea") || ""); let R = null, l = [];
  const calla = () => { if (voz()) speechSynthesis.cancel(); el.querySelectorAll(".ya").forEach(x => x.classList.remove("ya")); const b = q(".oy-oir"); if (b) { b.textContent = "▶ Oírlo"; b.dataset.on = ""; } };
  function pinta() { if (!R) return; l = recorre(R.body); const v = modo === "vivo" ? S.log : l.filter(VISTA[S.v][1]); q("ol").innerHTML = v.map(linea).join("") || (modo === "vivo" ? "<li>…</li>" : '<li class="nada">(nada)</li>'); el.querySelectorAll("[data-v]").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === S.v)); q(".oy-narr").innerHTML = md(LEE[g("lee")](l, S)); }
  function carga() {
    calla(); const c = K[S.k], f = document.createElement("iframe"); R = null; S.log = []; S.ev = false; f.title = T; f.style.height = g("marco") + "px"; el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.k === S.k)); q("pre").textContent = c.codigo;
    f.onload = () => {
      R = f.contentDocument; R.addEventListener("pointerdown", () => f.contentWindow.focus(), true);
      R.addEventListener("click", e => { if (e.target.closest("a")) e.preventDefault(); }); R.addEventListener("submit", e => e.preventDefault());
      if (modo === "vivo") {
        // Se oye lo que cambia dentro de una zona que ya estaba avisada, y el estado del botón que se acaba de pulsar
        const vivas = [...R.querySelectorAll('[role=status],[role=alert],[aria-live="polite"],[aria-live="assertive"]')]; R.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const antes = b.dataset.e || "", t = vivas.map(x => x.dataset.t || ""); setTimeout(() => { if (!R || !el.isConnected) return; const n = []; if (estado(b) !== antes) n.push({ que: "boton", nombre: nombre(b), rol: rol(b), estado: estado(b) }); vivas.forEach((x, i) => { const y = pega(x.textContent); if (y && y !== t[i]) n.push({ que: "texto", nombre: y, rol: "", estado: "" }); }); guarda(); S.ev = true; S.log = S.log.concat(n.length ? n : [{ nada: true }]).slice(-6); pinta(); }, 120); }, true);
        const guarda = () => { vivas.forEach(x => { x.dataset.t = pega(x.textContent); }); R.querySelectorAll("button").forEach(b => { b.dataset.e = estado(b); }); }; guarda();
      }
      pinta();
    };
    f.srcdoc = '<!doctype html><html lang="es"><head><style>body{margin:0;padding:14px;font:16px/1.4 Arimo,"Liberation Sans",Arial,sans-serif;color:#111;background:#fff}' + g("base") + "</style></head><body>" + c.html + (c.js ? "<script>" + c.js + "</" + "script>" : "") + "</body></html>"; q(".oy-esc").replaceChildren(f);
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S.k = +b.dataset.k; carga(); }); el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { calla(); S.v = b.dataset.v; pinta(); });
  if (q(".oy-oir")) q(".oy-oir").onclick = e => { const b = e.currentTarget; if (b.dataset.on) return calla(); const v = l.filter(VISTA[S.v][1]), L = [...el.querySelectorAll(".oy-voz li")], es = speechSynthesis.getVoices().find(x => /^es(-ES)?/i.test(x.lang)); if (!v.length) return; speechSynthesis.cancel(); b.dataset.on = "1"; b.textContent = "■ Parar";
    v.forEach((o, i) => { const u = new SpeechSynthesisUtterance(frase(o)); u.lang = "es-ES"; if (es) u.voice = es; u.onstart = () => { L.forEach((x, j) => x.classList.toggle("ya", i === j)); }; if (i === v.length - 1) u.onend = calla; speechSynthesis.speak(u); }); };
  carga(); return calla;
}
export default { render };
