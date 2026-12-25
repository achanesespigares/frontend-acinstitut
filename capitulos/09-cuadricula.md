---
title: "En cuadrícula"
subtitle: ¿Cómo coloco varias cosas a la vez?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Un tablero de ajedrez. Primero están las **casillas**: ocho columnas y ocho filas. Las piezas llegan después, y cada una va a la suya.

En la fila del capítulo anterior era al revés. Primero llegaban las piezas, y ellas decidían.

## La pregunta

Cinco clases, y quieres que las de abajo caigan justo debajo de las de arriba. En el ordenador, tres por fila. En el móvil, una.

¿Se puede decir todo eso de una vez?

## La idea

Con `display: grid`, la caja de fuera **dibuja las columnas primero**, y lo de dentro se coloca en ellas.

| | En fila (`flex`) | En cuadrícula (`grid`) |
|---|---|---|
| Quién manda | Las piezas | Las columnas |
| Cuadra a lo ancho | Sí | Sí |
| Cuadra a lo alto | No, cada fila va por su cuenta | **Sí** |
| Va bien para | Un menú, unos botones | Tarjetas, una página, un horario |

No son rivales. Lo corriente es una cuadrícula para la página y filas dentro de las piezas.

## Construcción

### 1 · Las columnas

`grid-template-columns` dice cuántas hay y cuánto miden. `1fr` es **una parte de lo que sobra**.

:::{tip} Predice
La primera columna mide 120, y hay dos huecos de 20. Las otras dos piden `1fr` y `2fr`. De 480, ¿cuánto le toca a la última?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Una fija y dos a partes", "etiqueta": "1 · fr", "idea": "La primera columna no se mueve. Las otras se reparten lo que queda.", "lienzo": 480, "ancho": true, "lee": "fr", "html": "<div class=\"clases\"><div>Lunes</div><div>Martes</div><div>Jueves</div></div>", "css": ".clases {\n  display: grid;\n  grid-template-columns: 120px {a}fr {b}fr;\n  gap: 20px;\n}", "base": ".hoja{font-size:19px}.clases{background:#fff}.clases div{padding:20px 0;text-align:center;background:#ECC9D2}.clases div:first-child{background:#CDEAE5}", "mandos": [{"nombre": "a", "texto": "Segunda", "min": 1, "max": 4, "valor": 1, "unidad": "fr"}, {"nombre": "b", "texto": "Tercera", "min": 1, "max": 4, "valor": 2, "unidad": "fr"}]}
```

De 480 se quitan 120 y 40. Quedan 320, en tres partes. A la última, dos: **213**.

Es el mismo reparto que en la fila. La diferencia es que ahora la medida es **de la columna**, y vale para todo lo que caiga en ella.

### 2 · Las que quepan

Aquí está la línea que resuelve la pregunta. Se lee así: «tantas columnas como quepan, de 130 como poco, y que se repartan lo que sobre».

:::{tip} Predice
Con 480 de ancho y 12 de hueco, ¿cuántas columnas de 130 caben? ¿Y con 300?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Las que quepan", "etiqueta": "2 · auto-fit", "idea": "Estrecha la caja como si fuera un móvil. No hay que decirle cuántas columnas quieres.", "lienzo": 480, "ancho": true, "lee": "caben", "html": "<div class=\"clases\"><div>Lunes</div><div>Martes</div><div>Miércoles</div><div>Jueves</div><div>Viernes</div></div>", "css": ".clases {\n  width: {ancho}px;\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax({min}px, 1fr));\n  gap: 12px;\n}", "base": ".hoja{font-size:19px}.hoja{min-height:290px}.clases{outline:2px dashed #7A1F36}.clases div{padding:10px 0;text-align:center;background:#ECC9D2}", "mandos": [{"nombre": "ancho", "texto": "Ancho de la caja", "min": 200, "max": 480, "valor": 480, "paso": 10, "unidad": "px"}, {"nombre": "min", "texto": "Cada columna, como poco", "min": 80, "max": 200, "valor": 130, "paso": 10, "unidad": "px"}]}
```

Tres y dos. Y las de abajo caen **debajo** de las de arriba.

Con esta línea, una colección de tarjetas ya se adapta al móvil. Sin una palabra sobre móviles.

### 3 · Cada pieza, a su casilla

Una pieza puede decir en qué columna va, en qué fila empieza y cuántas ocupa.

