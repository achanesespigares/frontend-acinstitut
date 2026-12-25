// quien.mjs · Quién gana cuando varias reglas hablan de lo mismo (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// El color lo pone el navegador de quien lee, con esas reglas de verdad. El porqué lo cuenta el visualizador, y si no coincidieran lo diría.
// En el capítulo: html (lo que se pinta), mira (de quién se habla), nombre («El párrafo») y reglas:
//   {"sel":".nota","color":"rojo","on":true,"imp":false,"capa":false,"estilo":false}. Con «estilo» va escrita en la propia etiqueta.
const ESTILOS = `
.qg{ --acento:#7A1F36; --suave:#F6F0EE; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.qg *{ box-sizing:border-box; min-width:0; } .qg p{ margin:0; } .qg code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.qg-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .qg-tit{ font:700 18px/1.2 var(--titulo); } .qg-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; } .qg-idea{ color:var(--sub); max-width:72ch; }
.qg ol{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:8px; } .qg li{ display:grid; grid-template-columns:auto minmax(0,1fr) auto auto; gap:6px 12px; align-items:center; margin:0; padding:6px 12px; border:1px solid var(--fila); border-radius:8px; }
.qg li.gana{ border:2px solid var(--acento); padding:5px 11px; background:var(--suave); } .qg li.no{ color:#666; } .qg li label{ display:contents; cursor:pointer; } .qg input{ width:22px; height:22px; margin:0; accent-color:var(--acento); }
.qg li code{ background:none; font-size:14px; padding:0; white-space:pre-wrap; } .qg-peso{ display:flex; gap:4px; font:600 13px/1 var(--mono); } .qg-peso span{ min-width:26px; text-align:center; padding:5px 4px; background:var(--fondo); border-radius:4px; } .qg li.gana .qg-peso span{ background:#fff; } .qg-peso em{ font:600 12px/1.2 var(--titulo); padding:5px 0; }
.qg button{ font:600 13px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 12px; min-height:40px; cursor:pointer; } .qg button:hover{ background:var(--suave); } .qg button:disabled{ border-color:var(--fila); color:#666; background:none; cursor:default; } .qg :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
@container (max-width:560px){ .qg li{ grid-template-columns:auto minmax(0,1fr) auto; } .qg li button{ grid-column:2/-1; justify-self:start; } }
.qg-pie{ font-size:13.5px; color:var(--sub); } .qg-dos{ display:grid; grid-template-columns:1fr 1fr; gap:14px; } @container (max-width:600px){ .qg-dos{ grid-template-columns:minmax(0,1fr); } }
.qg-cod{ margin:0; border:0; background:var(--fondo); border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); } .qg-esc{ border:1px solid var(--fila); border-radius:8px; padding:14px; display:flex; flex-direction:column; justify-content:center; }
.qg-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .qg-narr{ min-height:7.8em; } }
`;
const COLOR = { rojo: "#8b0000", gris: "#696969", verde: "#008000", azul: "#0000ff" }, CSS = { rojo: "darkred", gris: "dimgray", verde: "green", azul: "blue" }, RGB = h => "rgb(" + [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(", ") + ")";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
// Cuántos id, cuántas clases (y atributos, y :estados) y cuántas etiquetas lleva un selector. :where() no pesa.
export function peso(sel) {
  const s = sel.replace(/:where\([^)]*\)/g, ""), n = r => (s.match(r) || []).length;
  return [n(/#[\w-]+/g), n(/\.[\w-]+|\[[^\]]*\]|(?<!:):(?!:)[\w-]+/g), n(/(?<![\w#.:\[="-])[a-z][\w-]*/gi)];
}
const texto = r => r.estilo ? 'style="color: ' + CSS[r.color] + '"' : (r.capa ? "@layer base { " : "") + r.sel + " { color: " + CSS[r.color] + (r.imp ? " !important" : "") + "; }" + (r.capa ? " }" : "");
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), N = g("nombre") || "El párrafo", S = MEMO.get(T) || g("reglas").map(r => ({ ...r, on: r.on !== false })); MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="qg"><div class="qg-cab"><span class="qg-tit"></span><span class="qg-etq"></span></div><p class="qg-idea"></p><ol></ol><p class="qg-pie">Los tres números son lo que pesa: <b>id</b>, <b>clases</b> y <b>etiquetas</b>.</p><div class="qg-dos"><pre class="qg-cod"></pre><div class="qg-esc"><div class="qg-caj"></div></div></div><p class="qg-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s); q(".qg-tit").textContent = T; q(".qg-etq").textContent = g("etiqueta") || ""; q(".qg-idea").innerHTML = md(g("idea") || "");
  const R = q(".qg-caj").attachShadow({ mode: "open" }); R.innerHTML = "<style>:host{all:initial;display:block}.hoja{font:17px/1.5 Arimo,'Liberation Sans',Arial,sans-serif;color:#111}.hoja *{margin:0 0 6px}</style><style></style><div class=\"hoja\">" + g("html") + "</div>";
  const css = R.querySelectorAll("style")[1], X = R.querySelector(g("mira"));
  const clave = r => [r.imp ? 1 : 0, r.estilo ? 1 : 0, !!r.capa === !!r.imp ? 1 : 0, ...(r.estilo ? [0, 0, 0] : peso(r.sel)), S.indexOf(r)];
  const mejor = (a, b) => { const x = clave(a), y = clave(b), i = x.findIndex((v, k) => v !== y[k]); return [x[i] - y[i], i]; };
  function cuenta() {
    const vivas = S.filter(r => r.on), dir = vivas.filter(r => r.estilo || X.matches(r.sel)).sort((a, b) => mejor(b, a)[0]);
    if (dir.length) {
      const [w, s] = dir; if (!s) return [w, "`" + (w.estilo ? "style" : w.sel) + "` es la única que habla de él" + (vivas.length > 1 ? ". Las que hablan de su caja solo cuentan **si nadie habla de él**." : ".")];
      const i = mejor(w, s)[1], p = r => peso(r.sel).join("-");
      return [w, i === 0 ? "`" + w.sel + "` lleva `!important`, y pasa por delante de las demás." : i === 1 ? "La que va escrita en la propia etiqueta pesa **más que toda la hoja**." : i === 2 ? (w.imp ? "Con `!important`, las capas van **al revés**: gana la que está dentro." : "`" + s.sel + "` está en una capa. Lo que va suelto **gana a las capas**, pese lo que pese.") : i < 6 ? "`" + w.sel + "` pesa " + p(w) + " y `" + s.sel + "`, " + p(s) + ". Se comparan de izquierda a derecha, y **gana la que señala mejor**. El orden no importa." : "Pesan lo mismo, " + p(w) + ". Con empate, **gana la última**."];
    }
    for (let a = X.parentElement; a && !a.classList.contains("hoja"); a = a.parentElement) { const d = vivas.filter(r => !r.estilo && a.matches(r.sel)).sort((x, y) => mejor(y, x)[0]); if (d.length) return [d[0], "Nadie habla de él. Lo **hereda** de su caja, que es a la que señala `" + d[0].sel + "`."]; }
    return [null, "Nadie dice nada. Se queda como viene, en negro."];
  }
  function pinta(foco) {
    css.textContent = S.filter(r => r.on && !r.estilo).map(texto).join("\n");
    const e = S.find(r => r.estilo && r.on); X.style.color = e ? CSS[e.color] : "";
    q(".qg-cod").textContent = g("html").replace(g("tras") || "\u0000", x => e ? x + " " + texto(e) : x);
    const [w, por] = cuenta(), real = getComputedStyle(X).color, sale = Object.keys(COLOR).find(k => RGB(COLOR[k]) === real) || "negro";
    q("ol").innerHTML = S.map((r, i) => '<li class="' + (r === w ? "gana" : r.on ? "" : "no") + '"><label><input type="checkbox"' + (r.on ? " checked" : "") + ' data-i="' + i + '"><code>' + esc(texto(r)) + '</code></label><span class="qg-peso">' + (r.estilo ? "<em>en la etiqueta</em>" : peso(r.sel).map(n => "<span>" + n + "</span>").join("")) + "</span>" + (r.estilo ? "<span></span>" : '<button type="button" data-i="' + i + '"' + (i === S.filter(x => !x.estilo).length - 1 ? " disabled>Es la última" : ">Ponla la última") + "</button>") + "</li>").join("");
    q(".qg-narr").innerHTML = md(N + " sale **" + (sale === "negro" ? "negro" : "en " + sale) + "**. " + por + (sale === (w ? w.color : "negro") ? "" : " (Tu navegador ha decidido otra cosa que esta explicación.)"));
    q("ol").querySelectorAll("input").forEach(x => x.onchange = () => { S[x.dataset.i].on = x.checked; pinta('input[data-i="' + x.dataset.i + '"]'); });
    q("ol").querySelectorAll("button").forEach(b => b.onclick = () => { const [r] = S.splice(b.dataset.i, 1), n = S.filter(x => !x.estilo).length; S.splice(n, 0, r); pinta('input[data-i="' + n + '"]'); });
    if (foco) q(foco).focus();
  }
  pinta();
}
export default { render };
