---
title: "En fila"
subtitle: ¿Quién crece y quién se encoge?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Tres personas en un banco. Si sobra sitio, ¿se estiran o dejan un hueco?

Llega una cuarta. Ahora falta sitio. ¿Quién se aprieta?

## La pregunta

El nombre del club a la izquierda y el menú a la derecha, en la misma línea. En cualquier pantalla.

¿Quién reparte el sitio que sobra?

## La idea

Lo decide **la caja de fuera**. Con `display: flex`, lo que lleva dentro se pone en fila, y ella hace la cuenta:

| Pregunta | En CSS | Se pone en |
|---|---|---|
| ¿Cuánto hueco entre cada dos? | `gap` | La fila |
| ¿Dónde va lo que sobra? | `justify-content` | La fila |
| ¿Y a lo alto? | `align-items` | La fila |
| ¿Quién crece si sobra? | `flex-grow` | Cada pieza |
| ¿Quién se encoge si falta? | `flex-shrink` | Cada pieza |

Primero mira lo que pide cada una. Luego reparte **lo que sobra** o **lo que falta**.

## Construcción

### 1 · Sobra sitio, y nadie crece

:::{tip} Predice
Con `space-between`, ¿cuánto hueco queda delante del primero?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El menú del club", "etiqueta": "1 · Dónde va lo que sobra", "idea": "Tres enlaces en una fila más larga que ellos. Cambia el reparto, y después el hueco.", "lienzo": 420, "lee": "sobra", "html": "<nav class=\"menu\"><a>Horario</a><a>Torneos</a><a>Apúntate</a></nav>", "css": ".menu {\n  display: flex;\n  justify-content: {reparto};\n  gap: {hueco}px;\n}", "base": ".hoja{font-size:18px}.menu{background:#fff;border-block:12px solid #fff}a{background:#ECC9D2;padding:8px 10px}", "mandos": [{"nombre": "reparto", "opciones": [["flex-start", "Al principio"], ["center", "En el centro"], ["flex-end", "Al final"], ["space-between", "A los extremos"]], "valor": "flex-start"}, {"nombre": "hueco", "texto": "Hueco", "min": 0, "max": 40, "valor": 10, "unidad": "px"}]}
```

Ninguno: los dos de los extremos se pegan a los bordes, y lo que sobra va en medio.

El `gap` es un hueco **mínimo** entre vecinos. No pone nada en los extremos, y por eso es más cómodo que un margen.

Para el nombre a la izquierda y el menú a la derecha, son dos piezas y un `space-between`. Y con `align-items: center` quedan centradas a lo alto, aunque una sea más alta que la otra.

### 2 · Sobra sitio, y se reparte

Ahora las piezas quieren crecer. El número dice **cuántas partes** se lleva cada una.

:::{tip} Predice
Cada tarjeta mide 100, y sobran 180. Le pones un 2 a la primera y un 1 a las otras. ¿Mide el doble?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Repartir lo que sobra", "etiqueta": "2 · Crecer", "idea": "Cada mando dice cuántas partes quiere esa tarjeta. Con todo a cero, nadie crece.", "lienzo": 480, "ancho": true, "lee": "crece", "html": "<div class=\"fila\"><div class=\"clase lunes\">Lunes</div><div class=\"clase martes\">Martes</div><div class=\"clase viernes\">Viernes</div></div>", "css": ".fila { display: flex; }\n.clase { width: 100px; }\n\n.lunes   { flex-grow: {a}; }\n.martes  { flex-grow: {b}; }\n.viernes { flex-grow: {c}; }", "base": ".hoja{font-size:19px}.fila{background:#fff}.clase{padding:18px 0;text-align:center;background:#ECC9D2;outline:1px solid #7A1F36;outline-offset:-1px}.martes{background:#CDEAE5}", "mandos": [{"nombre": "a", "texto": "Lunes", "min": 0, "max": 3, "valor": 1}, {"nombre": "b", "texto": "Martes", "min": 0, "max": 3, "valor": 1}, {"nombre": "c", "texto": "Viernes", "min": 0, "max": 3, "valor": 1}]}
```

