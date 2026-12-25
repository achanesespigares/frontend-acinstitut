---
title: "React, con lo que ya sabes"
subtitle: ¿Quién pinta ahora?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo caduca
Comprobado el **25 de diciembre de 2026**, con React 19.3.1 y Vite 8.4.6, y con la documentación oficial, [react.dev](https://react.dev/learn). Se revisa cada mes.
:::

## Punto de partida

Reforma en un piso. La dueña trae un plano nuevo. No dice «tira esto y mueve aquello»: dice **cómo tiene que quedar**.

El encargado pone el plano nuevo sobre el viejo. Son iguales, salvo un tabique. Tiran ese, y nadie toca la cocina.

## La pregunta

Se apunta alguien, y hay que cambiar dos números. Hasta ahora los buscabas tú.

¿Y si solo dijeras cómo tiene que quedar la página?

## La idea

Eso es **React**: un encargado. Tú le das el plano entero, cada vez, y él compara.

| A mano | Con React |
|---|---|
| «Cuando se apunten, cambia este número y aquel» | «Con estas sillas, la página es **así**» |
| Tú buscas qué tocar | Él compara con lo de antes |
| Se te puede olvidar uno | Toca **solo lo distinto** |

Es una librería: un programa de otros, que se descarga con tu página. No es un lenguaje, ni sustituye al HTML ni al CSS.

## Construcción

### 1 · Los dos planos

:::{tip} Predice
Marta vuelve a escribir, y alguien se apunta en Rápidas. Con React, ¿cuántas piezas se tocarán?
:::

```{anywidget} ../widgets/pintor.mjs
{"titulo": "¿Quién pinta?", "etiqueta": "1 · Comparar", "idea": "Las dos primeras ya las conoces. La tercera es React de verdad.", "guion": "marta", "accion": "Marta escribe, y alguien se apunta en Rápidas", "alto": 330, "versiones": [{"nombre": "Todo otra vez", "archivo": "24/todo.html"}, {"nombre": "Poner al día", "archivo": "24/index.html"}, {"nombre": "React", "archivo": "25/react.html"}]}
```

Dos: el número de Rápidas y el total. A mano se ponían al día cuatro, por si acaso.

Y nadie ha escrito cuáles son esas dos.

### 2 · Se lee casi entero

Esta es la tarjeta. Es una función que devuelve la tarjeta, como la del [capítulo 24](24-componentes.md):

```jsx
function Clase({ nombre, libres, alApuntar }) {
  return (
    <article className="clase">
      <h2>{nombre}</h2>
      <p>Quedan <b>{libres}</b></p>
      <label>Tu nombre <input /></label>
      <button disabled={libres === 0} onClick={alApuntar}>Apuntarme</button>
    </article>
  );
}
```

Parece HTML dentro del programa. Se llama **JSX**, y tiene cuatro cosas suyas:

| Pone | Es |
|---|---|
| `{libres}` | Aquí va este dato |
| `className` | La `class` de siempre, con otro nombre |
| `onClick={alApuntar}` | Cuando lo pulsen, haz esto |
| `<input />` | Lo que no lleva nada dentro se cierra así |

El navegador no entiende JSX. Una herramienta lo convierte antes en JavaScript normal: por eso en esta parte ya se instala algo.

### 3 · El estado, otra vez

:::{tip} Predice
En «Con `let`», el programa resta uno a una variable normal. ¿Bajará el número de la página?
:::

```{anywidget} ../widgets/pintor.mjs
{"titulo": "La variable que nadie mira", "etiqueta": "3 · El estado", "idea": "La misma tarjeta, con dos maneras de guardar cuántas quedan.", "guion": "let", "accion": "Apuntar a alguien", "alto": 170, "versiones": [{"nombre": "Con let", "archivo": "25/let.html", "codigo": [["La tarjeta", "import { createRoot } from \"react-dom/client\";\n\nfunction Clase() {\n  let libres = 3;\n\n  function apunta() {\n    libres = libres - 1;\n    console.log(\"La variable vale\", libres);\n  }\n\n  return (\n    <article className=\"clase\">\n      <h2>Finales</h2>\n      <p>Quedan <b>{libres}</b></p>\n      <button onClick={apunta}>Apuntarme</button>\n    </article>\n  );\n}\n\ncreateRoot(document.querySelector(\"#club\")).render(<Clase />);\n"]]}, {"nombre": "Con useState", "archivo": "25/estado.html", "codigo": [["La tarjeta", "import { createRoot } from \"react-dom/client\";\nimport { useState } from \"react\";\n\nfunction Clase() {\n  const [libres, setLibres] = useState(3);\n\n  function apunta() {\n    setLibres(libres - 1);\n  }\n\n  return (\n    <article className=\"clase\">\n      <h2>Finales</h2>\n      <p>Quedan <b>{libres}</b></p>\n      <button onClick={apunta} disabled={libres === 0}>Apuntarme</button>\n    </article>\n  );\n}\n\ncreateRoot(document.querySelector(\"#club\")).render(<Clase />);\n"]]}]}
```

La variable baja, y la página no se entera. Nadie ha avisado al encargado de que hay plano nuevo.

```jsx
const [libres, setLibres] = useState(3);
```

`useState` te da dos cosas: el valor, y la función que lo cambia **y avisa**. Con `setLibres(2)`, React vuelve a llamar a tu función, compara y toca lo distinto.

Es lo del [capítulo 14](14-estado.md): primero cambia lo que se sabe, y la página sale de ahí.

### 4 · Una sola verdad

La página completa. Busca dónde se guardan las sillas:

```{literalinclude} ../proyectos/react/src/Club.jsx
:language: jsx
```

- El estado está **una vez**, en `Club`, que es quien manda sobre las tres tarjetas.
- El total no se guarda: **se calcula**. No puede no cuadrar.
- Los datos bajan a cada `Clase`. Cuando pulsan, la tarjeta no cambia nada: **avisa** hacia arriba con `alApuntar`.
- La lista no se modifica: se hace **una nueva** con `map`. Así React ve que es otra.

### 5 · El nombre de cada uno

En esa página hay un `key={c.nombre}`. Parece que sobra.

:::{tip} Predice
Escribes una nota en Finales. Se añade Iniciación, **por delante**. ¿Al lado de quién quedará tu nota?
:::

```{anywidget} ../widgets/pintor.mjs
{"titulo": "La nota que cambia de dueño", "etiqueta": "5 · La clave", "idea": "Las dos listas se ven iguales. Solo cambia la `key`.", "guion": "clave", "accion": "Escribir una nota y añadir Iniciación", "alto": 250, "versiones": [{"nombre": "La key es su puesto", "archivo": "25/indice.html", "codigo": [["La lista", "import { createRoot } from \"react-dom/client\";\nimport { useState } from \"react\";\n\nfunction Lista() {\n  const [clases, setClases] = useState([\"Finales\", \"Rápidas\"]);\n\n  return (\n    <>\n      <button onClick={() => setClases([\"Iniciación\", ...clases])} disabled={clases.length > 2}>Añadir Iniciación</button>\n      <ul>\n        {clases.map((c, i) => (\n          <li key={i}>\n            <label>{c}: notas <input /></label>\n          </li>\n        ))}\n      </ul>\n    </>\n  );\n}\n\ncreateRoot(document.querySelector(\"#club\")).render(<Lista />);\n"]]}, {"nombre": "La key es su nombre", "archivo": "25/nombre.html", "codigo": [["La lista", "import { createRoot } from \"react-dom/client\";\nimport { useState } from \"react\";\n\nfunction Lista() {\n  const [clases, setClases] = useState([\"Finales\", \"Rápidas\"]);\n\n  return (\n    <>\n      <button onClick={() => setClases([\"Iniciación\", ...clases])} disabled={clases.length > 2}>Añadir Iniciación</button>\n      <ul>\n        {clases.map((c) => (\n          <li key={c}>\n            <label>{c}: notas <input /></label>\n          </li>\n        ))}\n      </ul>\n    </>\n  );\n}\n\ncreateRoot(document.querySelector(\"#club\")).render(<Lista />);\n"]]}]}
```

Con el puesto, React cree que el primero sigue siendo el primero, y solo le cambia el rótulo. Tu nota se queda en el hueco… de otra clase.

La **key** dice quién es cada uno. Que sea algo suyo y que no cambie: un nombre, un número de socio. Nunca su puesto, si la lista se mueve.

### 6 · Tenerlo en tu ordenador

Hace falta [Node](https://nodejs.org), y una terminal. Después:

```
npm create vite@latest club -- --template react
cd club
npm install
npm run dev
```

Te dará una dirección que empieza por `http://localhost`. Ábrela, cambia `src/App.jsx` y guarda: la página cambia sola.

| Orden | Hace |
|---|---|
| `npm run dev` | La página, mientras la escribes |
| `npm run build` | Lo que se publica, en la carpeta `dist` |

Esas órdenes instalan 24 paquetes, unos 70 MB **en tu disco**. Quien entra en la página de las sillas baja 66,1 KB de programa. Hecha a mano eran 0,4.

Para una página nueva y grande, [React recomienda](https://react.dev/learn/creating-a-react-app) empezar con algo más completo encima, como Next.js. Para aprender, con esto basta. Y para poner [un trozo](https://react.dev/learn/add-react-to-an-existing-project) en una página que ya tienes, también: se le dice en qué etiqueta va, y el resto ni se entera.

:::{important} Lo que React no hace
El contraste, los `label`, el foco, los tamaños: todo eso sigue siendo cosa tuya. React pinta bien lo que le digas, también si está mal.
:::

::::{div}
:class: afondo
### 7 · Hablar con lo de fuera

El título de la pestaña, un reloj, un mapa de otra librería: eso no lo pinta React. Para ponerlo de acuerdo con el estado está `useEffect`:

```jsx
useEffect(() => {
  document.title = `Quedan ${total} sillas`;
}, [total]);
```

Se ejecuta después de pintar, y solo si `total` ha cambiado. Es la pieza de la que más se abusa. Si algo se puede **calcular**, calcúlalo, como el total. Si pasa porque alguien ha pulsado, va en ese clic.

### 8 · Repetir menos

Cuando cambia el estado, React vuelve a llamar a la función y a las que cuelgan de ella. Casi siempre es tan rápido que da igual.

Para cuando no lo es, desde octubre de 2025 hay un compilador oficial, **React Compiler**, que guarda lo que no hace falta repetir. Antes se hacía a mano, con `useMemo` y compañía, y lo verás en muchos programas.

### 9 · React en el servidor, y un aviso

React también puede ejecutarse en el servidor. El 3 de diciembre de 2025 se publicó ahí [un fallo de los más graves](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components), con un 10 sobre 10: desde fuera, y sin contraseña, se podían ejecutar órdenes en él. El arreglo salió el mismo día.

A una página como la de este capítulo no le afectaba, porque no lleva servidor. La lección es para todos: una librería es una pieza de otros, y [hay que tenerla al día](https://ciberseguridad.antonychanes.com/capitulos/piezas).
::::

## Conexiones

- La página es una función del estado: $\text{página} = f(\text{estado})$. Con el mismo estado sale la misma página, vengas de donde vengas.
- Comparar dos árboles de $n$ piezas buscando el mínimo de cambios cuesta del orden de $n^3$ pasos. Con mil piezas, mil millones. React [hace trampa](https://legacy.reactjs.org/docs/reconciliation.html): supone que lo que tiene la misma `key` es lo mismo, y se queda en $n$. Mil. Por eso la `key` importa tanto.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/objetos", "texto": "Decir qué datos pide cada componente."}, {"libro": "git", "ruta": "/capitulos/pages", "texto": "Publicar la carpeta que sale de `npm run build`."}, {"libro": "ciberseguridad", "ruta": "/capitulos/piezas", "texto": "Lo que viene dentro de cada `npm install`."}]}
```

## La grieta

Te gusta. Buscas un vídeo para seguir, y dice que React ya está pasado, que ahora es Svelte.

En el siguiente, que Vue. En el otro, que ninguno: Astro. ¿Quién tiene razón?

## Ejercicios

1. **¿Estado o cuenta?** Una lista de la compra. ¿Qué guardas y qué calculas? Los productos, cuántos hay, cuáles están marcados, si ya está todo.

2. **Tradúcelo.** Pasa a JSX: `<label class="campo">Correo <input type="email"></label>`.

3. **¿Qué falla?** Una lista de tareas usa su puesto como `key`. Borras la primera, y la casilla marcada aparece en otra. ¿Por qué?

4. **¿Hace falta?** Una página con el horario, el teléfono y un mapa. ¿Usarías React?

5. **Hazlo.** Monta el proyecto del punto 6, copia `Club.jsx` y añade un botón «Me borro», que devuelva una silla.

::::{div}
:class: afondo
6. **¿Efecto o no?** Quieres enseñar «Quedan pocas» si el total baja de 3. ¿`useEffect`?

7. **Dos veces seguidas.** Con `libres` a 3, un botón hace `setLibres(libres - 1)` dos veces. Queda en 2, y no en 1. ¿Por qué?
::::

## Solucionario

1. Guardas los productos, y en cada uno, si está marcado. Cuántos hay y si está todo se calculan.

2. `<label className="campo">Correo <input type="email" /></label>`.

3. La segunda ha pasado a ser la primera, y hereda su puesto, con su casilla. Con una `key` propia, cada una se queda con la suya.

4. No. Se lee y ya está: HTML y CSS.

5. En `Clase`, otro botón con `onClick={alBorrar}`. En `Club`, una función como `apunta` que sume 1. Que no pase de las que había al empezar.

::::{div}
:class: afondo
6. No. Se calcula al pintar: `{total < 3 && <p>Quedan pocas</p>}`.

7. `libres` vale 3 en toda esa vuelta, así que las dos piden «pon 2». Si el valor nuevo sale del anterior, se dice así: `setLibres((x) => x - 1)`.
::::
