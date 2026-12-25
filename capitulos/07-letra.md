---
title: "Letra y color"
subtitle: ¿Se puede leer?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Un restaurante con velas. La carta es preciosa: letra fina, gris, sobre papel crema.

En la mesa de al lado, alguien la está leyendo con la linterna del móvil.

## La pregunta

En el estudio donde la diseñaron se leía de maravilla. Había luz.

¿Cómo sabes que tu página se lee, si no estás delante de quien la lee?

## La idea

No hay que opinar. Se mide, y son cuatro cosas:

| Qué | En CSS | Un buen punto de partida |
|---|---|---|
| Contraste | `color` y `background` | 4,5 a 1 o más |
| Tamaño | `font-size` | `1rem` o más |
| Largo de la línea | `max-width` | Entre 45 y 75 letras |
| Aire entre líneas | `line-height` | 1,5 |

El contraste es una norma: la piden las WCAG, las pautas de accesibilidad de la web. El largo de la línea es una costumbre de imprenta, y es buena.

## Construcción

### 1 · El contraste

Compara la luz de la letra con la del fondo. Va de **1** (iguales, no se ve nada) a **21** (negro sobre blanco).

:::{tip} Predice
Gris claro sobre blanco, el de tantas páginas elegantes. ¿Llega a 4,5?
:::

```{anywidget} ../widgets/contraste.mjs
{"titulo": "¿Se lee?", "etiqueta": "1 · Contraste", "idea": "Mueve el gris, o elige tus propios colores. Verás el mismo texto en casa y con el sol dando en la pantalla. Lo del sol es una aproximación."}
```

Se queda en **2,84**. Y al sol todos pierden, hasta el negro. Por eso conviene que sobre.

La norma pide **4,5** para la letra normal y **3** para la grande: desde 24 píxeles, o desde unos 18,5 si va en negrita.

Prueba el blanco sobre amarillo. Son dos colores bien distintos, y no se lee: lo que cuenta es **la luz**, no el color.

### 2 · Solo con el color, no

Un campo mal puesto se rodea de rojo. Un enlace es azul. ¿Y quien no distingue esos colores?

El color puede acompañar, pero que no sea lo único que avisa. Añade una palabra, un icono o un subrayado. Por eso los enlaces de este libro van subrayados.

### 3 · El largo de la línea

:::{tip} Predice
Una pantalla grande da para líneas larguísimas. ¿Se lee mejor así?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El párrafo del club", "etiqueta": "3 · La línea", "idea": "Lee el texto de verdad con cada medida. Fíjate en qué hace tu ojo al final de cada línea.", "ancho": true, "lee": "linea", "html": "<p class=\"texto\">El club abre de lunes a viernes por la tarde. Los lunes hay iniciación para quien no ha movido nunca una pieza, y los miércoles, finales de torre. El torneo de invierno se juega en enero, a siete rondas, y las partidas se comentan al terminar. No hace falta traer tablero, pero sí ganas de perder alguna.</p>", "css": ".texto {\n  max-width: {ancho}ch;\n  line-height: {alto};\n}", "base": ".hoja{font-size:15px;min-height:170px}.texto{margin:0;background:#fff}", "mandos": [{"nombre": "ancho", "texto": "Largo máximo", "min": 20, "max": 100, "valor": 100, "paso": 5, "unidad": "ch"}, {"nombre": "alto", "texto": "Entre líneas", "min": 1, "max": 2, "valor": 1, "paso": 0.1}]}
```

Con la línea muy larga, al volver a la izquierda te equivocas de renglón. Con una muy corta, no paras de saltar.

`1ch` es lo que ocupa un cero. Casi todas las letras son más estrechas, y por eso caben más: en `55ch` entran unas 70.

El `line-height` va **sin unidad**. Un 1,5 es «vez y media tu letra», y vale igual para un párrafo que para un título.

### 4 · El tamaño lo pone quien lee

En los ajustes del navegador se puede pedir la letra más grande. Mucha gente lo hace.

:::{tip} Predice
Dos párrafos, uno con `16px` y otro con `1rem`. Se ven iguales. ¿Cuál crece?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Quien lee pide más", "etiqueta": "4 · rem", "idea": "El mando hace de ajuste del navegador. Súbelo como si te costara leer.", "marco": 170, "lee": "letra", "html": "<p class=\"fija\">El lunes no hay clase.</p><p class=\"flexible\">El lunes no hay clase.</p>", "css": "/* esto lo decide quien lee */\nhtml { font-size: {nav}px; }\n\n/* esto, tú */\n.fija     { font-size: 16px; }\n.flexible { font-size: 1rem; }", "base": ".hoja{padding:14px}p{margin:0 0 12px;line-height:1.3}", "mandos": [{"nombre": "nav", "texto": "Letra del navegador", "min": 16, "max": 32, "valor": 16, "unidad": "px"}]}
```

