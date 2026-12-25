---
title: "Evento, estado, pintar"
subtitle: ¿Quién manda, lo que se ve o lo que se sabe?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Aquí empieza el JavaScript
Hasta ahora no hacía falta programar. En esta parte, sí, aunque poco. Se puede seguir leyendo sin haber programado nunca. Para escribirlo tú, el libro de [TypeScript](https://typescript.antonychanes.com/capitulos/javascript) empieza desde cero.
:::

## Punto de partida

Un restaurante lleva las reservas en un libro. ¿Cuántas mesas quedan? Miras **el libro**.

Un día alguien decide que es más rápido mirar la sala. Hay una mesa vacía: es de un cliente que ha salido a fumar. Ya tienes dos familias para la misma mesa.

## La pregunta

Tocas «Miércoles» y quieres ver solo esas clases. Hay que esconder unas, enseñar otras y marcar el botón.

Entre lo que **se ve** en la página y lo que el programa **sabe**, ¿quién manda?

## La idea

Tres pasos, siempre en este orden:

| Paso | En el restaurante | En la página |
|---|---|---|
| **Evento** | Suena el teléfono | Alguien toca un botón |
| **Estado** | Lo apuntas en el libro | Cambias una variable |
| **Pintar** | Preparas la mesa | Una función pone la página como dice el estado |

Manda el libro. La página **solo lo enseña**.

## Construcción

### 1 · Un filtro de verdad

Este programa funciona: es el que está moviendo la página del recuadro.

:::{tip} Predice
Al pulsar «Miércoles», ¿cuántas líneas del programa hablan del miércoles?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Las clases del día", "etiqueta": "1 · El filtro", "idea": "Pulsa los botones y mira el estado, justo debajo de la página. El programa entero está al final.", "ancho": true, "marco": 300, "lee": "filtro", "js": "const botones = document.querySelectorAll(\"button\");\nconst clases = document.querySelectorAll(\"li\");\n\nlet dia = \"todas\";                          // el estado\n\nfunction pinta() {                          // pintar\n  for (const c of clases) {\n    c.hidden = dia !== \"todas\" && c.dataset.dia !== dia;\n  }\n  for (const b of botones) {\n    b.setAttribute(\"aria-pressed\", b.value === dia);\n  }\n}\n\nfor (const b of botones) {\n  b.addEventListener(\"click\", () => {       // el evento\n    dia = b.value;\n    pinta();\n  });\n}\n\npinta();", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}li[hidden]{display:none}", "html": "<div><button value=\"todas\">Todas</button> <button value=\"lunes\">Lunes</button> <button value=\"miercoles\">Miércoles</button></div><ul><li data-dia=\"lunes\">Lunes: iniciación</li><li data-dia=\"lunes\">Lunes: partidas rápidas</li><li data-dia=\"martes\">Martes: aperturas</li><li data-dia=\"miercoles\">Miércoles: finales de torre</li><li data-dia=\"viernes\">Viernes: torneo</li></ul>"}
```

**Ninguna.** El día está escrito en el HTML, en el `value` de cada botón y en el `data-dia` de cada clase. Mañana añades el jueves y no tocas el programa.

Léelo de abajo arriba:

- `addEventListener("click", …)` quiere decir «cuando toquen, haz esto». Lo deja apuntado, y no lo ejecuta todavía.
- Al tocar pasan dos cosas: cambia `dia` y se llama a `pinta()`.
- `pinta()` no sabe qué ha pasado. Mira el estado y pone **toda** la página como toca.

Y si el programa no llega, por lo que sea, se ven todas las clases. La página funciona sin él: solo pierde el filtro.

### 2 · Una página que se contradice

En la página del club, el número de apuntados sale en dos sitios. Aquí hay dos programas: el primero cambia **lo que se ve**. El segundo, **lo que sabe**.

:::{tip} Predice
En el primero, pulsa «Apuntarme» y después «Borrarme». ¿Seguirán de acuerdo los dos números?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "¿Cuántos hay?", "etiqueta": "2 · Quién manda", "idea": "Los mismos botones, con dos programas. `arriba` y `abajo` son los dos números.", "ancho": true, "liso": true, "marco": 150, "lee": "verdad", "js": "{modo}", "antes": "const [arriba, abajo, apuntar, borrar] = [\"#arriba\", \"#abajo\", \"#apuntar\", \"#borrar\"].map(x => document.querySelector(x));", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}.cab{background:#F6F0EE;padding:8px 12px}", "html": "<div class=\"cab\">Torneo de invierno · Apuntados: <b id=\"arriba\">2</b></div><p>Ya hay <b id=\"abajo\">2</b> personas en la lista.</p><button id=\"apuntar\">Apuntarme</button> <button id=\"borrar\">Borrarme</button>", "mandos": [{"nombre": "modo", "opciones": [["apuntar.addEventListener(\"click\", () => {\n  arriba.textContent = Number(arriba.textContent) + 1;\n  abajo.textContent = Number(abajo.textContent) + 1;\n});\n\nborrar.addEventListener(\"click\", () => {\n  arriba.textContent = Number(arriba.textContent) - 1;\n});", "Cambiar lo que se ve"], ["let apuntados = 2;\n\nfunction pinta() {\n  arriba.textContent = apuntados;\n  abajo.textContent = apuntados;\n}\n\napuntar.addEventListener(\"click\", () => {\n  apuntados = apuntados + 1;\n  pinta();\n});\n\nborrar.addEventListener(\"click\", () => {\n  apuntados = apuntados - 1;\n  pinta();\n});", "Cambiar lo que se sabe"]], "valor": "apuntar.addEventListener(\"click\", () => {\n  arriba.textContent = Number(arriba.textContent) + 1;\n  abajo.textContent = Number(abajo.textContent) + 1;\n});\n\nborrar.addEventListener(\"click\", () => {\n  arriba.textContent = Number(arriba.textContent) - 1;\n});"}]}
```

