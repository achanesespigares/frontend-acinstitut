---
title: "Qué recibe el navegador"
subtitle: ¿Qué hay dentro de una página?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Compras un mueble por internet. Lo que llega no es el mueble: es una caja con piezas y **unas instrucciones**. El mueble lo montas tú, en casa.

Con una página web pasa lo mismo.

## La pregunta

Abres la web del club y ves un título, un párrafo y una lista.

¿Qué ha viajado por la red? ¿Una foto de la página?

## La idea

Viaja **texto**. Solo texto, con unas marcas que dicen qué es cada trozo. Ese texto se llama HTML.

| En el mueble | En la página |
|---|---|
| Las instrucciones | El texto HTML |
| Quien lo monta | El navegador |
| El mueble | Las cajas que ves |

El navegador lee el texto y monta **cajas, unas dentro de otras**. Son las cajas que miraremos en todo el libro.

## Construcción

### 1 · Del texto a las cajas

:::{tip} Predice
Mira el texto del ejemplo. ¿Cuántas cajas saldrán? Cuenta una por cada marca que se abre.
:::

```{anywidget} ../widgets/escribe.mjs
{"titulo": "La primera página del club", "etiqueta": "1 · Texto y cajas", "idea": "Primero, el texto que viaja. Al final, las cajas que monta el navegador. Cambia algo del texto y mira.", "lee": "cajas", "alto": 190, "casos": [{"nombre": "El club", "html": "<h1>El Peón de Papel</h1>\n<p>Un club de ajedrez de <strong>barrio</strong>.</p>\n<ul>\n  <li>Lunes: iniciación</li>\n  <li>Miércoles: finales de torre</li>\n</ul>", "nota": "Una lista lleva dentro sus elementos. Un párrafo lleva dentro una palabra importante."}]}
```

### 2 · Cómo se escribe una marca

Las marcas se llaman **etiquetas**. Casi siempre van de dos en dos: una abre y otra cierra.

```html
<p lang="es">Un club de ajedrez.</p>
```

| Trozo | Qué es |
|---|---|
| `<p>` | Abre un párrafo |
| `lang="es"` | Un **atributo**: un dato más sobre esa caja. Aquí, el idioma |
| `Un club de ajedrez.` | El contenido |
| `</p>` | Lo cierra. Lleva una barra |

Todo junto es un **elemento**. Unos pocos no tienen contenido y no se cierran, como `<br>`, que salta de línea, o `<img>`, que pone una foto.

Los espacios y los saltos de línea de más no cuentan. Diez espacios seguidos se ven como uno. Por eso puedes ordenar el texto a tu gusto.

### 3 · Si te equivocas, no se queja

Un programa con una errata no arranca. Una página, sí: el navegador **adivina** lo que querías decir y sigue.

:::{tip} Predice
En el segundo texto falta cerrar la negrita. ¿Hasta dónde llegará?
:::

```{anywidget} ../widgets/escribe.mjs
{"titulo": "Con erratas", "etiqueta": "3 · El navegador arregla", "idea": "Tres textos con fallos. Ninguno da error. ¿Qué ha entendido en cada uno?", "lee": "cajas", "alto": 150, "casos": [{"nombre": "Sin cerrar los párrafos", "html": "<p>Lunes: iniciación\n<p>Miércoles: finales", "nota": "Al ver que empieza otro párrafo, cierra el anterior. Ha acertado."}, {"nombre": "Sin cerrar la negrita", "html": "<p>El <strong>lunes no hay clase.</p>\n<p>El miércoles, sí.</p>", "nota": "Nadie cerró la negrita, así que **sigue en el párrafo siguiente**. Hay dos `strong`, y solo se escribió uno."}, {"nombre": "Una lista dentro de un párrafo", "html": "<p>Clases:\n<ul>\n  <li>Lunes</li>\n</ul>\n</p>", "nota": "Un párrafo no puede llevar una lista dentro. Lo cierra antes de la lista, y al llegar al `</p>` del final abre **otro, vacío**."}]}
```

Todos los navegadores adivinan igual, porque está escrito cómo hacerlo. Pero lo que adivinan no siempre es lo que tú querías. Cuando algo se vea raro, mira las cajas.

### 4 · La página entera

Falta lo de fuera. Toda página tiene tres cajas grandes: `html`, que lo envuelve todo, `head` y `body`.

:::{tip} Predice
Si solo escribes un título, ¿cuántas cajas habrá en total?
:::

