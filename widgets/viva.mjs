// viva.mjs · Una página viva: su CSS, el resultado de verdad y lo que mide (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Nada está dibujado: el trozo de página se monta con ese HTML y ese CSS, aislado del resto, y las medidas las da el navegador de quien lee.
// En el capítulo: html, css (con huecos {nombre}), base (colores y letra, que no se enseñan), mandos, capas (qué caja se pinta por capas) y lee (qué se cuenta).
const ESTILOS = `
.vv{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.vv *{ box-sizing:border-box; min-width:0; } .vv p{ margin:0; }
.vv-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .vv-tit{ font:700 18px/1.2 var(--titulo); } .vv-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.vv-idea{ color:var(--sub); max-width:72ch; } .vv code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.vv-man{ display:flex; flex-wrap:wrap; gap:12px 26px; align-items:end; } .vv-des{ flex:1 1 170px; max-width:260px; font:600 14px/1.3 var(--titulo); } .vv-des b{ color:var(--acento); }
.vv input[type=range]{ display:block; width:100%; height:36px; margin:0; accent-color:var(--acento); }
.vv-ops{ display:flex; flex-wrap:wrap; gap:8px; flex:1 1 100%; } .vv-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:40px; cursor:pointer; }
.vv-ops button:hover{ background:var(--suave); } .vv-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .vv :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.vv-dos{ display:grid; grid-template-columns:fit-content(52%) minmax(0,1fr); gap:14px; align-items:stretch; } @container (max-width:600px){ .vv-dos{ grid-template-columns:minmax(0,1fr); } .vv-cod{ order:2; } }
.vv-cod{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); } .vv-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:0 4px; }
.vv-esc{ background:var(--fondo); background-image:radial-gradient(#d9d2d4 1px,transparent 1px); background-size:14px 14px; border-radius:8px; padding:14px; overflow:hidden; display:flex; flex-direction:column; justify-content:center; }
.vv-ley{ list-style:none; display:flex; flex-wrap:wrap; gap:6px 18px; margin:0; padding:0; font-size:14px; } .vv-ley li{ display:flex; align-items:center; gap:7px; margin:0; padding:0; } .vv-ley i{ width:15px; height:15px; border:1px solid var(--tinta); flex:none; }
.vv-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .vv-narr{ min-height:7.8em; } }
`;
const TRAMA = "repeating-linear-gradient(45deg,#fff 0 4px,#c9bfc2 4px 6px)", TONO = { margen: TRAMA, borde: "#7A1F36", relleno: "#ECC9D2", contenido: "#CDEAE5" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const r = x => Math.round(x * 10) / 10, es = x => String(r(x)).replace(".", ","), px = (n) => es(n) + (r(n) === 1 ? " píxel" : " píxeles");
const lado = (c, q, l) => parseFloat(c[q + l + (q === "border" ? "Width" : "")]) || 0;
// Medidas sin contar el encogido con que se enseña en pantallas estrechas (offset… no lo nota)
export function mide(x) {
  const c = getComputedStyle(x), h = {}; for (const q of ["margin", "border", "padding"]) for (const l of ["Top", "Right", "Bottom", "Left"]) h[q + l] = lado(c, q, l);
  h.ancho = x.offsetWidth; h.alto = x.offsetHeight; h.dentro = h.ancho - h.borderLeft - h.borderRight - h.paddingLeft - h.paddingRight; h.dentroAlto = h.alto - h.borderTop - h.borderBottom - h.paddingTop - h.paddingBottom; return h;
}
// Qué se cuenta de cada página. Recibe la raíz y los valores de los mandos; todo sale de medir.
export const LEE = {
  caja(R, v) {
    const m = mide(R.querySelector(".tarjeta")), pide = +v.pide || 200;
    const fuera = m.marginLeft + m.marginRight ? " Con el margen, aparta a las demás y ocupa " + px(m.ancho + m.marginLeft + m.marginRight) + "." : "";
    if (v.modo !== "border-box") return (m.ancho === pide ? "Sin relleno ni borde, mide los **" + pide + "** que has pedido." : es(pide) + " + 2 × " + es(m.paddingLeft) + " + 2 × " + es(m.borderLeft) + " = **" + px(m.ancho) + "**. Has pedido " + pide + ", y eso es solo lo de dentro.") + fuera;
    return "Mide **" + px(m.ancho) + "**, los que has pedido. El relleno y el borde van por dentro, y al texto le quedan **" + es(m.dentro) + "**." + fuera;
  },
  fila(R) {
    const f = R.querySelector(".fila"), t = [...f.children], w = t[0].getBoundingClientRect().width, W = f.getBoundingClientRect().width, ok = t[0].offsetTop === t[1].offsetTop;
    return "La fila mide " + es(W) + ", y cada tarjeta, " + es(w) + ". Juntas suman " + es(2 * w) + ". " + (ok ? "**Caben.**" : "**No caben**, por " + px(2 * w - W) + ", y la segunda se va abajo.");
  },
  hueco(R, v) {
    const [a, b] = R.querySelectorAll(".aviso, .clase"), h = b.offsetTop - a.offsetTop - a.offsetHeight, s = +v.abajo + +v.arriba;
    return "Una pide " + v.abajo + " por debajo y la otra " + v.arriba + " por encima. Entre las dos hay **" + px(h) + "**. " + (h === s ? (s === Math.max(v.abajo, v.arriba) ? "Con uno de los dos a cero no se nota la diferencia." : "Esta vez **se suman**.") : "No se suman: **se queda el mayor**.");
  },
  alto(R) {
    const c = R.querySelector(".tarjeta"), u = c.lastElementChild, b = c.offsetTop + c.offsetHeight - mide(c).borderBottom, f = u.offsetTop + u.offsetHeight, s = f - b;
    return "La caja mide " + es(c.offsetHeight) + " de alto. " + (s > 0 ? "El texto **se sale " + px(s) + "** por debajo y se monta en lo siguiente." : "El texto cabe, y le sobran " + px(b - f) + " por debajo, contando el relleno.");
  },
  escapa(R) {
    const c = R.querySelector(".tarjeta"), t = c.firstElementChild, y = R.querySelector(".hoja").getBoundingClientRect().top, e = c.getBoundingClientRect(), k = R.querySelector(".hoja").getBoundingClientRect().width / R.querySelector(".hoja").offsetWidth || 1;
    const fuera = Math.round((e.top - y) / k), dentro = Math.round((t.getBoundingClientRect().top - e.top) / k);
    return fuera > 0 ? "El título tiene un margen de 30 por encima. Dentro de la caja no hay **ninguno**: los " + fuera + " píxeles han salido **fuera**, y es la caja entera la que ha bajado." : "Ahora sí. Los 30 del margen se quedan **dentro**, y con el relleno el título está a " + px(dentro) + " del borde.";
  },
};
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), M = g("mandos") || [], V = MEMO.get(T) || Object.fromEntries(M.map(m => [m.nombre, m.valor])); MEMO.set(T, V);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="vv"><div class="vv-cab"><span class="vv-tit"></span><span class="vv-etq"></span></div><p class="vv-idea"></p><div class="vv-man">' + M.map((m, i) => m.opciones
    ? '<div class="vv-ops" role="group" data-i="' + i + '">' + m.opciones.map(o => '<button type="button" data-v="' + esc(o[0]) + '">' + esc(o[1]) + "</button>").join("") + "</div>"
    : '<label class="vv-des">' + esc(m.texto) + ': <b></b><input type="range" data-i="' + i + '" min="' + m.min + '" max="' + m.max + '" step="' + (m.paso || 1) + '"></label>').join("") + '</div><div class="vv-dos"><pre class="vv-cod"></pre><div class="vv-esc"><div class="vv-caj"></div></div></div>' + (g("capas") ? '<ul class="vv-ley">' + Object.entries(TONO).map(([k, t]) => '<li><i style="background:' + t + '"></i><span data-k="' + k + '"></span></li>').join("") + "</ul>" : "") + '<p class="vv-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), E = q(".vv-esc"), C = q(".vv-caj"), L = g("lienzo");
  q(".vv-tit").textContent = T; q(".vv-etq").textContent = g("etiqueta") || ""; q(".vv-idea").innerHTML = md(g("idea") || "");
  const R = C.attachShadow({ mode: "open" }), pon = (t, f) => t.replace(/\{(\w+)\}/g, (x, k) => (k in V ? f(V[k]) : x));
  R.innerHTML = "<style>:host{all:initial;display:block}.hoja{position:relative;font:16px/1.4 Arimo,'Liberation Sans',Arial,sans-serif;color:#111;" + (L ? "width:" + L + "px;transform-origin:0 0;" : "") + "}" + (g("base") || "") + '</style><style></style><div class="hoja">' + g("html") + "</div>";
  const css = R.querySelectorAll("style")[1], H = R.querySelector(".hoja"), cuenta = M.find(m => m.cuenta), todos = cuenta ? [...H.querySelectorAll(cuenta.cuenta)] : [];
  function capas() {
    H.querySelectorAll(".vv-capa").forEach(x => x.remove()); const x = H.querySelector(g("capas")), m = mide(x), X = x.offsetLeft, Y = x.offsetTop;
    const pinta = (k, l, t, w, h) => { const d = document.createElement("div"); d.className = "vv-capa"; d.style.cssText = "position:absolute;z-index:-1;left:" + l + "px;top:" + t + "px;width:" + w + "px;height:" + h + "px;background:" + TONO[k]; H.append(d); };
    H.style.isolation = "isolate"; x.style.background = "none";
    pinta("margen", X - m.marginLeft, Y - m.marginTop, m.ancho + m.marginLeft + m.marginRight, m.alto + m.marginTop + m.marginBottom); pinta("borde", X, Y, m.ancho, m.alto);
    pinta("relleno", X + m.borderLeft, Y + m.borderTop, m.ancho - m.borderLeft - m.borderRight, m.alto - m.borderTop - m.borderBottom); pinta("contenido", X + m.borderLeft + m.paddingLeft, Y + m.borderTop + m.paddingTop, m.dentro, m.dentroAlto);
    const n = { margen: "Margen: " + es(m.marginLeft), borde: "Borde: " + es(m.borderLeft), relleno: "Relleno: " + es(m.paddingLeft), contenido: "Contenido: " + es(m.dentro) + " de ancho" }; for (const k in n) q('[data-k="' + k + '"]').textContent = n[k];
  }
  function pinta() {
    M.forEach((m, i) => { if (m.opciones) el.querySelectorAll('.vv-ops[data-i="' + i + '"] button').forEach(b => b.setAttribute("aria-pressed", b.dataset.v === String(V[m.nombre]))); else { const x = q('input[data-i="' + i + '"]'); x.value = V[m.nombre]; x.previousElementSibling.textContent = V[m.nombre] + (m.unidad || ""); } });
    css.textContent = pon(g("css"), v => v); q(".vv-cod").innerHTML = g("css").split(/(\{\w+\})/).map(s => { const k = s.slice(1, -1); return /^\{\w+\}$/.test(s) && k in V ? "<mark>" + esc(V[k]) + "</mark>" : esc(s); }).join("");
    if (cuenta) todos.forEach((x, i) => { x.style.display = i < V[cuenta.nombre] ? "" : "none"; });
    if (L) { const p = E.clientWidth - 28, k = Math.min(1, p / L); H.style.transform = k < 1 ? "scale(" + k + ")" : ""; C.style.width = L * k + "px"; C.style.margin = "0 auto"; C.style.height = H.offsetHeight * k + "px"; }
    if (g("capas")) capas(); q(".vv-narr").innerHTML = md(LEE[g("lee")](R, V));
  }
  el.querySelectorAll("input").forEach(x => x.oninput = () => { V[M[x.dataset.i].nombre] = +x.value; pinta(); });
  el.querySelectorAll(".vv-ops button").forEach(b => b.onclick = () => { V[M[b.parentElement.dataset.i].nombre] = b.dataset.v; pinta(); });
  let w = 0; const o = new ResizeObserver(() => { if (E.clientWidth !== w) { w = E.clientWidth; if (w) pinta(); } }); o.observe(E); pinta(); if (document.fonts) document.fonts.ready.then(() => E.isConnected && pinta());
  return () => o.disconnect();
}
export default { render };
