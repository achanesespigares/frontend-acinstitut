---
title: "Sin medidas fijas"
subtitle: ¿Qué pasa cuando no cabe?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Le preguntas a un carpintero cuánto mide una estantería. Te puede decir «180 centímetros». O «de pared a pared».

La primera encaja en **una** casa. La segunda, en todas.

## La pregunta

La página del club está perfecta en tu ordenador. La abres en el móvil: la letra sale diminuta, la foto se corta y para leer hay que mover la página de lado.

No has escrito nada mal. ¿Qué ha fallado?

## La idea

Has dado medidas para **una** pantalla. Hay que decir cómo se comporta en todas:

| En vez de | Di | Quiere decir |
|---|---|---|
| `width: 600px` | `max-width: 600px` | Como mucho, esto |
| `height: 300px` | `min-height: 300px` | Como poco, esto |
| `font-size: 40px` | `clamp(1.5rem, 5vw, 3rem)` | Entre esto y esto |
| Una foto para todos | `srcset` | Coge la que te haga falta |

Una página recién hecha, sin CSS, ya cabe en cualquier sitio. Lo que la rompe son las medidas que pones tú.

## Construcción

### 1 · Una línea sin la que nada funciona

Cuando salieron los primeros móviles con internet, las páginas estaban hechas para ordenador. El móvil hizo una trampa: **fingir que era ancho** y encogerlo todo. Todavía la hace, si no le dices lo contrario.

:::{tip} Predice
Un móvil mide 390 píxeles de ancho. ¿Cuántos dice que mide?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El móvil que finge", "etiqueta": "1 · viewport", "idea": "La misma página, con la línea y sin ella. El marco imita lo que hace un móvil.", "ancho": true, "marco": 340, "vidrio": 220, "pantalla": "linea", "anchos": {"": 980, "<meta name=\"viewport\"\n      content=\"width=device-width, initial-scale=1\">": 390}, "lee": "movil", "ve": "<head>\n  <meta charset=\"utf-8\">\n  {linea}\n  …\n</head>", "html": "<h1>El Peón de Papel</h1><p>El club abre de lunes a viernes por la tarde. No hace falta traer tablero, pero sí ganas de perder alguna partida. En enero, torneo de invierno.</p><h2>Clases</h2><p>Lunes, iniciación. Miércoles, finales de torre. Viernes, partidas rápidas.</p>", "css": "", "base": "body{background:#fff}.hoja{padding:16px}h1{font-size:32px;line-height:1.2;color:#7A1F36;margin:0 0 12px}h2{font-size:24px;color:#7A1F36;margin:18px 0 8px}p{margin:0;line-height:1.5}", "mandos": [{"nombre": "linea", "opciones": [["", "Sin la línea"], ["<meta name=\"viewport\"\n      content=\"width=device-width, initial-scale=1\">", "Con la línea"]], "valor": ""}]}
```

**980**. Con esa línea le pides su ancho de verdad. Va en el `head` de todas las páginas, y en las de este libro está desde el capítulo 1.

No le añadas `user-scalable=no` ni `maximum-scale=1`. Quitan el gesto de ampliar con dos dedos, y hay quien lo necesita para leer.

### 2 · Como mucho, esto

:::{tip} Predice
Una foto de 500 en una ventana de 360. ¿Se corta la foto, o le pasa algo a toda la página?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "La foto que no cabe", "etiqueta": "2 · max-width", "idea": "Estrecha la ventana con cada una de las tres líneas. **Intenta mover la página de lado**.", "ancho": true, "marco": 250, "pantalla": "ventana", "lee": "cabe", "html": "<h1>El Peón de Papel</h1><div class=\"foto\">Foto</div><p>El club abre de lunes a viernes por la tarde. No hace falta traer tablero, pero sí ganas de perder alguna partida. En enero, torneo de invierno.</p>", "css": ".foto {\n  {medida};\n}", "base": "body{background:#fff}.hoja{padding:12px}h1{font-size:22px;margin:0 0 10px;color:#7A1F36}p{margin:10px 0 0}.foto{background:#ECC9D2;height:90px;box-sizing:border-box;padding:10px}", "mandos": [{"nombre": "medida", "opciones": [["width: 500px", "width: 500px"], ["max-width: 500px", "max-width: 500px"], ["width: 100%", "width: 100%"]], "valor": "width: 500px"}, {"nombre": "ventana", "texto": "Ventana", "min": 280, "max": 640, "valor": 360, "paso": 10, "unidad": "px"}]}
```

