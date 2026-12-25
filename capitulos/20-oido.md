---
title: "Lo que oye quien no ve"
subtitle: ¿Cómo suena mi página?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Estás en un restaurante y has olvidado las gafas. Un amigo te lee la carta:

—Foto. Foto. Nueve con cincuenta. Aquí. Aquí.

No se ha inventado nada: está todo en la carta. Pero **así no se puede pedir**.

## La pregunta

Un lector de pantalla es un programa que lee la página en voz alta. Lo usa quien no ve, y quien ve y se cansa de leer.

Lee lo que has escrito, no lo que se ve. ¿Qué dice de la tuya?

## La idea

De cada cosa, el navegador le pasa **tres datos** al lector:

| Dato | Pregunta | De dónde sale |
|---|---|---|
| Nombre | ¿Cómo se llama? | Del texto, del `label`, del `alt` |
| Papel | ¿Qué es? | De la **etiqueta** que has usado |
| Estado | ¿Cómo está? | Marcada, desplegada, obligatoria… |

Si has usado la etiqueta que toca, el papel y el estado salen solos. **El nombre lo pones tú.**

## Construcción

### 1 · Cosas sin nombre

La ficha del torneo se entiende de un vistazo.

:::{tip} Predice
Cierra los ojos y pulsa «Oírlo». ¿Sabrías apuntarte?
:::

```{anywidget} ../widgets/oye.mjs
{"titulo": "La ficha del torneo", "etiqueta": "1 · El nombre", "idea": "Óyela de las dos maneras. La lista es lo que el navegador le cuenta al lector; cada lector lo dice con sus palabras.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}img{display:block;width:64px}h2,.titulo{font:700 18px/1.3 Montserrat,Arial,sans-serif;margin:10px 0 4px}.titulo.g{font-size:23px}h1{font:700 23px/1.3 Montserrat,Arial,sans-serif;margin:8px 0}input{font:16px Arimo,Arial,sans-serif;padding:6px;border:1px solid #111;border-radius:6px;width:130px}button svg{vertical-align:middle}nav,.menu{display:flex;gap:14px;border-bottom:1px solid #ddd;padding-bottom:8px}", "marco": 290, "modo": "todo", "lee": "ficha", "casos": [{"nombre": "Como suele salir", "codigo": "<img src=\"torre.svg\">\n<div class=\"titulo\">Torneo de invierno</div>\n<p>Es en enero. Las bases, <a href=\"…\">aquí</a>.</p>\n<p>Tu nombre</p>\n<input>\n<button><svg>…</svg></button>", "html": "<img src=\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%278%27 fill=%27%237A1F36%27/%3E%3Cpath d=%27M18 14h6v6h5v-6h6v6h5v-6h6v14l-5 4v14h5v6H18v-6h5V32l-5-4z%27 fill=%27white%27/%3E%3C/svg%3E\"><div class=\"titulo\">Torneo de invierno</div><p>Es en enero. Las bases, <a href=\"#\">aquí</a>.</p><p>Tu nombre</p><input> <button><svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\"><path d=\"M3 11l5 5 9-12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></button>"}, {"nombre": "Con nombres", "codigo": "<img src=\"torre.svg\" alt=\"\">\n<h2>Torneo de invierno</h2>\n<p>Es en enero. Lee <a href=\"…\">las bases del torneo</a>.</p>\n<label>Tu nombre <input></label>\n<button><svg aria-hidden=\"true\">…</svg> Apuntarme</button>", "html": "<img src=\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%278%27 fill=%27%237A1F36%27/%3E%3Cpath d=%27M18 14h6v6h5v-6h6v6h5v-6h6v14l-5 4v14h5v6H18v-6h5V32l-5-4z%27 fill=%27white%27/%3E%3C/svg%3E\" alt=\"\"><h2>Torneo de invierno</h2><p>Es en enero. Lee <a href=\"#\">las bases del torneo</a>.</p><p><label>Tu nombre <input></label></p><button><svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M3 11l5 5 9-12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/></svg> Apuntarme</button>"}]}
```

«Cuadro de texto, sin nombre. Botón, sin nombre». El rótulo estaba **al lado**, pero nadie ha dicho que fuera suyo.

Cuatro arreglos, y ninguno cambia el aspecto:

- **La casilla**, con su `label`.
- **El botón**, con una palabra dentro. Si no cabe, `aria-label="Apuntarme"`.
- **El enlace**, con un texto que se entienda solo. Quien salta de enlace en enlace oye «aquí, aquí, aquí».
- **La imagen**, con `alt`. Esta es un adorno, y con `alt=""` se calla. Lo viste en el [capítulo 3](03-enlaces.md).

