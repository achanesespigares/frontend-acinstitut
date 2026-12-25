---
title: "Un formulario"
subtitle: ¿Cómo sabe qué falta por rellenar?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En una ventanilla hay dos maneras de rellenar un impreso.

En una, lo entregas, te vas a casa y a la semana te lo devuelven: «falta el correo». En la otra, el funcionario le echa un vistazo y te dice **ahí mismo**: «aquí falta esto».

## La pregunta

El club quiere una ficha para apuntarse al torneo: nombre, correo, edad y aceptar las bases.

¿Hace falta un programa para avisar de que falta el correo?

## La idea

No. Ese vistazo ya lo sabe echar el navegador. Solo hay que decirle, en el HTML, qué es cada casilla:

| Le dices | Con | Y él |
|---|---|---|
| Cómo se llama, para la persona | `label` | La anuncia, y agranda el sitio donde tocar |
| Qué se escribe en ella | `type` | Pone el teclado que toca y comprueba la forma |
| Que hace falta | `required` | No deja enviar sin ella |
| Cómo se llama, para el programa | `name` | Envía el dato con ese nombre |

## Construcción

### 1 · El rótulo

:::{tip} Predice
En las tres versiones pone «Nombre». ¿Qué pasará al tocar la palabra?
:::

```{anywidget} ../widgets/formulario.mjs
{"modo": "rotulo", "titulo": "El rótulo de la casilla", "etiqueta": "1 · label", "idea": "Toca **la palabra** «Nombre» en los dos primeros. En el tercero, escribe una letra.", "opciones": [["Con label", "con", "<label for=\"nombre\">Nombre</label>\n<input id=\"nombre\" name=\"nombre\">"], ["Con un texto al lado", "suelto", "<span>Nombre</span>\n<input id=\"nombre\" name=\"nombre\">"], ["Con el texto dentro", "dentro", "<input id=\"nombre\" name=\"nombre\"\n       placeholder=\"Nombre\">"]]}
```

`for="nombre"` y `id="nombre"` llevan la misma palabra, y eso los une. En una casilla pequeña, como la de aceptar las bases, se nota mucho: puedes tocar la frase entera.

El texto gris de dentro, `placeholder`, sirve para un ejemplo. No para el rótulo.

### 2 · Qué se escribe

| `type` | Para | En el móvil |
|---|---|---|
| `text` | Un nombre, una ciudad | El teclado de siempre |
| `email` | Un correo | Un teclado con la arroba a mano |
| `tel` | Un teléfono | Números grandes |
| `number` | Una **cantidad**: edad, entradas | Números |
| `date` | Una fecha | Un calendario |
| `checkbox` | Sí o no | Una marca |

Un código postal no es una cantidad: nadie los suma. Y en cuanto un programa lo trate como un número, el 08001 de Barcelona se queda en 8001. Va con `text` y `inputmode="numeric"`, que solo cambia el teclado.

### 3 · Qué falta

:::{tip} Predice
Pones un correo sin arroba. ¿Lo dejará pasar? ¿Y `ana@club`, sin punto ni nada detrás?
:::

```{anywidget} ../widgets/formulario.mjs
{"modo": "falta", "titulo": "La ficha del torneo", "etiqueta": "3 · ¿Qué falta?", "idea": "No hay ni una línea de programa que revise esto: los mensajes son de tu navegador. Los datos son inventados, y nada sale de aquí.", "empieza": "nada", "rellenos": [["nada", "Vacía"], ["bien", "Rellenada"], ["correo", "El correo, sin arroba"], ["edad", "Con 3 años"]]}
```

Prueba `ana@club`: lo da por bueno. El navegador mira que **tenga forma** de correo. No sabe si existe. Eso solo se sabe escribiéndole.

### 4 · Qué se envía

```{anywidget} ../widgets/formulario.mjs
{"modo": "envia", "titulo": "Lo que se envía", "etiqueta": "4 · name", "idea": "La ficha ya está rellenada. Pulsa «Apuntarme» en las dos versiones.", "empieza": "bien", "opciones": [["Todas con name", "con"], ["El correo, sin name", "sin"]]}
```

Hay dos nombres, y no son para lo mismo. El `label` es para la persona. El `name` es para el programa que recibe los datos. Olvidar el segundo es un clásico: todo se ve bien y el dato no llega.

