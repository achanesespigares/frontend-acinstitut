---
title: "La caja"
subtitle: ¿Cuánto mide de verdad?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Compras un cuadro de 30 centímetros para un hueco de 30 centímetros. Llegas a casa y **no cabe**.

Los 30 eran la lámina. Nadie contó el paspartú ni el marco.

## La pregunta

En la página del club, la tarjeta del lunes dice `width: 200px`. Doscientos píxeles de ancho.

¿Mide 200?

## La idea

Todo lo que ves en una página es una caja, y cada caja tiene **cuatro capas**. De dentro afuera:

| Capa | En CSS | En el cuadro |
|---|---|---|
| Contenido | `width` y `height` | La lámina |
| Relleno | `padding` | El paspartú |
| Borde | `border` | El marco |
| Margen | `margin` | La distancia hasta el cuadro de al lado |

Las tres primeras son la caja. El margen es sitio vacío **fuera** de ella.

## Construcción

### 1 · Las cuatro capas

Si no dices otra cosa, `width` habla solo del contenido. El relleno y el borde se suman por los dos lados.

:::{tip} Predice
200 de ancho, 20 de relleno y 5 de borde. ¿Cuánto mide la caja?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "La tarjeta del lunes", "etiqueta": "1 · Las capas", "idea": "Mueve los mandos. Cada capa va de un color, y las medidas las toma tu navegador.", "lienzo": 350, "capas": ".tarjeta", "lee": "caja", "html": "<div class=\"tarjeta\">Lunes. Iniciación, a las 18:00</div>", "css": ".tarjeta {\n  width: 200px;\n  padding: {relleno}px;\n  border: {borde}px solid;\n  margin: {margen}px;\n}", "base": ".hoja{display:grid;justify-content:center}.tarjeta{border-color:#7A1F36!important}", "mandos": [{"nombre": "relleno", "texto": "Relleno", "min": 0, "max": 40, "valor": 20, "unidad": "px"}, {"nombre": "borde", "texto": "Borde", "min": 0, "max": 15, "valor": 5, "unidad": "px"}, {"nombre": "margen", "texto": "Margen", "min": 0, "max": 20, "valor": 0, "unidad": "px"}]}
```

Con los números del principio salen **250**. Y si subes el margen, la caja no crece. Lo que crece es el sitio que aparta.

### 2 · Dos en una fila

Quieres dos tarjetas, una al lado de la otra. Cada una, al 50 %. La cuenta es redonda.

:::{tip} Predice
Le pones a cada una **1 píxel** de relleno. ¿Qué pasa?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Dos tarjetas a medias", "etiqueta": "2 · Dos en una fila", "idea": "Cada tarjeta pide la mitad de la fila. Empieza sin relleno y ve subiendo, de uno en uno.", "lee": "fila", "html": "<div class=\"fila\"><div class=\"tarjeta\"><b>Lunes</b><br>Iniciación</div><div class=\"tarjeta\"><b>Miércoles</b><br>Finales de torre</div></div>", "css": ".fila {\n  display: flex;\n  flex-wrap: wrap;\n}\n.tarjeta {\n  box-sizing: {modo};\n  width: 50%;\n  padding: {relleno}px;\n}", "base": ".fila{background:#fff;min-height:150px;align-content:start}.tarjeta{background:#ECC9D2;outline:1px solid #7A1F36;outline-offset:-1px}", "mandos": [{"nombre": "modo", "opciones": [["content-box", "content-box: el ancho es lo de dentro"], ["border-box", "border-box: el ancho es la caja"]], "valor": "content-box"}, {"nombre": "relleno", "texto": "Relleno", "min": 0, "max": 30, "valor": 0, "unidad": "px"}]}
```

Con un solo píxel, la segunda ya se va abajo. Cambia a `border-box` y sube el relleno todo lo que quieras: no se mueve.

`box-sizing: border-box` dice «cuando hable del ancho, hablo de la caja **con marco y todo**». Es lo que casi siempre quieres. Por eso muchas páginas empiezan así, y las de este libro también:

```css
*, *::before, *::after { box-sizing: border-box; }
```

El asterisco quiere decir «todas las cajas». Los otros dos son para los adornos que se añaden con CSS, que también son cajas.

### 3 · El hueco entre dos

El aviso pide 30 píxeles por debajo. La clase pide 20 por encima.

