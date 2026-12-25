// imagen.mjs · Una foto que tarda, o que no llega (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Es una imagen de verdad. La espera se finge (aquí no hay red); el salto del texto y lo que se ve si falla son del navegador de quien lee.
// Mientras espera no se le pone el alt: así los tres motores guardan el mismo hueco que con una descarga lenta (comprobaciones/03.py).
const ESTILOS = `
.im{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.im *{ box-sizing:border-box; min-width:0; } .im p{ margin:0; }
.im-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .im-tit{ font:700 18px/1.2 var(--titulo); } .im-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.im-idea{ color:var(--sub); max-width:72ch; } .im code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.im-ops{ display:flex; flex-wrap:wrap; gap:8px; flex:1 1 100%; } .im-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:40px; cursor:pointer; }
.im-ops button:hover{ background:var(--suave); } .im-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .im :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.im-dos{ display:grid; grid-template-columns:fit-content(52%) minmax(0,1fr); gap:14px; align-items:stretch; } @container (max-width:600px){ .im-dos{ grid-template-columns:minmax(0,1fr); } .im-cod{ order:2; } }
.im-cod{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); } .im-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:0 4px; }
.im-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .im-narr{ min-height:7.8em; } }
.im-dos{ grid-template-columns:fit-content(46%) minmax(0,1fr); } @container (max-width:600px){ .im-dos{ grid-template-columns:minmax(0,1fr); } }
.im-pag{ background:#fff; border:1px solid var(--fila); border-radius:8px; padding:14px; min-height:292px; overflow:hidden; }
.im-fila{ display:flex; flex-wrap:wrap; gap:8px 22px; align-items:center; } .im-fila label{ display:flex; gap:8px; align-items:center; min-height:40px; font:600 14px var(--titulo); cursor:pointer; } .im-fila input{ width:20px; height:20px; accent-color:var(--acento); margin:0; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const A = 260, H = 146, casa = (x, y) => "<rect x='" + x + "' y='" + y + "' width='26' height='26' fill='%237A1F36'/>";
let d = ""; for (let y = 0; y < 5; y++) for (let x = 0; x < 10; x++) if ((x + y) % 2) d += casa(x * 26, y * 26 + 16);
const FOTO = "data:image/svg+xml," + ("<svg xmlns='http://www.w3.org/2000/svg' width='260' height='146'><rect width='260' height='146' fill='%23F1E4D8'/>" + d + "<g fill='%23111'><rect x='112' y='98' width='36' height='9'/><rect x='117' y='64' width='26' height='34'/><rect x='110' y='50' width='40' height='14'/><rect x='110' y='41' width='9' height='10'/><rect x='125' y='41' width='10' height='10'/><rect x='141' y='41' width='9' height='10'/></g></svg>").replace(/</g, "%3C").replace(/>/g, "%3E");
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), S = MEMO.get(T) || { alt: false, med: false, llega: true }; MEMO.set(T, S); let r = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="im"><div class="im-cab"><span class="im-tit"></span><span class="im-etq"></span></div><p class="im-idea"></p><div class="im-fila"><label><input type="checkbox" data-k="med">Con sus medidas</label><label><input type="checkbox" data-k="alt">Con texto alternativo</label></div><div class="im-ops"><button type="button" data-l="1">Cargar: la foto tarda</button><button type="button" data-l="0">Cargar: la foto no llega</button></div><div class="im-dos"><pre class="im-cod"></pre><div class="im-pag"></div></div><p class="im-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), P = q(".im-pag"); q(".im-tit").textContent = T; q(".im-etq").textContent = g("etiqueta") || ""; q(".im-idea").innerHTML = md(g("idea") || "");
  const R = P.attachShadow({ mode: "open" }), di = t => q(".im-narr").innerHTML = md(t), txt = "Una torre en el centro del tablero";
  const cod = () => { q(".im-cod").innerHTML = "&lt;h2>Finales de torre&lt;/h2>\n&lt;img src=\"torre.jpg\"" + (S.med ? "\n  <mark>width=\"" + A + "\" height=\"" + H + "\"</mark>" : "") + (S.alt ? "\n  <mark>alt=\"" + txt + "\"</mark>" : "") + ">\n&lt;p>La clase es el miércoles.&lt;/p>"; el.querySelectorAll("input").forEach(x => x.checked = S[x.dataset.k]); };
  const nada = () => { R.innerHTML = "<style>:host{all:initial;display:block}*{margin:0}div{font:16px/1.45 Arimo,'Liberation Sans',Arial,sans-serif;color:#111}h2{font-size:19px;margin-bottom:8px}p{margin-top:8px}</style><div><h2>Finales de torre</h2><img" + (S.med ? ' width="' + A + '" height="' + H + '"' : "") + "><p>La clase es el miércoles.</p></div>"; };
  function carga(llega) {
    clearTimeout(r); S.llega = llega; nada(); el.querySelectorAll(".im-ops button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.l === "1") === llega)); const i = R.querySelector("img"), p = R.querySelector("p"), y = p.offsetTop; di("Cargando… Empieza a leer el texto de debajo.");
    r = setTimeout(() => { const ya = () => { const s = p.offsetTop - y; di(llega ? (s ? "Ha llegado la foto, y el texto **ha saltado " + s + " píxeles**. Quien estaba leyendo ha perdido la línea." : "Ha llegado la foto y **nada se ha movido**. El navegador le había guardado el sitio.") + (S.alt ? "" : " Y quien no la ve no sabe que está.") : S.alt ? "La foto no ha llegado, pero **se sabe qué había**. Es lo mismo que oirá quien no ve la pantalla." : "La foto no ha llegado, y **nadie sabe qué falta**."); };
      i.onload = i.onerror = () => requestAnimationFrame(ya); if (S.alt) i.alt = txt; i.src = llega ? FOTO : "data:image/png,rota"; }, g("espera") || 1500);
  }
  el.querySelectorAll("input").forEach(x => x.onchange = () => { S[x.dataset.k] = x.checked; cod(); clearTimeout(r); nada(); el.querySelectorAll(".im-ops button").forEach(b => b.setAttribute("aria-pressed", false)); di("Cambiado. Vuelve a cargar la página."); });
  el.querySelectorAll(".im-ops button").forEach(b => b.onclick = () => carga(b.dataset.l === "1")); cod(); nada(); di("Todavía no se ha cargado nada. Elige uno de los dos botones."); return () => clearTimeout(r);
}
export default { render };
