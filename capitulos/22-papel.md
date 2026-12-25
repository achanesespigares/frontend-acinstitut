---
title: "Una hoja para pantalla y papel"
subtitle: ¿Puede ser la misma?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

La lista de la compra, en el móvil, se tacha con el dedo. Pegada en la nevera, se lee de lejos y la ve toda la casa.

Es la misma lista. Pero **no se usa igual**.

## La pregunta

El club quiere el horario en la web y colgado en la puerta. Lo fácil es hacer dos: la página, y un documento aparte.

Al primer cambio de hora, uno de los dos miente. ¿Puede ser la misma hoja?

## La idea

Sí: **un HTML**, y un CSS que sabe dónde está.

| En la pantalla | En el papel |
|---|---|
| Se baja con el dedo | Se corta en hojas |
| Se pulsa | No se pulsa nada |
| El color es gratis | El color es tinta |
| Está al día | Se queda como el día que salió |

Cada fila de la tabla es una decisión que vas a tomar en este proyecto.

## Construcción

### 1 · Primero, lo que dice

Días, horas, salas: son datos con filas y columnas. Aquí `table` sí es la etiqueta. Es así, con cada día en su propio `tbody`:

```html
<table>
  <caption>Horario de la semana</caption>
  <thead>
    <tr><th scope="col">Hora</th> <th scope="col">Clase</th> …</tr>
  </thead>
  <tbody>
    <tr><th colspan="5" scope="rowgroup">Lunes</th></tr>
    <tr><td>17:00</td> <td>Iniciación</td> …</tr>
  </tbody>
  <tbody> … el martes … </tbody>
</table>
```

- **`caption`** es el título de la tabla. También se oye.
- **`th` con `scope`** dice de qué es cada rótulo: de su columna o de su grupo.
- **Un `tbody` por día.** Parece un detalle. Va a ser lo que salve el jueves.

### 2 · Dos pantallas

:::{tip} Predice
Son cinco columnas. ¿Qué harías con ellas en un móvil?
:::

```{anywidget} ../widgets/pagina.mjs
{"titulo": "El horario", "etiqueta": "2 · En pantalla", "idea": "Es la página de verdad, con cada ancho.", "archivo": "22-horario.html", "anchos": [["Ordenador", 1000, 620], ["Móvil", 390, 620]]}
```

En el móvil **deja de parecer una tabla**: cada clase es una ficha, una debajo de otra. Basta con esto, por debajo de 50rem:

```css
table, caption, tbody, tr, th, td { display: block; }
```

El HTML sigue siendo una tabla. Solo ha cambiado cómo se coloca.

### 3 · Y ahora, imprimir

:::{tip} Predice
Tienes la página abierta en el ordenador, con su tabla. Pulsas imprimir. ¿Qué saldrá en el papel?
:::

```{anywidget} ../widgets/hojas.mjs
{"titulo": "Lo que sale por la impresora", "etiqueta": "3 · En papel", "idea": "Empieza por el 1 y ve de uno en uno. Son hojas de verdad, impresas con Chrome. Toca una para verla en grande.", "pasos": [{"nombre": "Tal cual", "hojas": 4, "css": "@media (width < 50rem) {\n  /* la versión de móvil */\n}", "nota": "Es la versión **de móvil**, y encima parte una clase por la mitad: la hora en una hoja, y quién la da, en la siguiente. La cuarta lleva una sola línea."}, {"nombre": "El móvil, solo en pantalla", "hojas": 2, "css": "@media screen and (width < 50rem) {\n  /* la versión de móvil */\n}", "nota": "Vuelve la tabla. Pero el **jueves** se parte en dos, y los rótulos, que eran blancos sobre vino, casi no se leen: el fondo **no se imprime**."}, {"nombre": "Días enteros", "hojas": 2, "css": "@media print {\n  tbody { break-inside: avoid; }\n}", "nota": "El jueves ya no cabía entero, y **se va completo** a la segunda. Los rótulos de las columnas se repiten solos: eso lo hace `thead`."}, {"nombre": "Fuera lo que sobra", "hojas": 2, "css": "@media print {\n  nav, .salta, .acciones { display: none; }\n  .solo-papel { display: block; }\n  thead th { color: #000; background: none; border-bottom: 2pt solid #000; }\n  a[href^=\"http\"]::after { content: \" (\" attr(href) \")\"; }\n}", "nota": "Sin menú y sin botones, que en papel no se pueden pulsar. Los rótulos, en negro. Y el enlace **enseña su dirección**."}, {"nombre": "A su medida", "hojas": 1, "css": "@page { size: A4; margin: 12mm; }\n\n@media print {\n  body { max-width: none; padding: 0; font-size: 10.5pt; }\n  th, td { padding: 2.5pt 6pt; }\n  tbody th { padding-top: 7pt; }\n}", "nota": "Cabe **en una**. Letra de 10,5 puntos, menos aire y márgenes de 12 milímetros. Lista para la puerta."}]}
```

Sale **la versión de móvil**. El papel también es una ventana, y es estrecha: para Chrome, un A4 mide **794 píxeles**, y nuestro corte estaba en 800.

De cuatro hojas a una, en cuatro pasos:

1. **`screen and …`**. Las reglas de móvil son para pantallas, y hay que decirlo.
2. **`break-inside: avoid`**, en lo que no se puede partir. Por eso queríamos un `tbody` por día.
3. **`@media print`**. Quita lo que se pulsa. Pon lo que en papel falta: las direcciones de los enlaces. Y no te fíes de los fondos.
4. **`@page`**, para el tamaño y los márgenes. Aquí sí: milímetros y puntos. Una hoja mide siempre lo mismo.