:::{tip} Predice
¿Cuánto hueco habrá entre los dos? ¿50?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Aviso y clase", "etiqueta": "3 · El hueco", "idea": "El aviso pide sitio por debajo. La clase, por encima. ¿Cuánto queda entre las dos?", "lee": "hueco", "html": "<div class=\"club\"><p class=\"aviso\">El lunes no hay clase.</p><p class=\"clase\">Miércoles. Finales de torre</p></div>", "css": ".club   { display: {modo}; }\n.aviso  { margin-bottom: {abajo}px; }\n.clase  { margin-top: {arriba}px; }", "base": "p{margin:0;padding:10px 12px;background:#CDEAE5}.aviso{background:#ECC9D2}.hoja{min-height:170px}", "mandos": [{"nombre": "modo", "opciones": [["block", "Uno debajo de otro, lo normal"], ["grid", "En una cuadrícula"]], "valor": "block"}, {"nombre": "abajo", "texto": "Por debajo del aviso", "min": 0, "max": 40, "valor": 30, "unidad": "px"}, {"nombre": "arriba", "texto": "Por encima de la clase", "min": 0, "max": 40, "valor": 20, "unidad": "px"}]}
```

Hay **30**. Cuando dos márgenes se tocan, uno encima de otro, no se suman: **se queda el mayor**. En inglés se llama *margin collapsing*.

Parece raro, y es cómodo. Cada párrafo pide aire a su alrededor, y entre dos párrafos no sale el doble.

Solo pasa **en vertical**, y con cajas puestas una debajo de otra. Dentro de una fila o de una cuadrícula, los márgenes sí se suman. Las verás en los capítulos 8 y 9.

### 4 · El alto, mejor suelto

El ancho lo suele poner la página. El alto lo pone **el texto**, y el texto cambia: alguien añade una clase, o el visitante usa la letra más grande.

:::{tip} Predice
La caja tiene 80 píxeles de alto y dentro caben dos clases. Llega la tercera. ¿Crece la caja?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Cada vez más clases", "etiqueta": "4 · El alto", "idea": "La caja se hizo cuando el club daba dos clases. Añade más.", "lee": "alto", "html": "<div class=\"tarjeta\"><div class=\"lista\"><div>Lunes. Iniciación</div><div>Martes. Aperturas</div><div>Miércoles. Finales de torre</div><div>Jueves. Problemas</div><div>Viernes. Partidas rápidas</div><div>Sábado. Torneo</div></div></div><p>Más información en secretaría.</p>", "css": ".tarjeta {\n  box-sizing: border-box;\n  {modo}: 80px;\n  padding: 12px;\n}", "base": ".tarjeta{background:#ECC9D2;position:relative}.hoja{min-height:236px}p{margin:10px 0 0}.lista{line-height:26px}", "mandos": [{"nombre": "modo", "opciones": [["height", "height: un alto fijo"], ["min-height", "min-height: como poco, este alto"]], "valor": "height"}, {"nombre": "n", "texto": "Clases", "min": 1, "max": 6, "valor": 2, "cuenta": ".lista>div"}]}
```

Con `height`, la caja no crece: el texto se sale y pisa lo que viene detrás. Con `min-height` mide **como poco** eso, y crece si hace falta.

### 5 · Míralo en cualquier página

Tu navegador enseña estas capas en la web que quieras. En un ordenador:

1. Pulsa con el botón derecho sobre algo y elige **Inspeccionar**.
2. Se abre un panel con el HTML. Al pasar por cada línea, su caja se colorea en la página.
3. En ese panel busca un dibujo de rectángulos, unos dentro de otros. Son las cuatro capas, con sus números.

No rompes nada. Puedes cambiar valores y ver qué pasa, y al recargar vuelve todo a su sitio.

Para probar con algo tuyo, copia esto en un archivo que se llame `caja.html` y ábrelo con doble clic:

```{literalinclude} ../paginas/06-caja.html
:language: html
```

Borra la línea del `box-sizing`, guarda, recarga y mide una tarjeta con el inspector. De 300 pasa a 350.

::::{div}
:class: afondo
### 6 · El margen que se sale

Los márgenes no solo se juntan entre vecinos. También entre una caja y **lo primero que lleva dentro**, si no hay nada en medio.

