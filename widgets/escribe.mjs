// escribe.mjs · Escribe HTML y mira qué entiende el navegador (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// El navegador de quien lee es quien analiza el texto (DOMParser). El resultado va en un marco aparte y sin permisos: no puede ejecutar nada ni salir de ahí.
// Directiva: titulo, etiqueta, idea, casos [{nombre, html, nota}], lee ("cajas" | "indice" | "enlaces"), base (CSS que no se enseña), desde (dirección de la página, para los enlaces), entera (enseña también html, head y body).
const ESTILOS = `
.es{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.es *{ box-sizing:border-box; min-width:0; } .es p{ margin:0; }
.es-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .es-tit{ font:700 18px/1.2 var(--titulo); } .es-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.es-idea{ color:var(--sub); max-width:72ch; } .es code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.es-ops{ display:flex; flex-wrap:wrap; gap:8px; flex:1 1 100%; } .es-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:40px; cursor:pointer; }
.es-ops button:hover{ background:var(--suave); } .es-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .es :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.es-dos{ display:grid; grid-template-columns:fit-content(52%) minmax(0,1fr); gap:14px; align-items:stretch; } @container (max-width:600px){ .es-dos{ grid-template-columns:minmax(0,1fr); } .es-cod{ order:2; } }
.es-cod{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); } .es-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:0 4px; }
.es-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .es-narr{ min-height:7.8em; } }
.es-dos{ grid-template-columns:repeat(2,minmax(0,1fr)); } @container (max-width:600px){ .es-dos{ grid-template-columns:minmax(0,1fr); } }
.es-rot{ font:600 13px/1.3 var(--titulo); color:var(--banda); display:block; margin-bottom:5px; } .es-col{ display:flex; flex-direction:column; }
.es textarea{ flex:1; width:100%; min-height:150px; resize:vertical; background:var(--fondo); border:1px solid var(--fila); border-radius:8px; padding:12px 14px; font:500 13.5px/1.6 var(--mono); color:var(--tinta); display:block; }
.es iframe{ flex:1; width:100%; min-height:170px; border:1px solid var(--fila); border-radius:8px; background:#fff; display:block; }
.es-pan{ border:1px solid var(--fila); border-radius:8px; padding:12px; overflow-x:auto; min-height:90px; }
.es-n{ border:1.5px solid var(--acento); border-radius:6px; padding:5px 7px 7px; margin-top:6px; background:rgba(122,31,54,.035); } .es-n:first-child{ margin-top:0; } .es-n > b{ font:600 12.5px/1.3 var(--mono); color:var(--acento); display:block; } .es-n > b i{ font:400 12.5px/1.3 var(--texto); color:var(--banda); }
.es-n.puesta{ border-style:dashed; border-color:var(--verde); background:rgba(11,107,98,.05); } .es-n.puesta > b{ color:var(--verde); } .es-n p{ font-size:14px; line-height:1.4; margin:3px 0 0; }
.es-n.linea{ display:inline-block; vertical-align:top; margin-right:6px; } .es-in{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px; } .es-in ul{ list-style:none; margin:0; padding:0; } .es-in li{ margin:0; padding:4px 0; border-top:1px solid var(--fila); } .es-in li small{ font:600 12px var(--mono); color:var(--acento); margin-right:7px; } .es-in em{ color:var(--banda); }
.es-tab{ border-collapse:collapse; width:100%; font-size:14px; margin:0; display:table; } .es-tab th{ font:600 13px var(--titulo); color:var(--banda); } .es-tab th,.es-tab td{ text-align:left; vertical-align:top; padding:6px 12px 6px 0; border:0; border-top:1px solid var(--fila); background:none; overflow-wrap:anywhere; } .es-tab tr:first-child th{ border-top:0; } .es-tab th,.es-tab td:first-child{ overflow-wrap:normal; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const HUECO = new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]), RENGLON = new Set(["a","strong","em","b","i","span","code","br","img","small","input","button","label","select","time","mark"]);
const limpio = t => t.replace(/\s+/g, " ").trim(), analiza = t => new DOMParser().parseFromString(t, "text/html");
// ¿Estaba esa etiqueta en el texto, o la ha puesto el navegador? Se cuentan las que hay escritas y se van gastando.
export function cajas(html, entera) {
  const d = analiza(html), hay = {}; for (const m of html.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<([a-zA-Z][\w-]*)/g)) { const k = m[1].toLowerCase(); hay[k] = (hay[k] || 0) + 1; }
  const v = x => { const t = x.tagName.toLowerCase(), puesta = !(hay[t] > 0); if (!puesta) hay[t]--; return { t, puesta, at: [...x.attributes].map(a => a.name + (a.value ? '="' + a.value + '"' : "")).join(" "), hijos: [...x.childNodes].map(n => n.nodeType === 1 ? v(n) : n.nodeType === 3 && limpio(n.data) ? { texto: limpio(n.data) } : null).filter(Boolean) }; };
  return entera ? [v(d.documentElement)] : [...d.head.children, ...d.body.childNodes].map(n => n.nodeType === 1 ? v(n) : n.nodeType === 3 && limpio(n.data) ? { texto: limpio(n.data) } : null).filter(Boolean);
}
export const cuenta = l => l.reduce((a, n) => n.t ? (([c, p]) => [a[0] + 1 + c, a[1] + n.puesta + p])(cuenta(n.hijos)) : a, [0, 0]);
const ZONAS = { header: "Cabecera", nav: "Navegación", main: "Lo principal", footer: "Pie", aside: "Al margen" };
export function indice(html) {
  const d = analiza(html), zona = x => !(/^(HEADER|FOOTER)$/.test(x.tagName) && x.closest("main,article,section,aside,nav"));
  return { titulos: [...d.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(x => [+x.tagName[1], limpio(x.textContent)]), zonas: [...d.querySelectorAll(Object.keys(ZONAS).join())].filter(zona).map(x => ZONAS[x.tagName.toLowerCase()]) };
}
export function enlaces(html, desde) {
  const u = new URL(desde); return [...analiza(html).querySelectorAll("a[href]")].map(a => { const h = a.getAttribute("href"); let v; try { v = new URL(h, u); } catch (e) { return [limpio(a.textContent) || a.querySelector("img")?.alt || "", h, "No es una dirección"]; }
    const igual = v.origin === u.origin && v.pathname === u.pathname; return [limpio(a.textContent) || a.querySelector("img")?.alt || "", h, v.protocol === "mailto:" ? "Abre un correo para " + v.pathname : igual && v.hash ? "Esta misma página, donde pone id=\"" + v.hash.slice(1) + "\"" : v.origin === u.origin ? v.pathname + v.hash : v.href]; });
}
const n1 = (n, a, b) => n + " " + (n === 1 ? a : b);
const LEE = {
  cajas(h, g) {
    const l = cajas(h, g("entera")), [c, p] = cuenta(l), v = n => n.t ? '<div class="es-n' + (n.puesta ? " puesta" : "") + (RENGLON.has(n.t) ? " linea" : "") + '"><b>' + esc(n.t) + (n.at ? " <i>" + esc(n.at) + "</i>" : "") + (n.puesta ? " <i>(la pone el navegador)</i>" : "") + "</b>" + n.hijos.map(v).join("") + "</div>" : "<p>" + esc(n.texto) + "</p>";
    return [l.map(v).join(""), n1(c, "caja", "cajas") + (p ? ", y " + n1(p, "la ha puesto", "las ha puesto") + " el navegador." : ".")];
  },
  indice(h) {
    const { titulos: t, zonas: z } = indice(h); return ['<div class="es-in"><div><span class="es-rot">Títulos</span><ul>' + (t.map(([n, x]) => '<li style="padding-left:' + (n - 1) * 14 + 'px"><small>h' + n + "</small>" + esc(x) + "</li>").join("") || "<li><em>Ninguno</em></li>") + '</ul></div><div><span class="es-rot">Zonas</span><ul>' + (z.map(x => "<li>" + x + "</li>").join("") || "<li><em>Ninguna</em></li>") + "</ul></div></div>",
      (t.length ? n1(t.length, "título", "títulos") : "Ningún título") + " y " + (z.length ? n1(z.length, "zona", "zonas") : "ninguna zona") + "."];
  },
  enlaces(h, g) { const l = enlaces(h, g("desde")); return ['<table class="es-tab"><tr><th>Lo que se lee</th><th>href</th><th>Adónde va</th></tr>' + l.map(x => "<tr>" + x.map((y, i) => "<td>" + (i === 1 ? "<code>" + esc(y) + "</code>" : esc(y)) + "</td>").join("") + "</tr>").join("") + "</table>", n1(l.length, "enlace", "enlaces") + "."]; },
};
const ROT = { cajas: "Lo que entiende el navegador", indice: "Lo que encuentra quien no ve la página", enlaces: "Sus enlaces, uno por uno" }, MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), K = g("casos"), S = MEMO.get(T) || { i: 0, h: K[0].html }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="es"><div class="es-cab"><span class="es-tit"></span><span class="es-etq"></span></div><p class="es-idea"></p>' + (K.length > 1 ? '<div class="es-ops" role="group">' + K.map(k => '<button type="button">' + esc(k.nombre) + "</button>").join("") + "</div>" : "") +
    '<div class="es-dos"><label class="es-col"><span class="es-rot">El texto (puedes cambiarlo)</span><textarea spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="6000"></textarea></label><div class="es-col"><span class="es-rot">Lo que se ve</span><iframe sandbox="" title="Lo que se ve"></iframe></div></div><div><span class="es-rot">' + ROT[g("lee")] + '</span><div class="es-pan"></div></div><p class="es-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), t = q("textarea"), f = q("iframe"); q(".es-tit").textContent = T; q(".es-etq").textContent = g("etiqueta") || ""; q(".es-idea").innerHTML = md(g("idea") || "");
  t.rows = Math.max(...K.map(k => k.html.split("\n").length)) + 1; if (g("alto")) f.style.minHeight = g("alto") + "px"; let r = 0;
  function pinta(pon) {
    if (pon) t.value = S.h; const [p, n] = LEE[g("lee")](S.h, g), k = K.findIndex(x => x.html === S.h); q(".es-pan").innerHTML = p;
    q(".es-narr").innerHTML = "<b>" + n + "</b> " + (k >= 0 ? md(K[k].nota || "") : "Lo has cambiado tú."); el.querySelectorAll(".es-ops button").forEach((b, i) => b.setAttribute("aria-pressed", i === k));
    clearTimeout(r); r = setTimeout(() => { f.srcdoc = S.h + "<style>html{font:16px/1.45 Arimo,'Liberation Sans',Arial,sans-serif;color:#111;background:#fff}body{margin:12px;overflow-wrap:anywhere}a{pointer-events:none}" + (g("base") || "") + "</style>"; }, pon ? 0 : 250);
  }
  el.querySelectorAll(".es-ops button").forEach((b, i) => b.onclick = () => { S.h = K[i].html; pinta(true); }); t.oninput = () => { S.h = t.value; pinta(); }; pinta(true);
  return () => clearTimeout(r);
}
export default { render };