Le pasa a toda la página. Una sola cosa que se sale, y hay que mover **todo** de lado. Por eso cuesta encontrar a la culpable.

Con `max-width`, mide 500 si puede y menos si no. Con `width: 100%`, siempre todo el ancho, aunque sean mil. Para las fotos casi siempre quieres esto:

```css
img { max-width: 100%; height: auto; }
```

El `height: auto` va para que no se deforme al encoger. Los `width` y `height` del HTML se quedan: con ellos el navegador guarda el sitio, como viste en el [capítulo 3](03-enlaces.md).

### 3 · Entre esto y esto

El título queda bien a 48 en el ordenador. En el móvil ocupa media pantalla.

`clamp()` lleva tres medidas: la mínima, la que querrías y la máxima. `5vw` es el 5 % del ancho de la ventana.

:::{tip} Predice
Con `clamp(1.5rem, 5vw, 3rem)`, ¿cuánto mide el título en una ventana de 360? El 5 % son 18.
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Un título que se adapta", "etiqueta": "3 · clamp", "idea": "Ensancha la ventana poco a poco. Mira quién decide en cada tramo.", "ancho": true, "marco": 190, "pantalla": "ventana", "lee": "pinza", "html": "<h1>Torneo de invierno</h1><p>En enero, a siete rondas.</p>", "css": "h1 { font-size: clamp(1.5rem, 5vw, 3rem); }", "base": "body{background:#fff}.hoja{padding:16px}h1{line-height:1.2;margin:0 0 8px;color:#7A1F36}p{margin:0}", "mandos": [{"nombre": "ventana", "texto": "Ventana", "min": 300, "max": 1200, "valor": 360, "paso": 20, "unidad": "px"}]}
```

Mide **24**, que son `1.5rem`: con 18 se quedaría corto, y manda el mínimo. A partir de 480 crece con la ventana, y en 960 se para.

Sirve para cualquier medida: también para el relleno y los huecos.

### 4 · La foto que hace falta

Con `max-width` la foto **se ve** pequeña. Pero el móvil se ha bajado la grande.

En `srcset` pones varias, y dices cuánto mide cada una. En `sizes`, cuánto va a ocupar. Elige el navegador.

:::{tip} Predice
La foto va a ocupar 300 píxeles. Tienes de 400, de 800 y de 1600. ¿Cuál pedirá tu pantalla?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Tres fotos y una elección", "etiqueta": "4 · srcset", "idea": "Cada foto lleva escrito su ancho. Ensancha la ventana poco a poco y mira cuál pide. Prueba también en el móvil.", "ancho": true, "marco": 230, "pantalla": "ventana", "rehaz": true, "lee": "elegida", "ve": "<img src=\"torre-800.jpg\"\n     srcset=\"torre-400.jpg 400w,\n             torre-800.jpg 800w,\n             torre-1600.jpg 1600w\"\n     sizes=\"100vw\"\n     width=\"800\" height=\"400\" alt=\"Una torre\">", "html": "<img src=\"{paginas}torre-800.svg\" srcset=\"{paginas}torre-400.svg 400w, {paginas}torre-800.svg 800w, {paginas}torre-1600.svg 1600w\" sizes=\"100vw\" width=\"800\" height=\"400\" alt=\"Una torre de ajedrez\">", "css": "", "base": "body{background:#fff}img{display:block;max-width:100%;height:auto}", "mandos": [{"nombre": "ventana", "texto": "Ventana", "min": 200, "max": 1200, "valor": 300, "paso": 20, "unidad": "px"}]}
```

Depende de la pantalla. Muchos móviles ponen dos o tres puntos donde tú escribes un píxel, y una foto de 300 píxeles necesita 600 o 900 puntos para verse nítida.

Hoy Chrome, Firefox y Safari piden **la más pequeña que llegue**. Si ya tienen guardada una más grande, pueden aprovecharla. Lo decide el navegador: tú le das las opciones y le dices la verdad en `sizes`. Si la foto va a media página, `sizes="50vw"`.

### 5 · Qué unidad para qué

| Unidad | Es | Va bien para |
|---|---|---|
| `rem` | La letra de quien lee | Letra, rellenos, huecos |
| `%` | Una parte de la caja de fuera | Anchos |
| `ch` | Un cero | El largo de una línea |
| `vw`, `dvh` | Una parte de la ventana | Portadas, dentro de un `clamp()` |
| `px` | Un píxel | Bordes y poco más |

::::{div}
:class: afondo
### 6 · El título, a medida

`5vw` tiene un defecto: si alguien amplía la página, la ventana **mide menos píxeles**, y el título encoge justo lo que se había ampliado. No crece.

Se arregla sumando algo en `rem`. Y puedes calcularlo para que pase por donde quieras. Una recta: 24 píxeles cuando la ventana mide 320, y 48 cuando mide 1200.

$$m = \frac{48 - 24}{1200 - 320} = 0{,}0273 \qquad n = 24 - 320 \cdot 0{,}0273 = 15{,}3$$

La pendiente, en tanto por ciento, son los `vw`. La ordenada en el origen, entre 16, los `rem`:

```css
h1 { font-size: clamp(1.5rem, 0.95rem + 2.73vw, 3rem); }
```

### 7 · Cuatro detalles

- **`100vh` en el móvil se pasa.** Cuenta la pantalla sin la barra del navegador, y lo de abajo queda tapado. `100dvh` cuenta lo que se ve en cada momento. Va en todos los navegadores desde diciembre de 2022.
- **`aspect-ratio: 16 / 9`** guarda la forma sin fijar ninguna medida. Con `object-fit: cover`, la foto llena la caja recortando lo que sobra, sin deformarse.
- **Ampliar es lo mismo que estrechar.** Una ventana de 1280 ampliada al 400 % mide 320. Las pautas de accesibilidad piden que ahí se pueda leer **sin mover la página de lado**. Si va bien en un móvil estrecho, ya lo cumples.
- **Una tabla ancha es la excepción.** Métela en una caja con `overflow-x: auto`, y que se mueva solo ella.
::::

## Conexiones

- `clamp(a, x, b)` es $\max(a, \min(x, b))$: una función a trozos, plana, creciente y plana otra vez.
- El título del apartado 3 es una recta que pasa por el origen. El del 6, una que pasa por dos puntos.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "La misma página, cuando además responde."}, {"libro": "julia", "ruta": "/capitulos/calculadora", "texto": "Una función a trozos, para tocarla con números."}]}
```

## La grieta

Ya no se sale nada. En el móvil, la foto y el texto van al lado, cada uno a la mitad: diez letras por línea. En el monitor grande, todo en una columna, y a la derecha media pantalla vacía.

Cabe en todas partes y no queda bien en ninguna. Estirar no basta.

## Ejercicios

1. **Busca al culpable.** En una ventana de 360, la página se mueve de lado. Hay un título con `font-size: 2rem`, una caja con `width: 400px` y un párrafo con `max-width: 55ch`. ¿Quién es?

2. **Haz la cuenta.** `clamp(1rem, 4vw, 2rem)`. ¿Cuánto mide la letra en ventanas de 300, 600 y 1000?

3. **¿Cuál pide?** Un móvil pone 3 puntos por píxel, y la foto ocupa 380 píxeles. ¿Cuántos puntos hacen falta? Tienes fotos de 400, 800 y 1600.

4. **¿Qué está mal?** `<meta name="viewport" content="width=390">`

5. **Hazlo.** Abre tu página en el ordenador y amplía hasta el 400 % con Ctrl y +, o Cmd y + en un Mac. ¿Hay que mover algo de lado?

::::{div}
:class: afondo
6. **A medida.** Quieres un relleno de 16 píxeles en una ventana de 400, y de 40 en una de 1000. Escribe el `clamp()`.
::::

## Solucionario

1. La caja: 400 no caben en 360. El título baja a otra línea si hace falta, y el `max-width` es «como mucho».

2. El 4 % son 12, 24 y 40. Sale 16, porque manda el mínimo; 24; y 32, porque manda el máximo.

3. $380 \cdot 3 = 1140$. La de 800 se queda corta, así que pide la de 1600.

4. Que pide 390 a todos los aparatos, midan lo que midan. Tiene que ser `width=device-width`.

5. Si hay que hacerlo, busca un `width` en píxeles o una palabra muy larga.

::::{div}
:class: afondo
6. La pendiente es $24 / 600 = 0{,}04$, o sea `4vw`. En el origen, $16 - 400 \cdot 0{,}04 = 0$. Pasa justo por el origen: `clamp(1rem, 4vw, 2.5rem)`.
::::
