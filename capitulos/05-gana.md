---
title: "Quién gana"
subtitle: ¿Por qué no me hace caso?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En la puerta del club hay tres carteles:

- «Las salas cierran a las 21:00».
- «La sala de torneos cierra a las 22:00».
- «Prohibido correr».

¿A qué hora cierra la sala de torneos? A las **22:00**. Nadie duda, y eso que el primer cartel también habla de ella. Hace caso al que la nombra **a ella**.

## La pregunta

Has escrito `p { color: gray; }` y todos los párrafos obedecen. Todos menos uno, que sigue en rojo.

Tu regla está bien escrita, y va la última. ¿Por qué no gana?

## La idea

Varias reglas pueden hablar de lo mismo. El navegador las compara **en este orden**, y para en cuanto una gana:

| Pregunta | Gana |
|---|---|
| ¿Dónde está escrita? | La que va en la propia etiqueta, con `style` |
| ¿Quién señala mejor? | `#id`, luego `.clase`, luego `etiqueta` |
| ¿Empatan? | La última |

¿Y si nadie habla del párrafo? Entonces **hereda** el color de la caja que lo contiene.

## Construcción

### 1 · Señalar mejor

Un aviso del club tiene la clase `nota`. Hay una regla para `.nota` y otra, más abajo, para todos los párrafos.

:::{tip} Predice
La regla gris es la última. ¿De qué color sale el aviso?
:::

```{anywidget} ../widgets/quien.mjs
{"titulo": "El aviso que no obedece", "etiqueta": "1 · Señalar mejor", "idea": "Quita y pon reglas, y cámbialas de orden. `darkred` es un rojo oscuro, y `dimgray`, un gris. El color lo pone tu navegador.", "html": "<p class=\"nota\">El lunes no hay clase.</p>", "mira": ".nota", "nombre": "El aviso", "reglas": [{"sel": ".nota", "color": "rojo"}, {"sel": "p", "color": "gris"}]}
```

Sale **rojo**, y cambiar el orden no sirve de nada. `p` habla de todos los párrafos. `.nota` habla de unos pocos, y por eso pesa más.

### 2 · El orden, solo para desempatar

:::{tip} Predice
Ahora el aviso tiene **dos** clases. ¿Quién gana, la primera del HTML o la última del CSS?
:::

```{anywidget} ../widgets/quien.mjs
{"titulo": "Dos clases a la vez", "etiqueta": "2 · El orden", "idea": "Dos reglas empatan. Pon la última a la otra. Después quita las dos y mira quién queda.", "html": "<main><p class=\"nota aviso\">El lunes no hay clase.</p></main>", "mira": ".nota", "nombre": "El aviso", "reglas": [{"sel": ".nota", "color": "rojo"}, {"sel": ".aviso", "color": "verde"}, {"sel": "main p", "color": "azul"}]}
```

Gana la **última del CSS**. El orden en que escribes las clases en el HTML da igual.

Y fíjate en `main p`: lleva dos etiquetas, y no puede con una sola clase.

### 3 · Cuando nadie habla de él

Ahora la regla fuerte, la del `id`, señala a la **caja**. La floja señala al párrafo.

:::{tip} Predice
Un `id` pesa más que una etiqueta. ¿Sale azul?
:::

```{anywidget} ../widgets/quien.mjs
{"titulo": "La caja y el párrafo", "etiqueta": "3 · Heredar", "idea": "La regla azul habla de la caja de fuera. Quita la roja y mira de dónde sale el color.", "html": "<main id=\"club\"><p>El lunes no hay clase.</p></main>", "mira": "p", "nombre": "El párrafo", "reglas": [{"sel": "#club", "color": "azul"}, {"sel": "p", "color": "rojo"}]}
```

Sale rojo. Lo heredado **no compite**: solo cuenta si nadie habla del párrafo directamente. Es el cartel del edificio, cuando en la sala no hay ninguno.

No todo se hereda:

| Se hereda | No se hereda |
|---|---|
| El color y la letra | El borde y el relleno |
| El espacio entre líneas | El fondo |
| La alineación del texto | El ancho y el alto |

Tiene su lógica. Si el borde se heredara, cada palabra en negrita saldría con su marco.

### 4 · Los dos atajos

Cuando algo no obedece, hay dos maneras de gritar. Una es escribir el color en la propia etiqueta, con `style`. La otra, añadir `!important`.

:::{tip} Predice
Marca las tres. ¿Quién gana?
:::

```{anywidget} ../widgets/quien.mjs
{"titulo": "A gritos", "etiqueta": "4 · Los atajos", "idea": "Empiezas con un id y una clase. Ve marcando los atajos.", "html": "<p id=\"aviso\" class=\"nota\">El lunes no hay clase.</p>", "tras": "id=\"aviso\" class=\"nota\"", "mira": "#aviso", "nombre": "El aviso", "reglas": [{"sel": "#aviso", "color": "verde"}, {"sel": ".nota", "color": "gris", "imp": true, "on": false}, {"sel": "", "color": "rojo", "estilo": true, "on": false}]}
```

Gana `!important`. Y ahí está el problema: el día que quieras cambiarlo, te hará falta **otro** `!important`. Al tercero ya nadie sabe quién manda.

