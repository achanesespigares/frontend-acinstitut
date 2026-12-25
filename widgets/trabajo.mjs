// trabajo.mjs · Cuánto trabajo le das al navegador (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Los tiempos se miden en el aparato de quien lee, con performance.now(). Cambian de uno a otro, y de una vez a otra.
// En el capítulo: {"modo":"mezcla"} (leer y escribir medidas), {"modo":"bolas"} (left y transform con el programa ocupado) o {"modo":"espera"} (del toque al siguiente dibujo).
const ESTILOS = `
.tb{ --acento:#7A1F36; --suave:#F6F0EE; --fila:#D4D4D4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.tb *{ box-sizing:border-box; min-width:0; } .tb p{ margin:0; } .tb-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .tb-tit{ font:700 18px/1.2 var(--titulo); } .tb-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; } .tb-idea{ color:var(--sub); max-width:72ch; }
.tb label{ font:600 14px/1.3 var(--titulo); max-width:280px; } .tb label b{ color:var(--acento); } .tb input{ display:block; width:100%; height:36px; margin:0; accent-color:var(--acento); }
.tb-ops{ display:flex; flex-wrap:wrap; gap:8px; } .tb button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 16px; min-height:44px; cursor:pointer; } .tb button:hover{ background:var(--suave); } .tb :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.tb-dos{ display:grid; grid-template-columns:1fr 1fr; gap:14px; } @container (max-width:620px){ .tb-dos{ grid-template-columns:minmax(0,1fr); } } .tb pre{ margin:0; border:0; background:#F4F4F4; border-radius:8px; padding:12px 14px; font:500 13px/1.6 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); } .tb-col{ display:flex; flex-direction:column; gap:8px; } .tb-col pre{ flex:1; }
.tb-t{ font:700 22px/1.2 var(--titulo); color:var(--acento); min-height:27px; } .tb-obra{ height:0; overflow:hidden; visibility:hidden; } .tb-obra i{ display:inline-block; height:4px; width:50%; }
.tb-pista{ position:relative; height:104px; background:#F4F4F4; border-radius:8px; overflow:hidden; } .tb-pista span{ position:absolute; left:14px; font:500 13px var(--mono); } .tb-pista span:nth-of-type(1){ top:6px; } .tb-pista span:nth-of-type(2){ top:56px; } .tb-bola{ position:absolute; left:14px; width:22px; height:22px; border-radius:50%; background:var(--acento); } .tb-bola.a{ top:27px; } .tb-bola.b{ top:77px; background:#0b6b62; }
@keyframes tb-left{ to{ left:calc(100% - 36px); } } @keyframes tb-tr{ to{ transform:translateX(calc(var(--va) * 1px)); } } .tb-pista.va .a{ animation:tb-left .9s linear 6 alternate; } .tb-pista.va .b{ animation:tb-tr .9s linear 6 alternate; }
.tb-dice{ font:600 15px/1.3 var(--titulo); min-height:44px; display:flex; align-items:center; } .tb-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .tb-narr{ min-height:7.8em; } }
`;
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), md = t => t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>"), ms = x => (x < 10 ? x.toFixed(1).replace(".", ",") : Math.round(x)) + " ms";
const ocupa = t => { const f = performance.now() + t; while (performance.now() < f); };
const MEZCLA = 'for (const x of cajas) {\n  const ancho = padre.offsetWidth;\n  x.style.width = ancho / 3 + "px";\n}', TURNOS = 'const ancho = padre.offsetWidth;\n\nfor (const x of cajas) {\n  x.style.width = ancho / 3 + "px";\n}';
// Las dos maneras del apartado 1. Devuelven lo que han tardado, contando la última medida.
export function mide(padre, mezcla) {
  const cajas = [...padre.children]; cajas.forEach(x => { x.style.width = ""; }); void padre.offsetWidth; const t = performance.now();
  if (mezcla) for (const x of cajas) { const ancho = padre.offsetWidth; x.style.width = ancho / 3 + "px"; } else { const ancho = padre.offsetWidth; for (const x of cajas) x.style.width = ancho / 3 + "px"; }
  void padre.offsetHeight; return performance.now() - t;
}
function render({ model, el }) {
  const g = k => model.get(k), modo = g("modo"), dentro = { mezcla: '<label>Cajas: <b></b><input type="range" min="100" max="2000" step="100" value="600"></label><div class="tb-dos">' + [["Mezclado", MEZCLA], ["Por turnos", TURNOS]].map((x, i) => '<div class="tb-col"><pre>' + esc(x[1]) + '</pre><div class="tb-ops"><button type="button" data-i="' + i + '">' + x[0] + '</button></div><p class="tb-t"></p></div>').join("") + '</div><div class="tb-obra" aria-hidden="true"></div>',
    bolas: '<div class="tb-ops"><button type="button">Empieza</button></div><div class="tb-pista"><span>left</span><span>transform</span><div class="tb-bola a"></div><div class="tb-bola b"></div></div>',
    espera: '<label>El cálculo dura: <b></b><input type="range" min="0" max="1000" step="50" value="600"></label><div class="tb-ops"><button type="button" data-i="0">Todo seguido</button><button type="button" data-i="1">Primero avisa, y a trozos</button></div><p class="tb-dice"></p>' }[modo];
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="tb"><div class="tb-cab"><span class="tb-tit"></span><span class="tb-etq"></span></div><p class="tb-idea"></p>' + dentro + '<p class="tb-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), Q = s => [...el.querySelectorAll(s)], di = t => { q(".tb-narr").innerHTML = md(t); }; q(".tb-tit").textContent = g("titulo"); q(".tb-etq").textContent = g("etiqueta") || ""; q(".tb-idea").innerHTML = md(g("idea") || "");
  const reloj = []; const luego = (f, t) => reloj.push(setTimeout(() => el.isConnected && f(), t));
  if (modo === "mezcla") {
    const r = q("input"), T = [null, null]; const pon = () => { q("label b").textContent = r.value; T.fill(null); Q(".tb-t").forEach(x => { x.textContent = ""; }); di("Pulsa los dos botones. Hacen exactamente lo mismo."); }; r.oninput = pon; pon();
    Q("button").forEach((b, i) => b.onclick = () => {
      const o = q(".tb-obra"); o.style.width = "600px"; o.innerHTML = "<i></i>".repeat(+r.value); T[i] = mide(o, i === 0); o.innerHTML = ""; Q(".tb-t")[i].textContent = ms(T[i]);
      const [m, t] = T; di(m === null || t === null ? "**" + ms(T[i]) + "** en tu aparato. Ahora, el otro." : "Mismo resultado. " + (m > t * 1.5 ? "Mezclado tarda **" + Math.round(m / Math.max(t, .1)) + " veces más**" : "Con tan pocas cajas casi no se nota: sube el mando") + (m > 16.7 ? ", y con " + ms(m) + " se pierden **" + Math.floor(m / 16.7) + "** dibujos." : "."));
    });
  } else if (modo === "bolas") {
    di("Las dos bolas van de lado a lado. A mitad, el programa se queda **ocupado un segundo**, sin atender a nadie.");
    q("button").onclick = () => {
      const p = q(".tb-pista"); if (matchMedia("(prefers-reduced-motion: reduce)").matches) return di("Tu aparato pide menos movimiento, y no las muevo. Lo que verías: la de `left` se queda clavada un segundo. La de `transform`, ni se entera.");
      reloj.splice(0).forEach(clearTimeout); p.style.setProperty("--va", p.clientWidth - 50); p.classList.remove("va"); void p.offsetWidth; p.classList.add("va"); di("Se mueven las dos. Atento…");
      luego(() => { ocupa(1000); di("¿Lo has visto? El programa ha estado un segundo ocupado. La de `left` **se ha parado**, porque necesita que alguien coloque la página en cada dibujo. La de `transform` **ha seguido**, si tu navegador se la encarga a otro. ¿También se ha parado? Entonces el tuyo no lo hace."); }, 1700); luego(() => p.classList.remove("va"), 5600);
    };
  } else {
    const r = q("input"), D = q(".tb-dice"), pon = () => { q("label b").textContent = r.value + " ms"; }; r.oninput = pon; pon(); di("Pulsa los dos botones y fíjate en cuánto tarda **en cambiar algo** desde que tocas.");
    const visto = f => requestAnimationFrame(() => { const c = new MessageChannel(); c.port1.onmessage = f; c.port2.postMessage(0); });
    Q("button").forEach((b, i) => b.onclick = async e => {
      const t0 = Math.min(e.timeStamp, performance.now()), D_ = +r.value, fin = () => visto(() => { const t = performance.now() - t0; di("Desde que has tocado hasta que ha cambiado algo: **" + ms(t) + "**. " + (t <= 200 ? "Por debajo de 200 se nota **inmediato**." : t <= 500 ? "Entre 200 y 500, **se nota**." : "Por encima de 500 parece **roto**.") + (i ? " El cálculo ha tardado lo mismo o un poco más, pero tú lo has sabido desde el principio." : "")); });
      if (!i) { ocupa(D_); D.textContent = "Calculado."; return fin(); }
      D.textContent = "Calculando…"; fin(); await new Promise(f => setTimeout(f, 30)); for (let x = 0; x < D_; x += 25) { ocupa(Math.min(25, D_ - x)); await new Promise(f => setTimeout(f)); } if (el.isConnected) D.textContent = "Calculado.";
    });
  }
  return () => reloj.forEach(clearTimeout);
}
export default { render };