### 2 · Nadie lo oye todo

Tú no lees una página entera: la recorres con la vista y paras donde te interesa. Con el oído también se hace. Se salta **de título en título**.

En la encuesta de WebAIM de 2024, siete de cada diez personas que usan lector empiezan por ahí en una página larga.

:::{tip} Predice
Las dos se ven igual. En la primera, los títulos son cajas con letra grande. ¿Cuántos saltos encontrará quien los busque?
:::

```{anywidget} ../widgets/oye.mjs
{"titulo": "La portada del club", "etiqueta": "2 · Saltar", "idea": "Mira la página y elige por qué quieres saltar.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}img{display:block;width:64px}h2,.titulo{font:700 18px/1.3 Montserrat,Arial,sans-serif;margin:10px 0 4px}.titulo.g{font-size:23px}h1{font:700 23px/1.3 Montserrat,Arial,sans-serif;margin:8px 0}input{font:16px Arimo,Arial,sans-serif;padding:6px;border:1px solid #111;border-radius:6px;width:130px}button svg{vertical-align:middle}nav,.menu{display:flex;gap:14px;border-bottom:1px solid #ddd;padding-bottom:8px}", "marco": 330, "modo": "saltos", "lee": "saltos", "casos": [{"nombre": "Con cajas", "codigo": "<div class=\"menu\">…</div>\n<div class=\"titulo grande\">El Peón de Papel</div>\n<div class=\"titulo\">Clases</div>\n<div class=\"titulo\">Torneo de invierno</div>\n<div>Calle del Alfil, 8</div>", "html": "<div class=\"menu\"><a href=\"#\">Clases</a><a href=\"#\">Torneos</a><a href=\"#\">Contacto</a></div><div class=\"titulo g\">El Peón de Papel</div><p>Un club para todas las edades.</p><div class=\"titulo\">Clases</div><p>Martes y jueves.</p><div class=\"titulo\">Torneo de invierno</div><p>En enero. <a href=\"#\">Bases del torneo</a></p><div><p>Calle del Alfil, 8</p></div>"}, {"nombre": "Con etiquetas", "codigo": "<nav>…</nav>\n<main>\n  <h1>El Peón de Papel</h1>\n  <h2>Clases</h2>\n  <h2>Torneo de invierno</h2>\n</main>\n<footer>Calle del Alfil, 8</footer>", "html": "<nav><a href=\"#\">Clases</a><a href=\"#\">Torneos</a><a href=\"#\">Contacto</a></nav><main><h1>El Peón de Papel</h1><p>Un club para todas las edades.</p><h2>Clases</h2><p>Martes y jueves.</p><h2>Torneo de invierno</h2><p>En enero. <a href=\"#\">Bases del torneo</a></p></main><footer><p>Calle del Alfil, 8</p></footer>"}]}
```

**Ninguno.** Tampoco hay zonas, y no puede ir directo a lo principal. Tiene que tragárselo todo, por orden.

Es lo del [capítulo 2](02-cosa.md), oído desde el otro lado: decir qué es cada cosa **sirve para moverse**.

### 3 · Lo que cambia sin avisar

Pulsas «Apuntarme» y, más abajo, aparece «Apuntado». Lo ves de reojo.

:::{tip} Predice
Quien lo está oyendo tiene la atención en el botón. ¿Qué oye al pulsar?
:::

```{anywidget} ../widgets/oye.mjs
{"titulo": "¿Me he apuntado?", "etiqueta": "3 · El cambio", "idea": "Púlsalo con los dos.", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}#aviso{min-height:24px}", "marco": 130, "modo": "vivo", "lee": "vivo", "casos": [{"nombre": "Solo se ve", "codigo": "<button id=\"apuntar\">Apuntarme</button>\n<p id=\"aviso\"></p>\n\napuntar.addEventListener(\"click\", () => {\n  plazas = plazas - 1;\n  aviso.textContent = `Apuntado. Quedan ${plazas} plazas.`;\n});", "html": "<button id=\"apuntar\">Apuntarme</button><p id=\"aviso\"></p>", "js": "var plazas=8,apuntar=document.querySelector('#apuntar'),aviso=document.querySelector('#aviso');apuntar.addEventListener(\"click\", () => {\n  plazas = plazas - 1;\n  aviso.textContent = `Apuntado. Quedan ${plazas} plazas.`;\n});"}, {"nombre": "También se oye", "codigo": "<button id=\"apuntar\">Apuntarme</button>\n<p id=\"aviso\" role=\"status\"></p>\n\napuntar.addEventListener(\"click\", () => {\n  plazas = plazas - 1;\n  aviso.textContent = `Apuntado. Quedan ${plazas} plazas.`;\n});", "html": "<button id=\"apuntar\">Apuntarme</button><p id=\"aviso\" role=\"status\"></p>", "js": "var plazas=8,apuntar=document.querySelector('#apuntar'),aviso=document.querySelector('#aviso');apuntar.addEventListener(\"click\", () => {\n  plazas = plazas - 1;\n  aviso.textContent = `Apuntado. Quedan ${plazas} plazas.`;\n});"}]}
```

