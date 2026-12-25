---
title: "Vue, Svelte, Astro…"
subtitle: ¿Cuál me conviene?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo caduca
Comprobado el **25 de diciembre de 2026**, con React 19.3.1, Vue 3.5.48, Svelte 5.63.0 y Astro 7.5.3. Las cuatro se han compilado y medido aquí, con la misma página. Se revisa cada mes.
:::

## Punto de partida

¿Qué es mejor, una bici, un coche o un tren? Nadie contesta sin preguntar antes: **¿adónde vas?**

Y si ya vives al lado, vas andando.

## La pregunta

Un vídeo dice React; otro, Vue; otro, Svelte; otro, Astro. Todos enseñan una página que va muy bien.

¿En qué se diferencian de verdad? ¿Y cuál te toca a ti?

## La idea

Las cuatro parten de lo mismo: componentes, datos que bajan y avisos que suben. Cambia **quién hace el trabajo y cuándo**.

| Herramienta | Quién pinta |
|---|---|
| **React** | Un programa, en el navegador: compara el plano nuevo con el viejo |
| **Vue** | También en el navegador, y apunta qué pieza usa cada dato |
| **Svelte** | Un compilador deja decidido, antes de publicar, qué toca cada cambio |
| **Astro** | Todo se pinta antes de publicar. Al navegador le llega HTML |

## Construcción

### 1 · La misma página, cuatro veces

:::{tip} Predice
Es la página de las sillas, con cada herramienta. ¿Notará Marta la diferencia? ¿Y quien paga los datos del móvil?
:::