No. Con 2, 1 y 1 mide 190, y las otras, 145. Se reparte **lo que sobra**, no el total: la primera se lleva 90 de los 180.

### 3 · Falta sitio

:::{tip} Predice
Dos cajas, una de 300 y otra de 150, en una fila de 360. Faltan 90. ¿Cede cada una 45?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Repartir lo que falta", "etiqueta": "3 · Encoger", "idea": "Estrecha la fila. Después dile a una que no se encoja, con un 0.", "lienzo": 480, "ancho": true, "lee": "encoge", "html": "<div class=\"fila\"><div class=\"tablero\">Tablero</div><div class=\"reloj\">Reloj</div></div>", "css": ".fila { display: flex; width: {ancho}px; }\n\n.tablero { width: 300px; flex-shrink: {a}; }\n.reloj   { width: 150px; flex-shrink: {b}; }", "base": ".hoja{font-size:19px}.fila{outline:2px dashed #7A1F36}.fila div{padding:22px 0;text-align:center;background:#ECC9D2}.fila .reloj{background:#CDEAE5}", "mandos": [{"nombre": "ancho", "texto": "Ancho de la fila", "min": 240, "max": 480, "valor": 360, "paso": 10, "unidad": "px"}, {"nombre": "a", "texto": "Encoge el tablero", "min": 0, "max": 3, "valor": 1}, {"nombre": "b", "texto": "Encoge el reloj", "min": 0, "max": 3, "valor": 1}]}
```

No: el tablero cede 60 y el reloj, 30. **La que más mide, más cede**, y así las dos se quedan en la misma proporción.

Si no dices nada, todas se encogen. Para una foto o un icono que no quieras aplastar, `flex-shrink: 0`.

### 4 · La que no cede

:::{tip} Predice
Dos tarjetas con `flex: 1`, que es «a partes iguales». En una hay un correo muy largo. ¿Miden lo mismo?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Una palabra muy larga", "etiqueta": "4 · La que no cede", "idea": "Las dos tarjetas piden lo mismo. Prueba los dos arreglos.", "lienzo": 330, "lee": "palabra", "html": "<div class=\"fila\"><div class=\"tarjeta\">inscripciones@peon.example</div><div class=\"tarjeta\">Secretaría</div></div>", "css": ".fila { display: flex; }\n\n.tarjeta {\n  flex: 1;\n  {linea};\n}", "base": ".hoja{font-size:18px}.tarjeta{padding:14px 0;background:#ECC9D2;outline:1px solid #7A1F36;outline-offset:-1px}.tarjeta+.tarjeta{background:rgba(205,234,229,.85)}.fila{min-height:78px}", "mandos": [{"nombre": "linea", "opciones": [["min-width: auto", "Como viene"], ["min-width: 0", "min-width: 0"], ["overflow-wrap: anywhere", "overflow-wrap: anywhere"]], "valor": "min-width: auto"}]}
```

No. Una pieza **no baja de lo que mide su palabra más larga**. Es lo que rompe tantas páginas en el móvil: un correo, una dirección web, un número de cuenta.

Con `overflow-wrap: anywhere` dejas que la palabra se parta si no cabe. Con `min-width: 0` a secas, la caja obedece y el texto se sale.

### 5 · Si no caben, que bajen

Con `flex-wrap: wrap`, las que no caben pasan a otra fila.