:::{tip} Predice
El horario tiene cinco filas: los días y cuatro horas. La clase empieza en la 5 y ocupa 2. ¿Qué pasa?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El horario del club", "etiqueta": "3 · Colocar", "idea": "Mueve «Finales». La fila 1 son los días.", "lienzo": 480, "ancho": true, "lee": "horario", "html": "<div class=\"horario\"><i style=\"grid-area:2/1\"></i><i style=\"grid-area:2/2\"></i><i style=\"grid-area:2/3\"></i><i style=\"grid-area:2/4\"></i><i style=\"grid-area:2/5\"></i><i style=\"grid-area:3/1\"></i><i style=\"grid-area:3/2\"></i><i style=\"grid-area:3/3\"></i><i style=\"grid-area:3/4\"></i><i style=\"grid-area:3/5\"></i><i style=\"grid-area:4/1\"></i><i style=\"grid-area:4/2\"></i><i style=\"grid-area:4/3\"></i><i style=\"grid-area:4/4\"></i><i style=\"grid-area:4/5\"></i><i style=\"grid-area:5/1\"></i><i style=\"grid-area:5/2\"></i><i style=\"grid-area:5/3\"></i><i style=\"grid-area:5/4\"></i><i style=\"grid-area:5/5\"></i><b style=\"grid-area:1/1\">L</b><b style=\"grid-area:1/2\">M</b><b style=\"grid-area:1/3\">X</b><b style=\"grid-area:1/4\">J</b><b style=\"grid-area:1/5\">V</b><div class=\"inicio\">Iniciación</div><div class=\"finales\">Finales</div></div>", "css": ".horario {\n  display: grid;\n  grid-template-columns: repeat(5, 1fr);\n}\n.finales {\n  grid-column: {dia};\n  grid-row: {fila} / span {dura};\n}", "base": ".hoja{font-size:17px;min-height:222px}.horario{grid-template-rows:30px;grid-auto-rows:37px;gap:2px}b{text-align:center}i{background:#fff;outline:1px solid #D4D4D4}.inicio,.finales{display:grid;place-items:center;background:#CDEAE5;overflow:hidden}.inicio{grid-area:2/1/span 2}.finales{background:#7A1F36;color:#fff}", "mandos": [{"nombre": "dia", "texto": "Columna", "min": 1, "max": 5, "valor": 3}, {"nombre": "fila", "texto": "Empieza en la fila", "min": 2, "max": 5, "valor": 2}, {"nombre": "dura", "texto": "Ocupa", "min": 1, "max": 2, "valor": 2}]}
```

La cuadrícula **añade una fila** ella sola. Las filas que no has dicho se crean cuando hacen falta.

Llévala ahora al lunes, a la fila 2. Ese sitio ya está ocupado, y se montan una encima de otra. La cuadrícula no protesta.

### 4 · Una página entera

Puedes ponerle nombre a cada zona y **dibujar el plano** con letras.

:::{tip} Predice
El HTML tiene la cabecera, el menú, las clases y el pie, por ese orden. ¿Hay que cambiarlo para poner el menú a la derecha?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El plano de la página", "etiqueta": "4 · Zonas", "idea": "Tres planos para la misma página. Mira el dibujo que hacen las comillas.", "lienzo": 330, "lee": "plano", "html": "<div class=\"pagina\"><header>Cabecera</header><nav>Menú</nav><main>Clases</main><footer>Pie</footer></div>", "css": ".pagina {\n  display: grid;\n  {plano};\n}\nheader { grid-area: cabecera; }\nnav    { grid-area: menu; }\nmain   { grid-area: clases; }\nfooter { grid-area: pie; }", "base": ".hoja{min-height:262px;font-size:18px}.pagina{gap:8px}.pagina>*{padding:12px;background:#ECC9D2}main{min-height:78px;background:#CDEAE5!important}", "mandos": [{"nombre": "plano", "opciones": [["grid-template-columns: 1fr;\n  grid-template-areas:\n    \"cabecera\"\n    \"menu\"\n    \"clases\"\n    \"pie\"", "Una columna"], ["grid-template-columns: 1fr 3fr;\n  grid-template-areas:\n    \"cabecera cabecera\"\n    \"menu     clases\"\n    \"pie      pie\"", "Menú a la izquierda"], ["grid-template-columns: 3fr 1fr;\n  grid-template-areas:\n    \"cabecera cabecera\"\n    \"clases   menu\"\n    \"clases   pie\"", "Menú a la derecha"]], "valor": "grid-template-columns: 1fr;\n  grid-template-areas:\n    \"cabecera\"\n    \"menu\"\n    \"clases\"\n    \"pie\""}]}
```

No. El HTML dice qué es cada cosa, en el orden en que se lee. El plano dice dónde va.

Eso sí: quien usa el teclado o un lector de pantalla sigue **el orden del HTML**. Que el plano no lo contradiga.

La página del club, con sus clases en cuadrícula:

