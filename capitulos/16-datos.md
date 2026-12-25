---
title: "Traer datos"
subtitle: ¿Qué enseño mientras llegan?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Pides un café en una barra llena. El camarero te mira y se va, sin decir nada.

¿Te ha oído? Esperas un poco. Lo pides otra vez, más alto. Ahora vienen **dos** cafés.

Con un «¡marchando!» habría bastado.

## La pregunta

La página pide los horarios al servidor. Pueden tardar, venir vacíos o no venir.

¿Qué ve, en cada momento, quien está mirando?

## La idea

Pedir algo tiene **cuatro** finales a la vista, y no uno:

| Estado | Qué dices |
|---|---|
| Pidiendo | «Buscando las clases…» |
| Hay datos | Las clases |
| No hay nada | «Esta semana no hay clases» |
| Ha fallado | «No hemos podido traerlas», y un botón para repetir |

Casi todos los programas empiezan por el segundo y se olvidan de los otros tres. En tu ordenador, con todo funcionando, no se nota.

## Construcción

### 1 · El silencio

Este servidor es de mentira: tarda lo que tú digas y contesta lo que tú elijas. El programa que pide, en cambio, es de verdad.

:::{tip} Predice
Con el primer programa, elige «El servidor falla». ¿Qué pondrá en la página?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Ver las clases", "etiqueta": "1 · Los cuatro", "idea": "Prueba las cuatro respuestas con el primer programa. Después, con el segundo.", "ancho": true, "liso": true, "marco": 150, "lee": "trae", "js": "{modo}", "antes": "const TARDA = {tarda}, RESP = \"{resp}\", CLASES = [{ \"dia\": \"Lunes\", \"que\": \"iniciación\" }, { \"dia\": \"Miércoles\", \"que\": \"finales de torre\" }];\nwindow.fetch = (u, o = {}) => new Promise((ok, mal) => { const t = setTimeout(() => RESP === \"red\" ? mal(new TypeError(\"sin red\")) : ok(new Response(RESP === \"500\" ? \"<h1>Error</h1>\" : JSON.stringify(RESP === \"vacia\" ? [] : CLASES), { status: RESP === \"500\" ? 500 : 200 })), TARDA); if (o.signal) o.signal.addEventListener(\"abort\", () => { clearTimeout(t); mal(o.signal.reason); }); });\nconst zona = document.querySelector(\"#zona\"); function muestra(l) { zona.replaceChildren(...l.map(c => Object.assign(document.createElement(\"p\"), { textContent: c.dia + \": \" + c.que }))); }\nfunction pinta() { if (estado.que === \"datos\") return muestra(estado.clases); const p = document.createElement(\"p\"); p.textContent = { pidiendo: \"Buscando las clases…\", vacio: \"Esta semana no hay clases.\", fallo: \"No hemos podido traer las clases.\" }[estado.que]; zona.replaceChildren(p); if (estado.que === \"fallo\") { const b = document.createElement(\"button\"); b.textContent = \"Probar otra vez\"; b.onclick = pide; zona.append(b); } }\ndocument.querySelector(\"#ver\").addEventListener(\"click\", () => pide().catch(() => {}));", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}#zona{min-height:60px}#zona p{margin:8px 0 6px}", "html": "<button id=\"ver\">Ver las clases</button><div id=\"zona\" role=\"status\"></div>", "mandos": [{"nombre": "modo", "opciones": [["async function pide() {\n  const r = await fetch(\"clases.json\");\n  const clases = await r.json();\n  muestra(clases);\n}", "Solo si sale bien"], ["let estado;\n\nasync function pide() {\n  estado = { que: \"pidiendo\" };\n  pinta();\n  try {\n    const r = await fetch(\"clases.json\", { signal: AbortSignal.timeout(3000) });\n    if (!r.ok) throw new Error(r.status);\n    const clases = await r.json();\n    estado = clases.length ? { que: \"datos\", clases } : { que: \"vacio\" };\n  } catch {\n    estado = { que: \"fallo\" };\n  }\n  pinta();\n}", "Los cuatro estados"]], "valor": "async function pide() {\n  const r = await fetch(\"clases.json\");\n  const clases = await r.json();\n  muestra(clases);\n}"}, {"nombre": "resp", "opciones": [["bien", "Llegan"], ["vacia", "No hay clases"], ["500", "El servidor falla"], ["red", "Sin conexión"]], "valor": "bien"}, {"nombre": "tarda", "texto": "Tarda", "min": 0, "max": 4000, "valor": 1500, "paso": 250, "unidad": " ms"}]}
```

**Nada.** Y tampoco si no hay clases, ni mientras espera. Tres situaciones distintas, y la misma página en blanco.

El segundo programa tiene **una** variable, `estado`, que dice en cuál de los cuatro está. No tres variables sueltas, como `cargando`, `error` y `datos`: con tres se puede estar cargando y con error a la vez, y eso no quiere decir nada.

Fíjate también en estas dos líneas:

- `if (!r.ok) throw …`. Si el servidor contesta «he fallado», para `fetch` **no es un fallo**: le han contestado. Hay que mirarlo.
- `AbortSignal.timeout(3000)`. A los tres segundos, se deja de esperar. Sin eso puede esperar minutos. Súbelo a 4000 y lo verás.

### 2 · La respuesta que llega tarde

Pides el lunes. Cambias de idea y pides el martes, que contesta antes.

:::{tip} Predice
Dentro de dos segundos llega, por fin, lo del lunes. ¿Qué verás en la lista?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Dos peticiones a la vez", "etiqueta": "2 · La carrera", "idea": "Pulsa **Lunes** y, sin esperar, **Martes**. No toques nada más durante tres segundos.", "ancho": true, "liso": true, "marco": 150, "lee": "carrera", "js": "{modo}", "antes": "const DATOS = { lunes: [\"Lunes · iniciación\", \"Lunes · rápidas\"], martes: [\"Martes · aperturas\"] }, TARDA = { lunes: 2000, martes: 250 };\nwindow.fetch = (u, o = {}) => new Promise((ok, mal) => { const d = u.replace(\".json\", \"\"), t = setTimeout(() => ok(new Response(JSON.stringify(DATOS[d]))), TARDA[d]); if (o.signal) o.signal.addEventListener(\"abort\", () => { clearTimeout(t); mal(o.signal.reason); }); });\nvar marcado = \"\", clases = []; const lista = document.querySelector(\"ul\"), botones = document.querySelectorAll(\"button\");\nfunction pinta() { botones.forEach(b => b.setAttribute(\"aria-pressed\", b.value === marcado)); lista.replaceChildren(...clases.map(c => Object.assign(document.createElement(\"li\"), { textContent: c }))); }\nbotones.forEach(b => b.addEventListener(\"click\", () => elige(b.value)));", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}", "html": "<button value=\"lunes\">Lunes</button> <button value=\"martes\">Martes</button><ul></ul>", "mandos": [{"nombre": "modo", "opciones": [["async function elige(dia) {\n  marcado = dia;\n  pinta();\n  const r = await fetch(dia + \".json\");\n  clases = await r.json();\n  pinta();\n}", "Sin cancelar"], ["let pedido;\n\nasync function elige(dia) {\n  pedido?.abort();                    // deja el anterior\n  pedido = new AbortController();\n  marcado = dia;\n  pinta();\n  try {\n    const r = await fetch(dia + \".json\", { signal: pedido.signal });\n    clases = await r.json();\n    pinta();\n  } catch (e) {\n    if (e.name !== \"AbortError\") throw e;\n  }\n}", "Cancelando el anterior"]], "valor": "async function elige(dia) {\n  marcado = dia;\n  pinta();\n  const r = await fetch(dia + \".json\");\n  clases = await r.json();\n  pinta();\n}"}]}
```