No. A «Borrarme» se le ha olvidado uno de los dos. Y con diez sitios y cinco botones hay cincuenta ocasiones de olvidarse.

Con el estado, cada botón cambia **una** cosa y `pinta()` hace el resto. Olvidarse ya no es posible.

De ahí sale una regla: **guarda lo mínimo**. Si algo se puede calcular, no lo guardes. Las plazas libres no son estado: son 8 menos los apuntados.

### 3 · Lo que nace después

:::{tip} Predice
Añades una clase, que viene con su botón «Quitar». ¿Funciona ese botón?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El botón que nadie escucha", "etiqueta": "3 · Escuchar", "idea": "«Añadir» pone una clase nueva. Quítala con los dos programas.", "ancho": true, "liso": true, "marco": 230, "lee": "oido", "js": "{modo}", "antes": "const lista = document.querySelector(\"ul\"); let n = 0; document.querySelector(\"#mas\").addEventListener(\"click\", () => { const l = document.createElement(\"li\"), b = document.createElement(\"button\"); l.textContent = \"Clase nueva \" + ++n + \" \"; b.textContent = \"Quitar\"; l.append(b); lista.append(l); });", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}li button{min-height:28px;padding:2px 10px;float:right}", "html": "<button id=\"mas\">Añadir</button><ul><li>Lunes <button>Quitar</button></li><li>Miércoles <button>Quitar</button></li></ul>", "mandos": [{"nombre": "modo", "opciones": [["for (const b of lista.querySelectorAll(\"button\")) {\n  b.addEventListener(\"click\", () => {\n    b.parentElement.remove();\n  });\n}", "Un oído en cada botón"], ["lista.addEventListener(\"click\", (e) => {\n  const b = e.target.closest(\"button\");\n  if (b) b.parentElement.remove();\n});", "Un oído en la lista"]], "valor": "for (const b of lista.querySelectorAll(\"button\")) {\n  b.addEventListener(\"click\", () => {\n    b.parentElement.remove();\n  });\n}"}]}
```

Con el primero, no. Se puso a escuchar a los botones que había, y el nuevo llegó más tarde.

Pero un toque no se queda en el botón: **sube**. Pasa por el `li`, por la lista y así hasta arriba. Basta con escuchar en la lista y preguntar de dónde viene, con `closest`. Vale para los que hay y para los que vengan.

### 4 · Dónde se pone

Al final del `body`, dentro de `<script>`. Así, cuando empieza, la página ya está. En un archivo aparte, con `<script type="module" src="club.js"></script>`, puede ir en el `head`: él solo espera.

Aquí está dentro de la página, para que funcione con doble clic:

```{literalinclude} ../paginas/14-club.html
:language: html
```

Dos cosas que ya están en TypeScript, y no repito: por qué el texto de otras personas se pone con [`textContent` y nunca con `innerHTML`](https://typescript.antonychanes.com/capitulos/pagina), y qué pasa exactamente [mientras espera](https://typescript.antonychanes.com/capitulos/bucle).

::::{div}
:class: afondo
### 5 · Pintarlo todo, pero sin tirarlo

«Pinta toda la página cada vez» se puede hacer mal. Prueba a escribir tu nombre.

```{anywidget} ../widgets/viva.mjs
{"titulo": "El cursor que se pierde", "etiqueta": "5 · A fondo", "idea": "Escribe varias letras seguidas con cada programa.", "ancho": true, "liso": true, "marco": 120, "lee": "foco", "js": "{modo}", "antes": "const zona = document.querySelector(\"#zona\"); zona.addEventListener(\"input\", e => { texto = e.target.value; pinta(); });", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}input{font:16px Arimo,Arial,sans-serif;padding:8px;border:1px solid #111;border-radius:6px;box-sizing:border-box;width:min(100%,260px)}", "html": "<div id=\"zona\"><input aria-label=\"Tu nombre\"><p>Hola,</p></div>", "mandos": [{"nombre": "modo", "opciones": [["let texto = \"\";\n\nfunction pinta() {\n  zona.innerHTML = \"<input aria-label='Tu nombre'><p></p>\";\n  zona.querySelector(\"input\").value = texto;\n  zona.querySelector(\"p\").textContent = \"Hola, \" + texto;\n}", "Tirarlo y hacerlo de nuevo"], ["let texto = \"\";\n\nfunction pinta() {\n  zona.querySelector(\"p\").textContent = \"Hola, \" + texto;\n}", "Tocar solo lo que cambia"]], "valor": "let texto = \"\";\n\nfunction pinta() {\n  zona.innerHTML = \"<input aria-label='Tu nombre'><p></p>\";\n  zona.querySelector(\"input\").value = texto;\n  zona.querySelector(\"p\").textContent = \"Hola, \" + texto;\n}"}]}
```

Con `innerHTML` la casilla vieja desaparece y aparece otra igual. Se pierden el cursor, lo que hubiera seleccionado y por dónde ibas leyendo.

Con una casilla se arregla a mano. Con cien piezas ya no apetece, y para eso nacieron React y los demás. Los verás en el capítulo 24.

### 6 · Tres detalles

- **Que se pueda enlazar.** Si el filtro va en la dirección, como `?dia=lunes`, se puede compartir y el botón de volver funciona. También es estado, y vive en la barra del navegador.
- **`e.preventDefault()`** le dice al navegador «no hagas lo tuyo». En un formulario evita que se vaya de la página.
- **Que se acuerde.** `localStorage` guarda textos en el navegador de quien mira. Vale para «prefiero el tema oscuro», y no para una contraseña.
::::

## Conexiones

- `pinta()` es una función: a cada estado le corresponde **una** página. Al revés no siempre se puede. De una página con dos números distintos no se saca ningún estado.
- Con $n$ botones y $m$ sitios donde sale el dato, sin estado hay $n \cdot m$ cosas que recordar. Con estado, $n + m$.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "Lo mismo, con un compilador que revisa cada pieza."}, {"libro": "sql", "ruta": "/capitulos/restricciones", "texto": "Guardar cada cosa en un solo sitio."}, {"libro": "haskell", "ruta": "/capitulos/io", "texto": "Separar lo que calcula de lo que toca el mundo."}]}
```

## La grieta

Animado, te pones con el menú. Que se abra y se cierre. Que se cierre al tocar fuera. Y con Escape. Y que el teclado vuelva al botón.

Llevas sesenta líneas. Tu navegador **ya sabía hacerlo**.

## Ejercicios

1. **¿Qué es estado?** Un carrito enseña los productos, el total, el número de productos en un círculo rojo y «Tu carrito está vacío» cuando toca. ¿Qué guardas?

2. **El jueves.** Quieres añadir un botón y una clase para el jueves. ¿Qué escribes, y dónde?

3. **¿Dónde está el fallo?** Alguien lleva la cuenta así: `apuntados = Number(arriba.textContent) + 1`. Un día, el diseño cambia a «2 personas». ¿Qué pasa?

4. **Ponlo en orden.** `pinta()`, alguien toca, `dia = "lunes"`.

5. **Hazlo.** En `14-club.html`, haz que se lea cuántas clases se están viendo. ¿Hace falta otra variable?

::::{div}
:class: afondo
6. **De memoria.** Haz que el filtro se acuerde al recargar, con `localStorage`. ¿En qué dos sitios tocas?
::::

## Solucionario

1. Solo los productos. El total, el número y el aviso se calculan a partir de ellos.

2. En el HTML: `<button value="jueves">Jueves</button>` y un `li` con `data-dia="jueves"`. El programa no se toca.

3. `Number("2 personas")` no es un número: sale `NaN`. La cuenta dependía de cómo se escribía.

4. Alguien toca, `dia = "lunes"`, `pinta()`.

5. No. Dentro de `pinta()`, al final, se cuentan las que no están escondidas: `[...clases].filter((c) => !c.hidden).length`.

::::{div}
:class: afondo
6. Al empezar, `let dia = localStorage.getItem("dia") ?? "todas"`. Y al cambiar, `localStorage.setItem("dia", dia)`, justo antes de `pinta()`.
::::
