---
title: "Cuándo cambiar de forma"
subtitle: ¿Quién decide, la pantalla o el hueco?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Una mesa extensible. Para dos, cerrada. Para ocho, la abres.

No es la misma mesa más ancha: **cambia de forma**. ¿Y cuándo la abres? Cuando los codos ya no caben. No miras la marca de las sillas.

## La pregunta

En el móvil, la foto encima del texto. En el ordenador, al lado.

¿A partir de qué medida? ¿Y quién debe decidirlo?

## La idea

Le haces una pregunta al navegador, y según la respuesta aplica unas reglas o no. Hay dos a quien preguntar:

| | `@media` | `@container` |
|---|---|---|
| Pregunta por | La ventana | El hueco donde está la pieza |
| Va bien para | La página entera: columnas, menú | Una pieza que se usa en varios sitios |

Y el corte se pone **donde el contenido lo pide**. No donde diga el tamaño de un móvil: hay cientos, y cada año salen más.

## Construcción

### 1 · Preguntar a la ventana

Lo primero que escribes es la forma estrecha, sin preguntar nada. Después, lo que cambia cuando hay sitio.

:::{tip} Predice
Pones el corte en 360, para que el menú vaya al lado cuanto antes. ¿Queda bien en una ventana de 380?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El nombre y el menú", "etiqueta": "1 · @media", "idea": "Mueve la ventana y, aparte, el corte. Son dos cosas distintas.", "ancho": true, "marco": 130, "pantalla": "ventana", "lee": "corte", "html": "<header><b>El Peón de Papel</b><nav><a>Clases</a><a>Torneos</a><a>Apúntate</a></nav></header>", "css": "header { display: flex; flex-direction: column; }\n\n@media (width >= {corte}px) {\n  header { flex-direction: row; }\n}", "base": "body{background:#fff}header{gap:8px 24px;padding:14px;border-bottom:1px solid #999;justify-content:space-between}b{font-size:22px;line-height:28px;color:#7A1F36}nav{display:flex;flex-wrap:wrap;gap:4px 18px;line-height:28px}", "mandos": [{"nombre": "ventana", "texto": "Ventana", "min": 300, "max": 800, "valor": 380, "paso": 10, "unidad": "px"}, {"nombre": "corte", "texto": "El corte", "min": 320, "max": 700, "valor": 360, "paso": 10, "unidad": "px"}]}
```

No. La regla se cumple, y el menú no cabe. **La ventana llega al corte, pero el contenido no.** Sube el corte hasta que deje de partirse: ese es su sitio.

En hojas de estilo de hace unos años verás `(min-width: 600px)`. Es lo mismo que `(width >= 600px)`, que va en todos los navegadores desde marzo de 2023.

### 2 · Dónde poner el corte

Aquí hay dos maneras de equivocarse: demasiado pronto y demasiado tarde.

:::{tip} Predice
Deja la ventana en 600 y cambia solo el corte. ¿Cuántas letras por línea quedan con la foto al lado?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "La foto y el texto", "etiqueta": "2 · El corte", "idea": "Busca un corte con el que se lea bien en todas las ventanas. Recórrelas de punta a punta.", "ancho": true, "marco": 330, "pantalla": "ventana", "lee": "ficha", "html": "<div class=\"ficha\"><div class=\"foto\">Foto</div><p>El club abre de lunes a viernes por la tarde. No hace falta traer tablero, pero sí ganas de perder alguna partida. En enero, torneo de invierno. Los lunes hay iniciación, y los miércoles, finales de torre.</p></div>", "css": ".ficha { display: grid; gap: 20px; }\n.ficha p { max-width: 55ch; }\n\n@media (width >= {corte}px) {\n  .ficha { grid-template-columns: 200px 1fr; }\n}", "base": "body{background:#fff}.hoja{padding:16px}.foto{height:130px;background:#ECC9D2;padding:10px;box-sizing:border-box}p{margin:0;line-height:1.5}", "mandos": [{"nombre": "ventana", "texto": "Ventana", "min": 320, "max": 900, "valor": 460, "paso": 20, "unidad": "px"}, {"nombre": "corte", "texto": "El corte", "min": 300, "max": 900, "valor": 440, "paso": 20, "unidad": "px"}]}
```

Entre 540 y 740 va bien. No hay un número exacto, ni hace falta.

Se encuentra así: empieza estrecho y ensancha **hasta que quede raro**. Ahí va el corte. Si no queda raro nunca, no lo pongas.

### 3 · Preguntar al hueco

La misma tarjeta está en dos sitios: en el centro, con sitio, y en la columna de al lado, estrecha.

:::{tip} Predice
En una ventana de 640, `@media` dice que hay sitio de sobra. ¿Para las dos tarjetas?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Una tarjeta en dos sitios", "etiqueta": "3 · @container", "idea": "Cambia a quién se pregunta. Después recorre las ventanas.", "ancho": true, "marco": 230, "pantalla": "ventana", "lee": "huecos", "html": "<div class=\"pagina\"><main><div class=\"hueco\"><div class=\"tarjeta\"><div class=\"foto\">Foto</div><p><b>Torneo de invierno</b><br>En enero, a siete rondas.</p></div></div></main><aside><div class=\"hueco\"><div class=\"tarjeta\"><div class=\"foto\">Foto</div><p><b>Torneo de invierno</b><br>En enero, a siete rondas.</p></div></div></aside></div>", "css": "{regla}", "base": "body{background:#fff}.pagina{display:grid;grid-template-columns:2fr 1fr;gap:16px;padding:12px}.tarjeta{gap:12px;background:#F6F0EE;padding:10px}.foto{flex:none;width:90px;height:66px;background:#ECC9D2;padding:8px;box-sizing:border-box}p{margin:0}.tarjeta:not(:has(x)) p{padding-top:2px}", "mandos": [{"nombre": "regla", "opciones": [["@media (width >= 480px) {\n  .tarjeta { display: flex; }\n}", "Preguntar a la ventana"], [".hueco { container-type: inline-size; }\n\n@container (width >= 300px) {\n  .tarjeta { display: flex; }\n}", "Preguntar al hueco"]], "valor": "@media (width >= 480px) {\n  .tarjeta { display: flex; }\n}"}, {"nombre": "ventana", "texto": "Ventana", "min": 360, "max": 900, "valor": 640, "paso": 20, "unidad": "px"}]}
```

La de la derecha tiene un hueco pequeño, y con `@media` se pone en fila igual. La ventana es grande, **su sitio no**.

Con `@container` cada una mira el suyo. Hacen falta dos cosas:

1. En la caja de fuera, `container-type: inline-size`. Quiere decir «se puede preguntar por mi ancho».
2. En la regla, `@container` en vez de `@media`.

Va en todos los navegadores desde febrero de 2023.

### 4 · Antes de preguntar, mira si hace falta

Mucho de lo que se hacía con cortes ya se resuelve solo:

| Quieres | Sin ningún corte |
|---|---|
| Más columnas si caben | `repeat(auto-fit, minmax(…, 1fr))`, del [capítulo 9](09-cuadricula.md) |
| Que bajen las que no caben | `flex-wrap: wrap`, del [capítulo 8](08-fila.md) |
| Un título que se adapta | `clamp()`, del [capítulo 11](11-medidas.md) |
| Texto que no se alargue | `max-width: 55ch`, del [capítulo 7](07-letra.md) |

Los cortes son para cuando cambia **la forma**: la página pasa de una columna a dos, el menú de abajo a un lado.

Con todo junto, la página del club tiene un `@media` y un `@container`:

```{literalinclude} ../paginas/12-club.html
:language: html
```

### 5 · Probarlo sin veinte móviles

- **Estrecha la ventana.** Es lo más rápido, y enseña todos los tamaños, no solo cuatro.
- **El modo de móvil del inspector.** En el panel de inspeccionar hay un dibujo de un móvil y una tableta. Imita el tamaño y la línea del `viewport`.
- **Amplía hasta el 400 %.** Es como mirarla en una pantalla estrecha.
- **Un teléfono de verdad**, al menos una vez. El dedo, el sol y el teclado que sale no se imitan.

::::{div}
:class: afondo
### 6 · Medidas del hueco

Si `vw` es una parte de la ventana, `cqi` es una parte **del hueco**. Un `1cqi` es el 1 % de su ancho.

```{anywidget} ../widgets/viva.mjs
{"titulo": "Un título para su hueco", "etiqueta": "6 · A fondo", "idea": "El mando cambia la caja, no la ventana.", "lienzo": 480, "ancho": true, "lee": "cqi", "html": "<div class=\"hueco\"><h3>Torneo de invierno</h3></div>", "css": ".hueco {\n  container-type: inline-size;\n  width: {hueco}px;\n}\nh3 { font-size: clamp(1rem, 8cqi, 2rem); }", "base": ".hoja{min-height:78px}.hueco{background:#ECC9D2}h3{margin:0;padding:14px 0;line-height:1.2;white-space:nowrap}", "mandos": [{"nombre": "hueco", "texto": "El hueco", "min": 160, "max": 480, "valor": 300, "paso": 10, "unidad": "px"}]}
```

### 7 · Cuatro detalles

- **El hueco no se pregunta a sí mismo.** `@container` cambia lo que hay **dentro** de la caja marcada, nunca la propia caja. Por eso en el ejemplo hay una de más.
- **Un corte en `rem` obedece a quien lee.** En `@media (width >= 40rem)`, el `rem` es la letra que ha pedido en su navegador. Con la letra al doble, el corte llega a 1280, y la página se queda en una columna, que es lo que le conviene.
- **También puedes preguntar cuántos hay.** `.clases:has(> :nth-child(4))` se cumple si hay cuatro o más. Cambias de forma según el contenido, sin mirar ninguna medida. Desde diciembre de 2023.
- **Que no se pierda nada.** Esconder medio menú en el móvil porque «no cabe» es quitarle media página a quien más la usa.
::::

## Conexiones

- Un corte es una función a trozos con **un salto**. `clamp()` era una sin saltos. Usa el salto cuando la forma cambia, y no cuando solo cambia el tamaño.
- El corte del menú es una suma: lo que mide el nombre, más el menú, más el hueco y los rellenos. Por debajo de eso, no cabe.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/estrechar", "texto": "Otra pregunta que decide qué camino se sigue."}, {"libro": "sql", "ruta": "/capitulos/where", "texto": "Preguntar primero, y quedarse solo con lo que cumple."}]}
```