El botón dice martes y la lista dice lunes. Las respuestas **no llegan en el orden en que las pides**. Es de los fallos más difíciles de cazar, porque casi siempre va bien.

Con `AbortController` cancelas la petición anterior al hacer una nueva. Es lo que necesita cualquier buscador que va enseñando resultados mientras escribes.

### 3 · Decir algo, pero bien

- **Si suele tardar muy poco, no corras a avisar.** Un «Cargando…» que aparece y desaparece molesta más que nada.
- **Guarda el sitio.** Si sabes que van a llegar cinco tarjetas, deja el hueco. Si no, al llegar empujan lo que alguien estaba leyendo.
- **No borres lo que ya había.** Al actualizar, deja las clases de antes con un aviso, en vez de vaciar la lista.
- **Di qué se puede hacer.** «Error 500» no ayuda a nadie. «No hemos podido traerlas» y un botón, sí.
- **Que también se oiga.** En una zona con `role="status"`, el lector de pantalla lee lo que va cambiando. Más en el capítulo 20.

La página del club, trayendo sus clases:

```{literalinclude} ../paginas/16-club.html
:language: html
```

[Ábrela aquí](https://frontend.antonychanes.com/paginas/16-club.html). Si la copias y la abres con doble clic, verás el **cuarto** estado: un archivo suelto no puede pedir otros. Con `python3 -m http.server` en esa carpeta, funciona.

::::{div}
:class: afondo
### 4 · Pintar antes de saber

Pulsas «Me gusta» y el corazón se llena al instante. El servidor todavía no ha dicho nada: la página **ha apostado** a que irá bien.

```javascript
async function meGusta() {
  const antes = votos;
  votos = votos + 1;          // se pinta ya
  pinta();
  try {
    const r = await fetch("/votos", { method: "POST" });
    if (!r.ok) throw new Error(r.status);
  } catch {
    votos = antes;            // no ha podido ser: se deshace
    pinta();
    avisa("No se ha guardado");
  }
}
```

Va bien para lo que casi nunca falla y se deshace fácil. Para apuntarse a un torneo con ocho plazas, no: ahí quien manda es el servidor, y decir «apuntado» sin saberlo es mentir.

### 5 · Cuatro detalles

- **Lo que llega es de fuera.** Puede venir incompleto o con otra forma. Se revisa en la puerta, como cuenta el libro de [TypeScript](https://typescript.antonychanes.com/capitulos/frontera).
- **No todo se deja pedir.** Un servidor puede contestar y el navegador no enseñártelo, si es de otra web y no te ha dado permiso. Está en el de [Ciberseguridad](https://ciberseguridad.antonychanes.com/capitulos/permisos).
- **Repetir no siempre es inocente.** Pedir otra vez la lista no hace daño. Enviar otra vez «apúntame» puede apuntarte dos veces.
- **A veces no hace falta pedir nada.** Si los horarios cambian una vez por semana, puedes hacer la página de nuevo una vez por semana. Llega ya con todo escrito, y sin esperas.
::::

## Conexiones

- Tres variables de sí o no dan $2^3 = 8$ situaciones. Tú quieres 4. Las otras cuatro son fallos esperando su turno.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/esperar", "texto": "Qué es una promesa, y cómo pedir varias cosas a la vez."}, {"libro": "typescript", "ruta": "/capitulos/etiqueta", "texto": "El mismo estado de cuatro caras, con quien te avisa si olvidas una."}, {"libro": "sql", "ruta": "/capitulos/transacciones", "texto": "Todo o nada, al otro lado."}]}
```

## La grieta

Llegan las clases nuevas, y la lista **pega un salto**. Una ha desaparecido, otra ha cambiado de sitio.

¿Cuál? Quien miraba tiene que leerla otra vez, de arriba abajo.

## Ejercicios

1. **Ponles nombre.** Un buscador de libros: escribe los cuatro mensajes, uno por estado.

2. **¿Por qué no salta?** `try { const r = await fetch("/clases"); … } catch { avisa("Ha fallado"); }`. El servidor contesta 404 y el aviso no sale. ¿Por qué?

3. **Doble café.** Alguien pulsa «Apuntarme» tres veces porque no pasa nada. ¿Qué haces en la página? ¿Basta con eso?

4. **Situaciones imposibles.** Con `cargando`, `error` y `datos` sueltas, da dos combinaciones que no tengan sentido.

5. **Hazlo.** Abre `16-club.html` en la web y, en el inspector, busca la pestaña de red. Pon la conexión lenta y recarga. Después, «sin conexión». ¿Qué estados has visto?

::::{div}
:class: afondo
6. **¿Apuestas?** Marcar una tarea como hecha. Pagar. Guardar un borrador. ¿En cuáles pintarías antes de saber?
::::

## Solucionario

1. Por ejemplo: «Buscando…», los libros, «No hay ningún libro con ese título» y «El buscador no contesta. Prueba otra vez».

2. Porque `fetch` ha tenido respuesta, y un 404 lo es. Falta `if (!r.ok) throw new Error(r.status)`.

3. Dices «Apuntándote…» y dejas el botón sin efecto mientras tanto. No basta: el servidor tiene que saber que es la misma petición y no apuntarla dos veces.

4. Cargando y con error. Con error y con datos. O ninguna de las tres: ni carga, ni falla, ni hay nada.

5. Buscando, datos y fallo. El vacío no sale, porque ese archivo tiene clases.

::::{div}
:class: afondo
6. En la tarea y en el borrador, sí: casi nunca fallan y se arregla fácil. En el borrador, además, conviene decir «Guardado» solo cuando lo esté. Pagar, nunca.
::::