```{anywidget} ../widgets/pintor.mjs
{"titulo": "Cuatro maneras", "etiqueta": "1 · La misma", "idea": "Son cuatro páginas distintas, compiladas de verdad. Abajo, lo que pesa el programa de cada una, comprimido.", "guion": "marta", "accion": "Marta escribe, y alguien se apunta en Rápidas", "alto": 330, "versiones": [{"nombre": "A mano", "archivo": "24/index.html", "js": 0.4, "codigo": [["club.js", "import { clases } from \"../comun/clases.js\";\nimport { tarjeta } from \"./tarjeta.js\";\n\nconst cajas = clases.map((c) => tarjeta(c, apunta));\ndocument.querySelector(\"#lista\").append(...cajas);\n\nfunction alDia() {\n  document.querySelector(\"#total\").textContent = clases.reduce((a, c) => a + c.libres, 0);\n  clases.forEach((c, i) => {\n    cajas[i].querySelector(\"b\").textContent = c.libres;\n    cajas[i].querySelector(\"button\").disabled = c.libres === 0;\n  });\n}\n\nfunction apunta(clase) {\n  clase.libres = clase.libres - 1;\n  alDia();                                   // las mismas cajas, con lo nuevo\n}\n\nalDia();\n"], ["tarjeta.js", "// Hace una tarjeta con los datos que le dan\nexport function tarjeta(clase, alApuntar) {\n  const caja = document.createElement(\"article\");\n  caja.className = \"clase\";\n  caja.innerHTML = `\n    <h2></h2>\n    <p>Quedan <b></b></p>\n    <label>Tu nombre <input></label>\n    <button>Apuntarme</button>`;\n  caja.querySelector(\"h2\").textContent = clase.nombre;\n  caja.querySelector(\"b\").textContent = clase.libres;\n  caja.querySelector(\"button\").disabled = clase.libres === 0;\n  caja.querySelector(\"button\").addEventListener(\"click\", () => alApuntar(clase, caja));\n  return caja;\n}\n"]]}, {"nombre": "React", "archivo": "26/react/index.html", "js": 66.1, "codigo": [["Club.jsx", "import { useState } from \"react\";\nimport { clases } from \"../../comun/clases.js\";\n\nfunction Clase({ nombre, libres, alApuntar }) {\n  return (\n    <article className=\"clase\">\n      <h2>{nombre}</h2>\n      <p>Quedan <b>{libres}</b></p>\n      <label>Tu nombre <input /></label>\n      <button disabled={libres === 0} onClick={alApuntar}>Apuntarme</button>\n    </article>\n  );\n}\n\nexport default function Club() {\n  const [lista, setLista] = useState(clases);\n  const total = lista.reduce((a, c) => a + c.libres, 0);\n\n  function apunta(nombre) {\n    setLista(lista.map((c) => (c.nombre === nombre ? { ...c, libres: c.libres - 1 } : c)));\n  }\n\n  return (\n    <>\n      <h1>Sillas libres</h1>\n      <p className=\"total\">En el club quedan <b>{total}</b></p>\n      <div className=\"lista\">\n        {lista.map((c) => (\n          <Clase key={c.nombre} nombre={c.nombre} libres={c.libres} alApuntar={() => apunta(c.nombre)} />\n        ))}\n      </div>\n    </>\n  );\n}\n"]]}, {"nombre": "Vue", "archivo": "26/vue/index.html", "js": 24.2, "codigo": [["Club.vue", "<script setup>\nimport { ref, computed } from \"vue\";\nimport { clases } from \"../../comun/clases.js\";\nimport Clase from \"./Clase.vue\";\n\nconst lista = ref(clases);\nconst total = computed(() => lista.value.reduce((a, c) => a + c.libres, 0));\n</script>\n\n<template>\n  <h1>Sillas libres</h1>\n  <p class=\"total\">En el club quedan <b>{{ total }}</b></p>\n  <div class=\"lista\">\n    <Clase v-for=\"c in lista\" :key=\"c.nombre\" :nombre=\"c.nombre\" :libres=\"c.libres\" @apuntar=\"c.libres--\" />\n  </div>\n</template>\n"], ["Clase.vue", "<script setup>\ndefineProps([\"nombre\", \"libres\"]);\ndefineEmits([\"apuntar\"]);\n</script>\n\n<template>\n  <article class=\"clase\">\n    <h2>{{ nombre }}</h2>\n    <p>Quedan <b>{{ libres }}</b></p>\n    <label>Tu nombre <input></label>\n    <button :disabled=\"libres === 0\" @click=\"$emit('apuntar')\">Apuntarme</button>\n  </article>\n</template>\n"]]}, {"nombre": "Svelte", "archivo": "26/svelte/index.html", "js": 14.4, "codigo": [["Club.svelte", "<script>\n  import { clases } from \"../../comun/clases.js\";\n  import Clase from \"./Clase.svelte\";\n\n  let lista = $state(clases);\n  let total = $derived(lista.reduce((a, c) => a + c.libres, 0));\n</script>\n\n<h1>Sillas libres</h1>\n<p class=\"total\">En el club quedan <b>{total}</b></p>\n<div class=\"lista\">\n  {#each lista as c (c.nombre)}\n    <Clase nombre={c.nombre} libres={c.libres} alApuntar={() => c.libres--} />\n  {/each}\n</div>\n"], ["Clase.svelte", "<script>\n  let { nombre, libres, alApuntar } = $props();\n</script>\n\n<article class=\"clase\">\n  <h2>{nombre}</h2>\n  <p>Quedan <b>{libres}</b></p>\n  <label>Tu nombre <input></label>\n  <button disabled={libres === 0} onclick={alApuntar}>Apuntarme</button>\n</article>\n"]]}]}
```

Marta no nota nada. Las tres herramientas tocan **las mismas dos piezas**.

El peso sí cambia. Casi todo es el **motor**, que se baja una vez, tengas una tarjeta o doscientas. Lo tuyo se suma encima.

Abre «Ver su código» en las tres. ¿Cuál entiendes mejor? Apúntatelo, que cuenta.

### 2 · Lo mismo, con otras palabras

