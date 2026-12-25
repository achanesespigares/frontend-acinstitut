// pagina.mjs · Una página entera del club, viva, con el ancho que elijas (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Es el archivo de paginas/, en un marco con ese ancho de verdad y encogido para que quepa: sus @media responden como en esa ventana.
// Directiva: titulo, etiqueta, idea, archivo, anchos [[nombre, ancho, alto]].
const ESTILOS = `
.pg{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pg *{ box-sizing:border-box; min-width:0; } .pg p{ margin:0; } .pg-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pg-tit{ font:700 18px/1.2 var(--titulo); } .pg-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pg-idea{ color:var(--sub); max-width:72ch; } .pg code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pg-ops{ display:flex; flex-wrap:wrap; gap:8px; } .pg-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:44px; cursor:pointer; } .pg-ops button:hover{ background:var(--suave); } .pg-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pg :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pg pre{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); }
.pg-esc{ background:var(--fondo); background-image:radial-gradient(#d9d2d4 1px,transparent 1px); background-size:14px 14px; border-radius:8px; padding:14px; } .pg iframe{ display:block; width:100%; border:1px solid var(--fila); border-radius:6px; background:#fff; }
.pg-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pg-narr{ min-height:7.8em; } }
.pg-vid{ overflow:hidden; margin:0 auto; border:1px solid var(--fila); border-radius:6px; background:#fff; } .pg .pg-vid iframe{ border:0; border-radius:0; max-width:none; transform-origin:0 0; } .pg a{ color:var(--acento); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const raiz = () => (location.pathname.includes("/capitulos/") ? location.origin + location.pathname.split("/capitulos/")[0] + "/paginas/" : new URL("paginas/", document.baseURI).href);
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), K = g("anchos"), S = MEMO.get(T) || { k: 0 }; MEMO.set(T, S); const u = raiz() + g("archivo");
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pg"><div class="pg-cab"><span class="pg-tit"></span><span class="pg-etq"></span></div><p class="pg-idea"></p><div class="pg-ops" role="group">' + K.map((c, i) => '<button type="button" data-k="' + i + '">' + esc(c[0]) + "</button>").join("") + '</div><div class="pg-esc"><div class="pg-vid"><iframe></iframe></div></div><p><a target="_blank" rel="noopener">Abrirla en su propia pestaña</a></p></div>';
  const q = s => el.querySelector(s), f = q("iframe"), E = q(".pg-esc"), V = q(".pg-vid"); q(".pg-tit").textContent = T; q(".pg-etq").textContent = g("etiqueta") || ""; q(".pg-idea").innerHTML = md(g("idea") || ""); f.title = T; f.src = u; q("p > a").href = u;
  function pinta() { const [, W, H] = K[S.k], a = Math.min(E.clientWidth - 30, W), k = a / W; el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.k === S.k)); f.style.width = W + "px"; f.style.height = H + "px"; f.style.transform = "scale(" + k + ")"; V.style.width = a + "px"; V.style.height = H * k + "px"; }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S.k = +b.dataset.k; pinta(); }); if (!MEMO.has(T + "·") && E.clientWidth < 520) { const m = K.findIndex(c => c[1] < 520); if (m > 0) S.k = m; } MEMO.set(T + "·", 1);   // en un móvil, primero la del móvil
  let w = 0; const o = new ResizeObserver(() => { if (E.clientWidth !== w) { w = E.clientWidth; if (w) requestAnimationFrame(() => E.isConnected && pinta()); } }); o.observe(E); pinta(); return () => o.disconnect();
}
export default { render };
