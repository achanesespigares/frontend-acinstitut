---
title: "Un tablero con datos"
subtitle: ¿Cómo enseño muchos números sin marear?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En el coche, el salpicadero sabe cientos de cosas: temperaturas, presiones, voltajes. Te enseña **tres o cuatro**.

Las demás están, por si las pide el taller. Pero mientras conduces, estorban.

## La pregunta

El club ha apuntado cuánta gente viene a cada clase. En septiembre venían 55 personas entre las cuatro, y en junio, 53.

«Está todo igual», dice alguien. ¿Seguro?

## La idea

Un tablero **contesta una pregunta**. Si no sabes cuál, no es un tablero: es un almacén. La nuestra es «¿abrimos otro grupo?».

| Primero… | …lo que se entiende antes |
|---|---|
| Una **frase** | «Iniciación está llena desde mayo» |
| Dos o tres **números**, comparados | 24, y son 12 más que en septiembre |
| Un **dibujo** | La línea que sube y toca el techo |
| La **tabla** | Los cuarenta números, para quien los quiera |

De arriba abajo se tarda cada vez más. Casi nadie llega al final, y no pasa nada.

## Construcción

### 1 · Los mismos cuarenta números

:::{tip} Predice
Con la tabla delante: ¿qué clase se ha llenado, y cuál se está quedando vacía? Cuenta los segundos.
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Tres maneras", "etiqueta": "1 · Mirar", "idea": "Los datos son los mismos en las tres.", "ancho": true, "mudo": true, "liso": true, "marco": 352, "lee": "mirar", "js": "const D={\"Iniciación\": [12, 14, 15, 15, 18, 20, 22, 23, 24, 24], \"Aperturas\": [14, 14, 13, 14, 14, 13, 14, 13, 13, 12], \"Finales\": [9, 10, 9, 8, 9, 9, 10, 9, 9, 8], \"Rápidas\": [20, 19, 17, 15, 14, 12, 11, 10, 9, 9]},C=Object.keys(D),M=[\"sep\", \"oct\", \"nov\", \"dic\", \"ene\", \"feb\", \"mar\", \"abr\", \"may\", \"jun\"];const NS=\"http://www.w3.org/2000/svg\",z=document.querySelector(\"#z\"),p=(n,a,t=\"\")=>{const x=document.createElementNS(NS,n);for(const k in a)x.setAttribute(k,a[k]);x.textContent=t;return x};const modo=\"{modo}\";if(modo===\"tabla\"){z.innerHTML=\"<table><tr><th></th>\"+C.map(c=>\"<th>\"+c+\"</th>\").join(\"\")+\"</tr>\"+M.map((m,i)=>\"<tr><th>\"+m+\"</th>\"+C.map(c=>\"<td>\"+D[c][i]+\"</td>\").join(\"\")+\"</tr>\").join(\"\")+\"</table>\"}else{const pinta=()=>{const W=z.clientWidth,A=270,una=modo===\"una\",r=una?84:14,s=p(\"svg\",{width:W,height:A}),x=i=>28+i/9*(W-28-r),y=n=>A-26-n/26*(A-44),K={\"Iniciación\":\"#d95f02\",\"Aperturas\":\"#1b9e77\",\"Finales\":\"#7570b3\",\"Rápidas\":\"#e7298a\"};for(const n of[0,10,20]){s.append(p(\"line\",{x1:28,x2:W-r,y1:y(n),y2:y(n),stroke:\"#ddd\"}),p(\"text\",{x:20,y:y(n)+5,\"text-anchor\":\"end\",fill:\"#555\"},n))}M.forEach((m,i)=>s.append(p(\"text\",{x:x(i),y:A-7,\"text-anchor\":\"middle\",fill:\"#555\"},m[0].toUpperCase())));for(const c of[\"Aperturas\",\"Finales\",\"Rápidas\",\"Iniciación\"]){const e=c===\"Iniciación\";s.append(p(\"polyline\",{points:D[c].map((n,i)=>x(i)+\",\"+y(n)).join(\" \"),fill:\"none\",stroke:una?(e?\"#7A1F36\":\"#bbb\"):K[c],\"stroke-width\":una&&e?4:2.5}));if(una&&e)s.append(p(\"text\",{x:W-r+8,y:y(24)+5,fill:\"#7A1F36\",\"font-weight\":\"bold\"},c))}z.replaceChildren(s);if(!una){const l=document.createElement(\"p\");l.className=\"ley\";l.innerHTML=C.map(c=>\"<span><i style='background:\"+K[c]+\"'></i>\"+c+\"</span>\").join(\"\");z.append(l)}};new ResizeObserver(() => requestAnimationFrame(pinta)).observe(document.documentElement)}", "ve": "", "base": ".hoja{padding:12px}table{border-collapse:collapse;width:100%;font-size:14px}th,td{border-bottom:1px solid #ddd;padding:3px 4px;text-align:right}th:first-child{text-align:left}svg{display:block;font:14px Arial}.ley{display:flex;flex-wrap:wrap;gap:4px 14px;margin:6px 0 0;font-size:14px}.ley span{display:flex;align-items:center;gap:6px}.ley i{width:14px;height:14px}@media (width < 360px){table{font-size:12px}th,td{padding:4px 2px}.hoja{padding:10px 6px}}", "html": "<div id=\"z\"></div>", "mandos": [{"nombre": "modo", "opciones": [["tabla", "La tabla"], ["colores", "Cuatro colores"], ["una", "Una en color"]], "valor": "tabla"}]}
```

No estaba igual. Iniciación pasa de 12 a **24**. Rápidas, de 20 a **9**. Una tapa a la otra, y el total no se entera.

El truco de la tercera: **gris para todo, y color para lo que importa**. Y el nombre, al lado de su línea, no en una lista aparte. Así también lo entiende quien no distingue los colores.

### 2 · De un número a un píxel

Un gráfico es una regla de tres. La persona 0 va abajo; la 60, arriba; y las demás, en su sitio.

:::{tip} Predice
Son las personas de cada mes, entre todas las clases. Sube «El eje empieza en» hasta 50. ¿Qué parecerá que ha pasado en diciembre?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El total de cada mes", "etiqueta": "2 · La escala", "idea": "Mueve dónde empieza el eje. Los datos no cambian.", "ancho": true, "marco": 250, "lee": "desde", "antes": "const T=[55, 57, 54, 52, 55, 54, 57, 55, 55, 53],M=[\"sep\", \"oct\", \"nov\", \"dic\", \"ene\", \"feb\", \"mar\", \"abr\", \"may\", \"jun\"],b=document.querySelector(\"#b\"),alto=180,max=60;\n", "js": "const altura = (n) => ((n - {desde}) / (max - {desde})) * alto;\n\nT.forEach((n, i) => {\n  const barra = document.createElement(\"div\");\n  barra.style.height = altura(n) + \"px\";\n  barra.dataset.m = M[i];\n  b.append(barra);\n});", "base": ".hoja{padding:12px}#b{display:flex;align-items:flex-end;gap:6px;height:180px;border-bottom:2px solid #111}#b div{flex:1;background:#bbb}#b div[data-m=oct],#b div[data-m=dic]{background:#7A1F36}#m{display:flex;gap:6px;font:13px Arial}#m span{flex:1;text-align:center;padding-top:5px}", "html": "<div id=\"b\"></div><div id=\"m\"><span>S</span><span>O</span><span>N</span><span>D</span><span>E</span><span>F</span><span>M</span><span>A</span><span>M</span><span>J</span></div>", "mandos": [{"nombre": "desde", "texto": "El eje empieza en", "min": 0, "max": 50, "valor": 0, "paso": 5}]}
```

