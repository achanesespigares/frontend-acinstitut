---
title: "Qué es cada cosa"
subtitle: ¿Es un título, o solo letra grande?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Un libro de texto con una errata de imprenta: los títulos de los capítulos están en grande, como siempre, pero **el índice ha salido vacío**.

Hojeándolo, los encuentras. Si alguien te pide «el capítulo de los finales», te toca pasar páginas.

## La pregunta

En una página puedes tener un título de verdad, o un párrafo con letra grande. Se ven iguales.

¿Quién nota la diferencia?

## La idea

La nota **todo el que no mira**:

| Quién | Para qué le sirve saber qué es cada cosa |
|---|---|
| Quien usa un lector de pantalla | Salta de título en título, como tú con la vista |
| El navegador | Un botón de verdad funciona con el teclado; una caja pintada, no |
| Un buscador | Entiende de qué va la página |
| Tú, dentro de un año | Lees `nav` y sabes qué era |

El HTML dice **qué es**. Cómo se ve es cosa del CSS, y viene en la parte II.

## Construcción

### 1 · Los títulos

Hay seis niveles, de `h1` a `h6`. El número dice **de quién cuelga**, no el tamaño.

:::{tip} Predice
Las dos páginas son iguales en la pantalla. ¿Qué tendrá una que no tenga la otra?
:::

```{anywidget} ../widgets/escribe.mjs
{"titulo": "Dos páginas gemelas", "etiqueta": "1 · Los títulos", "idea": "Cambia de una a otra sin quitar el ojo de «Lo que se ve». Después, mira lo de debajo.", "lee": "indice", "alto": 230, "base": "p{margin:0 0 8px}.grande,h1{font:700 24px/1.3 Arimo,Arial,sans-serif;margin:0 0 6px}.medio,h2{font:700 18px/1.3 Arimo,Arial,sans-serif;margin:12px 0 4px}", "casos": [{"nombre": "Letra grande", "html": "<p class=\"grande\">El Peón de Papel</p>\n<p>Un club de barrio.</p>\n<p class=\"medio\">Horario</p>\n<p>Lunes y miércoles.</p>\n<p class=\"medio\">Torneos</p>\n<p>Uno cada mes.</p>", "nota": "Se ve un título. Para el navegador son seis párrafos seguidos, como un libro sin capítulos."}, {"nombre": "Títulos de verdad", "html": "<h1>El Peón de Papel</h1>\n<p>Un club de barrio.</p>\n<h2>Horario</h2>\n<p>Lunes y miércoles.</p>\n<h2>Torneos</h2>\n<p>Uno cada mes.</p>", "nota": "No ha cambiado ni un punto en la pantalla, y ahora la página tiene **índice**."}]}
```

Tres costumbres que funcionan:

- Un solo `h1`, con el nombre de la página.
- Los `h2` son sus apartados, y los `h3`, los apartados de un `h2`.
- No elijas un nivel porque te guste su tamaño. El tamaño se cambia.

### 2 · Las zonas

Casi todas las páginas tienen las mismas partes, y cada una tiene su nombre.

```{anywidget} ../widgets/escribe.mjs
{"titulo": "Las partes de la página", "etiqueta": "2 · Las zonas", "idea": "Otra vez dos gemelas. Una está hecha solo con `div`, que quiere decir «una caja», y nada más.", "lee": "indice", "alto": 210, "base": "h1{font-size:23px;margin:0 0 4px}h2{font-size:18px;margin:0 0 4px}p{margin:0}.cabecera,header{background:#F6F0EE;padding:10px;margin-bottom:12px}.pie,footer{border-top:1px solid #999;margin-top:14px;padding-top:8px}", "casos": [{"nombre": "Todo con div", "html": "<div class=\"cabecera\">\n  <h1>El Peón de Papel</h1>\n  <div>Horario · Torneos</div>\n</div>\n<div>\n  <h2>Horario</h2>\n  <p>Lunes y miércoles.</p>\n</div>\n<div class=\"pie\">Calle del Alfil, 8</div>", "nota": "Hay títulos, pero ninguna zona. Quien quiera saltarse el menú no puede."}, {"nombre": "Con sus nombres", "html": "<header>\n  <h1>El Peón de Papel</h1>\n  <nav>Horario · Torneos</nav>\n</header>\n<main>\n  <h2>Horario</h2>\n  <p>Lunes y miércoles.</p>\n</main>\n<footer>Calle del Alfil, 8</footer>", "nota": "Las mismas cajas, cada una con **su nombre**. Ahora se puede ir de un salto a lo principal."}]}
```

| Etiqueta | Qué es |
|---|---|
| `header` | La cabecera |
| `nav` | El menú, para ir a otros sitios |
| `main` | Lo principal. Solo hay uno |
| `section` | Un apartado con su título |
| `article` | Algo que se entiende por sí solo, como una noticia |
| `footer` | El pie |

### 3 · Elegir

