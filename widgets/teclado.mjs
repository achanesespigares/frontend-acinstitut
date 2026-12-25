// teclado.mjs · Una página de verdad, con las teclas a mano (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Sirve el teclado de verdad. Las teclas de debajo hacen lo mismo para quien está con el móvil: siguen el orden de paradas de la página, llevan el foco y pulsan.
// Directiva: titulo, etiqueta, idea, casos [{nombre, codigo (lo que se enseña), html, css, js}], base (CSS que no se enseña), marco (alto), teclas, numeros (pinta el orden de paradas) y lee (qué se cuenta).
const ESTILOS = `
.tc{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111; --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.tc *{ box-sizing:border-box; min-width:0; } .tc p{ margin:0; } .tc-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .tc-tit{ font:700 18px/1.2 var(--titulo); } .tc-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.tc-idea{ color:var(--sub); max-width:72ch; } .tc code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.tc-ops{ display:flex; flex-wrap:wrap; gap:8px; } .tc-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:44px; cursor:pointer; } .tc-ops button:hover{ background:var(--suave); } .tc-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .tc :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.tc pre{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); }
.tc-esc{ background:var(--fondo); background-image:radial-gradient(#d9d2d4 1px,transparent 1px); background-size:14px 14px; border-radius:8px; padding:14px; } .tc iframe{ display:block; width:100%; border:1px solid var(--fila); border-radius:6px; background:#fff; }
.tc-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .tc-narr{ min-height:7.8em; } }
.tc-tec{ display:flex; flex-wrap:wrap; gap:8px; justify-content:center; padding-top:12px; } .tc-tec button{ font:600 14px/1 var(--mono); color:var(--tinta); background:#fff; border:1px solid #8a8a8a; border-bottom-width:4px; border-radius:7px; min-height:44px; min-width:46px; padding:0 13px; cursor:pointer; } .tc-tec button:active{ border-bottom-width:1px; translate:0 3px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const limpio = x => (x ? (x.getAttribute("aria-label") || x.textContent).replace(/\s+/g, " ").trim() : "");
const seVe = x => x.getClientRects().length > 0 && getComputedStyle(x).visibility !== "hidden";
// Las paradas del tabulador, en su orden: primero las de tabindex positivo; después, las demás según el HTML
export function paradas(R) {
  const l = [...R.querySelectorAll("a[href],button,input,select,textarea,summary,[tabindex]")].filter(x => x.tabIndex >= 0 && !x.disabled && !x.closest("[inert]") && seVe(x));
  return [...l.filter(x => x.tabIndex > 0).sort((a, b) => a.tabIndex - b.tabIndex), ...l.filter(x => !x.tabIndex)];
}
export function siguiente(R, atras) {
  const l = paradas(R), a = R.activeElement, i = l.indexOf(a); if (i >= 0) return l[i + (atras ? -1 : 1)] || null; if (!a || a === R.body) return atras ? l[l.length - 1] : l[0];
  return (atras ? l.reverse() : l).find(x => a.compareDocumentPosition(x) & (atras ? 2 : 4)) || null;
}
const N = (n, a, b) => n + " " + (n === 1 ? a : b), donde = (R, I) => { const a = R.activeElement; return !a || a === R.body ? (I.t ? "**fuera de la página**: se ha acabado el recorrido" : "") : a.localName === "main" ? "al principio de **lo principal**" : "en **«" + limpio(a) + "»**"; };
const LEE = {
  boton(R, I, k) {
    const b = R.querySelector("#b"), l = paradas(R), n = I.w.apuntados, en = R.activeElement === b;
    if (!I.t && !I.clic) return "Hay " + N(l.length, "parada", "paradas") + " en esta página. Apúntate **solo con el teclado**.";
    if (n > 2) return I.clic ? "Apuntado, con el ratón o con el dedo. Ahora prueba **solo con el teclado**." : "**Apuntado**, sin tocar el ratón. Ha bastado con llegar y pulsar.";
    return !l.includes(b) ? "El teclado está " + (donde(R, I) || "sin empezar") + ". «Apuntarme» **no es una parada**: pasa de largo. Con el dedo, en cambio, funciona." : en ? (I.pulsa ? "Has pulsado, y **no pasa nada**. Se llega hasta él, pero a un `div` nadie le ha enseñado a hacer caso a Intro." : "Estás en «Apuntarme». Pulsa **Intro** o la **barra espaciadora**.") : "El teclado está " + donde(R, I) + ".";
  },
  contorno(R, I) {
    const a = R.activeElement, c = a && a !== R.body && getComputedStyle(a), ve = c && c.outlineStyle !== "none" && parseFloat(c.outlineWidth) > 0;
    if (!I.t) return "Pulsa **Tab** tres o cuatro veces, y señala con el dedo dónde está el teclado."; if (!c) return "Has salido de la página. Vuelve con **⇧ Tab**, o cambia de opción.";
    return ve ? "Llevas " + N(I.t, "tecla", "teclas") + ", y se ve: está " + donde(R, I) + "." : "Llevas " + N(I.t, "tecla", "teclas") + ". El teclado está en un botón, y la página **no dice en cuál**. Si pulsas Intro, ¿qué va a pasar?";
  },
  orden(R, I) {
    const l = paradas(R), v = [...l].sort((a, b) => { const x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return Math.abs(x.top - y.top) > 8 ? x.top - y.top : x.left - y.left; }), igual = v.every((x, i) => x === l[i]);
    return "Con los ojos se lee: " + v.map(limpio).join(", ") + ". El teclado va: **" + l.map(limpio).join(", ") + "**. " + (igual ? "Es el mismo camino." : "**No coinciden**, y el teclado da saltos.");
  },
  salto(R, I) {
    const b = R.querySelector("#apuntar"), en = R.activeElement === b; if (en) I.meta = I.meta || I.t;
    return !I.t ? "Llega hasta «Apuntarme», dentro de la página, y cuenta las teclas." : en ? "Has llegado en **" + I.meta + " teclas**. " + (I.meta > 6 ? "Y en la página siguiente, el mismo menú **otra vez**." : "El menú sigue ahí para quien lo quiera.") : "Llevas " + N(I.t, "tecla", "teclas") + ". Estás " + (donde(R, I) || "al principio") + ".";
  },
  grupo(R, I) {
    const l = paradas(R), m = R.querySelector('[aria-checked="true"]'), n = l.filter(x => x.closest("[role=radiogroup]")).length;
    return "Los días son **" + N(n, "parada", "paradas") + "** del tabulador, de " + l.length + " que tiene la página. Marcado, **" + limpio(m) + "**. " + (!I.t ? "Llega hasta «Apuntarme»." : R.activeElement && R.activeElement.id === "apuntar" ? "Has llegado en " + N(I.t, "tecla", "teclas") + "." : "Estás " + (donde(R, I) || "fuera") + "." + (n === 1 && R.activeElement && R.activeElement.closest("[role=radiogroup]") ? " Prueba las **flechas**." : ""));
  },
};
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), K = g("casos"), S = MEMO.get(T) || { k: 0 }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="tc"><div class="tc-cab"><span class="tc-tit"></span><span class="tc-etq"></span></div><p class="tc-idea"></p><div class="tc-ops" role="group">' + K.map((c, i) => '<button type="button" data-k="' + i + '">' + esc(c.nombre) + "</button>").join("") + '</div><div class="tc-esc"><div class="tc-caj"></div><div class="tc-tec" role="group" aria-label="Teclas">' + g("teclas").map(t => '<button type="button" data-t="' + esc(t) + '">' + esc(t) + "</button>").join("") + '</div></div><p class="tc-narr" aria-live="polite"></p><pre></pre></div>';
  const q = s => el.querySelector(s); q(".tc-tit").textContent = T; q(".tc-etq").textContent = g("etiqueta") || ""; q(".tc-idea").innerHTML = md(g("idea") || "");
  let R = null, I = {};
  const cuenta = () => { if (R && el.isConnected) q(".tc-narr").innerHTML = md(LEE[g("lee")](R, I, S.k)); };
  const alto = () => { if (R) { const f = q("iframe"); f.style.height = Math.max(g("marco"), R.body.offsetHeight + 2) + "px"; } };   // que en el móvil quepa todo
  function numera() { alto(); if (!g("numeros") || !R) return; R.querySelectorAll(".n").forEach(x => x.remove()); paradas(R).forEach((x, i) => { const c = x.getBoundingClientRect(), n = R.createElement("i"); n.className = "n"; n.setAttribute("aria-hidden", "true"); n.textContent = i + 1; n.style.left = c.left - 9 + I.w.scrollX + "px"; n.style.top = c.top - 9 + I.w.scrollY + "px"; R.body.append(n); }); }
  function marca(x) { R.querySelectorAll("[data-foco]").forEach(y => y.removeAttribute("data-foco")); if (x) x.setAttribute("data-foco", ""); }
  function ve(x) { if (x) { if (R.activeElement === R.body) I.w.focus(); x.focus(); marca(x); }   // Firefox no le da el foco a un marco nuevo si no se le pide antes
    else { if (R.activeElement) R.activeElement.blur(); marca(null); } }
  // Una tecla de las de debajo: primero se la damos al programa de la página; si no la quiere, hace lo que haría el navegador
  function tecla(t) {
    const a = R.activeElement && R.activeElement !== R.body ? R.activeElement : null, key = { Intro: "Enter", Espacio: " ", "←": "ArrowLeft", "→": "ArrowRight" }[t]; I.t++; I.clic = false; I.propia = true; I.pulsa = key === "Enter" || key === " ";
    if (t === "Tab" || t === "⇧ Tab") ve(siguiente(R, t !== "Tab"));
    else if (a) { const sigue = a.dispatchEvent(new I.w.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })); if (sigue && (a.localName === "button" || (a.localName === "a" && key === "Enter"))) a.click(); if (R.activeElement !== a) marca(R.activeElement === R.body ? null : R.activeElement); }
    I.propia = false; cuenta();
  }
  function carga() {
    const c = K[S.k], f = document.createElement("iframe"); R = null; f.title = T; f.style.height = g("marco") + "px"; el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.k === S.k)); q("pre").textContent = c.codigo;
    f.onload = () => {
      R = f.contentDocument; I = { t: 0, clic: false, w: f.contentWindow };
      R.addEventListener("pointerdown", () => { I.w.focus(); marca(null); }, true);
      R.addEventListener("keydown", e => { if (I.propia || !/^(Tab|Enter| |Arrow.*)$/.test(e.key)) return; I.t++; I.clic = false; I.pulsa = e.key === "Enter" || e.key === " "; marca(null); setTimeout(cuenta, 30); }, true); R.addEventListener("focusin", () => setTimeout(cuenta, 0));
      R.addEventListener("click", e => { const a = e.target.closest("a"); if (a) { e.preventDefault(); const d = a.hash && R.querySelector(a.hash); if (d) { d.scrollIntoView(); d.focus(); } } if (e.detail) { I.clic = true; I.propia || setTimeout(cuenta, 0); } });
      if (R.fonts) R.fonts.ready.then(numera); numera(); cuenta();
    };
    // Lo que enseña :focus-visible, también con las teclas de debajo
    const css = (g("base") + (c.css || "")).replaceAll(":focus-visible", ":is(:focus-visible,[data-foco])");
    f.srcdoc = '<!doctype html><html lang="es"><head><style>body{margin:0;padding:16px;position:relative;font:16px/1.4 Arimo,"Liberation Sans",Arial,sans-serif;color:#111;background:#fff}:where([data-foco]){outline:auto 2px #1a5fb4}.n{position:absolute;z-index:9;pointer-events:none;width:20px;height:20px;border-radius:50%;background:#111;color:#fff;font:700 12px/20px Montserrat,Arial,sans-serif;text-align:center}' + css + "</style></head><body>" + c.html + "<script>var apuntados=2;" + (c.js || "") + "</" + "script></body></html>"; q(".tc-caj").replaceChildren(f);
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S.k = +b.dataset.k; carga(); });
  el.querySelectorAll("[data-t]").forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onmousedown = e => e.preventDefault(); b.onclick = () => R && tecla(b.dataset.t); });
  let w = 0; const o = new ResizeObserver(() => { const x = q(".tc-esc").clientWidth; if (x !== w) { w = x; setTimeout(() => { if (R && el.isConnected) { numera(); cuenta(); } }, 60); } }); o.observe(q(".tc-esc")); carga(); return () => o.disconnect();
}
export default { render };
