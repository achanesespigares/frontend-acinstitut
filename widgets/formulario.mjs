// formulario.mjs · Un formulario de verdad, que no envía nada (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Quien dice qué falta es el navegador de quien lee (checkValidity y validationMessage, en su idioma). Los datos son inventados y no salen de la página.
const ESTILOS = `
.fo{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fo *{ box-sizing:border-box; min-width:0; } .fo p{ margin:0; }
.fo-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fo-tit{ font:700 18px/1.2 var(--titulo); } .fo-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fo-idea{ color:var(--sub); max-width:72ch; } .fo code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fo-ops{ display:flex; flex-wrap:wrap; gap:8px; flex:1 1 100%; } .fo-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:40px; cursor:pointer; }
.fo-ops button:hover{ background:var(--suave); } .fo-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fo :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.fo-dos{ display:grid; grid-template-columns:fit-content(52%) minmax(0,1fr); gap:14px; align-items:stretch; } @container (max-width:600px){ .fo-dos{ grid-template-columns:minmax(0,1fr); } .fo-cod{ order:2; } }
.fo-cod{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); } .fo-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:0 4px; }
.fo-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .fo-narr{ min-height:7.8em; } }
.fo-dos{ grid-template-columns:repeat(2,minmax(0,1fr)); } @container (max-width:600px){ .fo-dos{ grid-template-columns:minmax(0,1fr); } }
.fo-rot{ font:600 13px/1.3 var(--titulo); color:var(--banda); display:block; margin-bottom:5px; } .fo-ops + .fo-ops{ margin-top:-4px; }
.fo-pag{ background:#fff; border:1px solid var(--fila); border-radius:8px; padding:14px; }
.fo-tab{ border-collapse:collapse; width:100%; font-size:14px; margin:0; display:table; } .fo-tab th{ font:600 13px var(--titulo); color:var(--banda); } .fo-tab th,.fo-tab td{ text-align:left; vertical-align:top; padding:6px 10px 6px 0; border:0; border-top:1px solid var(--fila); background:none; } .fo-tab tr:first-child th{ border-top:0; } .fo-tab .no{ color:var(--acento); }
.fo-url{ font:500 13.5px/1.6 var(--mono); background:var(--fondo); border-radius:8px; padding:12px 14px; overflow-wrap:anywhere; min-height:4.4em; } .fo-url mark{ background:var(--acento); color:#fff; border-radius:3px; padding:0 3px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const LLENA = { bien: ["Ana Ruiz", "ana@club.example", "34", true], nada: ["", "", "", false], correo: ["Ana Ruiz", "ana.club.example", "34", true], edad: ["Leo Mas", "leo@club.example", "3", true] };
const MEMO = new Map();
function render({ model, el }) {
  const g = k => model.get(k), T = g("titulo"), modo = g("modo"), S = MEMO.get(T) || { op: 0, v: LLENA[g("empieza") || "nada"].slice(), env: false }; MEMO.set(T, S);
  const OPS = g("opciones"), LL = g("rellenos") || [];
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fo"><div class="fo-cab"><span class="fo-tit"></span><span class="fo-etq"></span></div><p class="fo-idea"></p>' + (OPS ? '<div class="fo-ops" data-o role="group">' + OPS.map(o => '<button type="button">' + esc(o[0]) + "</button>").join("") + "</div>" : "") + (LL.length ? '<div class="fo-ops" data-l role="group">' + LL.map(o => '<button type="button">' + esc(o[1]) + "</button>").join("") + "</div>" : "") + '<div class="fo-dos"><div><span class="fo-rot">El formulario</span><div class="fo-pag"></div></div><div><span class="fo-rot">' + ({ rotulo: "Su HTML", falta: "Lo que opina el navegador", envia: "La dirección que pediría" })[modo] + '</span><div class="fo-pan"></div></div></div><p class="fo-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), di = t => q(".fo-narr").innerHTML = md(t); q(".fo-tit").textContent = T; q(".fo-etq").textContent = g("etiqueta") || ""; q(".fo-idea").innerHTML = md(g("idea") || "");
  const R = q(".fo-pag").attachShadow({ mode: "open" });
  const F = { edad: ["Edad", 'type="number" min="6" max="99" required'], nombre: ["Nombre", 'type="text" required'], correo: ["Correo", 'type="email" required'] }, orden = ["nombre", "correo", "edad"];
  function monta() {
    const op = OPS ? OPS[S.op][1] : "", campos = modo === "rotulo" ? ["nombre"] : orden;
    R.innerHTML = "<style>:host{all:initial;display:block}form{display:grid;gap:10px;font:16px/1.4 Arimo,'Liberation Sans',Arial,sans-serif;color:#111}form>div{display:grid;gap:3px}input:not([type=checkbox]){font:inherit;color:inherit;background:#fff;padding:7px 9px;border:1px solid #6B6B6B;border-radius:5px;width:100%;box-sizing:border-box}.ok{display:flex;gap:8px;align-items:center}button{font:600 15px Montserrat,Arial;background:#7A1F36;color:#fff;border:0;border-radius:99px;padding:10px 18px;justify-self:start;cursor:pointer}:focus-visible{outline:3px solid #0b6b62;outline-offset:2px}</style><form>" +
      campos.map(k => "<div>" + (op === "dentro" ? "" : op === "suelto" ? "<span>" + F[k][0] + "</span>" : '<label for="' + k + '">' + F[k][0] + "</label>") + '<input id="' + k + '" ' + (op === "sin" && k === "correo" ? "" : 'name="' + k + '" ') + F[k][1] + (op === "dentro" ? ' placeholder="' + F[k][0] + '"' : "") + ' autocomplete="off"></div>').join("") + (modo === "rotulo" ? "" : '<label class="ok"><input type="checkbox" name="bases" value="si" required>Acepto las bases</label><button>Apuntarme</button>') + "</form>";
    const f = R.querySelector("form"), I = [...f.querySelectorAll("input")]; I.forEach((x, i) => { if (x.type === "checkbox") x.checked = S.v[3]; else x.value = S.v[orden.indexOf(x.id)]; x.oninput = () => { S.v[x.type === "checkbox" ? 3 : orden.indexOf(x.id)] = x.type === "checkbox" ? x.checked : x.value; S.env = false; mira(); }; });
    f.onsubmit = e => { e.preventDefault(); S.env = true; mira(); };
    if (modo === "rotulo") { const r = f.querySelector("label,span"), x = I[0]; if (r) r.style.cursor = "default"; f.onclick = e => { if (e.target === r) setTimeout(() => { const d = R.activeElement === x; di(d ? "Has tocado la palabra y **el cursor ha entrado en la casilla**. La palabra y la casilla van juntas." : "Has tocado la palabra y **no pasa nada**. Para el navegador es un texto cualquiera, puesto cerca."); }, 0); }; }
    mira();
  }
  function mira() {
    const f = R.querySelector("form"), I = [...f.querySelectorAll("input")]; el.querySelectorAll("[data-o] button").forEach((b, i) => b.setAttribute("aria-pressed", i === S.op)); el.querySelectorAll("[data-l] button").forEach((b, i) => b.setAttribute("aria-pressed", JSON.stringify(LLENA[LL[i][0]]) === JSON.stringify(S.v)));
    if (modo === "rotulo") { q(".fo-pan").innerHTML = '<pre class="fo-cod">' + md(OPS[S.op][2]).replace(/&lt;(\/?label(?:(?!&gt;).)*?)&gt;/g, "<mark>&lt;$1&gt;</mark>") + "</pre>"; const x = I[0]; return di(OPS[S.op][1] === "dentro" ? (x.value ? "Has escrito algo y **el rótulo ha desaparecido**. Si dudas de qué pedía esta casilla, tienes que borrar para verlo." : "El rótulo está dentro de la casilla, en gris. Escribe una letra.") : "Toca la palabra «Nombre», no la casilla."); }
    const mal = I.filter(x => !x.checkValidity());
    if (modo === "falta") { const nom = x => x.type === "checkbox" ? "Bases" : F[x.id][0]; q(".fo-pan").innerHTML = '<table class="fo-tab"><tr><th>Casilla</th><th>¿Vale?</th></tr>' + I.map(x => "<tr><td>" + nom(x) + "</td><td" + (x.checkValidity() ? ">Sí" : ' class="no">' + esc(x.validationMessage)) + "</td></tr>").join("") + "</table>";
      return di(mal.length ? (mal.length === 1 ? "Hay **1 casilla** que no vale." : "Hay **" + mal.length + " casillas** que no valen.") + " Pulsa «Apuntarme»: el navegador no deja enviar, y te lleva a la primera." : S.env ? "**Enviado**, si esto fuera de verdad. Aquí no ha salido nada de la página." : "Todo vale. Ya se puede enviar."); }
    const ok = !mal.length, u = new URLSearchParams(new FormData(f)).toString(); q(".fo-pan").innerHTML = '<p class="fo-url">' + (S.env && ok ? "https://peon.example/torneo?<mark>" + esc(u) + "</mark>" : "https://peon.example/torneo") + "</p>";
    di(!S.env ? "Pulsa «Apuntarme» y mira la dirección." : OPS && OPS[S.op][1] === "sin" ? "**El correo no va.** La casilla está, se ve y se ha rellenado, pero sin `name` el navegador no sabe cómo llamarlo y lo deja fuera." : "Van cuatro datos, cada uno con **su nombre delante**. Los espacios y la arroba se escriben de otra forma para que quepan en una dirección.");
  }
  el.querySelectorAll("[data-o] button").forEach((b, i) => b.onclick = () => { S.op = i; S.env = false; monta(); }); el.querySelectorAll("[data-l] button").forEach((b, i) => b.onclick = () => { S.v = LLENA[LL[i][0]].slice(); S.env = false; monta(); }); monta();
}
export default { render };
