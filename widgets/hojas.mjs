// hojas.mjs · Lo que sale por la impresora (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Ninguna hoja está dibujada: cada paso es la misma página con unas líneas más, impresa en A4 por un Chrome de verdad y sin colores de fondo (herramientas/graba-hojas.py). Las imágenes están en paginas/hojas.
// Directiva: titulo, etiqueta, idea, pasos [{nombre, hojas, css, nota}].
const ESTILOS = `
.hj{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.hj *{ box-sizing:border-box; min-width:0; } .hj p{ margin:0; } .hj-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .hj-tit{ font:700 18px/1.2 var(--titulo); } .hj-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.hj-idea{ color:var(--sub); max-width:72ch; } .hj code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.hj-ops{ display:flex; flex-wrap:wrap; gap:8px; } .hj-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:44px; cursor:pointer; } .hj-ops button:hover{ background:var(--suave); } .hj-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .hj :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.hj pre{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); }
.hj-esc{ background:var(--fondo); background-image:radial-gradient(#d9d2d4 1px,transparent 1px); background-size:14px 14px; border-radius:8px; padding:14px; } .hj iframe{ display:block; width:100%; border:1px solid var(--fila); border-radius:6px; background:#fff; }
.hj-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .hj-narr{ min-height:7.8em; } }
.hj-mesa{ background:#8a8a8a; border-radius:8px; padding:14px; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:12px; min-height:230px; align-content:start; } @container (max-width:560px){ .hj-mesa{ grid-template-columns:repeat(2,minmax(0,1fr)); min-height:455px; } } .hj-mesa a{ display:block; background:#fff; box-shadow:0 2px 7px rgba(0,0,0,.35); aspect-ratio:210/297; } .hj-mesa img{ display:block; width:100%; height:100%; margin:0; } .hj-mesa.una{ grid-template-columns:minmax(0,340px); justify-content:center; } .hj .hj-mesa :focus-visible{ outline-color:#fff; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const raiz = () => (location.pathname.includes("/capitulos/") ? location.origin + location.pathname.split("/capitulos/")[0] + "/paginas/" : new URL("paginas/", document.baseURI).href);
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), K = g("pasos"), S = MEMO.get(T) || { k: 0 }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="hj"><div class="hj-cab"><span class="hj-tit"></span><span class="hj-etq"></span></div><p class="hj-idea"></p><div class="hj-ops" role="group">' + K.map((c, i) => '<button type="button" data-k="' + i + '">' + (i + 1) + " · " + esc(c.nombre) + "</button>").join("") + '</div><div class="hj-mesa"></div><p class="hj-narr" aria-live="polite"></p><pre></pre></div>';
  const q = s => el.querySelector(s); q(".hj-tit").textContent = T; q(".hj-etq").textContent = g("etiqueta") || ""; q(".hj-idea").innerHTML = md(g("idea") || "");
  function pinta() {
    const c = K[S.k], n = c.hojas; el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.k === S.k)); q(".hj-mesa").classList.toggle("una", n === 1);
    q(".hj-mesa").innerHTML = Array.from({ length: n }, (x, i) => { const u = raiz() + "hojas/" + (S.k + 1) + "-" + (i + 1) + ".png"; return '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img src="' + esc(u) + '" width="910" height="1286" alt="Hoja ' + (i + 1) + " de " + n + '. Se abre en grande."></a>'; }).join("");
    q(".hj-narr").innerHTML = md("**" + n + (n === 1 ? " hoja" : " hojas") + ".** " + c.nota); q("pre").textContent = c.css;
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S.k = +b.dataset.k; pinta(); }); pinta();
}
export default { render };
