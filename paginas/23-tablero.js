// 1 · Los datos: se leen de la tabla, que ya está en la página
const filas = [...document.querySelectorAll("#datos tbody tr")];
const clases = [...document.querySelectorAll("#datos thead th")].slice(1).map((th) => th.textContent);
const meses = filas.map((f) => f.cells[0].textContent);
const datos = {};
clases.forEach((c, i) => {
  datos[c] = filas.map((f) => Number(f.cells[i + 1].textContent));
});
const SILLAS = 24;

// 2 · El estado: una sola cosa
let elegida = clases[0];

// 3 · Lo que se calcula a partir de él
function resume(v) {
  const primero = v[0];
  const ultimo = v.at(-1);
  const llena = v.findIndex((_, i) => v.slice(i).every((x) => x >= SILLAS));
  return { primero, ultimo, cambio: ultimo - primero, libres: SILLAS - ultimo, llena };
}

function cuenta(clase) {
  const { primero, ultimo, cambio, llena } = resume(datos[clase]);
  const verbo = Math.abs(cambio) <= 2 ? "casi no cambia" : cambio > 0 ? "crece" : "se vacía";
  const lleno = llena >= 0 ? ` Está llena desde ${meses[llena].toLowerCase()}.` : "";
  return `${clase} ${verbo}: de ${primero} a ${ultimo} personas.${lleno}`;
}

// 4 · Pintar
const pon = (id, texto) => { document.querySelector(id).textContent = texto; };

function pinta() {
  const r = resume(datos[elegida]);
  pon("#frase", cuenta(elegida));
  pon("#ahora", r.ultimo);
  pon("#cambio", (r.cambio > 0 ? "+" : r.cambio < 0 ? "−" : "") + Math.abs(r.cambio));
  pon("#libres", r.libres);
  dibuja();
}

// 5 · El gráfico
function pieza(nombre, atributos, texto = "") {
  const x = document.createElementNS("http://www.w3.org/2000/svg", nombre);
  for (const [k, v] of Object.entries(atributos)) x.setAttribute(k, v);
  x.textContent = texto;
  return x;
}

function dibuja() {
  const caja = document.querySelector("#grafico");
  const ancho = caja.clientWidth, alto = 260;
  const izq = 30, der = 96, arr = 24, aba = 28;                 // sitio para los rótulos
  const x = (i) => izq + (i / (meses.length - 1)) * (ancho - izq - der);
  const y = (n) => alto - aba - (n / 30) * (alto - arr - aba);  // de 0 a 30 personas

  const svg = pieza("svg", { width: ancho, height: alto, role: "img", "aria-label": "Gráfico. " + cuenta(elegida) });

  for (const n of [0, 10, 20]) {
    svg.append(pieza("line", { x1: izq, x2: ancho - der, y1: y(n), y2: y(n), stroke: "#ddd" }));
    svg.append(pieza("text", { x: izq - 8, y: y(n) + 5, "text-anchor": "end", fill: "#555" }, n));
  }
  svg.append(pieza("line", { x1: izq, x2: ancho - der, y1: y(SILLAS), y2: y(SILLAS), stroke: "#222", "stroke-dasharray": "4 4" }));
  svg.append(pieza("text", { x: izq + 4, y: y(SILLAS) - 7, fill: "#222" }, `${SILLAS} sillas`));

  meses.forEach((m, i) => {
    svg.append(pieza("text", { x: x(i), y: alto - 8, "text-anchor": "middle", fill: "#555" }, m[0]));
  });

  // Las grises primero, y la elegida encima
  for (const c of [...clases.filter((c) => c !== elegida), elegida]) {
    const suya = c === elegida;
    const puntos = datos[c].map((n, i) => `${x(i)},${y(n)}`).join(" ");
    svg.append(pieza("polyline", { points: puntos, fill: "none", stroke: suya ? "#7A1F36" : "#bbb", "stroke-width": suya ? 4 : 2 }));
    if (suya) svg.append(pieza("text", { x: x(meses.length - 1) + 8, y: y(datos[c].at(-1)) + 5, fill: "#7A1F36", "font-weight": "bold" }, c));
  }
  caja.replaceChildren(svg);
}

// 6 · Lo que pasa
document.querySelector("#opciones").append(...clases.map((c) => {
  const rotulo = document.createElement("label");
  const boton = Object.assign(document.createElement("input"), { type: "radio", name: "clase", checked: c === elegida });
  boton.addEventListener("change", () => { elegida = c; pinta(); });
  rotulo.append(boton, c);
  return rotulo;
}));

new ResizeObserver(() => requestAnimationFrame(dibuja)).observe(document.querySelector("#grafico"));
pinta();