```{literalinclude} ../paginas/09-club.html
:language: html
```

Ábrela y estrecha la ventana poco a poco.

::::{div}
:class: afondo
### 5 · Las columnas vacías

`auto-fit` tiene un hermano, `auto-fill`. Con muchas tarjetas hacen lo mismo. Con pocas, no.

```{anywidget} ../widgets/viva.mjs
{"titulo": "Solo dos clases", "etiqueta": "5 · A fondo", "idea": "Hay sitio para cuatro columnas y solo dos clases.", "lienzo": 480, "ancho": true, "lee": "vacias", "html": "<div class=\"clases\"><div class=\"clase\">Lunes</div><div class=\"clase\">Martes</div></div>", "css": ".clases {\n  display: grid;\n  grid-template-columns:\n    repeat({modo}, minmax(100px, 1fr));\n  gap: 12px;\n}", "base": ".hoja{font-size:19px}.clases{outline:2px dashed #7A1F36}.clase{padding:18px 0;text-align:center;background:#ECC9D2}", "mandos": [{"nombre": "modo", "opciones": [["auto-fit", "auto-fit"], ["auto-fill", "auto-fill"]], "valor": "auto-fit"}]}
```

`auto-fill` guarda el sitio de las que podrían venir. `auto-fit` lo cierra.

### 6 · Cuatro detalles

- **`1fr` tampoco baja de su palabra más larga.** Es lo mismo que pasaba en la fila. Se arregla con `minmax(0, 1fr)`, o dejando que la palabra se parta.
- **En un móvil muy estrecho, 300 pueden ser demasiados.** Con `minmax(min(300px, 100%), 1fr)`, la columna nunca es más ancha que la caja.
- **`subgrid`** deja que lo de dentro de una tarjeta use las filas de la cuadrícula de fuera. Así cuadran los títulos y los botones de todas. Va en todos los navegadores desde septiembre de 2023.
- **`place-items: center`** centra a lo ancho y a lo alto. Es la manera más corta de centrar algo.
::::

## Conexiones

- Con ancho $W$, mínimo $m$ y hueco $g$ caben $n$ columnas si $n m + (n - 1) g \le W$. Despejando, $n$ es la parte entera de $(W + g) / (m + g)$.
- Con 480, 130 y 12 sale $492 / 142$, que son 3,46. Caben **3**.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "matlab", "ruta": "/capitulos/algebra-lineal", "texto": "Otra cuadrícula: filas y columnas de números."}, {"libro": "sql", "ruta": "/capitulos/orden", "texto": "Una tabla, y en qué orden se lee."}]}
```

## La grieta

En el horario has puesto dos clases en la misma casilla, y una ha tapado a la otra. Nadie te ha avisado.

¿Por qué ha quedado esa encima? ¿Y si quisieras la otra?

## Ejercicios

1. **¿Cuánto mide?** Una cuadrícula de 900 con `200px 1fr 1fr` y huecos de 25.

2. **¿Cuántas caben?** `repeat(auto-fit, minmax(220px, 1fr))` con huecos de 20, en 1000 píxeles y con muchas tarjetas. ¿Y cuánto mide cada una?

3. **¿Fila o cuadrícula?** Para cada cosa: un menú, un calendario, dos botones, las fotos de un torneo.

4. **Lee el plano.** ¿Cómo queda esta página?

   ```css
   grid-template-areas:
     "titulo titulo"
     "foto   texto"
     "foto   boton";
   ```

5. **Hazlo.** En la página del club, haz que la tarjeta del torneo ocupe la fila entera. Pista: las columnas se cuentan también desde el final, y la última línea es la `-1`.

::::{div}
:class: afondo
6. **Se sale en el móvil.** Con `minmax(300px, 1fr)`, en un móvil de 320 con 20 de relleno a cada lado, la página se mueve de lado. ¿Por qué? Arréglalo sin tocar el 300.
::::

## Solucionario

1. Se quitan 200 y 50. Quedan 650: las columnas miden 200, 325 y 325.

2. $(1000 + 20) / (220 + 20) = 4{,}25$. Caben 4. Los huecos se llevan 60, y cada una mide 235.

3. El menú y los botones, en fila. El calendario y las fotos, en cuadrícula.

4. El título ocupa todo el ancho. Debajo, a la izquierda, la foto, que ocupa dos filas. A la derecha, el texto y, bajo él, el botón.

5. Le pones una clase a esa tarjeta, y `grid-column: 1 / -1`.

::::{div}
:class: afondo
6. Quedan 280 de ancho, y la columna pide 300 como poco: sobresale 20. Con `minmax(min(300px, 100%), 1fr)` se queda en 280.
::::