La pregunta es siempre la misma: **¿qué es esto?** Si la contestas en voz alta, casi siempre sale la etiqueta.

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Qué etiqueta le pones?", "etiqueta": "3 · Elegir", "idea": "Ocho trozos de la página del club. Piensa qué **es** cada uno, no cómo quieres que se vea.", "casos": [{"texto": "Los tres pasos para apuntarse, en orden.", "opciones": ["`ul`", "`ol`", "tres `p`"], "bien": 1, "porque": "El orden importa, y `ol` es una lista **ordenada**. Pone los números sola, y los cambia si quitas un paso."}, {"texto": "Un aviso: «El lunes **no hay clase**». Las tres últimas palabras son lo importante.", "opciones": ["`strong`", "`h3`", "`div`"], "bien": 0, "porque": "`strong` dice que eso importa. Que salga en negrita es la consecuencia."}, {"texto": "Al pulsarlo se abre la página de los torneos.", "opciones": ["`button`", "`a`", "`span`"], "bien": 1, "porque": "Lleva a **otro sitio**: es un enlace. Se puede abrir en otra pestaña o guardar."}, {"texto": "Al pulsarlo se despliega el horario, aquí mismo.", "opciones": ["`button`", "`a`", "`div`"], "bien": 0, "porque": "**Hace algo** sin irse a ningún sitio: es un botón. Con el teclado también funciona, sin que hagas nada."}, {"texto": "La clasificación: jugador, partidas y puntos.", "opciones": ["`table`", "varios `div`", "`ul`"], "bien": 0, "porque": "Son datos con filas y columnas. En una tabla, un lector de pantalla puede decir a qué columna pertenece cada número."}, {"texto": "Quieres poner dos cosas una al lado de la otra, y no son datos.", "opciones": ["`table`", "`div`"], "bien": 1, "porque": "Colocar es cosa del CSS. Hace veinte años se hacía con tablas, y aún se ve por ahí."}, {"texto": "Una frase de un campeón, copiada tal cual.", "opciones": ["`blockquote`", "`em`", "`h2`"], "bien": 0, "porque": "`blockquote` quiere decir «esto lo ha dicho otro»."}, {"texto": "Un color distinto para una palabra, y ya está. No significa nada especial.", "opciones": ["`strong`", "`span`", "`h4`"], "bien": 1, "porque": "`span` es una caja sin significado, dentro de un renglón. Para cuando **ninguna otra** encaja."}]}
```

Y si nada encaja, están `div` y `span`: una caja, sin más. No son malas. Son el último recurso.

### 4 · La página del club, con sus nombres

```{literalinclude} ../paginas/02-club.html
:language: html
```

::::{div}
:class: afondo
### 5 · Una cabecera que no es la cabecera

`header` y `footer` solo son zonas de la página si cuelgan de ella. Dentro de un `article`, son la cabecera y el pie **de ese artículo**, y no salen en la lista de zonas. Pruébalo: mete el `header` del ejemplo dentro del `main`.

### 6 · ARIA: cuando falta una palabra

Hay cosas que no tienen etiqueta, como unas pestañas. Para esas existe ARIA, unos atributos que ponen el nombre a mano: `role="tab"`.

Pone el nombre y **nada más**. Un `div` con `role="button"` se anuncia como botón, y sigue sin funcionar con el teclado hasta que lo programes. Por eso la primera regla de ARIA es no usarla si hay una etiqueta que ya lo haga.
::::

## Conexiones

- Los títulos forman un **esquema**, como 1, 1.1, 1.2, 2… El nivel es la profundidad en ese árbol.
- Separar qué es de cómo se ve es lo que haces al escribir «Teorema» en vez de «texto en negrita y cursiva».

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "git", "ruta": "/capitulos/readme", "texto": "Los mismos títulos y listas, escritos con almohadillas y guiones."}, {"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "Un botón de verdad, y quién se entera de que lo pulsan."}]}
```

## La grieta

Ya está claro qué es cada cosa. Pero en la página del club todo está quieto: no lleva a ningún sitio y no hay ni una foto.

Pones una. En tu ordenador se ve. En el de un socio sale un cuadro roto. ¿Qué lee él?

## Ejercicios

1. **El salto.** Una página tiene un `h1`, y debajo un `h4`, «porque el `h2` salía muy grande». ¿Qué está mal? ¿Cómo se arregla?

2. **¿Botón o enlace?** «Imprimir el horario», «Ver las fotos del torneo», «Cerrar este aviso», «Volver al inicio».

3. **Traduce.** Un compañero ha escrito `<div class="menu">`, `<div class="titulo">` y `<div class="contenido">`. ¿Qué pondrías?

4. **La negrita.** En una receta, los ingredientes van en negrita solo porque queda bonito. ¿`strong`?

5. **Hazlo.** Abre una noticia de un periódico y apunta sus títulos con su nivel. ¿Se entiende de qué va leyendo solo eso?

::::{div}
:class: afondo
6. **ARIA de más.** ¿Qué sobra en `<button role="button">Apuntarme</button>`? ¿Y qué falta en `<div role="button">Apuntarme</div>`?
::::

## Solucionario

1. Quien va de título en título pensará que se ha perdido un `h2` y un `h3`. Va un `h2`, y el tamaño se cambia con CSS.

2. Imprimir y cerrar **hacen** algo: botones. Ver las fotos y volver al inicio **llevan** a otra página: enlaces.

3. `nav`, un título del nivel que toque, y `main`.

4. No. No es que importen más, es que se ven así. Eso es CSS.

5. En una noticia bien hecha, sí. Si solo hay un título, o salen niveles salteados, quien no ve la página lo tiene más difícil.

::::{div}
:class: afondo
6. En el primero sobra el `role`: un `button` ya es un botón. Al segundo le falta todo lo demás: que se pueda llegar con el tabulador y que responda a Intro y a la barra espaciadora.
::::