Que se ha hundido. Y eran cinco personas menos.

Con **barras**, el eje empieza en **cero**: el ojo compara lo que miden. Con una línea se mira la forma, y puede empezar más arriba si lo dices claro.

Qué dibujo para qué:

| Quieres enseñar | Va bien |
|---|---|
| Cómo cambia algo con el tiempo | Una línea |
| Quién tiene más | Barras, de mayor a menor |
| Un número exacto | La tabla |
| Un solo número | Ese número, en grande |

### 3 · El tablero

:::{tip} Predice
Elige «Rápidas». ¿Cuántas cosas tienen que cambiar en la página a la vez?
:::

```{anywidget} ../widgets/pagina.mjs
{"titulo": "¿Abrimos otro grupo?", "etiqueta": "3 · Entero", "idea": "Es la página de verdad. Pruébala también con el tabulador y las flechas.", "archivo": "23-tablero.html", "anchos": [["Ordenador", 760, 740], ["Móvil", 390, 800]]}
```

La frase, los tres números, la línea, su nombre y lo que oye quien no ve. **Siete**, y no discuten entre ellas, porque todas salen del mismo sitio.

La respuesta a la pregunta también está: sí, otro grupo de iniciación. Y hay sitio, en el hueco de Rápidas.

### 4 · Por dentro

