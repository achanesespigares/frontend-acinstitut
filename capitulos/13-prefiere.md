---
title: "Lo que prefiere quien mira"
subtitle: ¿Y si lo quiere oscuro, o sin movimiento?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Vas a cenar a casa de unos amigos. «¿Te molesta el gato?». «¿Bajo un poco la música?».

Un buen anfitrión pregunta. Uno muy bueno ni siquiera: **se acuerda de lo que ya le dijiste**.

## La pregunta

Quien abre tu página ya ha dicho lo que prefiere, en los ajustes de su aparato. Lo quiere oscuro. O sin animaciones, porque le marean.

¿Le vas a hacer repetirlo?

## La idea

Con `@media` también se pregunta por eso. La respuesta ya está dada:

| Ha pedido | Se pregunta con | Qué haces |
|---|---|---|
| Colores oscuros | `prefers-color-scheme` | Otros colores |
| Menos movimiento | `prefers-reduced-motion` | Quitas lo que se desplaza |
| Más contraste | `prefers-contrast` | Letra más negra, bordes que se vean |
| Señala con el dedo | `pointer`, `hover` | Botones grandes, nada escondido |

## Construcción

### 1 · Lo que ya has dicho tú

:::{tip} Predice
¿Qué va a contestar tu aparato a cada una? Piénsalo antes de mirar.
:::

```{anywidget} ../widgets/pide.mjs
{"modo": "lista", "titulo": "Tu aparato contesta", "etiqueta": "1 · Lo que pides", "idea": "Son las respuestas de tu navegador, ahora mismo. No se guardan ni se envían a ningún sitio."}
```

Haz la prueba: deja esta página abierta, ve a los ajustes de tu aparato y cambia **claro por oscuro**. La lista cambia sola, sin recargar.

### 2 · Claro y oscuro

Primero dices que tu página sabe hacer las dos cosas, con `color-scheme: light dark`. Después das los colores por parejas, con `light-dark()`: el de claro y el de oscuro.

:::{tip} Predice
El vino del club se lee de maravilla sobre blanco. ¿Y sobre casi negro?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El club, de noche", "etiqueta": "2 · Oscuro", "idea": "Cambia el modo. Después dale al enlace un color para cada uno.", "ancho": true, "lee": "tema", "html": "<div class=\"pagina\"><b>El Peón de Papel</b><p>El lunes no hay clase. <a>Mira el horario</a>.</p></div>", "css": ".pagina {\n  color-scheme: {modo};\n  background: light-dark(#ffffff, #1c181a);\n  color: light-dark(#222222, #eeeeee);\n}\na { color: {vino}; }", "base": ".pagina{padding:18px 16px;border-radius:6px;font-size:18px}b{font-size:22px}p{margin:8px 0 0}a{text-decoration:underline}", "mandos": [{"nombre": "modo", "opciones": [["light", "Claro"], ["dark", "Oscuro"], ["light dark", "El de tu aparato"]], "valor": "dark"}, {"nombre": "vino", "opciones": [["#7a1f36", "El mismo vino"], ["light-dark(#7a1f36, #e79aad)", "Un vino para cada uno"]], "valor": "#7a1f36"}]}
```

Un color oscuro sobre fondo oscuro no se lee. **No basta con darle la vuelta al fondo**: hay que repasar todos los colores, y volver a medir el contraste.

Dos consejos más. El fondo, casi negro y no negro del todo: con letra blanca encima, el salto cansa. Y no busques la misma letra blanca pura: `#eee` va mejor.

`color-scheme` hace algo que no se ve en el ejemplo: también pone oscuras las casillas, los botones y la barra de desplazamiento.

`light-dark()` va en todos los navegadores desde mayo de 2024. Antes se escribía así, y sigue valiendo:

```css
@media (prefers-color-scheme: dark) {
  body { background: #1c181a; color: #eee; }
}
```

### 3 · Menos movimiento

A mucha gente, ver cosas que se desplazan por la pantalla le da **mareo de verdad**. Como leer en un coche.

```{anywidget} ../widgets/pide.mjs
{"modo": "mueve", "titulo": "Una cinta con modales", "etiqueta": "3 · Movimiento", "idea": "Pulsa. Después, si quieres, activa «reducir movimiento» en los ajustes de tu aparato y vuelve a pulsar."}
```

La regla es corta:

```css
.cinta { animation: va 0.5s 6 alternate; }

@media (prefers-reduced-motion: reduce) {
  .cinta { animation: none; }
}
```

«Menos» no es «nada». Un cambio suave de color no marea a nadie. Lo que hay que quitar es lo que **viaja, crece o da vueltas**. En el capítulo 17 verás cuándo ayuda una animación.

### 4 · Dedo o ratón

Un ratón acierta en un punto. Un dedo, no.