:::{tip} Predice
Caben tres por fila y tienes cinco. ¿Cuánto miden las dos últimas?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Las que no caben", "etiqueta": "5 · Bajar", "idea": "Añade clases de una en una y mira la última fila.", "lienzo": 480, "ancho": true, "lee": "baja", "html": "<div class=\"clases\"><div class=\"clase\">Lunes</div><div class=\"clase\">Martes</div><div class=\"clase\">Miércoles</div><div class=\"clase\">Jueves</div><div class=\"clase\">Viernes</div><div class=\"clase\">Sábado</div><div class=\"clase\">Domingo</div></div>", "css": ".clases {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.clase { flex: 1 1 130px; }", "base": ".hoja{font-size:19px}.hoja{min-height:205px}.clase{padding:14px 0;text-align:center;background:#ECC9D2}", "mandos": [{"nombre": "n", "texto": "Clases", "min": 1, "max": 7, "valor": 3, "cuenta": ".clases>div"}]}
```

`flex: 1 1 130px` junta las tres cosas: crece, se encoge y parte de 130.

Cada fila reparte **por su cuenta**. Para un menú o unas etiquetas, perfecto. Para una colección de tarjetas, las de abajo salen más anchas.

Así queda la cabecera del club:

```{literalinclude} ../paginas/08-club.html
:language: html
```

::::{div}
:class: afondo
### 6 · La cuenta de encoger

Lo que cede cada pieza es proporcional a **su número por su ancho**. Con anchos $w_1$ y $w_2$, números $s_1$ y $s_2$, y una falta $F$:

$$\text{cede la primera} = F \cdot \frac{s_1 w_1}{s_1 w_1 + s_2 w_2}$$

Con 300, 150 y $F = 90$ sale $90 \cdot 300 / 450 = 60$.

Al crecer, en cambio, no se mira el ancho: solo el número.

### 7 · Cuatro detalles

- **`flex: 1` no parte del ancho que pide cada una.** Es `1 1 0`: parte de cero y lo reparte todo. Por eso salen iguales. `flex: auto` parte de lo que ocupa cada una y reparte lo que sobra.
- **Un margen `auto` se queda con todo lo que sobra.** `margin-left: auto` en el último enlace lo manda al otro extremo, él solo.
- **En columna, todo gira.** Con `flex-direction: column`, `justify-content` pasa a ser a lo alto, y `align-items`, a lo ancho.
- **No cambies el orden con `order`.** Se ve movido, pero el teclado y el lector de pantalla siguen el del HTML. Lo verás en el capítulo 19.
::::

## Conexiones

- Crecer es un **reparto proporcional**: si sobra $S$ y los números suman $n$, a quien pide $k$ le tocan $S \cdot k / n$.
- Encoger también lo es, pero a cada una se le cuenta además lo que mide.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "mojo", "ruta": "/capitulos/hilos", "texto": "Repartir trabajo entre varios, en vez de sitio."}, {"libro": "c", "ruta": "/capitulos/struct", "texto": "Datos en fila, con huecos que nadie ha pedido."}]}
```

## La grieta

Tienes cinco clases. Arriba hay tres tarjetas y abajo dos, mucho más anchas. No cuadra nada con nada.

Quieres que las de abajo caigan **justo debajo** de las de arriba. Pero cada fila hace su cuenta sin mirar a las demás.

## Ejercicios

1. **Haz la cuenta.** Una fila de 600 y tres piezas de 120. Sus `flex-grow` son 1, 1 y 2. ¿Cuánto mide cada una?

2. **¿Qué pones?** Un botón «Atrás» a la izquierda y otro «Siguiente» a la derecha.

3. **La foto aplastada.** Una foto de 80 píxeles junto a un texto largo. En el móvil sale estrecha y deformada. ¿Por qué? ¿Cómo lo evitas?

4. **Se sale.** Una tarjeta tiene una dirección web larguísima, y en el móvil la página entera se mueve de lado. ¿Qué línea añades?

5. **Hazlo.** En la página del club, consigue que «Apúntate» quede en el extremo derecho y los otros enlaces junto al nombre.

::::{div}
:class: afondo
6. **A mano.** Dos piezas, de 400 y 200, en una fila de 450. La primera tiene `flex-shrink: 1` y la segunda, 2. ¿Cuánto mide cada una?
::::

## Solucionario

1. Sobran 240, en cuatro partes de 60. Miden 180, 180 y 240.

2. En la fila que los contiene, `display: flex` y `justify-content: space-between`.

3. Porque todas las piezas se encogen si no dices lo contrario. Con `flex-shrink: 0` en la foto.

4. `overflow-wrap: anywhere` en el texto de la tarjeta.

5. Metes el nombre y los tres enlaces en la misma fila y, en vez de `space-between`, le pones `margin-left: auto` a «Apúntate».

::::{div}
:class: afondo
6. Faltan 150. Los pesos son $1 \cdot 400 = 400$ y $2 \cdot 200 = 400$: ceden lo mismo, 75 cada una. Miden 325 y 125.
::::