**Nada.** Con `role="status"` le dices al navegador: «lo que cambie aquí, que se lea». Espera a que el lector acabe la frase, y lo dice.

Dos consejos. La zona tiene que estar **desde el principio**, aunque vacía. Y úsala poco: una página que no para de hablar es tan mala como una muda.

### 4 · Óyela de verdad

Lo de aquí arriba es una versión corta. El lector ya lo tienes:

| Aparato | Se llama | Cómo |
|---|---|---|
| Mac | VoiceOver | Comando y F5. **Lo mismo para apagarlo** |
| iPhone y iPad | VoiceOver | En Ajustes, Accesibilidad |
| Android | TalkBack | En Ajustes, Accesibilidad |
| Windows | NVDA | Es gratis, y se descarga |

En el móvil **cambian los gestos**: un toque lee, y dos toques pulsan. Entérate de cómo se apaga antes de encenderlo.

Cinco minutos con los ojos cerrados enseñan más que este capítulo. Y si puedes, pregunta a quien lo usa a diario: tú vas a tropezar donde ella no.

La página del club, hecha también para el oído:

```{literalinclude} ../paginas/20-club.html
:language: html
```

[Ábrela aquí](https://frontend.antonychanes.com/paginas/20-club.html).

::::{div}
:class: afondo
### 5 · El nombre, por dentro

Un nombre puede salir de varios sitios, y unos mandan sobre otros. Lo que se dice por fuera, con `aria-label`, **tapa** lo de dentro.

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Cómo se llama?", "etiqueta": "5 · A fondo", "idea": "Cinco trozos de HTML. Es lo mismo que haría el navegador.", "casos": [{"texto": "`<button aria-label=\"Cerrar\">✕</button>`", "pregunta": "¿Cómo se llama, para quien lo oye?", "opciones": ["«✕»", "«Cerrar»", "No tiene"], "bien": 1, "porque": "`aria-label` tapa lo de dentro. Aquí va bien: una equis no se sabe cómo se lee."}, {"texto": "`<button aria-label=\"Enviar\">Apuntarme</button>`", "pregunta": "¿Cómo se llama, para quien lo oye?", "opciones": ["«Enviar»", "«Apuntarme»", "«Apuntarme, Enviar»"], "bien": 0, "porque": "Y es un problema. Quien maneja el ordenador con la voz dice «pulsa Apuntarme», que es lo que ve, y no pasa nada. El nombre tiene que **contener** lo que se lee."}, {"texto": "`<a href=\"/clases\"><img src=\"torre.svg\" alt=\"\"></a>`", "pregunta": "¿Cómo se llama, para quien lo oye?", "opciones": ["«torre.svg»", "«clases»", "No tiene"], "bien": 2, "porque": "La imagen dice que es un adorno, y no hay nada más. Dentro de un enlace, su `alt` es **el nombre del enlace**."}, {"texto": "`<input placeholder=\"Correo\">`", "pregunta": "¿Cómo se llama, para quien lo oye?", "opciones": ["No tiene", "«Correo»", "«Cuadro de texto»"], "bien": 1, "porque": "Tiene, como último recurso. Pero en cuanto escribes desaparece, y ya nadie ve qué había que poner. No cambia un `label`."}, {"texto": "`<button><span aria-hidden=\"true\">★</span> Guardar</button>`", "pregunta": "¿Cómo se llama, para quien lo oye?", "opciones": ["«★ Guardar»", "«Guardar»", "«Estrella»"], "bien": 1, "porque": "`aria-hidden` calla el adorno, y se queda la palabra."}]}
```

### 6 · ARIA, con cuidado

- **`role` es una promesa.** Cambia lo que se anuncia, no lo que hace. Si dices que es un botón, tiene que portarse como un botón. La guía oficial lo resume así: mejor sin ARIA que con ARIA mal puesto.
- **`aria-pressed` y `aria-expanded` sí hacen falta.** Son estados que el HTML no sabe: este filtro está puesto, este menú está abierto. Los cambias tú, en `pinta()`.
- **`aria-hidden="true"` calla, pero no quita.** Si dentro hay un botón, el teclado llega a algo que nadie anuncia. Para quitarlo del todo, `hidden` o `inert`.
- **Escondido a la vista, pero no al oído.** A veces falta una frase que en la pantalla sobra. No vale `display: none`, que lo quita para todos. Se deja en un píxel, recortado.

```css
.solo-se-oye {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

- **Decir algo desde el programa.** `document.ariaNotify("Guardado")` lo lee sin tener que poner una zona. Está en todos los navegadores desde septiembre de 2026: es muy nuevo, y de momento es mejor `role="status"`.

### 7 · Lo que una máquina no ve

Hay programas que repasan una página y encuentran fallos: imágenes sin `alt`, casillas sin `label`, poco contraste. Úsalos: cazan mucho en un segundo.

En febrero de 2026, WebAIM pasó el suyo por el millón de portadas más visitadas. Encontró fallos en el **95,9 %**. El más repetido, letra con poco contraste. Los siguientes, imágenes sin `alt` y casillas sin rótulo.

Pero una máquina sabe si hay un `alt`, no si es verdad. `alt="foto"` lo da por bueno.

Y además es ley. Para las webs públicas, desde hace años. Para tiendas, bancos, billetes o libros electrónicos, en España desde el **28 de junio de 2025**, con la [Ley 11/2023](https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022). Tiene sus excepciones, como las empresas muy pequeñas que dan servicios. Si te toca de verdad, pregunta a quien sepa de leyes.
::::

## Conexiones

- La norma tiene nombre, **WCAG**. Lo de este capítulo sale de cuatro de sus puntos: que lo que no es texto tenga un texto (1.1.1), que la estructura se pueda saber (1.3.1), nombre, papel y estado (4.1.2) y avisos que se anuncien solos (4.1.3).

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "El programa que cambia la página, y sus estados."}, {"libro": "ia", "ruta": "/capitulos/inventar", "texto": "Pedirle a una IA que describa una foto: a veces ve lo que no hay."}, {"libro": "git", "ruta": "/capitulos/readme", "texto": "Títulos, enlaces e imágenes con nombre, también en un README."}]}
```

## La grieta

La página se maneja sin ratón y se entiende sin verla.

Pero alguien la abre en el autobús, con una raya de cobertura. Lleva cuatro segundos mirando **una pantalla en blanco**.

## Ejercicios

1. **¿Qué se oye?** `<button>🗑</button>`. ¿Y con `aria-label="Borrar la clase del lunes"`?

2. **Tres enlaces.** «Ver más», «Ver más» y «Ver más», uno por torneo. Arréglalos sin que ocupen más en la pantalla.

3. **¿Qué `alt`?** La foto de quien gana el torneo, en la noticia del torneo. Un dibujo de adorno junto al título. El logo, que lleva a la portada.

4. **¿Status o no?** Un aviso de «Guardado». Un reloj que cambia cada segundo. Los resultados de un buscador: «12 libros».

5. **Hazlo.** Enciende el lector de tu aparato y abre `20-club.html`. Sin mirar, di qué día hay clase y apúntate.

::::{div}
:class: afondo
6. **¿Qué falla?** `<div role="button" onclick="borra()">Borrar</div>`. Se anuncia bien. ¿Qué dos cosas ha prometido y no cumple?

7. **Dos nombres.** `<button aria-label="Cerrar la ventana">Cerrar</button>`. ¿Está bien, sabiendo que alguien puede decir «pulsa Cerrar»?
::::

## Solucionario

1. Depende del lector: «papelera, botón», o algo parecido. Con el segundo, «Borrar la clase del lunes, botón». Ahora se sabe qué se borra.

2. Que cada uno diga de qué: «Ver más sobre el torneo de invierno». La parte que sobra a la vista va en un `span` con la clase `solo-se-oye`. O haces enlace el propio título, y sobra el «Ver más».

3. En la noticia, quién es y qué hace: «Nora levanta la copa». En el adorno, `alt=""`. En el logo, adónde lleva: «El Peón de Papel, portada».

4. «Guardado», sí. El reloj, no: no callaría. El buscador, sí, pero solo el recuento, no la lista entera.

5. Si has podido, enhorabuena. Si te has perdido, apunta dónde: ese es el arreglo.

::::{div}
:class: afondo
6. Que se puede llegar con Tab, y que responde a Intro y a la barra. Con `button` cumple las dos.

7. Sí. El nombre contiene la palabra que se ve, y además empieza por ella.
::::
