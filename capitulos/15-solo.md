---
title: "Lo que ya sabe hacer solo"
subtitle: ¿De verdad hace falta un programa?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Necesitas abrir una botella y no encuentras el abridor. Vas a la tienda, compras uno, vuelves.

En el llavero llevabas uno. **Desde hace años.**

## La pregunta

Una lista de preguntas que se despliegan. Un menú. Una ventana que pide confirmación.

Todo eso está en casi todas las webs. ¿Lo tienes que programar tú?

## La idea

Casi nunca. El navegador trae piezas hechas:

| Quieres | Pieza | Hace ella sola |
|---|---|---|
| Algo que se despliega | `details` | Abrir, cerrar y el teclado |
| Un menú, una ayuda | `popover` | Va por encima de todo, y se cierra al tocar fuera |
| Una ventana que hay que atender | `dialog` | Encierra el teclado, y Escape la cierra |
| Avisar de lo que falta | `required`, `type` | El aviso, en el idioma de quien mira |

Lo que hace una pieza del navegador **está probado** con lectores de pantalla, teclados y móviles que tú no tienes.

## Construcción

### 1 · Desplegar

:::{tip} Predice
Dos preguntas que se abren y se cierran. ¿Cuántas líneas de JavaScript lleva?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Dudas del club", "etiqueta": "1 · details", "idea": "Ábrelas las dos. Después ponles el mismo nombre.", "ancho": true, "recarga": true, "marco": 170, "lee": "dudas", "css": "", "ve": "<details{nombre}>\n  <summary>¿Hay que traer tablero?</summary>\n  No. El club tiene doce.\n</details>\n<details{nombre}>\n  <summary>¿Desde qué edad?</summary>\n  Desde los seis años.\n</details>", "base": "body{background:#fff}.hoja{padding:14px}details{border-top:1px solid #ccc;padding:10px 0}summary{font-weight:700;color:#7A1F36;cursor:pointer;padding:4px}", "html": "<details{nombre}><summary>¿Hay que traer tablero?</summary>No. El club tiene doce.</details><details{nombre}><summary>¿Desde qué edad?</summary>Desde los seis años.</details>", "mandos": [{"nombre": "nombre", "opciones": [["", "Sin nombre"], [" name=\"dudas\"", "Con el mismo nombre"]], "valor": ""}]}
```

**Cero.** Y con el mismo `name`, al abrir una se cierra la otra. Eso va en todos los navegadores desde septiembre de 2024.

### 2 · Una ventana

La misma ventana, hecha de dos maneras. Por fuera son iguales.

:::{tip} Predice
Con la ventana hecha a mano abierta, ¿qué pasa si pulsas Escape? ¿Y si pulsas «Otro botón»?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Dos ventanas iguales", "etiqueta": "2 · dialog", "idea": "Con cada una: ábrela, pulsa Escape, recorre los botones con el tabulador y prueba a pulsar lo de detrás.", "ancho": true, "recarga": true, "liso": true, "marco": 210, "lee": "ventana", "css": "", "ve": "{modo}", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}#ficha{position:fixed;top:70px;left:50%;translate:-50% 0;margin:0;border:2px solid #111;background:#fff;color:#111;padding:14px;width:230px;box-sizing:border-box}#ficha[hidden]{display:none}::backdrop{background:rgba(0,0,0,.35)}label{display:block;margin-bottom:10px}input{width:100%;box-sizing:border-box;font:16px Arial;padding:6px}", "html": "{modo} <button id=\"detras\">Otro botón</button><p>El torneo es en enero.</p>", "mandos": [{"nombre": "modo", "opciones": [["<button onclick=\"ficha.hidden = false\">Apúntate</button>\n\n<div id=\"ficha\" class=\"ventana\" hidden>\n  <label>Tu nombre <input></label>\n  <button onclick=\"ficha.hidden = true\">Cerrar</button>\n</div>", "Hecha a mano"], ["<button commandfor=\"ficha\" command=\"show-modal\">Apúntate</button>\n\n<dialog id=\"ficha\">\n  <label>Tu nombre <input></label>\n  <button commandfor=\"ficha\" command=\"close\">Cerrar</button>\n</dialog>", "Con dialog"]], "valor": "<button onclick=\"ficha.hidden = false\">Apúntate</button>\n\n<div id=\"ficha\" class=\"ventana\" hidden>\n  <label>Tu nombre <input></label>\n  <button onclick=\"ficha.hidden = true\">Cerrar</button>\n</div>"}]}
```

La de la mano **se ve** como una ventana. Pero el teclado se queda fuera, Escape no hace nada y lo de detrás sigue vivo.

Con `dialog`, el navegador se encarga: mete el teclado dentro, bloquea lo de detrás, cierra con Escape y, al cerrar, **devuelve el teclado al botón** que la abrió.

`commandfor` dice a quién, y `command`, qué. Así, sin JavaScript, va en todos los navegadores desde diciembre de 2025. Si te importa quien tenga uno más viejo, es una línea: `ficha.showModal()`.

### 3 · Y que devuelva la respuesta

Un formulario con `method="dialog"` cierra la ventana y dice **con qué botón** se ha cerrado. Aquí sí hay programa: tres líneas, para hacer algo con la respuesta.

```{literalinclude} ../paginas/15-club.html
:language: html
```

### 4 · ¿Con cuál?

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Qué pieza usas?", "etiqueta": "4 · Elegir", "idea": "Seis cosas de la página del club. Para casi todas hay una pieza hecha.", "casos": [{"texto": "Un aviso: «¿Seguro que quieres borrarte del torneo?». Hay que contestar antes de seguir.", "opciones": ["`dialog` con `show-modal`", "`popover`", "`details`"], "bien": 0, "porque": "Hay que atenderla. Lo de detrás queda bloqueado hasta que contestes."}, {"texto": "El menú de la cabecera, en el móvil.", "opciones": ["`dialog` con `show-modal`", "`popover`", "Un `div` y JavaScript"], "bien": 1, "porque": "Se abre por encima y se cierra al tocar fuera. No hay por qué bloquear la página."}, {"texto": "Las bases del torneo: veinte párrafos que casi nadie lee.", "opciones": ["`popover`", "`dialog`", "`details`"], "bien": 2, "porque": "Forman parte de la página, y se abren en su sitio, empujando lo de debajo."}, {"texto": "Elegir el nivel entre cuatro.", "opciones": ["Botones de opción o `select`", "`popover` con cuatro botones", "`dialog`"], "bien": 0, "porque": "Es un formulario. Con las piezas de formulario, el valor se envía solo y el teclado ya funciona."}, {"texto": "Filtrar las clases por día, sin recargar.", "opciones": ["`details`", "JavaScript", "`popover`"], "bien": 1, "porque": "Esto sí: hay un estado propio de tu página. Es el capítulo 14."}, {"texto": "«Correo» tiene que llevar una arroba.", "opciones": ["JavaScript, al pulsar", "`type=\"email\"` y `required`", "Un aviso en rojo, siempre"], "bien": 1, "porque": "Lo comprueba el navegador, y avisa en el idioma de quien mira. Y al recibirlo se vuelve a comprobar."}]}
```

La pregunta que conviene hacerse antes de programar: **¿esto es solo de mi página, o lo tiene todo el mundo?** Si lo tiene todo el mundo, lo más probable es que ya exista.

::::{div}
:class: afondo
### 5 · Modal o no

Son dos maneras de ponerse por encima:

| | `dialog` con `show-modal` | `popover` |
|---|---|---|
| Lo de detrás | Bloqueado | Vivo |
| Se cierra al tocar fuera | No, si no lo pides | Sí |
| Escape | La cierra | Lo cierra |
| Cuántos a la vez | Uno encima de otro | Al abrir uno se cierra el anterior |

Una ventana que bloquea **interrumpe**. Si no hace falta contestar ahora mismo, que no lo sea.

### 6 · Cuatro detalles

- **`closedby="any"`** en un `dialog` hace que también se cierre al tocar fuera. Acaba de llegar a todos los navegadores, en diciembre de 2026. Donde no esté, queda el botón de cerrar.
- **Escape se puede parar.** Si hay algo a medio escribir, el evento `cancel` te deja preguntar antes. Úsalo poco: quien pulsa Escape quiere salir.
- **Cuidado con el foco.** Al abrirse, el teclado va a lo primero que se pueda usar. Si es el botón de borrar, malo. Con `autofocus` eliges tú.
- **Lo que no hay.** Pestañas, un carrusel, un selector con buscador. Eso sí hay que hacerlo, y lleva más trabajo del que parece. Busca una pieza ya probada antes de empezar.
::::

## Conexiones

- Cada línea que no escribes **no falla**, no hay que mantenerla y no hay que descargarla.
- Un `details` tiene dos estados. Dos con el mismo nombre no tienen cuatro, sino tres: abierto el primero, abierto el segundo o ninguno. El caso malo no se comprueba: **no existe**.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/uniones", "texto": "Que los casos imposibles no se puedan ni escribir."}, {"libro": "ciberseguridad", "ruta": "/capitulos/piezas", "texto": "Usar piezas de otros, sabiendo de quién son."}]}
```

## La grieta

La página ya se mueve, y con cuatro líneas. Pero los horarios están escritos **dentro** de ella, y el club los cambia cada semana.

Están en otro sitio, en un servidor. Los pides, y tardan. ¿Qué ve quien está esperando?

## Ejercicios

1. **¿Qué sobra?** Una web carga una biblioteca de 40 kB para que las preguntas frecuentes se desplieguen. ¿Qué le propones?

2. **¿Qué falta?** Una ventana hecha con `div`. Se abre, se ve bien y se cierra con su botón. Di tres cosas que no hará.

3. **Con el teclado.** Abre `15-club.html` y apúntate sin tocar el ratón. ¿Qué teclas has usado?

4. **¿Modal?** «Este sitio usa cookies técnicas», en una ventana que bloquea la página entera. ¿Es la pieza adecuada?

5. **Hazlo.** Busca tres cosas que se abran y se cierren en una web que uses. ¿Responden a Escape?

::::{div}
:class: afondo
6. **Tres estados.** Con tres `details` del mismo nombre, ¿cuántas situaciones puede haber? ¿Y sin nombre?
::::

## Solucionario

1. `details` y `summary`. Cero kB.

2. No mete el teclado dentro, no se cierra con Escape, deja usar lo de detrás y no devuelve el teclado a su sitio. Un lector de pantalla tampoco se entera de que se ha abierto una ventana.

3. Tabulador hasta el botón, Intro para abrirla, escribir el nombre, e Intro o tabulador y Intro para confirmar. Escape, si te arrepientes.

4. No. No hace falta contestar para seguir. Basta un aviso que no tape nada.

5. Depende de la web. Las que no responden suelen estar hechas a mano.

::::{div}
:class: afondo
6. Con el mismo nombre, 4: ninguna abierta, o una de las tres. Sin nombre, $2^3 = 8$.
::::