En este ejemplo los datos van **en la dirección**, a la vista. Está bien para una búsqueda. Para datos personales, el formulario lleva `method="post"` y viajan aparte. Y siempre por `https`.

### 5 · El navegador avisa, no protege

Todo esto es una ayuda para quien rellena la ficha. Quien quiera saltárselo puede: basta con borrar el `required` en el inspector.

Así que el programa que **recibe** los datos tiene que revisarlos otra vez, como si no se fiara de nadie. Qué pasa si no lo hace está en el [libro de Ciberseguridad](https://ciberseguridad.antonychanes.com/capitulos/inyeccion).

La ficha completa:

```{literalinclude} ../paginas/04-ficha.html
:language: html
```

Al enviarla va a otra página, `gracias.html`. Si la abres en tu ordenador sin crear esa página, dará un error, pero en la dirección podrás leer los datos.

::::{div}
:class: afondo
### 6 · Que no riña antes de tiempo

En CSS, `:invalid` marca una casilla que no vale. El problema es que una casilla vacía y obligatoria no vale **desde el principio**, y la ficha entera sale en rojo antes de empezar.

`:user-invalid` espera a que la persona haya pasado por ella. Funciona en los navegadores principales desde noviembre de 2023.

### 7 · Rellenar menos

`autocomplete="email"` le dice al navegador que ahí va **el correo de quien escribe**, y se lo propone ya escrito. Ahorra teclear, y ayuda mucho a quien le cuesta.

### 8 · Botones que envían sin querer

Un `<button>` dentro de un formulario **envía**, aunque quisieras que hiciera otra cosa. Si es para mostrar una ayuda, va con `type="button"`.
::::

## Conexiones

- Rellenar bien es cumplir **todas** las condiciones a la vez: nombre **y** correo **y** edad entre 6 y 99. Es una intersección de conjuntos.
- Lo que envía el formulario son parejas nombre y valor. Una función de los nombres en los datos, si ningún nombre se repite.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "ciberseguridad", "ruta": "/capitulos/inyeccion", "texto": "Lo que puede venir escrito en una casilla."}, {"libro": "typescript", "ruta": "/capitulos/frontera", "texto": "Los datos de fuera, revisados al entrar."}]}
```

## La grieta

La página del club dice lo que tiene que decir. Y es fea: letra negra sobre blanco, todo a la izquierda.

Le pones los párrafos en gris. Todos obedecen menos uno, que sigue en rojo. ¿Por qué no te hace caso?

## Ejercicios

1. **¿Qué tipo?** Elige `type` para el número de la camiseta, el teléfono, el día del torneo, cuántos acompañantes vienen y el código postal.

2. **No llega.** El club recibe las fichas con el nombre y la edad, pero nunca con el correo. En la página, la casilla del correo se ve y funciona. ¿Qué miras primero?

3. **¿Está el rótulo?** ¿Qué falla en `<label for="email">Correo</label> <input id="correo">`?

4. **Edad.** Quieres admitir a jugadores de 6 a 12 años. ¿Qué cambias? ¿Basta con eso para estar seguro?

5. **Hazlo.** Guarda la ficha y añade una casilla para el teléfono, que no sea obligatoria.

::::{div}
:class: afondo
6. **Se envía sola.** Has puesto un botón «¿Qué es el nivel?» dentro de la ficha. Al pulsarlo, se va de la página. Arréglalo.
::::

## Solucionario

1. La camiseta, `text`: es una etiqueta, como un código, y no se hacen cuentas con ella. El teléfono, `tel`. El día, `date`. Los acompañantes, `number` con `min="0"`. El código postal, `text` con `inputmode="numeric"`.

2. Si la casilla tiene `name`.

3. El `for` dice `email` y el `id` es `correo`. No coinciden, y no están unidos.

4. `min="6"` y `max="12"`. No basta: el navegador solo ayuda. Hay que comprobarlo también al recibirlo.

5. Va su `label` y `<input id="telefono" name="telefono" type="tel" autocomplete="tel">`, sin `required`. Mejor aún si el rótulo dice «(si quieres)».

::::{div}
:class: afondo
6. Con `<button type="button">`. Sin eso, un botón dentro de un formulario lo envía.
::::
