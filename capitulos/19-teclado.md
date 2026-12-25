---
title: "Solo con el teclado"
subtitle: ¿Se puede usar sin ratón?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Llegas a casa con una bolsa en cada mano. Si la puerta tiene **manilla**, la bajas con el codo y entras. Si tiene un **pomo** redondo, a dejar las bolsas en el suelo.

Las dos puertas se abren. Solo una se abre **de más de una manera**.

## La pregunta

Desenchufa el ratón, o no toques el del portátil. ¿Puedes apuntarte al torneo del club?

Hay quien usa la web así todos los días: porque le tiembla la mano, porque no ve la flecha, porque tiene un brazo escayolado. O porque va más rápido.

## La idea

Con cinco teclas se maneja cualquier página:

| Tecla | Hace |
|---|---|
| Tab | Va a la **siguiente** parada |
| Mayúsculas y Tab | Vuelve a la anterior |
| Intro | Abre un enlace, pulsa un botón |
| Barra espaciadora | Pulsa un botón, marca una casilla |
| Flechas | Se mueve **dentro** de un grupo |

Son paradas los enlaces, los botones y las casillas. Lo demás, no. El sitio donde está el teclado se llama **foco**.

## Construcción

### 1 · El botón que no lo es

Los tres se ven iguales. Debajo de la página tienes las teclas, por si estás con el móvil. Si tienes teclado, usa el tuyo: toca una vez dentro de la página y adelante.

:::{tip} Predice
El primero es un `div` pintado de botón. Con el dedo funciona. ¿Y con el teclado?
:::

```{anywidget} ../widgets/teclado.mjs
{"titulo": "Apúntate sin ratón", "etiqueta": "1 · El botón", "idea": "Prueba los tres. En cada uno, llega con Tab y pulsa Intro.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}.boton{display:inline-block;line-height:24px;box-sizing:border-box}", "marco": 170, "teclas": ["⇧ Tab", "Tab", "Intro", "Espacio"], "lee": "boton", "casos": [{"nombre": "Un div", "codigo": "<div class=\"boton\">Apuntarme</div>", "html": "<a href=\"#\">Inicio</a><p>Torneo de invierno · Apuntados: <b id=\"cuantos\">2</b></p><div class=\"boton\" id=\"b\">Apuntarme</div><p><a href=\"#\">Las bases</a></p>", "js": "var b=document.querySelector('#b');b.onclick=function(){apuntados++;document.querySelector('#cuantos').textContent=apuntados};"}, {"nombre": "Un div con tabindex", "codigo": "<div class=\"boton\" tabindex=\"0\">Apuntarme</div>", "html": "<a href=\"#\">Inicio</a><p>Torneo de invierno · Apuntados: <b id=\"cuantos\">2</b></p><div class=\"boton\" id=\"b\" tabindex=\"0\">Apuntarme</div><p><a href=\"#\">Las bases</a></p>", "js": "var b=document.querySelector('#b');b.onclick=function(){apuntados++;document.querySelector('#cuantos').textContent=apuntados};"}, {"nombre": "Un button", "codigo": "<button>Apuntarme</button>", "html": "<a href=\"#\">Inicio</a><p>Torneo de invierno · Apuntados: <b id=\"cuantos\">2</b></p><button id=\"b\">Apuntarme</button><p><a href=\"#\">Las bases</a></p>", "js": "var b=document.querySelector('#b');b.onclick=function(){apuntados++;document.querySelector('#cuantos').textContent=apuntados};"}]}
```

El teclado **pasa de largo**. Un `div` no es una parada.

Con `tabindex="0"` ya lo es, pero al pulsar no ocurre nada. Faltaría escuchar Intro, y la barra, y decir que es un botón. Todo eso ya lo trae `button`, y gratis.

### 2 · ¿Dónde estoy?

Con el ratón hay una flecha. Con el teclado hay un **contorno**, y mucha gente lo borra porque le parece feo.

:::{tip} Predice
Pulsa Tab tres veces sin contorno. ¿Qué pasará si pulsas Intro?
:::