La página lleva la tabla **escrita en el HTML**, dentro de un `details`. Es el dato, y es lo que queda si el programa falla. El programa la lee:

```javascript
// 1 · Los datos: se leen de la tabla, que ya está en la página
const filas = [...document.querySelectorAll("#datos tbody tr")];
const clases = [...document.querySelectorAll("#datos thead th")].slice(1).map((th) => th.textContent);
const meses = filas.map((f) => f.cells[0].textContent);
const datos = {};
clases.forEach((c, i) => {
  datos[c] = filas.map((f) => Number(f.cells[i + 1].textContent));
});
const SILLAS = 24;
```

Después, lo del [capítulo 14](14-estado.md). El estado es **una** palabra:

```javascript
// 2 · El estado: una sola cosa
let elegida = clases[0];
```

Lo demás no se guarda: se calcula cada vez. Si guardaras también «sillas libres», algún día no cuadraría.

```javascript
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
```

Y pintar es ir poniendo cada cosa en su sitio:

```javascript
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
```

### 5 · El dibujo

Está hecho con **SVG**: líneas y letras, que son etiquetas como las demás. `x` e `y` son las dos reglas de tres.

```javascript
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
```

Tres detalles que valen para cualquier gráfico:

- **No lo encojas: vuelve a pintarlo.** Un dibujo ancho metido en un móvil lleva la letra diminuta. Aquí se pregunta cuánto hay, y se pinta para ese hueco.
- **`role="img"` y `aria-label`.** Para el oído, el gráfico es la misma frase de arriba. Y la tabla está debajo.
- **Marca el límite.** La raya de «24 sillas» es la que convierte una línea en una decisión.

La página completa, con sus estilos:

```{literalinclude} ../paginas/23-tablero.html
:language: html
```