`1rem` es «el tamaño que ha pedido quien lee». Con `px` decides tú, y no le haces caso.

Para la letra, `rem`. Un título puede ir a `2rem`, y crece con todo lo demás.

### 5 · Qué letra

No todos los aparatos tienen las mismas. Por eso se pone **una lista**, y el navegador usa la primera que encuentre:

```css
body { font-family: Georgia, "Times New Roman", serif; }
```

La última es el tipo de letra en general: `serif`, con remates, o `sans-serif`, sin ellos. Esa existe siempre.

También puedes traer una de fuera. Pesa, y mientras llega hay que enseñar algo. Con `font-display: swap` se ve el texto desde el principio con otra letra, y cambia al llegar la buena. Usa pocas: con dos basta para casi todo.

Así queda la página del club:

```{literalinclude} ../paginas/07-club.html
:language: html
```

::::{div}
:class: afondo
### 6 · De dónde sale el 4,5

Cada color tiene una **luminancia** $L$, de 0 (negro) a 1 (blanco). El ojo nota mucho el verde y poco el azul, y la cuenta lo tiene en cuenta: el verde pesa un 72 %, el rojo un 21 % y el azul un 7 %.

Con $L_1$ la del color más claro y $L_2$ la del más oscuro, el contraste es

$$\frac{L_1 + 0{,}05}{L_2 + 0{,}05}$$

Puedes leer ese 0,05 como **la luz de la sala**, que rebota en la pantalla y se suma a los dos. Con blanco y negro da $1{,}05 / 0{,}05 = 21$, y de ahí el máximo.

Al sol se suma mucha más luz a los dos lados, y la división se acerca a 1. El visualizador usa 0,45, casi la mitad de lo que brilla un blanco. Es un número razonable para la calle. No es de ninguna norma.

La cuenta no se redondea. Con `#777777` sobre blanco sale 4,478, y **no llega**. Con `#767676`, 4,54, y llega.

### 7 · Tres detalles

- **Lo que está apagado no cuenta.** A un botón que no se puede pulsar, la norma no le pide contraste. Tampoco a un logotipo.
- **`text-wrap: balance`** reparte un título en líneas parecidas, sin dejar una palabra sola abajo. Va en todos los navegadores desde mayo de 2024.
- **Cuidado con el texto encima de una foto.** El contraste cambia en cada letra. Pon detrás un velo o una franja lisa.
::::

## Conexiones

- El contraste es un cociente, y por eso no se nota igual subir de 1 a 2 que de 20 a 21. En el primer caso se ha duplicado.
- Sumar lo mismo arriba y abajo acerca cualquier fracción a 1. Es lo que hace el sol.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "r", "ruta": "/capitulos/ggplot2", "texto": "Letra, ejes y colores, en un gráfico."}, {"libro": "ciberseguridad", "ruta": "/capitulos/mensaje", "texto": "Un texto muy bien escrito, y falso."}]}
```

## La grieta

Se lee. Ahora quieres el nombre del club a la izquierda y el menú a la derecha, en la misma línea.

Lo consigues a base de espacios. Queda clavado. Ensanchas la ventana un dedo y se descoloca todo.

## Ejercicios

1. **¿Vale o no?** Un contraste de 3,4 en un título de 32 píxeles. Un contraste de 4,2 en un párrafo de 16. Uno de 5 en un pie de foto de 13.

2. **¿Qué falla?** «Los campos en rojo son obligatorios».

3. **De `px` a `rem`.** Un título de 40 píxeles y un pie de 14, si el navegador va a 16. ¿Cuánto miden si alguien lo pone a 20?

4. **La línea.** Un artículo ocupa toda la pantalla de un ordenador, con 160 letras por línea. ¿Qué línea de CSS añades?

5. **Hazlo.** Coge los colores de tu club, tu centro o tu equipo, y ponlos en el visualizador. ¿Llegan a 4,5?

::::{div}
:class: afondo
6. **Haz la cuenta.** Un gris tiene luminancia 0,2. ¿Qué contraste da con el blanco? ¿Y con el negro? ¿Cuál de los dos pondrías de letra sobre ese gris?
::::

## Solucionario

1. El título vale, porque es letra grande y le basta con 3. El párrafo no llega a 4,5. El pie vale por contraste, aunque 13 píxeles es poca letra.

2. Que solo lo dice el color. Hay que escribir «obligatorio» en el rótulo.

3. `2.5rem` y `0.875rem`. A 20 miden 50 y 17,5 píxeles.

4. `max-width: 55ch`, o parecido, en el texto. Si quieres centrarlo, `margin-inline: auto`.

5. Depende de los colores. Si no llegan, no hace falta cambiarlos: úsalos en franjas y títulos grandes, y deja el texto casi negro.

::::{div}
:class: afondo
6. Con el blanco, $1{,}05 / 0{,}25 = 4{,}2$. Con el negro, $0{,}25 / 0{,}05 = 5$. Letra negra.
::::