| | React | Vue | Svelte |
|---|---|---|---|
| Lo que cambia | `useState(3)` | `ref(3)` | `$state(3)` |
| Lo que se calcula | una cuenta normal | `computed(…)` | `$derived(…)` |
| Repetir | `lista.map(…)` | `v-for` | `{#each}` |
| Quién es quién | `key={…}` | `:key="…"` | `(c.nombre)` |
| Al pulsar | `onClick` | `@click` | `onclick` |

Quien ha entendido una lee las otras en una tarde. Lo difícil era el estado, y ya lo tienes.

### 3 · Si casi todo es para leer

El horario, las normas, quiénes somos. ¿Para qué bajar un motor?

**Astro** pinta los componentes antes de publicar y manda el HTML. Si una parte tiene que responder, esa parte es una **isla**: lleva su motor, y el resto no. El motor puede ser cualquiera de los otros.

:::{tip} Predice
La primera página solo enseña cuántas sillas quedan. ¿Cuántos KB de programa bajará?
:::

```{anywidget} ../widgets/pintor.mjs
{"titulo": "El mar y las islas", "etiqueta": "3 · Astro", "idea": "Tres páginas hechas con Astro. En las dos últimas, la lista es una isla.", "alto": 330, "versiones": [{"nombre": "Solo leer", "archivo": "26/astro/leer.html", "js": 0, "nota": "No hay nada que pulsar, y **no se baja ningún programa**. Es HTML y CSS.", "codigo": [["leer.astro", "---\nimport \"../../../comun/club.css\";\nimport { clases } from \"../../../comun/clases.js\";\nimport Clase from \"../components/Clase.astro\";\nconst total = clases.reduce((a, c) => a + c.libres, 0);\n---\n<!doctype html>\n<html lang=\"es\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <title>Sillas libres · El Peón de Papel</title>\n  </head>\n  <body>\n    <main>\n      <h1>Sillas libres</h1>\n      <p class=\"total\">En el club quedan <b>{total}</b></p>\n      <div class=\"lista\">\n        {clases.map((c) => <Clase nombre={c.nombre} libres={c.libres} />)}\n      </div>\n    </main>\n  </body>\n</html>\n"], ["Clase.astro", "---\nconst { nombre, libres } = Astro.props;\n---\n<article class=\"clase\">\n  <h2>{nombre}</h2>\n  <p>Quedan <b>{libres}</b></p>\n</article>\n"]]}, {"nombre": "Isla de Svelte", "archivo": "26/astro/isla-svelte.html", "js": 17.4, "nota": "La lista **responde**: apúntate en una clase. Solo baja lo que necesita esa isla.", "codigo": [["isla-svelte.astro", "---\nimport \"../../../comun/club.css\";\nimport Club from \"../../../svelte/src/Club.svelte\";\n---\n<!doctype html>\n<html lang=\"es\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <title>Sillas libres · El Peón de Papel</title>\n  </head>\n  <body>\n    <main>\n      <Club client:load />\n    </main>\n  </body>\n</html>\n"]]}, {"nombre": "Isla de React", "archivo": "26/astro/isla-react.html", "js": 69.6, "nota": "La misma lista, con **otro motor**. El resto de la página no cambia.", "codigo": [["isla-react.astro", "---\nimport \"../../../comun/club.css\";\nimport Club from \"../../../react/src/Club.jsx\";\n---\n<!doctype html>\n<html lang=\"es\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <title>Sillas libres · El Peón de Papel</title>\n  </head>\n  <body>\n    <main>\n      <Club client:load />\n    </main>\n  </body>\n</html>\n"]]}]}
```

Ninguno. Los componentes le sirven a quien escribe la página, no a quien la lee.

### 4 · ¿Cuál me conviene?

Por este orden, y para en cuanto una te conteste:

1. **¿Se lee, o se trabaja con ella?** Si se lee, HTML y CSS. Si son muchas páginas con trozos repetidos, Astro.
2. **¿Ya usan una donde vas a trabajar?** Esa. Aunque te guste otra.
3. **¿Buscas trabajo?** Mira qué piden cerca de ti. En [la encuesta de Stack Overflow de 2026](https://survey.stackoverflow.co/2026/technology/data), con 10.281 respuestas, trabajaron con React el 41,5 %; con Vue, el 17,2 %; con Angular, el 16 %; con Svelte, el 7,8 %, y con Astro, el 6,2 %. No dice cuál es mejor: dice cuál vas a encontrar.
4. **¿Te da igual?** La que mejor hayas entendido en el punto 1.

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Qué les dirías?", "etiqueta": "4 · Decidir", "idea": "Cinco encargos. Hay más de una respuesta sensata; se marca la más sencilla.", "casos": [{"texto": "Una panadería: horario, fotos, teléfono y cómo llegar.", "pregunta": "¿Con qué la harías?", "opciones": ["HTML y CSS", "React", "Svelte"], "bien": 0, "porque": "Se lee y ya está. Es una página, y no hay nada que mantener."}, {"texto": "Un manual de 80 páginas, todas con el mismo menú. En una hay una calculadora.", "pregunta": "¿Con qué lo harías?", "opciones": ["React para todo", "Astro, con una isla", "Copiar el menú 80 veces"], "bien": 1, "porque": "El menú se escribe una vez, las 80 llegan en HTML, y solo la calculadora baja programa."}, {"texto": "Entras en un equipo con una aplicación grande hecha en Vue. A ti te gusta Svelte.", "pregunta": "¿Con qué haces tu parte?", "opciones": ["Svelte", "Vue", "Las dos, y ya se verá"], "bien": 1, "porque": "La mantendrá más gente que tú. Dos motores pesan más, y son dos cosas que saber."}, {"texto": "Un programa para montar horarios: se arrastra, se deshace, y varios miran lo mismo.", "pregunta": "¿A mano o con una herramienta?", "opciones": ["A mano", "React, Vue o Svelte"], "bien": 1, "porque": "Hay piezas que aparecen, se van y se mueven todo el rato. Cualquiera de las tres vale."}, {"texto": "Un formulario para apuntarse a una excursión.", "pregunta": "¿Qué le hace falta?", "opciones": ["Un `form`, con sus `label`", "Una isla", "Un motor para el estado"], "bien": 0, "porque": "El navegador ya sabe hacerlo, y avisa de lo que falta. Es el capítulo 4."}]}
```

### 5 · Lo que viene después

Elegir una es adoptarla. Hay que darle de comer:

| En 2026 | React | Vue | Svelte | Astro |
|---|---|---|---|---|
| Versiones publicadas | 20 | 22 | 78 | 114 |
| Versión principal, y desde cuándo | 19 · dic. 2024 | 3 · sept. 2020 | 5 · oct. 2024 | 7 · **jun. 2026** |
| Paquetes que se instalan | 19 | 35 | 36 | 196 |

Las versiones son las de npm, y cuentan también los arreglos de versiones viejas. Muchas no es malo: puede ser que arreglen deprisa. Pero cada una es un «¿actualizo?». Astro ha pasado este año por la 6 y por la 7.

El día de la foto, `npm audit` avisaba de cinco fallos conocidos en piezas que instala Astro para **construir** la web, y de ninguno en las otras tres. Mañana puede ser al revés. [Mirarlo](https://ciberseguridad.antonychanes.com/capitulos/piezas) es parte del trabajo.

Y lo que no caduca es lo de las seis partes anteriores. Debajo de las cuatro hay HTML, CSS, un orden de tabulador y alguien con el móvil al sol.

::::{div}
:class: afondo
### 6 · Señales

Vue y Svelte comparten una idea: cada dato sabe **quién lo está mirando**. Cuando cambia, avisa solo a esos. Se llaman **señales**, y también las usan Solid y Angular.

React hace lo contrario: vuelve a llamar a la función y compara. Dos caminos, y ya has visto que acaban tocando lo mismo.

### 7 · Pintado antes, vivo después

Mira el HTML de la isla de React: las tarjetas **ya están** escritas. Se pintan al construir la web, para que se vean enseguida. Luego llega el motor, recorre lo que hay y le engancha los clics. A eso se le llama **hidratar**.

Entre una cosa y otra hay un rato en que el botón se ve y no contesta. En un móvil lento, se nota. `client:visible` espera a que la isla asome en pantalla; `client:load`, el de aquí, va enseguida.

### 8 · Las que van encima, y las de al lado

- **Next.js**, **Nuxt** y **SvelteKit** son React, Vue y Svelte con todo lo demás: varias páginas, servidor, datos.
- **Angular** trae todo de casa, y se ve sobre todo en empresas grandes.
- **Solid** se escribe como React y funciona con señales.
- **Lit** ayuda a hacer etiquetas propias, como la del [capítulo 24](24-componentes.md).
- **htmx** va por otro lado: el servidor manda trozos de HTML, y casi no hay programa.
::::

## Conexiones

- ¿Cuánto son 66,1 KB? Con una conexión lenta, de 1,6 megabits por segundo: $\dfrac{66{,}1 \cdot 1024 \cdot 8}{1{,}6 \cdot 10^6} \approx 0{,}34$ segundos solo de bajarlo. Falta ejecutarlo, y eso depende del [aparato](21-rapida.md).
- En la encuesta, los porcentajes no suman 100: cada persona podía marcar varias. No son trozos de una tarta, y en una tarta engañarían.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "git", "ruta": "/capitulos/pages", "texto": "Publicar cualquiera de ellas."}, {"libro": "ciberseguridad", "ruta": "/capitulos/piezas", "texto": "Cuántas piezas de otros llevas dentro."}, {"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "Lo mismo, con los tipos puestos."}]}
```

Lo de «depende de adónde vas» vale también para los lenguajes: está en la [comparativa de la colección](https://mirar-y-ver.antonychanes.com).

## La grieta

Ya sabes elegir. Y alguien te dice: ¿para qué la escribes? **Pídesela a una IA.**

La pides. Sale en un minuto, y es más bonita que la tuya. ¿Está bien?

## Ejercicios

1. **Ponle nombre.** «El HTML llega hecho, y solo el buscador lleva programa». ¿Qué es el buscador?

2. **¿Quién pinta?** Une: compara dos planos · lo deja decidido al compilar · manda HTML y ya está. React, Svelte, Astro.

3. **Traduce.** En React: `const [n, setN] = useState(0)`. ¿Cómo se guarda en Vue y en Svelte?

4. **¿Buen motivo?** «Uso esta porque es la más nueva». «Porque es la que sabe el equipo». «Porque pesa menos, y mi página es para leer».

5. **Hazlo.** Escribe en tres líneas qué usarías para tu próxima página, y por qué. Que una de las tres sea lo que **no** vas a necesitar.

::::{div}
:class: afondo
6. **Echa cuentas.** Una web de diez páginas usa React en todas. ¿Se baja diez veces el motor?

7. **¿Qué está pasando?** Entras, pulsas «Apuntarme» y no pasa nada. Al segundo intento, sí. ¿Qué puede ser?
::::

## Solucionario

1. Una isla.

2. React compara, Svelte lo decide al compilar y Astro manda HTML.

3. `const n = ref(0)` y `let n = $state(0)`.

4. El segundo, sí. El primero, no: nueva no quiere decir que te sirva. El tercero se queda a medias: si es para leer, quizá no haga falta ninguna.

5. Por ejemplo: «HTML y CSS, porque son cuatro páginas para leer. El menú, copiado, que solo son cuatro. No necesito guardar ningún estado».

::::{div}
:class: afondo
6. No, si está bien publicada: el navegador guarda el archivo y lo reutiliza en las demás.

7. Que el HTML ya se ve y el motor no ha llegado: falta hidratar. También puede ser un fallo, así que mira si pasa siempre o solo con mala conexión.
::::