```{anywidget} ../widgets/viva.mjs
{"titulo": "El margen que se sale", "etiqueta": "6 · A fondo", "idea": "El título lleva 30 píxeles de margen por encima. Mira dónde aparecen. Después sube el relleno a 1.", "lee": "escapa", "html": "<div class=\"tarjeta\"><h3>Torneo de invierno</h3><div>Inscripciones hasta el viernes.</div></div>", "css": ".tarjeta { padding: {relleno}px; }\nh3 { margin-top: 30px; }", "base": ".hoja{display:flow-root;min-height:130px}.tarjeta{background:#ECC9D2}h3{font-size:19px;line-height:26px;margin-bottom:0}", "mandos": [{"nombre": "relleno", "texto": "Relleno", "min": 0, "max": 20, "valor": 0, "unidad": "px"}]}
```

Con cualquier relleno, o con un borde, ya hay algo que los separa. También lo evita `display: flow-root` en la caja, que quiere decir «lo tuyo, que se quede dentro».

### 7 · Tres detalles

- **El relleno en tanto por ciento** se mide sobre el **ancho** de la caja de fuera. También el de arriba y el de abajo.
- **`outline` no ocupa sitio.** Se dibuja por encima y no mueve nada. Por eso sirve para señalar dónde está el teclado, en el capítulo 19.
- **Un margen puede ser negativo**, y entonces acerca o monta una caja sobre otra. El relleno, no.
::::

## Conexiones

- El ancho es una suma: $w + 2p + 2b$, con $w$ el contenido, $p$ el relleno y $b$ el borde. Con `border-box` se da la vuelta: la caja está fija y lo que se calcula es el contenido, $w - 2p - 2b$.
- El hueco entre dos cajas no es $a + b$. Es $\max(a, b)$.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "c", "ruta": "/capitulos/struct", "texto": "Otro relleno: el que se cuela entre dos datos en la memoria."}, {"libro": "ciberseguridad", "ruta": "/capitulos/byte", "texto": "Otra caja de tamaño fijo, y lo que pasa al meter de más."}, {"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "La página, cuando alguien pulsa un botón."}]}
```

## La grieta

La tarjeta ya mide lo que quieres y todo cabe. Le pones la letra gris clara, muy fina, porque queda elegante.

En tu pantalla se lee. ¿Y en un móvil, en la calle, a mediodía?

## Ejercicios

1. **Haz la cuenta.** `width: 320px`, `padding: 16px` y `border: 2px solid`. ¿Cuánto mide la caja? ¿Y cuánto le queda al texto si añades `box-sizing: border-box`?

2. **Tres en fila.** Una fila de 900 píxeles y tres tarjetas de 300, cada una con 12 de relleno. ¿Caben? ¿Con qué línea lo arreglas sin tocar los números?

3. **El hueco.** Un título con `margin-bottom: 24px` y, debajo, un párrafo con `margin-top: 16px`. ¿Cuánto hay entre los dos? ¿Y si están dentro de una cuadrícula?

4. **¿Dónde está el fallo?** Este aviso se ve bien en el ordenador. En el móvil, la última línea sale fuera de la caja. ¿Por qué?

   ```css
   .aviso {
     height: 60px;
     padding: 12px;
   }
   ```

5. **Hazlo.** Abre una web que uses mucho e inspecciona un botón. ¿Qué relleno tiene arriba y a los lados? ¿Cuál es mayor?

::::{div}
:class: afondo
6. **La franja blanca.** Una página tiene una cabecera de color y, por encima, sale una franja blanca que nadie ha pedido. Dentro de la cabecera solo hay un título. ¿Qué ha pasado? Da dos arreglos.
::::

## Solucionario

1. $320 + 2 \cdot 16 + 2 \cdot 2 = 356$ píxeles. Con `border-box` la caja mide 320 y al texto le quedan $320 - 32 - 4 = 284$.

2. No. Cada una mide $300 + 24 = 324$, y las tres, 972. Sobran 72. Se arregla con `box-sizing: border-box`.

3. 24: se queda el mayor. En una cuadrícula se suman, y son 40.

4. En el móvil la caja es más estrecha y el texto necesita más líneas, pero el alto está fijo. Con `min-height: 60px` crecerá cuando haga falta.

5. Depende de la web. Lo más corriente es que haya más a los lados que arriba y abajo.

::::{div}
:class: afondo
6. El título trae un margen de serie, y se ha salido por arriba de la cabecera. Se arregla quitándole ese margen con `margin-top: 0`, o dándole a la cabecera algo de relleno. También con `display: flow-root`.
::::