```{anywidget} ../widgets/teclado.mjs
{"titulo": "El contorno", "etiqueta": "2 · Dónde estoy", "idea": "Haz lo mismo en los tres, y di en voz alta en qué botón estás.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}.pasos{display:flex;flex-wrap:wrap;gap:16px}", "marco": 90, "teclas": ["⇧ Tab", "Tab"], "lee": "contorno", "casos": [{"nombre": "Borrado", "codigo": "button:focus {\n  outline: none;\n}", "html": "<div class=\"pasos\"><button>Apuntarme</button><button>Las bases</button><button>Borrarme</button><button>Pagar</button></div>", "css": "button:focus{outline:none}"}, {"nombre": "El del navegador", "codigo": "/* nada: no lo toques */", "html": "<div class=\"pasos\"><button>Apuntarme</button><button>Las bases</button><button>Borrarme</button><button>Pagar</button></div>"}, {"nombre": "El del club", "codigo": "button:focus-visible {\n  outline: 3px solid #7A1F36;\n  outline-offset: 3px;\n}", "html": "<div class=\"pasos\"><button>Apuntarme</button><button>Las bases</button><button>Borrarme</button><button>Pagar</button></div>", "css": "button:focus-visible{outline:3px solid #7A1F36;outline-offset:3px}"}]}
```

Sin contorno vas **a ciegas**: puede ser «Apuntarme» o puede ser «Borrarme».

Si no te gusta el del navegador, cámbialo. No lo quites. Con `:focus-visible`, además, el navegador decide cuándo hace falta: con el teclado sale, y al pulsar un botón con el ratón, no.

Que se vea el foco **lo pide la norma**. Y que no quede tapado del todo por una cabecera pegada arriba, también.

### 3 · El orden

El teclado sigue **el orden del HTML**. Los números dicen por dónde va a pasar.

:::{tip} Predice
El CSS ha puesto «Pagar» al final, a la derecha. En el HTML va el primero. ¿Dónde caerá el primer Tab?
:::

```{anywidget} ../widgets/teclado.mjs
{"titulo": "Tres pasos", "etiqueta": "3 · El orden", "idea": "Los números son las paradas. Recórrelas con Tab.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}.pasos{display:flex;flex-wrap:wrap;gap:16px}", "marco": 110, "teclas": ["⇧ Tab", "Tab"], "numeros": true, "lee": "orden", "casos": [{"nombre": "Movido con CSS", "codigo": "<button class=\"pagar\">Pagar</button>\n<button>Elegir torneo</button>\n<button>Tus datos</button>\n\n.pagar { order: 1; }", "html": "<div class=\"pasos\"><button style=\"order:1\">Pagar</button><button>Elegir torneo</button><button>Tus datos</button></div>"}, {"nombre": "Numerado a mano", "codigo": "<button>Elegir torneo</button>\n<button>Tus datos</button>\n<button tabindex=\"1\">Pagar</button>", "html": "<div class=\"pasos\"><button>Elegir torneo</button><button>Tus datos</button><button tabindex=\"1\">Pagar</button></div>"}, {"nombre": "Ordenado en el HTML", "codigo": "<button>Elegir torneo</button>\n<button>Tus datos</button>\n<button>Pagar</button>", "html": "<div class=\"pasos\"><button>Elegir torneo</button><button>Tus datos</button><button>Pagar</button></div>"}]}
```

Cae en «Pagar», el último de la fila. Cambiar el sitio con CSS **no cambia el camino**.

Y `tabindex="1"` no lo arregla: lo pone por delante de **toda la página**. Quédate con dos valores, `0` y `-1`. El orden se arregla en el HTML.

### 4 · Siete enlaces antes de empezar

El menú está en todas las páginas, y va el primero.

:::{tip} Predice
¿Cuántas veces hay que pulsar Tab para llegar a «Apuntarme»?
:::

```{anywidget} ../widgets/teclado.mjs
{"titulo": "Saltarse el menú", "etiqueta": "4 · El atajo", "idea": "Llega hasta «Apuntarme» de las dos maneras. En la segunda, pulsa Intro en lo primero que salga.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}nav{display:flex;flex-wrap:wrap;gap:4px 14px;padding-bottom:10px;border-bottom:1px solid #ddd}nav a{padding:3px 0}main:focus{outline:none}.salta{position:absolute;left:8px;top:-60px;background:#7A1F36;color:#fff;padding:10px 14px;border-radius:0 0 8px 8px;z-index:3}.salta:focus{top:0}", "marco": 180, "teclas": ["⇧ Tab", "Tab", "Intro"], "lee": "salto", "casos": [{"nombre": "Sin atajo", "codigo": "<nav> … siete enlaces … </nav>\n<main> … </main>", "html": "<nav><a href=\"#\">Inicio</a><a href=\"#\">Clases</a><a href=\"#\">Torneos</a><a href=\"#\">Socios</a><a href=\"#\">Noticias</a><a href=\"#\">Fotos</a><a href=\"#\">Contacto</a></nav><main id=\"contenido\" tabindex=\"-1\"><p>El torneo de invierno es en enero.</p><button id=\"apuntar\">Apuntarme</button></main>"}, {"nombre": "Con atajo", "codigo": "<a class=\"salta\" href=\"#contenido\">Saltar al contenido</a>\n<nav> … siete enlaces … </nav>\n<main id=\"contenido\" tabindex=\"-1\"> … </main>\n\n.salta       { position: absolute; top: -60px; }\n.salta:focus { top: 0; }", "html": "<a class=\"salta\" href=\"#contenido\">Saltar al contenido</a><nav><a href=\"#\">Inicio</a><a href=\"#\">Clases</a><a href=\"#\">Torneos</a><a href=\"#\">Socios</a><a href=\"#\">Noticias</a><a href=\"#\">Fotos</a><a href=\"#\">Contacto</a></nav><main id=\"contenido\" tabindex=\"-1\"><p>El torneo de invierno es en enero.</p><button id=\"apuntar\">Apuntarme</button></main>"}]}
```