:::{tip} Predice
Cinco botones de 20 píxeles, casi pegados. El círculo mide 44. ¿Cuántos toca?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Un dedo y cinco botones", "etiqueta": "4 · Tocar", "idea": "El círculo hace de dedo. Agranda los botones, y después sepáralos.", "ancho": true, "lee": "dedo", "html": "<div class=\"botones\"><span class=\"boton\">1</span><span class=\"boton\">2</span><span class=\"boton\">3</span><span class=\"boton\">4</span><span class=\"boton\">5</span></div><div class=\"dedo\"></div>", "css": ".boton   { width: {lado}px; height: {lado}px; }\n.botones { gap: {hueco}px; }", "base": ".hoja{height:96px;display:grid;place-items:center}.botones{display:flex}.boton{display:grid;place-items:center;background:#7A1F36;color:#fff;border-radius:4px;font-size:14px;line-height:1;box-sizing:border-box}.dedo{position:absolute;left:calc(50% - 22px);top:calc(50% - 22px);width:44px;height:44px;border-radius:50%;background:rgba(11,107,98,.45);border:2px solid #0b6b62;box-sizing:border-box}", "mandos": [{"nombre": "lado", "texto": "Cada botón", "min": 16, "max": 48, "valor": 20, "paso": 2, "unidad": "px"}, {"nombre": "hueco", "texto": "Hueco", "min": 0, "max": 24, "valor": 4, "paso": 2, "unidad": "px"}]}
```

Toca **tres**, y solo querías uno. La norma pide **24 por 24** como mínimo, o que haya sitio de sobra alrededor. Para los botones importantes recomienda **44**.

La otra diferencia: un dedo **no pasa por encima**. Un menú que solo se abre al acercar el ratón, en el móvil no se abre, o se abre a medias. Si algo es importante, que se vea sin tener que adivinarlo. Y los adornos, solo para quien puede verlos:

```css
@media (hover: hover) {
  .clase:hover { background: #F6F0EE; }
}
```

### 5 · Y si quiere otra cosa

Hay quien tiene el móvil en oscuro y quiere **tu** página en claro. Lo que pide el aparato es el punto de partida, y no la última palabra. Con tres botones de opción y sin programar nada:

```{literalinclude} ../paginas/13-club.html
:language: html
```

Cada color tiene **un nombre**, como `--fondo`, y se usa con `var(--fondo)`. Así se cambia en un solo sitio. Se llaman variables de CSS.

`:has(#oscuro:checked)` quiere decir «si dentro está marcada la opción oscuro». Y al recargar se olvida: para que se acuerde hace falta un poco de JavaScript, y eso ya es la parte IV.

::::{div}
:class: afondo
### 6 · Cuando los colores no los pones tú

En Windows se puede elegir un tema de contraste. El navegador **cambia tus colores por los suyos**: el texto, el fondo, los bordes. Se pregunta con `forced-colors: active`.

Casi todo sigue funcionando si has usado cada cosa para lo que es. Lo que se pierde son los adornos: las sombras y los colores de fondo. Un botón que solo se distingue por su fondo se queda sin forma.

Hay un truco: un borde que no se ve.

```css
button { border: 2px solid transparent; }
```

Con tus colores no aparece. Con los forzados, el navegador lo pinta, y el botón recupera su contorno.

### 7 · Cuatro detalles

- **El destello blanco.** Si la hoja de estilos tarda, se ve un fogonazo antes de que llegue lo oscuro. Se evita con `<meta name="color-scheme" content="light dark">` en el `head`.
- **Las fotos también deslumbran.** En oscuro puedes bajarlas un poco: `img { filter: brightness(0.85); }`. Un dibujo negro sobre fondo transparente, en cambio, desaparece.
- **Menos transparencias** se pregunta con `prefers-reduced-transparency`, pero todavía no va en todos los navegadores.
- **Preguntar también es saber.** Cada respuesta dice algo de quien mira, y juntas pueden servir para reconocerlo. Pregunta lo que vayas a usar.
::::

## Conexiones

- Cada preferencia multiplica los casos: claro u oscuro, con movimiento o sin él, dedo o ratón. Son $2 \cdot 2 \cdot 2 = 8$ páginas. No las mires todas una a una: haz que cada regla **no dependa de las otras**, y con probar cada pregunta basta.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "ciberseguridad", "ruta": "/capitulos/proteger", "texto": "Lo que sabe de ti quien te mira."}, {"libro": "r", "ruta": "/capitulos/ggplot2", "texto": "Elegir colores, también en un gráfico."}]}
```

## La grieta

La página del club cabe en todas partes, cambia de forma cuando toca y respeta lo que has pedido. Tocas «Miércoles» para ver solo esas clases.

No pasa nada. El HTML lo dice y el CSS lo viste, pero **nadie está escuchando**.

## Ejercicios

1. **¿Qué preguntas?** Un botón que tiembla para llamar la atención. Una ayuda que sale al acercar el ratón. Un fondo blanco a pantalla completa.

2. **¿Qué falla?** Has puesto el fondo oscuro con `background: light-dark(white, #1c181a)`. En oscuro, el texto no se ve.

3. **No cambia.** Has escrito `color: light-dark(#222, #eee)` y siempre sale el primero, también con el móvil en oscuro. ¿Qué línea falta?

4. **¿Cumple?** Iconos de 20 por 20, separados 8. ¿Y de 16, separados 4?

5. **Hazlo.** Abre tres webs que uses mucho con el móvil en oscuro. ¿Cuáles lo respetan? En alguna, ¿hay algo que no se lea?

::::{div}
:class: afondo
6. **Dos veces lo mismo.** En `13-club.html`, alguien tiene el aparato en oscuro y marca «Claro». ¿Qué regla gana, y por qué? Repasa el capítulo 5.
::::

## Solucionario

1. `prefers-reduced-motion`, y pensar si de verdad tiene que temblar. `hover`, y que la ayuda se pueda ver de otra manera. `prefers-color-scheme`.

2. Que solo has cambiado el fondo. El texto sigue siendo oscuro: le falta su pareja, `color: light-dark(#222, #eee)`.

3. `color-scheme: light dark`, en `:root`. Sin ella, la página dice que solo sabe estar en claro.

4. Los de 20 son menores que 24, pero de centro a centro hay 28: hay sitio, y cumplen. En los de 16 hay 20, y no cumplen.

5. Depende de las webs. Fíjate en los logotipos y en los textos grises: es lo que más se olvida.

::::{div}
:class: afondo
6. La de «Claro». `:root:has(#claro:checked)` pesa 1-2-0, porque lleva un `id` dentro. `:root` a secas, 0-1-0. Señala mejor, y gana. Además va después, aunque no le haga falta.
::::