## La grieta

Son las once de la noche, y alguien abre la página del club en la cama, con la luz apagada. La pantalla mide lo mismo que esta mañana. Todas tus preguntas dan la misma respuesta.

Y la página, blanca, **le deslumbra**.

## Ejercicios

1. **¿Ventana o hueco?** Un calendario que está en la portada y también en una columna lateral. La cabecera de toda la web. Un botón que sale en doce sitios.

2. **¿De dónde sale?** En la hoja de estilos de una web lees `@media (width >= 393px)`. ¿Qué ha hecho quien la escribió? ¿Qué le dirías?

3. **Haz la cuenta.** El nombre del club ocupa 190, el menú 220, el hueco entre los dos tiene que ser de 24 como poco, y la cabecera lleva 14 de relleno a cada lado. ¿Dónde pones el corte?

4. **No funciona.** Has escrito `@container (width >= 300px) { .tarjeta { display: flex; } }` y no pasa nada, midas lo que midas. ¿Qué falta?

5. **Hazlo.** Abre la página del club en el ordenador, estrecha la ventana poco a poco y apunta cuántas veces cambia de forma. ¿Quién lo ha decidido cada vez?

::::{div}
:class: afondo
6. **Se queda igual.** Has puesto `container-type` en `.tarjeta`, y la regla `@container (width >= 300px) { .tarjeta { display: flex; } }` sigue sin hacer nada. ¿Por qué?
::::

## Solucionario

1. El calendario y el botón, al hueco. La cabecera, a la ventana: va siempre de lado a lado.

2. Ha copiado el ancho de un móvil concreto. Que ponga el corte donde el contenido deje de caber: el año que viene ese móvil ya no será el de casi nadie.

3. $190 + 24 + 220 + 2 \cdot 14 = 462$. Un poco por encima, 480.

4. El `container-type: inline-size` en la caja de fuera. Sin él, no hay a quién preguntar.

5. Tres. La cabecera se parte cuando no caben el nombre y el menú, y lo decide `flex-wrap`. Las clases van pasando de tres columnas a una, y lo decide `auto-fit`. El torneo se va debajo de las clases, y ahí decide el `@media`. El torneo por dentro también cambia, y ese es el `@container`: si lo has contado, son cuatro.

::::{div}
:class: afondo
6. Porque `.tarjeta` se está preguntando a sí misma. La regla solo alcanza a lo que lleva dentro. Hay que marcar la caja de fuera.
::::