Lo que sí funciona a la larga:

- **Una clase para cada cosa**, y casi nada más. Si todo pesa igual, manda el orden, que se ve a simple vista.
- **Los `id`, para enlaces y rótulos.** En el CSS pesan demasiado.
- **De lo general a lo particular.** Primero la página, luego las piezas, al final las excepciones.

### 5 · Quién ha ganado, sin adivinar

En un ordenador, pulsa con el botón derecho sobre lo que no obedece y elige **Inspeccionar**. En el panel de estilos salen todas las reglas que hablan de él. La que gana, arriba. Las que pierden, **tachadas**.

Más abajo pone «Heredado de…», y de qué caja viene.

Para probarlo, copia esto en `club.html` y ábrelo con doble clic:

```{literalinclude} ../paginas/05-club.html
:language: html
```

::::{div}
:class: afondo
### 6 · Capas: decidir antes de pesar

Con `@layer` pones reglas en una capa. Lo que está suelto gana a lo que está en una capa, **pese lo que pese**.

```{anywidget} ../widgets/quien.mjs
{"titulo": "Un id en una capa", "etiqueta": "6 · A fondo", "idea": "El id está en una capa y la etiqueta va suelta. Después marca la tercera.", "html": "<p id=\"aviso\" class=\"nota\">El lunes no hay clase.</p>", "mira": "#aviso", "nombre": "El aviso", "reglas": [{"sel": "#aviso", "color": "rojo", "capa": true}, {"sel": "p", "color": "gris"}, {"sel": ".nota", "color": "verde", "capa": true, "imp": true, "on": false}]}
```

Sirve para meter ahí los estilos de otros, y que los tuyos manden sin gritar. Con `!important` el orden de las capas se da la vuelta: así, lo que una capa marca como imprescindible se respeta. Funcionan en todos los navegadores desde marzo de 2022.

### 7 · Cuatro detalles

- **Once clases no llegan a un `id`.** No se suman puntos: se compara primero una columna, y solo si empatan se mira la siguiente.
- **`:where()` pesa cero.** `:where(#club) p` pesa como `p`. Va bien para estilos que quieres poder pisar.
- **Los botones y las casillas no heredan la letra.** El navegador les pone la suya. Se arregla con `button, input, select { font: inherit; }`.
- **Reglas dentro de reglas.** Puedes escribir `.nota { strong { … } }`, y es lo mismo que `.nota strong`. Va en todos los navegadores desde diciembre de 2023.
::::

## Conexiones

- El peso son tres números, como 0-1-0. Se comparan **como las palabras en el diccionario**: la primera letra distinta decide, y las demás ya no cuentan. Por eso 1-0-0 va por delante de 0-11-0.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "git", "ruta": "/capitulos/conflicto", "texto": "Dos cambios sobre la misma línea. Ahí no hay reglas: decides tú."}, {"libro": "python", "ruta": "/capitulos/funciones", "texto": "Otra cosa que se busca de dentro afuera: el valor de un nombre."}]}
```

## La grieta

Ya sabes quién manda. Pones `width: 200px` en la tarjeta del lunes, no hay ninguna otra regla y nada sale tachado.

La mides, y no mide 200. ¿También aquí te están quitando la razón?

## Ejercicios

1. **Ordénalas.** De la que menos pesa a la que más: `.menu a`, `p`, `#pie`, `main p`, `.nota`.

2. **¿De qué color?** El HTML es `<p class="nota">`. El CSS, en este orden: `p { color: blue; }`, `.nota { color: green; }`, `main p { color: red; }`. El párrafo está dentro de `main`.

3. **Hereda o no.** A `main` le pones `color`, `border` y `font-size`. ¿Qué les llega a sus párrafos?

4. **Un enlace azul.** Has puesto `footer { color: white; }`, y los enlaces del pie siguen azules. Sin embargo, no hay ninguna regla tuya para `a`. ¿Quién ha hablado de ellos?

5. **Hazlo.** En `club.html`, consigue que «Trae tu tablero» salga en verde. Sin `style`, sin `!important` y sin borrar ninguna regla.

::::{div}
:class: afondo
6. **Sin gritar.** Usas una hoja de estilos de otra gente que está llena de `id`. No quieres tocarla, y tampoco escribir `!important`. ¿Qué haces?
::::

## Solucionario

1. `p` (0-0-1), `main p` (0-0-2), `.nota` (0-1-0), `.menu a` (0-1-1) y `#pie` (1-0-0).

2. Verde. Una clase gana a dos etiquetas, y el orden no llega a mirarse.

3. El color y el tamaño de la letra. El borde se queda en `main`.

4. El navegador. Trae su propia hoja de estilos, y en ella los enlaces son azules. Es una regla que habla **del enlace**, así que lo heredado no cuenta. Se arregla con `footer a { color: inherit; }`.

5. Le pones una clase nueva, por ejemplo `class="nota recuerda"`, y al final de la hoja escribes `.recuerda { color: green; }`. Empata con `.nota` y gana por ir después.

::::{div}
:class: afondo
6. La metes en una capa: `@import url("ajena.css") layer(ajena);`. Todo lo tuyo, que va suelto, le gana.
::::