### 4 · Lo que el papel no sabe

Dentro de un mes cambia la clase del jueves. La web se actualiza. La puerta, no.

Por eso la hoja lleva dos líneas que en la pantalla sobran o no se miran: **para cuándo vale** y **dónde está lo último**.

```html
<p class="solo-papel">Si algo no cuadra, manda la web: peon.example.</p>
```

```css
.solo-papel { display: none; }
@media print {
  .solo-papel { display: block; }
}
```

### 5 · Probarlo sin gastar papel

- **La vista previa** de imprimir. Es lo que va a salir.
- **«Guardar como PDF»**, en esa misma ventana. Ya tienes un PDF, sin ningún programa.
- **En el inspector** de Chrome, en «Renderización», se puede ver la página como si fuera a imprimirse, para ir retocando.

Y un botón para quien no sepa que se puede: `<button onclick="print()">Imprimir</button>`.

La página completa:

```{literalinclude} ../paginas/22-horario.html
:language: html
```

[Ábrela aquí](https://frontend.antonychanes.com/paginas/22-horario.html) e imprímela. Las nuestras salen de Chrome. Firefox y Safari reparten a su manera: mira la vista previa.

::::{div}
:class: afondo
### 6 · Lo plegado no sale

Un `details` cerrado se imprime cerrado. En el papel queda la pregunta, y la respuesta no está.

```css
@media print {
  details::details-content {
    content-visibility: visible;
    height: auto;
  }
}
```

`::details-content` es lo de dentro. Va en todos los navegadores desde septiembre de 2025.

### 7 · Más de una hoja

- **Empezar en hoja nueva:** `break-before: page`. Para el horario de cada sala, por ejemplo.
- **Números de página.** Se ponen en el margen, desde `@page`. En diciembre de 2026 solo en Chrome y en Edge; en los demás no sale nada, y no molesta.

```css
@page {
  @bottom-right { content: "Hoja " counter(page) " de " counter(pages); }
}
```

- **Un color que sí importa.** `print-color-adjust: exact` pide que ese fondo se imprima. Para un mapa o un gráfico, bien. Para un adorno, es tinta de otro.

### 8 · La tabla que ya no lo parece

En el móvil hemos escondido `thead`. Con «17:00», «Iniciación» y «Nora» se entiende sin rótulos. Con «12», «24» y «9», no: habría que escribir el rótulo en cada celda.

Y `display: block` cambia cómo se ve, pero hace años también hacía que algunos lectores dejaran de anunciar la tabla. En el Chrome actual lo hemos mirado y sigue siendo una tabla. Si te juegas algo, pruébalo con un lector de verdad.
::::

## Conexiones

- Un A4 mide 210 milímetros, y para el CSS una pulgada son siempre 96 píxeles:

$$\frac{210}{25{,}4} \cdot 96 \approx 794$$

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "r", "ruta": "/capitulos/informes-quarto", "texto": "Un informe que sale en página y en PDF del mismo texto."}, {"libro": "git", "ruta": "/capitulos/pages", "texto": "Publicar la hoja, y que siempre esté la última."}]}
```

## La grieta

La hoja está en la puerta. En la reunión del club preguntan: «¿Abrimos otro grupo de iniciación?».

Alguien saca otra hoja, con lo que ha venido a cada clase este curso. Son **cuarenta números**. Nadie dice nada.

## Ejercicios

1. **¿Pantalla o papel?** Un vídeo de una partida, el teléfono del club, el botón de compartir, la fecha en que se imprimió. ¿Cuáles quitas o pones en cada sitio?

2. **¿Por qué en blanco?** Una web tiene un botón con letra blanca sobre fondo verde. En papel casi no se ve. ¿Qué ha pasado? Da dos arreglos.

3. **A5.** La puerta es pequeña y quieren media hoja, de 148 milímetros de ancho. ¿Cuántos píxeles son? ¿Qué línea cambias?

4. **Más clases.** Añade dos clases el sábado e imprime. Luego, dos más. ¿Qué salta de hoja cada vez, y por qué el sábado salta entero?

5. **Hazlo.** Imprime en PDF una receta o una noticia de cualquier web. ¿Cuántas hojas salen? ¿Cuántas sobran?

::::{div}
:class: afondo
6. **Una hoja por sala.** Quieren dos horarios, uno para la puerta de cada sala, en la misma impresión. ¿Cómo lo harías?
::::

## Solucionario

1. El vídeo y el botón, solo en pantalla. El teléfono, en los dos. La fecha, solo en papel: en la pantalla siempre es hoy.

2. Que los fondos no se imprimen si nadie lo pide, y la letra blanca se queda sola. Letra oscura en `@media print`, o quitar el botón, que en papel no sirve.

3. $\frac{148}{25{,}4} \cdot 96 \approx 559$. En `@page`, `size: A5`. Y habrá que mirar si la tabla cabe.

4. Con dos, salta solo **lo de debajo de la tabla**. Con cuatro, salta el **sábado** completo, por `break-inside: avoid` en su `tbody`. Es lo que sale con Chrome; con otro navegador puede cambiar alguna fila.

5. Lo normal es que sobren varias: anuncios, comentarios y enlaces a otras noticias. Alguien se olvidó de `@media print`.

::::{div}
:class: afondo
6. Dos tablas, una por sala, y `break-before: page` en la segunda. En pantalla pueden ir seguidas.
::::