[Ábrela aquí](https://frontend.antonychanes.com/paginas/23-tablero.html). Si quieres copiarla, guarda en la misma carpeta [su programa](https://frontend.antonychanes.com/paginas/23-tablero.js). Funciona con doble clic, y se puede imprimir: al papel sale con los cuarenta números.

::::{div}
:class: afondo
### 6 · Ordenar, y dos trampas

Una tabla ordenada se lee mucho mejor. Pero `sort()`, sin decirle nada, ordena **palabras**:

```{anywidget} ../widgets/viva.mjs
{"titulo": "Ordénalo", "etiqueta": "6 · A fondo", "idea": "Dos listas y tres maneras de ordenarlas.", "ancho": true, "liso": true, "marco": 60, "lee": "ordena", "antes": "const l = {lista}; addEventListener(\"load\", () => { document.querySelector(\"p\").textContent = salida.join(\", \"); });", "js": "const salida = {modo};", "base": ".hoja{padding:14px}p{margin:0;font:600 16px Arial}", "html": "<p></p>", "mandos": [{"nombre": "lista", "opciones": [["[12, 24, 8, 9]", "Personas"], ["[\"Zoe\", \"Ángel\", \"Íñigo\", \"Ana\"]", "Nombres"]], "valor": "[12, 24, 8, 9]"}, {"nombre": "modo", "opciones": [["l.sort()", "Sin decir nada"], ["l.sort((a, b) => a - b)", "Restando"], ["l.sort((a, b) => a.localeCompare(b, \"es\"))", "Con localeCompare"]], "valor": "l.sort()"}]}
```

Los números, **restando**. Los nombres, con `localeCompare` y el idioma. Cada uno, con lo suyo: al revés no funcionan.

Si dejas que ordene quien mira, el rótulo de la columna lleva un `button` dentro, y su `th`, `aria-sort="ascending"` o `"descending"`. Solo la columna que manda.

### 7 · Escribir números

`new Intl.NumberFormat("es").format(12345.6)` da «12.345,6». Con punto para los miles y coma para los decimales, como se escribe aquí, y sin hacerlo a mano.

En las tablas, `font-variant-numeric: tabular-nums` hace que todas las cifras midan igual, y las columnas quedan rectas.

### 8 · Que se pueda compartir

Alguien elige «Rápidas» y pasa el enlace. Quien lo abre ve «Iniciación». El estado estaba en su página, y no en la dirección.

```javascript
// Al empezar
const pedida = new URLSearchParams(location.search).get("clase");
if (clases.includes(pedida)) elegida = pedida;

// Al cambiar
history.replaceState(null, "", "?clase=" + encodeURIComponent(elegida));
```

El `if` no sobra: la dirección la puede escribir cualquiera.

### 9 · ¿Y una librería?

Para una línea y cuatro clases, no hace falta. Si necesitas zoom, mapas, muchos tipos de gráfico o miles de puntos, sí: hay muchas y muy buenas. Con SVG cada punto es una etiqueta, y con miles va lento. Entonces se pinta en un `canvas`, que es una imagen, y lo de dentro **no se oye**: la frase y la tabla las sigues poniendo tú.
::::

## Conexiones

- Lo de llevar un número a un píxel es una función afín. Con el eje desde $d$ hasta $M$, y un dibujo de alto $h$:

$$f(n) = \frac{n - d}{M - d} \cdot h$$

- Si $d = 0$, el doble de personas mide el doble. Si no, **ya no**.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "r", "ruta": "/capitulos/ggplot2", "texto": "El mismo gráfico, diciendo qué va en cada eje."}, {"libro": "sql", "ruta": "/capitulos/agrupar", "texto": "De la lista de quién vino cada día, a estos cuarenta números."}, {"libro": "typescript", "ruta": "/capitulos/derivados", "texto": "Lo que se calcula a partir de otra cosa, sin escribirlo dos veces."}]}
```

## La grieta

Al club le gusta. Quiere el recuadro de «Sillas libres» en la portada, en el horario y en el tablero.

Lo copias tres veces. Un mes después hay que cambiarlo. Lo cambias en dos.

## Ejercicios

1. **¿Qué pregunta contesta?** Un tablero de una biblioteca enseña doce números: socios, libros, préstamos, temperatura… Escribe una pregunta, y di qué tres dejarías.

2. **Falta algo.** «Han venido 132 personas». ¿Qué le pondrías al lado para que quiera decir algo? Da dos cosas.

3. **La trampa.** Un gráfico de barras va de 95 a 100. Una mide el doble que otra. Son 96 y 97. ¿Cuánto más es de verdad?

4. **¿Qué dibujo?** La temperatura de esta semana. Los goles de cada equipo. Cuántos socios hay hoy.

5. **Hazlo.** Copia el tablero y cambia los números de la tabla por unos tuyos: horas de estudio, gastos, entrenamientos. No toques el programa. ¿Qué se ha roto? ¿Por qué?

::::{div}
:class: afondo
6. **De memoria.** ¿Qué da `[100, 25, 3].sort()`? ¿Y con `(a, b) => b - a`?

7. **Estado de más.** Alguien añade `let libres = 24` y la cambia en cada clic. ¿Qué puede salir mal?
::::

## Solucionario

1. Por ejemplo: «¿compramos más novela?». Préstamos de novela, cuántas reservas esperan y cuántas novelas hay. La temperatura, para otro día.

2. Con qué compararlo: el mes pasado, el año pasado, o cuántas caben.

3. Un 1 % más: $97 / 96 \approx 1{,}01$. En el dibujo, 1 contra 2, porque el eje empieza en 95.

4. Una línea. Barras, de mayor a menor. Un número en grande.

5. La frase habla de «personas», y el límite es de 24 «sillas»: están escritos en el programa. También la escala, que llega hasta 30. Lo que depende del dato tendría que salir del dato.

::::{div}
:class: afondo
6. `[100, 25, 3]`: como palabras, el 1 va antes que el 2, y el 2 antes que el 3. Restando al revés, `[100, 25, 3]` también. ¡Pero por otro motivo! Prueba con un 9.

7. Que en algún clic se te olvide cambiarla, y la página diga dos cosas distintas. Se calcula a partir de `elegida`, y no hay nada que olvidar.
::::