```{anywidget} ../widgets/escribe.mjs
{"titulo": "Lo que no has escrito", "etiqueta": "4 · La página entera", "idea": "Ahora se enseñan todas las cajas, también las de fuera. En verde, las que no estaban en el texto.", "lee": "cajas", "entera": true, "alto": 150, "casos": [{"nombre": "Solo un título", "html": "<h1>El Peón de Papel</h1>", "nota": "Tú has escrito una. Las otras tres las tiene cualquier página, aunque no las pongas."}, {"nombre": "La página completa", "html": "<!doctype html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>El Peón de Papel</title>\n</head>\n<body>\n  <h1>El Peón de Papel</h1>\n</body>\n</html>", "nota": "Todas escritas por ti. Lo que va en `head` no se ve en la página: es información **sobre** ella."}]}
```

Aunque el navegador las ponga, escríbelas tú. Esta es la página del club, completa:

```{literalinclude} ../paginas/01-club.html
:language: html
```

Hay cuatro líneas que parecen un adorno, y no lo son:

| Línea | Si falta |
|---|---|
| `<!doctype html>` | El navegador imita a los de hace más de veinte años, con sus manías |
| `lang="es"` | Un lector de pantalla puede leerla con acento inglés |
| `charset="utf-8"` | «Iniciación» puede salir «IniciaciÃ³n» |
| `name="viewport"` | En el móvil se ve diminuta, como en un monitor visto de lejos |

Cópiala en un archivo `club.html` y ábrelo con doble clic. Ya tienes una página web. Para que la vean los demás hay que publicarla, y eso se aprende en el [libro de Git y GitHub](https://git.antonychanes.com).

::::{div}
:class: afondo
### 5 · Dos sitios donde mirar

El navegador enseña dos cosas que se parecen, y no son la misma:

- **Ver código fuente** es el texto que llegó, tal cual.
- **Inspeccionar** son las cajas que hay **ahora**, ya montadas y arregladas. Si un programa ha cambiado la página, aquí se nota.

Ese árbol de cajas se llama **DOM**. Todo lo que hagas con CSS o con JavaScript se hace sobre él, no sobre el texto.

### 6 · Una caja que aparece en las tablas

Si escribes una tabla con sus filas, sin más, el navegador mete en medio un `tbody` que no has puesto. Un estilo que busque «las filas que cuelgan **directamente** de la tabla» no encontrará ninguna.
::::

## Conexiones

- Cajas dentro de cajas es un **árbol**: cada una cuelga de otra, y solo una no cuelga de nadie.
- Abrir y cerrar etiquetas es como abrir y cerrar paréntesis. En $(a + (b \cdot c))$ el último que se abre es el primero que se cierra.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "ciberseguridad", "ruta": "/capitulos/abrir", "texto": "Cómo llega ese texto hasta tu ordenador."}, {"libro": "haskell", "ruta": "/capitulos/arboles", "texto": "Un árbol, y cómo recorrerlo entero."}, {"libro": "c", "ruta": "/capitulos/arboles", "texto": "El mismo árbol, hecho a mano en la memoria."}]}
```

## La grieta

Quieres un título grande. Pruebas a poner un párrafo, y luego le das letra grande. Se ve **exactamente igual** que un título de verdad.

Si se ve igual, ¿qué más da?

## Ejercicios

1. **Cuenta.** ¿Cuántas cajas hay en `<p>Hoy, <em>partida</em> y <em>merienda</em>.</p>`?

2. **¿Cuál está bien?** `<strong><em>Torneo</strong></em>` o `<strong><em>Torneo</em></strong>`.

3. **El espacio perdido.** Alguien pone diez espacios entre dos palabras para separarlas, y en la página salen juntas. ¿Por qué?

4. **Los acentos.** En una web lees «MiÃ©rcoles». ¿Qué línea falta, casi seguro?

5. **Hazlo.** Guarda la página del club, cambia un día y añade una clase los viernes. Recarga.

::::{div}
:class: afondo
6. **Dos paneles.** Una web enseña la hora y la cambia cada segundo. ¿Dónde verás la hora de ahora, en «Ver código fuente» o en «Inspeccionar»?
::::

## Solucionario

1. Tres: el párrafo y dos `em`.

2. La segunda. Lo último que se abre es lo primero que se cierra.

3. Los espacios seguidos cuentan como uno. La distancia se da con CSS, no con espacios.

4. La de `charset="utf-8"`. El texto está bien y se está leyendo con la tabla de letras equivocada.

5. La clase nueva es otro `<li>Viernes: partidas rápidas</li>`, dentro del `ul`.

::::{div}
:class: afondo
6. En «Inspeccionar», que enseña las cajas de ahora. «Ver código fuente» enseña el texto que llegó.
::::
