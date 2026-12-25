// viva.mjs · Una página viva: su CSS, el resultado de verdad y lo que mide (libro de FrontEnd · AC Institut · anywidget para MyST / Jupyter Book 2)
// Nada está dibujado: el trozo de página se monta con ese HTML y ese CSS, aislado del resto, y las medidas las da el navegador de quien lee.
// Con «marco», la página va en un marco propio, con su barra y su html (para rem, fixed, sticky y popover). Con «ve» se enseña ese texto en vez del CSS.
// Con «pantalla» (el nombre de un mando), el marco tiene de verdad ese ancho y se enseña encogido: sus @media responden como en esa ventana. «vidrio» fija cuánto mide en la página, como un móvil, y «anchos» traduce el valor del mando a píxeles. Con «rehaz» se vuelve a montar el HTML en cada cambio.
// En el capítulo: html, css (con huecos {nombre}), base (colores y letra, que no se enseñan), mandos, capas (qué caja se pinta por capas) y lee (qué se cuenta).
const ESTILOS = `
.vv{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --banda:#6B6B6B; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.vv *{ box-sizing:border-box; min-width:0; } .vv p{ margin:0; }
.vv-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .vv-tit{ font:700 18px/1.2 var(--titulo); } .vv-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.vv-idea{ color:var(--sub); max-width:72ch; } .vv code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.vv-man{ display:flex; flex-wrap:wrap; gap:12px 26px; align-items:end; } .vv-des{ flex:1 1 170px; max-width:260px; font:600 14px/1.3 var(--titulo); } .vv-des b{ color:var(--acento); }
.vv input[type=range]{ display:block; width:100%; height:36px; margin:0; accent-color:var(--acento); }
.vv-ops{ display:flex; flex-wrap:wrap; gap:8px; flex:1 1 100%; } .vv-ops button{ font:600 14px/1.2 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:8px 15px; min-height:40px; cursor:pointer; }
.vv-ops button:hover{ background:var(--suave); } .vv-ops button[aria-pressed=true]{ background:var(--tinta); color:#fff; } .vv :focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.vv-dos{ display:grid; grid-template-columns:fit-content(52%) minmax(0,1fr); gap:14px; align-items:stretch; } @container (max-width:600px){ .vv-dos{ grid-template-columns:minmax(0,1fr); } .vv-cod{ order:2; } }
.vv-cod{ margin:0; background:var(--fondo); border:0; border-radius:8px; padding:12px 14px; font:500 13.5px/1.65 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--tinta); } .vv-cod mark{ background:var(--acento); color:#fff; border-radius:3px; padding:0 4px; }
.vv-esc{ background:var(--fondo); background-image:radial-gradient(#d9d2d4 1px,transparent 1px); background-size:14px 14px; border-radius:8px; padding:14px; overflow:hidden; display:flex; flex-direction:column; justify-content:center; }
.vv-dos.apila{ grid-template-columns:minmax(0,1fr); } .vv-dos.apila .vv-cod{ order:2; } .vv-esc iframe{ display:block; width:100%; border:1px solid var(--fila); border-radius:6px; background:#fff; }
.vv-ley{ list-style:none; display:flex; flex-wrap:wrap; gap:6px 18px; margin:0; padding:0; font-size:14px; } .vv-ley li{ display:flex; align-items:center; gap:7px; margin:0; padding:0; } .vv-ley i{ width:15px; height:15px; border:1px solid var(--tinta); flex:none; }
.vv-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .vv-narr{ min-height:7.8em; } }
`;
const TRAMA = "repeating-linear-gradient(45deg,#fff 0 4px,#c9bfc2 4px 6px)", TONO = { margen: TRAMA, borde: "#7A1F36", relleno: "#ECC9D2", contenido: "#CDEAE5" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const r = x => Math.round(x * 10) / 10, es = x => String(r(x)).replace(".", ","), px = (n) => es(n) + (r(n) === 1 ? " píxel" : " píxeles");
const lado = (c, q, l) => parseFloat(c[q + l + (q === "border" ? "Width" : "")]) || 0;
// Medidas sin contar el encogido con que se enseña en pantallas estrechas (offset… no lo nota)
export function mide(x) {
  const c = getComputedStyle(x), h = {}; for (const q of ["margin", "border", "padding"]) for (const l of ["Top", "Right", "Bottom", "Left"]) h[q + l] = lado(c, q, l);
  h.ancho = x.offsetWidth; h.alto = x.offsetHeight; h.dentro = h.ancho - h.borderLeft - h.borderRight - h.paddingLeft - h.paddingRight; h.dentroAlto = h.alto - h.borderTop - h.borderBottom - h.paddingTop - h.paddingBottom; return h;
}
// Qué se cuenta de cada página. Recibe la raíz y los valores de los mandos; todo sale de medir.
export const LEE = {
  caja(R, v) {
    const m = mide(R.querySelector(".tarjeta")), pide = +v.pide || 200;
    const fuera = m.marginLeft + m.marginRight ? " Con el margen, aparta a las demás y ocupa " + px(m.ancho + m.marginLeft + m.marginRight) + "." : "";
    if (v.modo !== "border-box") return (m.ancho === pide ? "Sin relleno ni borde, mide los **" + pide + "** que has pedido." : es(pide) + " + 2 × " + es(m.paddingLeft) + " + 2 × " + es(m.borderLeft) + " = **" + px(m.ancho) + "**. Has pedido " + pide + ", y eso es solo lo de dentro.") + fuera;
    return "Mide **" + px(m.ancho) + "**, los que has pedido. El relleno y el borde van por dentro, y al texto le quedan **" + es(m.dentro) + "**." + fuera;
  },
  fila(R) {
    const f = R.querySelector(".fila"), t = [...f.children], w = t[0].getBoundingClientRect().width, W = f.getBoundingClientRect().width, ok = t[0].offsetTop === t[1].offsetTop;
    return "La fila mide " + es(W) + ", y cada tarjeta, " + es(w) + ". Juntas suman " + es(2 * w) + ". " + (ok ? "**Caben.**" : "**No caben**, por " + px(2 * w - W) + ", y la segunda se va abajo.");
  },
  hueco(R, v) {
    const [a, b] = R.querySelectorAll(".aviso, .clase"), h = b.offsetTop - a.offsetTop - a.offsetHeight, s = +v.abajo + +v.arriba;
    return "Una pide " + v.abajo + " por debajo y la otra " + v.arriba + " por encima. Entre las dos hay **" + px(h) + "**. " + (h === s ? (s === Math.max(v.abajo, v.arriba) ? "Con uno de los dos a cero no se nota la diferencia." : "Esta vez **se suman**.") : "No se suman: **se queda el mayor**.");
  },
  alto(R) {
    const c = R.querySelector(".tarjeta"), u = c.lastElementChild, b = c.offsetTop + c.offsetHeight - mide(c).borderBottom, f = u.offsetTop + u.offsetHeight, s = f - b;
    return "La caja mide " + es(c.offsetHeight) + " de alto. " + (s > 0 ? "El texto **se sale " + px(s) + "** por debajo y se monta en lo siguiente." : "El texto cabe, y le sobran " + px(b - f) + " por debajo, contando el relleno.");
  },
  escapa(R) {
    const c = R.querySelector(".tarjeta"), t = c.firstElementChild, y = R.querySelector(".hoja").getBoundingClientRect().top, e = c.getBoundingClientRect(), k = R.querySelector(".hoja").getBoundingClientRect().width / R.querySelector(".hoja").offsetWidth || 1;
    const fuera = Math.round((e.top - y) / k), dentro = Math.round((t.getBoundingClientRect().top - e.top) / k);
    return fuera > 0 ? "El título tiene un margen de 30 por encima. Dentro de la caja no hay **ninguno**: los " + fuera + " píxeles han salido **fuera**, y es la caja entera la que ha bajado." : "Ahora sí. Los 30 del margen se quedan **dentro**, y con el relleno el título está a " + px(dentro) + " del borde.";
  },
  letra(R) {
    const [a, b] = R.querySelectorAll("p"), t = x => parseFloat(getComputedStyle(x).fontSize), n = parseFloat(getComputedStyle(R.documentElement).fontSize);
    return "El navegador pide letra de " + es(n) + ". Con `16px` sale de " + es(t(a)) + "; con `1rem`, de **" + es(t(b)) + "**. " + (n === 16 ? "De momento, iguales." : "La primera **no ha hecho caso** a quien lee.");
  },
  linea(R, v) {
    const p = R.querySelector(".texto"), l = Math.round(p.offsetHeight / parseFloat(getComputedStyle(p).lineHeight)), w = p.style, entera = (w.whiteSpace = "nowrap", w.width = "max-content", w.maxWidth = "none", p.offsetWidth); w.cssText = "";
    const n = Math.round(p.textContent.length * p.offsetWidth / entera), tope = p.offsetWidth >= p.parentElement.offsetWidth - 1;
    return "Salen " + l + (l === 1 ? " línea" : " líneas") + ", y en cada una caben unas **" + n + " letras**. " + (n > 75 ? "Son largas: al volver, el ojo se equivoca de línea." : n < 45 ? "Son cortas: el ojo no para de saltar." : "Se leen a gusto.") + (tope ? " En tu pantalla ya no pueden ser más largas." : "") + (+v.alto < 1.3 ? " Y van muy apretadas." : "");
  },
  sobra(R) {
    const f = R.querySelector(".menu"), t = [...f.children], W = f.offsetWidth, s = t.reduce((a, x) => a + x.offsetWidth, 0), a = t[0].offsetLeft - f.offsetLeft, b = t[1].offsetLeft - t[0].offsetLeft - t[0].offsetWidth, u = t[t.length - 1], d = W - (u.offsetLeft - f.offsetLeft) - u.offsetWidth;
    return "La fila mide " + W + " y los enlaces, " + s + " entre todos. Los " + (W - s) + " que sobran van así: **" + a + "** delante, **" + b + "** entre cada dos y **" + d + "** detrás.";
  },
  crece(R, v) {
    const t = [...R.querySelectorAll(".clase")], w = t.map(x => x.offsetWidth), p = [+v.a, +v.b, +v.c], s = p[0] + p[1] + p[2], L = R.querySelector(".fila").offsetWidth - 300;
    if (!s) return "Las tres miden 100. Sobran " + L + " píxeles y **nadie los quiere**: se quedan vacíos.";
    return "Sobran " + L + ". Se hacen **" + s + (s === 1 ? " parte" : " partes") + "** de " + es(L / s) + ", y cada una se lleva las suyas: " + p.join(" + ") + ". Miden **" + w.join(", ").replace(/, (\d+)$/, " y $1") + "**.";
  },
  encoge(R, v) {
    const f = R.querySelector(".fila"), [a, b] = [...f.children].map(x => x.offsetWidth), W = f.offsetWidth, F = 450 - W, s = a + b - W;
    if (F <= 0) return "Piden 300 y 150, que son 450. Caben, y **nadie se encoge**.";
    return "Piden 450 y hay " + W + ". Faltan **" + F + "**. El tablero cede " + (300 - a) + " y el reloj, " + (150 - b) + ". Quedan en **" + a + " y " + b + "**." + (s > 0 ? " Aun así, **se salen " + px(s) + "**." : "");
  },
  palabra(R) {
    const [a, b] = R.querySelectorAll(".tarjeta"), sale = a.scrollWidth - a.clientWidth;
    if (a.offsetWidth !== b.offsetWidth) return "Les has pedido lo mismo, y miden **" + a.offsetWidth + " y " + b.offsetWidth + "**. La primera no baja de lo que mide su palabra más larga.";
    return "Miden **" + a.offsetWidth + " y " + b.offsetWidth + "**, iguales. " + (sale > 1 ? "Pero el correo **se sale** de la suya." : "Y el correo se parte cuando no cabe.");
  },
  baja(R, v) {
    const t = [...R.querySelectorAll(".clase")].filter(x => x.offsetWidth), F = [...new Set(t.map(x => x.offsetTop))].map(y => t.filter(x => x.offsetTop === y)), u = F[F.length - 1], a = F[0][0].offsetWidth, b = u[0].offsetWidth;
    return (F.length === 1 ? "Una fila. Cada tarjeta mide " + a + "." : F.length + " filas. Arriba, cada tarjeta mide " + a + ". En la última hay " + u.length + ", y miden **" + b + "**. " + (Math.abs(a - b) < 2 ? "Esta vez cuadran." : "**No caen debajo** de las de arriba."));
  },
  fr(R, v) {
    const f = R.querySelector(".clases"), w = [...f.children].map(x => x.offsetWidth), s = +v.a + +v.b, L = f.offsetWidth - 160;
    return "De " + f.offsetWidth + " se quitan 120 de la primera columna y 40 de huecos. Quedan **" + L + "**, en " + s + " partes de " + es(L / s) + ". Las columnas miden **" + w[0] + ", " + w[1] + " y " + w[2] + "**.";
  },
  caben(R, v) {
    const f = R.querySelector(".clases"), n = getComputedStyle(f).gridTemplateColumns.split(" ").length, w = f.firstElementChild.offsetWidth;
    return "En " + v.ancho + " caben **" + n + (n === 1 ? " columna" : " columnas") + "** de " + v.min + " como poco" + (n > 1 ? ", con sus huecos de 12" : "") + ". Lo que sobra se reparte, y cada una mide **" + w + "**.";
  },
  plano(R) {
    const f = R.querySelector(".pagina"), n = getComputedStyle(f).gridTemplateColumns.split(" ").length;
    return (n === 1 ? "Una columna: todo, uno debajo de otro. " : "Dos columnas. ") + "El HTML es **el mismo** en los tres planos: cabecera, menú, clases y pie, por ese orden.";
  },
  horario(R, v) {
    const n = getComputedStyle(R.querySelector(".horario")).gridTemplateRows.split(" ").length, d = +v.dia, h = +v.fila, D = ["lunes", "martes", "miércoles", "jueves", "viernes"][d - 1], choca = d === 1 && h <= 3;
    return "Columna " + d + ", el " + D + ". Empieza en la fila " + h + " y ocupa " + v.dura + "." + (n > 5 ? " No había tantas filas, y la cuadrícula **ha añadido una**." : "") + (choca ? " Ese sitio ya era de Iniciación, y **se montan**. Nadie se queja." : "");
  },
  vacias(R, v) {
    const c = getComputedStyle(R.querySelector(".clases")).gridTemplateColumns.split(" ").map(parseFloat), n = c.filter(x => x > 0).length, w = R.querySelector(".clase").offsetWidth;
    return n > 2 ? "Hay sitio para " + n + " columnas y solo dos clases. Las otras se quedan **vacías**, y cada clase mide " + w + "." : "Las columnas sin nadie **se cierran**. Las dos clases se reparten todo, y mide " + w + " cada una.";
  },
  sitio(R, v) {
    const x = R.querySelector(".cinta"), y = Math.round(x.getBoundingClientRect().top), s = Math.round(R.scrollingElement.scrollTop), k = getComputedStyle(x).position, hueco = x.nextElementSibling.offsetTop - x.previousElementSibling.offsetTop - x.previousElementSibling.offsetHeight > 30;
    return ({ static: "Va donde le toca. `top` no le hace **nada**.", relative: "Se dibuja movida, pero **guarda su sitio**.", absolute: "**Ha dejado su sitio**, y lo de debajo ha subido. Se va con la página.", fixed: "**Ha dejado su sitio** y se queda quieta en la ventana, bajes lo que bajes.", sticky: "**Guarda su sitio**. Al bajar, se pega arriba en cuanto llega." })[k] + " Has bajado " + s + ", y la cinta está a " + y + " del borde." + (hueco === (k === "absolute" || k === "fixed") ? " (Tu navegador hace otra cosa con el hueco.)" : "");
  },
  pila(R, v) {
    const c = R.querySelector(".cabecera"), z = x => getComputedStyle(x).zIndex, zc = z(c), zm = +z(R.querySelector(".menu")), zf = +z(R.querySelector(".foto"));
    if (zc === "auto") return "La cabecera no es una carpeta. Se comparan el menú y la foto: " + zm + " contra " + zf + ". Queda encima **" + (zm > zf ? "el menú" : "la foto") + "**.";
    return "La cabecera es una carpeta, y el " + zm + " del menú **solo cuenta dentro de ella**. Fuera se comparan la cabecera y la foto: " + zc + " contra " + zf + ". Queda encima **" + (+zc > zf ? "la cabecera, con su menú" : "la foto") + "**.";
  },
  grupo(R) {
    const c = getComputedStyle(R.querySelector(".tarjeta")), g = c.opacity < 1 || c.transform !== "none" || c.isolation === "isolate";
    return g ? "Esa línea hace que la tarjeta sea una **carpeta**. El 9999 se queda dentro, y la foto lo tapa." : "La tarjeta no es una carpeta. El menú se compara con la foto, 9999 contra 1, y **queda encima**.";
  },
  capa(R, v) {
    const m = R.querySelector(".menu"), p = v.modo === "popover";
    if (p !== m.hasAttribute("popover")) { if (p) { m.setAttribute("popover", "manual"); m.showPopover(); } else m.removeAttribute("popover"); }
    return p ? "El menú está en la **capa de arriba**: fuera de la tarjeta, por encima de la foto y sin que nadie lo recorte." : "La tarjeta corta lo que se le sale, y la foto tapa lo demás. El 9999 **no sirve de nada**.";
  },
  movil(R, v, i) {
    return i.W > 500 ? "El móvil hace como si midiera **" + i.W + "** y lo encoge todo hasta que cabe. Una letra de 16 se ve como si fuera de **" + es(16 * 390 / i.W) + "**." : "El móvil mide sus **" + i.W + "**, y no encoge nada. La letra de 16 se ve de 16.";
  },
  cabe(R, v, i) {
    const f = R.querySelector(".foto").getBoundingClientRect().width, s = R.scrollingElement.scrollWidth - i.W;
    return "La ventana mide " + i.W + " y la foto, **" + es(f) + "**. " + (s > 1 ? "Se sale " + px(s) + ": hay que mover la página de lado, y **también el texto**." : f < 499 ? "Cabe." : "Cabe, y no crece más de 500.");
  },
  pinza(R, v, i) {
    const t = parseFloat(getComputedStyle(R.querySelector("h1")).fontSize), q = i.W * .05;
    return "El 5 % de " + i.W + " son " + es(q) + ". " + (q < 24 ? "Es poco, y manda **el mínimo**" : q > 48 ? "Es mucho, y manda **el máximo**" : "Está entre 24 y 48, y manda **la ventana**") + ". El título sale de **" + es(t) + "**.";
  },
  elegida(R, v, i) {
    const m = R.querySelector("img"), k = m.srcset.split(", ").find(x => m.currentSrc && x.startsWith(m.currentSrc)), w = k && +k.match(/(\d+)w$/)[1], d = i.densidad;
    return w ? "El hueco mide " + i.W + " y tu pantalla pone " + es(d) + (d === 1 ? " punto" : " puntos") + " por píxel. Hacen falta " + Math.round(i.W * d) + ". Tu navegador ha pedido **la de " + w + "**." + (w > 400 && w / 2 >= i.W * d ? " Le bastaba una más pequeña, pero esta **ya la tenía**." : "") : "Pidiendo la foto…";
  },
  corte(R, v, i) {
    const h = R.querySelector("header"), fila = getComputedStyle(h).flexDirection === "row", n = R.querySelector("nav").getBoundingClientRect(), t = R.querySelector("b").getBoundingClientRect(), roto = fila && (n.height > 34 || t.height > 34);
    return "La ventana mide " + i.W + " y el corte está en " + v.corte + ". " + (fila ? "**Sí** llega: el nombre y el menú, en fila." + (roto ? " Pero no caben, y **se parten en dos líneas**: has cortado demasiado pronto." : "") : "**No** llega: uno debajo del otro.");
  },
  ficha(R, v, i) {
    const p = R.querySelector("p"), dos = getComputedStyle(R.querySelector(".ficha")).gridTemplateColumns.split(" ").length > 1, a = p.getBoundingClientRect().width, w = p.style;
    w.cssText = "white-space:nowrap;width:max-content;max-width:none"; const n = Math.round(p.textContent.length * a / p.getBoundingClientRect().width); w.cssText = ""; const libre = Math.round(i.W - 16 - p.getBoundingClientRect().right);
    return (dos ? "La foto, al lado. " : "La foto, encima. ") + "En cada línea caben unas **" + n + " letras**. " + (dos && n < 40 ? "Son muy pocas: has cambiado **demasiado pronto**." : !dos && libre > 200 ? "Y a la derecha sobran " + libre + ": has cambiado **demasiado tarde**." : dos ? "Se lee a gusto." : "Todavía no cabe la foto al lado.");
  },
  huecos(R, v, i) {
    const [a, b] = [...R.querySelectorAll(".tarjeta")].map(x => [Math.round(x.parentElement.getBoundingClientRect().width), getComputedStyle(x).display === "flex"]), t = x => (x[1] ? "en fila" : "en columna");
    return "Ventana de " + i.W + ". La tarjeta de la izquierda tiene " + a[0] + " de hueco y va **" + t(a) + "**. La de la derecha tiene " + b[0] + " y va **" + t(b) + "**." + (b[1] && b[0] < 300 ? " Ahí no cabe, pero **la ventana no lo sabe**." : a[1] !== b[1] ? " La misma tarjeta, y cada una **a lo suyo**." : "");
  },
  cqi(R, v) {
    const t = parseFloat(getComputedStyle(R.querySelector("h3")).fontSize), q = R.querySelector(".hueco").clientWidth * .08;
    return "El 8 % del hueco son " + es(q) + ". " + (t > q + .5 ? "Es poco, y se queda en el mínimo: " : t < q - .5 ? "Es mucho, y se queda en el máximo: " : "El título mide eso: ") + "**" + es(t) + "**. La ventana no cuenta para nada.";
  },
  tema(R, v) {
    const p = R.querySelector(".pagina"), n = c => c.match(/[\d.]+/g).slice(0, 3).map(x => { const y = x / 255; return y <= .04045 ? y / 12.92 : ((y + .055) / 1.055) ** 2.4; }), L = c => { const [r, g, b] = n(c); return .2126 * r + .7152 * g + .0722 * b; };
    const f = L(getComputedStyle(p).backgroundColor), K = e => { const y = L(getComputedStyle(e).color); return (Math.max(y, f) + .05) / (Math.min(y, f) + .05); }, d = x => (Math.floor(x * 10) / 10).toFixed(1).replace(".", ","), a = K(R.querySelector("a"));
    return (v.modo === "light dark" ? "Lo decide tu aparato, y pide **" + (f < .2 ? "oscuro" : "claro") + "**. " : "") + "Contraste del texto: " + d(K(p)) + ". Contraste del enlace: **" + d(a) + "**" + (a < 4.5 ? ". **No llega a 4,5**: ese vino era para fondo blanco." : ". Se lee.");
  },
  dedo(R, v) {
    const l = +v.lado, h = +v.hueco, c = R.querySelector(".dedo"), r = c.offsetWidth / 2, cx = c.offsetLeft + r, cy = c.offsetTop + r, n = [...R.querySelectorAll(".boton")].filter(b => { const x = Math.max(b.offsetLeft, Math.min(cx, b.offsetLeft + b.offsetWidth)), y = Math.max(b.offsetTop, Math.min(cy, b.offsetTop + b.offsetHeight)); return (x - cx) ** 2 + (y - cy) ** 2 < r * r - .01; }).length;
    return "El dedo toca **" + (n === 1 ? "un botón" : n + " botones") + "**. " + (l >= 44 ? "Con 44 o más, cumplen también la recomendación exigente." : l >= 24 ? "Con 24 o más, cumplen el mínimo de la norma." : l + h >= 24 ? "Miden menos de 24, pero están lo bastante separados: la norma lo admite." : "Miden menos de 24 y están pegados: **no cumplen** la norma.");
  },
};
const MEMO = new Map();
function render({ model, el }) {
  const raiz = location.pathname.includes("/capitulos/") ? location.origin + location.pathname.split("/capitulos/")[0] + "/paginas/" : new URL("paginas/", document.baseURI).href, g = k => (k === "html" ? model.get(k).replaceAll("{paginas}", raiz) : model.get(k)), T = g("titulo"), M = g("mandos") || [], V = MEMO.get(T + g("lee") + g("css")) || Object.fromEntries(M.map(m => [m.nombre, m.valor])); MEMO.set(T + g("lee") + g("css"), V);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="vv"><div class="vv-cab"><span class="vv-tit"></span><span class="vv-etq"></span></div><p class="vv-idea"></p><div class="vv-man">' + M.map((m, i) => m.opciones
    ? '<div class="vv-ops" role="group" data-i="' + i + '">' + m.opciones.map(o => '<button type="button" data-v="' + esc(o[0]) + '">' + esc(o[1]) + "</button>").join("") + "</div>"
    : '<label class="vv-des">' + esc(m.texto) + ': <b></b><input type="range" data-i="' + i + '" min="' + m.min + '" max="' + m.max + '" step="' + (m.paso || 1) + '"></label>').join("") + '</div><div class="vv-dos' + (g("ancho") ? " apila" : "") + '"><pre class="vv-cod"></pre><div class="vv-esc"><div class="vv-caj"></div></div></div>' + (g("capas") ? '<ul class="vv-ley">' + Object.entries(TONO).map(([k, t]) => '<li><i style="background:' + t + '"></i><span data-k="' + k + '"></span></li>').join("") + "</ul>" : "") + '<p class="vv-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), E = q(".vv-esc"), C = q(".vv-caj"), L = g("lienzo");
  q(".vv-tit").textContent = T; q(".vv-etq").textContent = g("etiqueta") || ""; q(".vv-idea").innerHTML = md(g("idea") || "");
  const pon = (t, f) => t.replace(/\{(\w+)\}/g, (x, k) => (k in V ? f(V[k]) : x)), cuenta = M.find(m => m.cuenta), ve = g("ve") || g("css"), letra = "font:16px/1.4 Arimo,'Liberation Sans',Arial,sans-serif;color:#111;";
  let R, css, H, todos = [];
  const lista = x => { R = x; css = R.querySelectorAll("style")[1]; H = R.querySelector(".hoja"); todos = cuenta ? [...H.querySelectorAll(cuenta.cuenta)] : []; };
  const cuerpo = (raiz, hoja) => "<style>" + raiz + ".hoja{" + hoja + "}" + (g("base") || "") + "</style><style></style>";
  if (g("marco")) {
    const f = document.createElement("iframe"); f.title = T; f.style.height = g("marco") + "px"; C.append(f);
    f.onload = () => { lista(f.contentDocument); f.contentWindow.addEventListener("scroll", cuenta_, { passive: true }); f.contentWindow.addEventListener("resize", cuenta_); pinta(); };
    f.srcdoc = '<!doctype html><html lang="es"><head>' + cuerpo("body{margin:0;" + letra + "}", "") + '</head><body><div class="hoja">' + g("html") + "</div></body></html>";
  } else {
    const o = C.attachShadow({ mode: "open" });
    o.innerHTML = cuerpo(":host{all:initial;display:block}", "position:relative;" + letra + (L ? "width:" + L + "px;transform-origin:0 0;" : "")) + '<div class="hoja">' + g("html") + "</div>"; lista(o);
  }
  const P = g("pantalla"), I = {};
  function cuenta_() { q(".vv-narr").innerHTML = md(LEE[g("lee")](R, V, I)); }
  function pantalla() {
    const f = C.querySelector("iframe"), W = (g("anchos") || {})[V[P]] || +V[P], a = Math.min(E.clientWidth - 30, g("vidrio") || W), k = a / W; I.W = W; I.densidad = devicePixelRatio;
    f.style.cssText = "box-sizing:content-box;max-width:none;width:" + W + "px;height:" + g("marco") / k + "px;transform-origin:0 0;transform:scale(" + k + ");border-width:" + 1 / k + "px"; C.style.cssText = "margin:0 auto;overflow:hidden;width:" + (a + 2) + "px;height:" + (g("marco") + 2) + "px";
  }
  function capas() {
    H.querySelectorAll(".vv-capa").forEach(x => x.remove()); const x = H.querySelector(g("capas")), m = mide(x), X = x.offsetLeft, Y = x.offsetTop;
    const pinta = (k, l, t, w, h) => { const d = document.createElement("div"); d.className = "vv-capa"; d.style.cssText = "position:absolute;z-index:-1;left:" + l + "px;top:" + t + "px;width:" + w + "px;height:" + h + "px;background:" + TONO[k]; H.append(d); };
    H.style.isolation = "isolate"; x.style.background = "none";
    pinta("margen", X - m.marginLeft, Y - m.marginTop, m.ancho + m.marginLeft + m.marginRight, m.alto + m.marginTop + m.marginBottom); pinta("borde", X, Y, m.ancho, m.alto);
    pinta("relleno", X + m.borderLeft, Y + m.borderTop, m.ancho - m.borderLeft - m.borderRight, m.alto - m.borderTop - m.borderBottom); pinta("contenido", X + m.borderLeft + m.paddingLeft, Y + m.borderTop + m.paddingTop, m.dentro, m.dentroAlto);
    const n = { margen: "Margen: " + es(m.marginLeft), borde: "Borde: " + es(m.borderLeft), relleno: "Relleno: " + es(m.paddingLeft), contenido: "Contenido: " + es(m.dentro) + " de ancho" }; for (const k in n) q('[data-k="' + k + '"]').textContent = n[k];
  }
  function pinta() {
    M.forEach((m, i) => { if (m.opciones) el.querySelectorAll('.vv-ops[data-i="' + i + '"] button').forEach(b => b.setAttribute("aria-pressed", b.dataset.v === String(V[m.nombre]))); else { const x = q('input[data-i="' + i + '"]'); x.value = V[m.nombre]; x.previousElementSibling.textContent = String(V[m.nombre]).replace(".", ",") + (m.unidad || ""); } });
    if (H) css.textContent = pon(g("css"), v => v); q(".vv-cod").innerHTML = ve.split(/(\{\w+\})/).map(s => { const k = s.slice(1, -1); return /^\{\w+\}$/.test(s) && k in V ? V[k] === "" ? "" : "<mark>" + esc(V[k]) + "</mark>" : esc(s); }).join("");
    if (P) pantalla();
    if (!H) return;
    if (g("rehaz")) { H.innerHTML = ""; void H.offsetWidth; H.innerHTML = g("html"); H.querySelectorAll("img").forEach(m => { m.onload = cuenta_; }); }
    if (cuenta) todos.forEach((x, i) => { x.style.display = i < V[cuenta.nombre] ? "" : "none"; });
    if (L) { const p = E.clientWidth - 28, k = Math.min(1, p / L); H.style.transform = k < 1 ? "scale(" + k + ")" : ""; C.style.width = L * k + "px"; C.style.margin = "0 auto"; C.style.height = H.offsetHeight * k + "px"; }
    if (g("capas")) capas(); cuenta_();
  }
  el.querySelectorAll("input").forEach(x => x.oninput = () => { V[M[x.dataset.i].nombre] = +x.value; pinta(); });
  el.querySelectorAll(".vv-ops button").forEach(b => b.onclick = () => { V[M[b.parentElement.dataset.i].nombre] = b.dataset.v; pinta(); });
  let w = 0; const o = new ResizeObserver(() => { if (E.clientWidth !== w) { w = E.clientWidth; if (w) pinta(); } }); o.observe(E); pinta(); if (document.fonts) document.fonts.ready.then(() => E.isConnected && pinta());
  return () => o.disconnect();
}
export default { render };