Son **8**. Con el atajo, **3**: Tab, Intro y Tab. El enlace está siempre ahí, escondido por encima de la página, y baja cuando le llega el foco. Con el ratón no lo verás nunca.

Se esconde moviéndolo, y no con `display: none`: lo que no se pinta tampoco es una parada.

La página del club, para usarla sin ratón:

```{literalinclude} ../paginas/19-club.html
:language: html
```

[Ábrela aquí](https://frontend.antonychanes.com/paginas/19-club.html) y desenchufa el ratón.

:::{note} Si tienes un Mac
**Safari** se salta los enlaces al pulsar Tab. Se cambia en sus ajustes, en Avanzado: «Pulsar Tabulador para resaltar cada ítem de una página web», o con un nombre parecido. O pulsa Opción y Tab.
:::

::::{div}
:class: afondo
### 5 · Una parada para todo el grupo

Siete días son siete paradas. En un calendario serían treinta y una.

```{anywidget} ../widgets/teclado.mjs
{"titulo": "Los siete días", "etiqueta": "5 · A fondo", "idea": "Llega hasta «Apuntarme» con los dos programas. Con el segundo, prueba también las flechas.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}.dias{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}.dias button{padding:6px 10px}[aria-checked=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}", "marco": 170, "teclas": ["⇧ Tab", "Tab", "←", "→", "Espacio"], "lee": "grupo", "casos": [{"nombre": "Cada uno, una parada", "codigo": "for (const b of dias) {\n  b.addEventListener(\"click\", () => elige(b));\n}", "html": "<div class=\"dias\" role=\"radiogroup\" aria-label=\"Día\"><button type=\"button\" role=\"radio\" aria-checked=\"true\">Lunes</button><button type=\"button\" role=\"radio\" aria-checked=\"false\">Martes</button><button type=\"button\" role=\"radio\" aria-checked=\"false\">Miércoles</button><button type=\"button\" role=\"radio\" aria-checked=\"false\">Jueves</button><button type=\"button\" role=\"radio\" aria-checked=\"false\">Viernes</button><button type=\"button\" role=\"radio\" aria-checked=\"false\">Sábado</button><button type=\"button\" role=\"radio\" aria-checked=\"false\">Domingo</button></div><button id=\"apuntar\">Apuntarme</button>", "js": "var grupo=document.querySelector(\"[role=radiogroup]\"),dias=[...grupo.querySelectorAll(\"button\")];function elige(b){for(const x of dias)x.setAttribute(\"aria-checked\",x===b)}for (const b of dias) {\n  b.addEventListener(\"click\", () => elige(b));\n}"}, {"nombre": "Una para todos", "codigo": "function elige(b) {\n  for (const x of dias) {\n    x.setAttribute(\"aria-checked\", x === b);\n    x.tabIndex = x === b ? 0 : -1;        // solo una es parada\n  }\n}\n\ngrupo.addEventListener(\"keydown\", (e) => {\n  const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];\n  if (!paso) return;\n  e.preventDefault();\n  const i = dias.indexOf(document.activeElement) + paso;\n  const b = dias.at(i % dias.length);     // y da la vuelta\n  elige(b);\n  b.focus();\n});", "html": "<div class=\"dias\" role=\"radiogroup\" aria-label=\"Día\"><button type=\"button\" role=\"radio\" aria-checked=\"true\" tabindex=\"0\">Lunes</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" tabindex=\"-1\">Martes</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" tabindex=\"-1\">Miércoles</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" tabindex=\"-1\">Jueves</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" tabindex=\"-1\">Viernes</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" tabindex=\"-1\">Sábado</button><button type=\"button\" role=\"radio\" aria-checked=\"false\" tabindex=\"-1\">Domingo</button></div><button id=\"apuntar\">Apuntarme</button>", "js": "var grupo=document.querySelector(\"[role=radiogroup]\"),dias=[...grupo.querySelectorAll(\"button\")];function elige(b) {\n  for (const x of dias) {\n    x.setAttribute(\"aria-checked\", x === b);\n    x.tabIndex = x === b ? 0 : -1;        // solo una es parada\n  }\n}\n\ngrupo.addEventListener(\"keydown\", (e) => {\n  const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];\n  if (!paso) return;\n  e.preventDefault();\n  const i = dias.indexOf(document.activeElement) + paso;\n  const b = dias.at(i % dias.length);     // y da la vuelta\n  elige(b);\n  b.focus();\n});for(const b of dias)b.addEventListener(\"click\",()=>elige(b));"}]}
```

El grupo entero es **una** parada, y dentro se va con las flechas. El truco: el elegido lleva `tabindex="0"`, y los demás, `-1`, que quiere decir «se puede llegar, pero no con Tab».

Es lo que hace un grupo de `<input type="radio">` **sin programar nada**. Si te vale, úsalo. Esto es para cuando no.

Hay una propuesta para que lo haga el HTML, `focusgroup`. En diciembre de 2026 solo está en Chrome y en Edge.

### 6 · Encerrado

- **Que se pueda salir.** Si el teclado entra en un sitio, tiene que poder irse. Un editor que usa Tab para sangrar encierra a quien no lleva ratón: hace falta otra salida, y decir cuál es.
- **Encerrar a propósito.** Con una ventana que hay que atender, sí. `showModal()` ya lo hace, como viste en el [capítulo 15](15-solo.md).
- **Apagar un trozo.** Con `inert`, lo de dentro no recibe ni foco ni toques, y tampoco se lee. Va en todos los navegadores desde abril de 2023.
- **Si borras lo que tenía el foco, muévelo tú.** Al quitar una clase de la lista, el teclado se queda en ninguna parte. Llévalo a la siguiente, o al título.
::::

## Conexiones

- Con un menú de $m$ enlaces, llegar al contenido cuesta $m + 1$ teclas. En $p$ páginas, $p \cdot (m + 1)$. Con atajo, siempre 3 por página.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "Escuchar una tecla, con alguien que te avisa si te equivocas de nombre."}, {"libro": "python", "ruta": "/capitulos/bucles", "texto": "Dar la vuelta al llegar al final: el resto de una división."}]}
```

## La grieta

Ya se llega a todo sin ratón. Quien no ve la pantalla también llega, y su lector le dice: «botón».

¿**Cuál**?

## Ejercicios

1. **¿Parada o no?** `<a href="/clases">`, `<a>`, `<p>`, `<button disabled>`, `<input>`, `<h2>`.

2. **El camino.** En el HTML van A, B y C. B lleva `tabindex="2"`. ¿En qué orden pasa el tabulador?

3. **Un encargo.** «Quita ese borde azul, que queda feo». ¿Qué contestas, y qué haces?

4. **¿Qué falla?** Una tarjeta entera se abre al tocarla, con `div` y `onclick`. ¿Quién se queda fuera? ¿Cómo la harías?

5. **Hazlo.** Entra en la web de tu instituto, de tu ayuntamiento o en la tuya. Sin ratón, llega hasta el contacto. Apunta cuántas teclas has pulsado y dónde te has perdido.

::::{div}
:class: afondo
6. **De siete en siete.** En el segundo programa, estás en «Domingo» y pulsas la flecha derecha. ¿Adónde vas? ¿Y en «Lunes», con la izquierda? Mira la línea que lo decide.
::::

## Solucionario

1. Lo son el primer enlace y la casilla. `<a>` sin `href` no va a ningún sitio y no es parada. El párrafo y el título, tampoco. El botón apagado se salta.

2. B, A, C. Los números positivos van antes que todo lo demás.

3. Que sin él no se puede usar con el teclado, y que la norma lo pide. Y haces uno que quede bien, con `:focus-visible`, `outline` y los colores de la casa.

4. Quien usa el teclado y quien usa un lector de pantalla. Dentro de la tarjeta va un enlace de verdad, en el título.

5. No hay una respuesta única. Los tropiezos de siempre: no se ve dónde estás, hay treinta enlaces delante y algún menú solo se abre pasando el ratón.

::::{div}
:class: afondo
6. A «Lunes», y a «Domingo». En `dias.at(i % dias.length)`: el 7 da 0, y el −1 se queda en −1, que para `at` es el último.
::::
