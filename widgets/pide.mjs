// pide.mjs · Lo que tu aparato ya ha dicho de ti (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Son las respuestas del navegador de quien lee a las preguntas de @media. No se guardan ni se envían. Cambian solas si cambia el ajuste.
// En el capítulo: {"modo":"lista"} o {"modo":"mueve"} (una cinta que solo se mueve si el aparato no pide calma).
const ESTILOS = `
.pd{ --acento:#7A1F36; --suave:#F6F0EE; --fila:#D4D4D4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pd *{ box-sizing:border-box; min-width:0; } .pd p{ margin:0; } .pd-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pd-tit{ font:700 18px/1.2 var(--titulo); } .pd-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; } .pd-idea{ color:var(--sub); max-width:72ch; }
.pd ul{ list-style:none; margin:0; padding:0; } .pd li{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,.8fr); gap:4px 14px; align-items:baseline; margin:0; padding:9px 2px; border-top:1px solid var(--fila); } .pd li:last-child{ border-bottom:1px solid var(--fila); } .pd li b{ font:700 15px/1.3 var(--titulo); color:var(--acento); }
.pd code{ font:500 13px var(--mono); background:none; padding:0; color:var(--sub); overflow-wrap:anywhere; } @container (max-width:560px){ .pd li{ grid-template-columns:minmax(0,1fr) auto; } .pd li code{ grid-column:1/-1; grid-row:2; } }
.pd button{ align-self:start; font:600 14px/1.2 var(--titulo); color:#fff; background:var(--tinta); border:1px solid var(--tinta); border-radius:999px; padding:8px 18px; min-height:44px; cursor:pointer; } .pd :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pd-pista{ background:#F4F4F4; border-radius:8px; padding:18px 14px; overflow:hidden; } .pd-cinta{ width:max-content; background:var(--acento); color:#fff; font:600 16px/1.3 var(--titulo); padding:10px 16px; border-radius:6px; }
@keyframes pd-va{ to{ transform:translateX(70px); } } .pd-cinta.va{ animation:pd-va .5s ease-in-out 6 alternate; } @media (prefers-reduced-motion:reduce){ .pd-cinta.va{ animation:none; } }
.pd-narr{ padding:10px 12px; background:var(--suave); min-height:3em; }
`;
const si = q => matchMedia(q).matches;
export const PIDE = [
  ["Claro u oscuro", "(prefers-color-scheme: dark)", () => (si("(prefers-color-scheme: dark)") ? "Oscuro" : "Claro")],
  ["Menos movimiento", "(prefers-reduced-motion: reduce)", () => (si("(prefers-reduced-motion: reduce)") ? "Sí, menos" : "No lo pide")],
  ["Más contraste", "(prefers-contrast: more)", () => (si("(prefers-contrast: more)") ? "Sí, más" : si("(prefers-contrast: less)") ? "Pide menos" : si("(prefers-contrast: custom)") ? "A su manera" : "No lo pide")],
  ["Colores impuestos", "(forced-colors: active)", () => (si("(forced-colors: active)") ? "Sí" : "No")],
  ["Con qué señalas", "(pointer: coarse)", () => (si("(pointer: coarse)") ? "Un dedo" : si("(pointer: fine)") ? "Un ratón" : "Nada que señale")],
  ["Pasar por encima", "(hover: hover)", () => (si("(hover: hover)") ? "Puedes" : "No puedes")],
  ["La ventana", "(width >= …)", () => innerWidth + " × " + innerHeight],
];
function render({ model, el }) {
  const g = k => model.get(k), lista = g("modo") !== "mueve";
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pd"><div class="pd-cab"><span class="pd-tit"></span><span class="pd-etq"></span></div><p class="pd-idea"></p>' + (lista ? "<ul>" + PIDE.map(p => "<li><span>" + p[0] + "</span><code>" + p[1].replace(/>/g, "&gt;") + "</code><b></b></li>").join("") + "</ul>" : '<button type="button">Mueve la cinta</button><div class="pd-pista"><div class="pd-cinta">Torneo de invierno</div></div><p class="pd-narr" aria-live="polite"></p>') + "</div>";
  const q = s => el.querySelector(s); q(".pd-tit").textContent = g("titulo"); q(".pd-etq").textContent = g("etiqueta") || ""; q(".pd-idea").textContent = g("idea") || "";
  const ms = PIDE.slice(0, 6).map(p => matchMedia(p[1]));
  const pinta = () => { if (lista) el.querySelectorAll("li b").forEach((b, i) => { b.textContent = PIDE[i][2](); }); else q(".pd-narr").textContent = si("(prefers-reduced-motion: reduce)") ? "Tu aparato pide menos movimiento. La regla lo respeta, y la cinta se queda quieta." : "Tu aparato no ha pedido calma, y la cinta se mueve. Seis veces, y se para."; };
  if (!lista) q("button").onclick = () => { const c = q(".pd-cinta"); c.classList.remove("va"); void c.offsetWidth; c.classList.add("va"); pinta(); };
  ms.forEach(m => m.addEventListener("change", pinta)); addEventListener("resize", pinta); pinta();
  return () => { ms.forEach(m => m.removeEventListener("change", pinta)); removeEventListener("resize", pinta); };
}
export default { render };
