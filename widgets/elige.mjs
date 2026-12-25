// elige.mjs · Casos cortos para decidir (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","casos":[{"texto","de":"SMS · …" (si es un mensaje),"pregunta","opciones":[…],"bien":0,"porque"}]}
const ESTILOS = `
.el{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.el *{ box-sizing:border-box; } .el p{ margin:0; }
.el-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .el-tit{ font:700 18px/1.2 var(--titulo); } .el-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.el-idea{ color:var(--sub); max-width:72ch; } .el code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.el-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.el-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .el-b:hover{ background:var(--suave); } .el button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.el-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .el-b.prim:hover{ background:var(--oscuro); } .el-b:disabled{ opacity:.35; cursor:default; } .el-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .el-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.el-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .el-narr{ min-height:7.8em; } }
.el:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .el:fullscreen .el-tit{ font-size:26px; }
.el-caso{ border:2px solid var(--tinta); padding:16px; display:grid; gap:12px; } .el-t{ font-size:17px; line-height:1.5; } .el-msj{ background:var(--fondo); border-radius:4px 14px 14px 14px; padding:12px 15px; max-width:44ch; } .el-msj small{ display:flex; justify-content:space-between; gap:12px; font:600 12.5px/1.3 var(--titulo); color:var(--banda); margin-bottom:6px; } .el-msj p{ overflow-wrap:anywhere; }
.el-ops{ display:flex; gap:8px; flex-wrap:wrap; } .el-ops .el-b{ text-align:left; padding:8px 15px; } .el-ops .bien{ background:var(--verde); border-color:var(--verde); color:#fff; opacity:1; } .el-ops .mal{ background:#fff; border-color:var(--acento); color:var(--acento); text-decoration:line-through; opacity:1; }
.el-pq{ min-height:4.7em; } @container (max-width:560px){ .el-pq{ min-height:7.8em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
function render({ model, el }) {
  const T = model.get("titulo") || "", K = model.get("casos") || [], S = MEMO.get(T) || { i: 0, d: {} }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="el"><div class="el-cab"><span class="el-tit"></span><span class="el-etq"></span></div><p class="el-idea"></p><div class="el-caso"></div><div class="el-fila"><button type="button" class="el-b el-atras" aria-label="Caso anterior">◀</button><button type="button" class="el-b prim el-sigue">Siguiente ▶</button><span class="el-cuenta"></span></div></div>';
  const q = s => el.querySelector(s); q(".el-tit").textContent = T; q(".el-etq").textContent = model.get("etiqueta") || ""; q(".el-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const c = K[S.i], d = S.d[S.i], ya = d !== undefined;
    q(".el-caso").innerHTML = (c.de ? '<div class="el-msj"><small><span>' + esc(c.de) + "</span><span>Ejemplo</span></small><p>" + md(c.texto) + "</p></div>" : '<p class="el-t">' + md(c.texto) + "</p>") + (c.pregunta ? "<p><b>" + md(c.pregunta) + "</b></p>" : "") +
      '<div class="el-ops">' + c.opciones.map((o, i) => '<button type="button" class="el-b' + (ya && i === c.bien ? " bien" : ya && i === d ? " mal" : "") + '" data-o="' + i + '"' + (ya ? " disabled" : "") + ">" + md(o) + "</button>").join("") + '</div><p class="el-pq" aria-live="polite">' + (ya ? "<b>" + (d === c.bien ? "Sí." : "No.") + "</b> " + md(c.porque) : "") + "</p>";
    q(".el-caso").querySelectorAll("[data-o]").forEach(b => b.onclick = () => { S.d[S.i] = +b.dataset.o; pinta(); q(".el-sigue").disabled || q(".el-sigue").focus({ preventScroll: true }); });
    const n = Object.keys(S.d).length, a = Object.entries(S.d).filter(([i, x]) => K[i].bien === x).length;
    q(".el-cuenta").textContent = (S.i + 1) + " de " + K.length + (n ? " · aciertas " + a + " de " + n : ""); q(".el-atras").disabled = S.i === 0; q(".el-sigue").disabled = S.i === K.length - 1;
  }
  q(".el-sigue").onclick = () => { S.i++; pinta(); }; q(".el-atras").onclick = () => { S.i--; pinta(); }; pinta();
}
export default { render };
