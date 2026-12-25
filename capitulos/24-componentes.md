---
title: "Por qué existen los componentes"
subtitle: ¿Cuándo se queda corto hacerlo a mano?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo caduca
Comprobado el **25 de diciembre de 2026**. Lo de este capítulo va en el navegador, sin instalar nada, y es lo que menos cambia de esta parte. Se revisa cada mes.
:::

## Punto de partida

En la biblioteca escriben a mano, en cada libro, «Devolver antes del…». Un día compran un **sello** de goma.

El texto está una sola vez, en la goma. Lo único que se mueve es la fecha. Y si hay que cambiar la frase, se cambia la goma.

## La pregunta

El recuadro de «Sillas libres» estaba copiado en tres sitios. Lo cambiaste en dos.

¿Cómo se escribe una vez y sale en tres? ¿Y cuándo deja de bastar con eso?

## La idea

Un **componente** es un sello:

| En el sello | En la página |
|---|---|
| La goma, una sola vez | Lo que se pinta |
| La fecha, que se mueve | Los **datos** que le das |
| Estamparlo donde haga falta | Llamarlo por su **nombre** |

No hace falta ninguna herramienta para tener componentes. Vas a hacer dos.

## Construcción

### 1 · Tres copias

:::{tip} Predice
El club ya no quiere «Libres: 3». Quiere «Quedan 3 sillas». Cambia un sitio, luego dos. ¿Qué te avisa de que falta uno?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Tres copias", "etiqueta": "1 · A mano", "idea": "El mismo recuadro, copiado en tres páginas.", "ancho": true, "mudo": true, "liso": true, "marco": 146, "lee": "copias", "js": "[...document.querySelectorAll(\".sillas\")].forEach((x, i) => { if (i < {sitios}) x.textContent = \"Quedan 3 sillas\"; });", "base": "body{background:#fff}.hoja{padding:12px}h4{margin:0 0 4px;font:600 13px Arimo,Arial,sans-serif;color:#555}.sitio{border:1px solid #ccc;border-radius:8px;padding:8px 10px}.sitios{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sillas{margin:0;font-weight:700;color:#7A1F36}", "html": "<div class=\"sitios\"><div class=\"sitio\" id=\"portada\"><h4>Portada</h4><p class=\"sillas\">Libres: 3</p></div><div class=\"sitio\" id=\"horario\"><h4>Horario</h4><p class=\"sillas\">Libres: 3</p></div><div class=\"sitio\" id=\"tablero\"><h4>Tablero</h4><p class=\"sillas\">Libres: 3</p></div></div>", "mandos": [{"nombre": "sitios", "texto": "Sitios que has cambiado", "min": 0, "max": 3, "valor": 0}]}
```

Nada. La página no sabe que los tres eran el mismo.

### 2 · Una función

La goma del sello puede ser una función. Le das los datos, y te devuelve el recuadro hecho.

:::{tip} Predice
Cambia la frase. ¿Cuántas líneas del programa se tocan?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Un sello", "etiqueta": "2 · Una función", "idea": "La frase está escrita una vez, en el programa de abajo.", "ancho": true, "marco": 146, "lee": "copias", "js": "function sillas(clase, libres) {\n  const caja = document.createElement(\"p\");\n  caja.className = \"sillas\";\n  caja.textContent = {frase};\n  return caja;\n}\n\nportada.append(sillas(\"Finales\", 3));\nhorario.append(sillas(\"Finales\", 3));\ntablero.append(sillas(\"Finales\", 3));", "antes": "const [portada, horario, tablero] = [\"#portada\", \"#horario\", \"#tablero\"].map((x) => document.querySelector(x));", "base": "body{background:#fff}.hoja{padding:12px}h4{margin:0 0 4px;font:600 13px Arimo,Arial,sans-serif;color:#555}.sitio{border:1px solid #ccc;border-radius:8px;padding:8px 10px}.sitios{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sillas{margin:0;font-weight:700;color:#7A1F36}", "html": "<div class=\"sitios\"><div class=\"sitio\" id=\"portada\"><h4>Portada</h4></div><div class=\"sitio\" id=\"horario\"><h4>Horario</h4></div><div class=\"sitio\" id=\"tablero\"><h4>Tablero</h4></div></div>", "mandos": [{"nombre": "frase", "opciones": [["`Libres: ${libres}`", "Libres: 3"], ["`Quedan ${libres} sillas`", "Quedan 3 sillas"], ["`${clase}: ${libres}`", "Finales: 3"]], "valor": "`Libres: ${libres}`"}]}
```

Una. El texto se pone con `textContent`, y no pegándolo en el HTML: si alguien escribe una etiqueta en su nombre, [no se ejecuta](https://ciberseguridad.antonychanes.com/capitulos/inyeccion).

### 3 · Una etiqueta tuya

También puedes inventarte una **etiqueta**, y usarla en el HTML como cualquier otra. Su nombre lleva siempre un guion: así no choca con las que vengan.

:::{tip} Predice
Baja las sillas hasta 0. ¿Qué pondrá?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Una etiqueta que no existía", "etiqueta": "3 · Una etiqueta", "idea": "En la página solo pone `<sillas-libres clase=\"Finales\" quedan=\"…\">`, sin nada dentro.", "ancho": true, "liso": true, "marco": 84, "lee": "propia", "js": "class SillasLibres extends HTMLElement {\n  connectedCallback() {\n    const quedan = Number(this.getAttribute(\"quedan\"));\n    const nombre = document.createElement(\"b\");\n    const texto = document.createElement(\"span\");\n    nombre.textContent = this.getAttribute(\"clase\");\n    texto.textContent = quedan > 0 ? ` · quedan ${quedan}` : \" · completa\";\n    this.replaceChildren(nombre, texto);\n  }\n}\n\ncustomElements.define(\"sillas-libres\", SillasLibres);", "base": "body{background:#fff}.hoja{padding:14px}sillas-libres{display:block;padding:8px 12px;border:1px solid #ccc;border-radius:8px}", "html": "<sillas-libres clase=\"Finales\" quedan=\"{n}\"></sillas-libres>", "mandos": [{"nombre": "n", "texto": "Quedan", "min": 0, "max": 5, "valor": 3}]}
```

Va en todos los navegadores desde enero de 2020. ¿Cuál de las dos? La función, si el recuadro lo pone tu programa. La etiqueta, si lo escribe alguien en el HTML.

### 4 · Y cuando algo cambia

Hasta aquí, estampar. Pero la gente se apunta, y los números se mueven.

Esta página está hecha a mano de tres maneras. Se ven iguales.

:::{tip} Predice
Marta está escribiendo su nombre en Finales. En ese momento, alguien se apunta en Rápidas. ¿Qué pasa con «Marta» en cada una?
:::

```{anywidget} ../widgets/pintor.mjs
{"titulo": "Marta está escribiendo", "etiqueta": "4 · Los cambios", "idea": "Lo verde es lo que el programa ha tocado. Puedes pulsar el botón o hacerlo tú.", "guion": "marta", "accion": "Marta escribe, y alguien se apunta en Rápidas", "alto": 330, "versiones": [{"nombre": "Todo otra vez", "archivo": "24/todo.html", "codigo": [["El programa", "import { clases } from \"../comun/clases.js\";\nimport { tarjeta } from \"./tarjeta.js\";\n\nfunction pinta() {\n  document.querySelector(\"#total\").textContent = clases.reduce((a, c) => a + c.libres, 0);\n  document.querySelector(\"#lista\").replaceChildren(...clases.map((c) => tarjeta(c, apunta)));\n}\n\nfunction apunta(clase) {\n  clase.libres = clase.libres - 1;\n  pinta();                                   // todo otra vez\n}\n\npinta();\n"]]}, {"nombre": "Solo ese número", "archivo": "24/justo.html", "codigo": [["El programa", "import { clases } from \"../comun/clases.js\";\nimport { tarjeta } from \"./tarjeta.js\";\n\ndocument.querySelector(\"#total\").textContent = clases.reduce((a, c) => a + c.libres, 0);\ndocument.querySelector(\"#lista\").append(...clases.map((c) => tarjeta(c, apunta)));\n\nfunction apunta(clase, caja) {\n  clase.libres = clase.libres - 1;\n  caja.querySelector(\"b\").textContent = clase.libres;   // solo ese número\n  caja.querySelector(\"button\").disabled = clase.libres === 0;\n}\n"]]}, {"nombre": "Poner al día", "archivo": "24/index.html", "codigo": [["El programa", "import { clases } from \"../comun/clases.js\";\nimport { tarjeta } from \"./tarjeta.js\";\n\nconst cajas = clases.map((c) => tarjeta(c, apunta));\ndocument.querySelector(\"#lista\").append(...cajas);\n\nfunction alDia() {\n  document.querySelector(\"#total\").textContent = clases.reduce((a, c) => a + c.libres, 0);\n  clases.forEach((c, i) => {\n    cajas[i].querySelector(\"b\").textContent = c.libres;\n    cajas[i].querySelector(\"button\").disabled = c.libres === 0;\n  });\n}\n\nfunction apunta(clase) {\n  clase.libres = clase.libres - 1;\n  alDia();                                   // las mismas cajas, con lo nuevo\n}\n\nalDia();\n"]]}]}
```

| Manera | Qué tiene |
|---|---|
| Todo otra vez | La más fácil. Pero **borra lo que estabas haciendo** |
| Solo ese número | Va rápida. Y se ha **olvidado del total** de arriba |
| Poner al día | Va bien. Las cajas son las mismas, y se repasa lo que puede cambiar |

La tercera es la buena, y es la del [tablero](23-tablero.md): se pinta una vez, y una función pone cada cosa al día.

```{literalinclude} ../proyectos/mano/club.js
:language: javascript
```

### 5 · ¿Cuándo se queda corto?

No es por el tamaño. Una web de cien páginas para leer no necesita nada de esto.

| A mano va bien | Empieza a doler |
|---|---|
| Las piezas son siempre las mismas | Aparecen, se van y cambian de sitio |
| Lo que cambia se cuenta con los dedos | Muchos sitios miran el mismo dato |
| La llevas tú | La lleva un equipo |
| Se entra, se lee y se sale | Se trabaja en ella un buen rato |

Si te reconoces en la columna de la izquierda, quédate ahí. Es menos que aprender, menos que descargar y menos que mantener.

::::{div}
:class: afondo
### 6 · Con sus propios estilos

Una etiqueta tuya puede llevar una parte cerrada, con su CSS. Lo de fuera no entra, y lo de dentro no sale:

```javascript
connectedCallback() {
  const dentro = this.attachShadow({ mode: "open" });
  dentro.innerHTML = `
    <style>p { color: #7A1F36; }</style>
    <p><slot></slot></p>`;
}
```

Donde está `slot` va lo que escribas entre las etiquetas. Los `p` de tu página siguen con su color.

Va bien para una pieza que usarán en webs que no conoces. En la tuya, piénsalo: tampoco entran tus estilos, y un `label` de fuera **no puede** señalar un campo de dentro.

### 7 · Los datos bajan, los avisos suben

La tarjeta no cambia el total: no es suyo. **Avisa**, y quien tiene los datos decide.

```javascript
this.dispatchEvent(new CustomEvent("apuntar", { bubbles: true, detail: { clase: "Finales" } }));

document.addEventListener("apuntar", (e) => apunta(e.detail.clase));
```

Guarda la idea. En los dos capítulos que vienen sale con otro nombre.

### 8 · Dos etiquetas con el mismo nombre

Si dos piezas de sitios distintos definen `sillas-libres`, la segunda falla. Desde **octubre de 2026** todos los navegadores dejan que cada parte cerrada tenga su propia lista de etiquetas. Es muy nuevo: para tu página, un nombre con apellido, como `peon-sillas`, y listo.
::::

## Conexiones

- Un componente es una función: los mismos datos dan siempre lo mismo. Y la página entera también lo es, $\text{página} = f(\text{datos})$.
- Si te acuerdas de cambiar cada copia 9 de cada 10 veces, y una no depende de otra, acertar en las tres es $0{,}9^3 \approx 0{,}73$. Con diez copias, $0{,}9^{10} \approx 0{,}35$. Con una función, solo hay que acordarse una vez.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "ciberseguridad", "ruta": "/capitulos/inyeccion", "texto": "Por qué el texto de otros se pone con cuidado."}, {"libro": "typescript", "ruta": "/capitulos/objetos", "texto": "Decir qué datos pide cada pieza, y que te avise si falta uno."}]}
```

## La grieta

La tercera manera va bien. Pero el club quiere añadir clases, quitar las que se llenan y ordenarlas por sillas libres.

Cada cosa que aparece, se va o se mueve es más código tuyo para decidir **qué tocar**. ¿Y si lo decidiera otro?

## Ejercicios

1. **¿Sello o no?** ¿Cuáles harías con un componente? El pie de página, que sale en las veinte. El texto de «Quiénes somos». La ficha de cada profesora.

2. **¿Qué se mueve?** Para la ficha de una profesora, di qué va en la goma y qué datos le das.

3. **¿Vale el nombre?** ¿Cuáles sirven para una etiqueta tuya? `reloj`, `peon-reloj`, `reloj-`, `boton-peon`.

4. **¿Qué ha fallado?** Escribes un comentario largo en una web. Llega un mensaje nuevo y tu texto desaparece. ¿Cuál de las tres maneras usaba?

5. **Hazlo.** Busca en una página tuya algo repetido. Conviértelo en una función y úsala en todos los sitios.

::::{div}
:class: afondo
6. **Repasa el aviso.** ¿Por qué lleva `bubbles: true`?

7. **Echa cuentas.** Si te acuerdas 95 de cada 100 veces, ¿con cuántas copias baja de la mitad la probabilidad de acertar en todas?
::::

## Solucionario

1. El pie y la ficha: se repiten. «Quiénes somos» sale una vez, y es HTML.

2. En la goma, el marco, los rótulos y el orden. Los datos: nombre, foto, qué da y qué días.

3. `peon-reloj` y `boton-peon`. A `reloj` le falta el guion. `reloj-` cumple la norma, que solo pide que haya un guion, pero no se lee bien: mejor que diga algo detrás.

4. La primera: ha vuelto a pintarlo todo, y tu cuadro de texto es uno nuevo.

5. Pista: lo que es igual en todas va dentro de la función. Lo que cambia son sus datos.

::::{div}
:class: afondo
6. Para que suba. Sin eso, el aviso solo lo oye la propia etiqueta, y quien escucha desde `document` no se entera.

7. Con 14: $0{,}95^{13} \approx 0{,}513$ y $0{,}95^{14} \approx 0{,}488$.
::::
