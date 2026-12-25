// contraste.mjs · ¿Se puede leer? La misma letra en casa y al sol (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// La cuenta es la de las WCAG 2.2: (L1 + 0,05) / (L2 + 0,05). Ese 0,05 es la luz de la sala que rebota en la pantalla.
// «Al sol» repite la cuenta con mucha más luz (SOL) y pinta los colores como quedan con ella: es una aproximación, y así se dice.
const SOL = 0.45, ESTILOS = `
.ct{ --acento:#7A1F36; --suave:#F6F0EE; --fila:#D4D4D4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ct *{ box-sizing:border-box; min-width:0; } .ct p{ margin:0; } .ct-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ct-tit{ font:700 18px/1.2 var(--titulo); } .ct-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; } .ct-idea{ color:var(--sub); max-width:72ch; }
.ct-ops{ display:flex; flex-wrap:wrap; gap:8px; } .ct-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:40px; cursor:pointer; } .ct-ops button:hover{ background:var(--suave); } .ct-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ct :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ct-man{ display:flex; flex-wrap:wrap; gap:12px 26px; align-items:end; font:600 14px/1.3 var(--titulo); } .ct-man label:first-child{ flex:1 1 200px; max-width:300px; } .ct-man b{ color:var(--acento); } .ct input[type=range]{ display:block; width:100%; height:36px; margin:0; accent-color:var(--acento); } .ct input[type=color]{ display:block; width:76px; height:40px; margin-top:4px; padding:3px; border:1px solid var(--tinta); border-radius:8px; background:#fff; cursor:pointer; }
.ct-dos{ display:grid; grid-template-columns:1fr 1fr; gap:14px; } @container (max-width:560px){ .ct-dos{ grid-template-columns:minmax(0,1fr); } } .ct figure{ margin:0; border:1px solid var(--fila); border-radius:8px; overflow:hidden; } .ct figcaption{ display:flex; justify-content:space-between; gap:8px; padding:8px 12px; font:600 13.5px/1.3 var(--titulo); background:#fff; border-bottom:1px solid var(--fila); } .ct-mue{ padding:16px 14px; font:400 16px/1.5 var(--texto); } .ct-mue strong{ display:block; font:400 24px/1.3 var(--texto); margin-bottom:6px; }
.ct-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ct-narr{ min-height:6.4em; } }
`;
const can = h => [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
export const luz = h => { const [r, g, b] = can(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contraste = (a, b, sala = 0.05) => { const x = luz(a), y = luz(b); return (Math.max(x, y) + sala) / (Math.min(x, y) + sala); };
const alSol = h => "#" + can(h).map(c => { const l = (c + SOL) / (1 + SOL), s = l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055; return Math.round(s * 255).toString(16).padStart(2, "0"); }).join("");
const es = x => (Math.floor(x * 100 + 1e-9) / 100).toFixed(2).replace(".", ","), md = t => t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const CASOS = [["#999999", "#ffffff", "Gris claro"], ["#767676", "#ffffff", "Gris justo"], ["#111111", "#ffffff", "Casi negro"], ["#7a1f36", "#ffffff", "El vino del club"], ["#ffffff", "#f2b705", "Blanco sobre amarillo"]];
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), V = MEMO.get(T) || { a: "#999999", b: "#ffffff" }; MEMO.set(T, V);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ct"><div class="ct-cab"><span class="ct-tit"></span><span class="ct-etq"></span></div><p class="ct-idea"></p><div class="ct-ops" role="group" aria-label="Colores de ejemplo">' + CASOS.map((c, i) => '<button type="button" data-i="' + i + '">' + c[2] + "</button>").join("") + '</div><div class="ct-man"><label><span>Gris de la letra: <b></b></span><input type="range" min="0" max="255"></label><label>Letra<input type="color" data-k="a"></label><label>Fondo<input type="color" data-k="b"></label></div><div class="ct-dos">' + ["En casa", "En la calle, al sol"].map(t => "<figure><figcaption><span>" + t + '</span><span class="ct-r"></span></figcaption><div class="ct-mue"><strong>Torneo de invierno</strong>Inscripciones hasta el viernes, en secretaría.</div></figure>').join("") + '</div><p class="ct-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), Q = s => [...el.querySelectorAll(s)]; q(".ct-tit").textContent = T; q(".ct-etq").textContent = g("etiqueta") || ""; q(".ct-idea").textContent = g("idea") || "";
  function pinta() {
    const c = contraste(V.a, V.b), s = contraste(V.a, V.b, SOL), gris = /^#(..)\1\1$/.test(V.a), n = parseInt(V.a.slice(1, 3), 16);
    Q(".ct-ops button").forEach((b, i) => b.setAttribute("aria-pressed", CASOS[i][0] === V.a && CASOS[i][1] === V.b)); q("input[type=range]").value = n; q(".ct-man b").textContent = gris ? n : "no es gris"; Q("input[type=color]").forEach(x => { x.value = V[x.dataset.k]; });
    const [x, y] = Q(".ct-mue"); x.style.color = V.a; x.style.background = V.b; y.style.color = alSol(V.a); y.style.background = alSol(V.b); const [u, v] = Q(".ct-r"); u.textContent = es(c) + " a 1"; v.textContent = "≈ " + es(s) + " a 1";
    q(".ct-narr").innerHTML = md("Contraste: **" + es(c) + "**. " + (c >= 4.5 ? "Llega a 4,5, y vale para cualquier letra." : c >= 3 ? "Llega a 3, no a 4,5: vale para la letra **grande** y no para la normal." : "No llega ni a 3: **no vale** para leer.") + " Al sol se queda en " + es(s) + ".");
  }
  Q(".ct-ops button").forEach((b, i) => b.onclick = () => { [V.a, V.b] = CASOS[i]; pinta(); }); q("input[type=range]").oninput = e => { V.a = "#" + (+e.target.value).toString(16).padStart(2, "0").repeat(3); pinta(); }; Q("input[type=color]").forEach(x => x.oninput = () => { V[x.dataset.k] = x.value; pinta(); });
  pinta();
}
export default { render };
