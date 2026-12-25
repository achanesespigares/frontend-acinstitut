---
title: "Rápida de verdad"
subtitle: ¿Qué está esperando quien la abre?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Dos bares, y los dos tardan veinte minutos en traer la comida.

En uno, nada más sentarte llegan el pan y el agua. En el otro, nada, hasta que de golpe llega todo.

El reloj dice lo mismo. **Tú no.**

## La pregunta

Alguien abre la página del club en el autobús, con mala cobertura.

¿Qué mira mientras tanto? ¿Qué está esperando exactamente?

## La idea

«Rápida» son tres cosas distintas, y cada una tiene su medida:

| Lo que quiere quien entra | Va bien si… | Se llama |
|---|---|---|
| Ver **lo importante** | Sale antes de 2,5 segundos | LCP |
| Que le **conteste** al tocar | Tarda menos de 200 milésimas | INP |
| Que **no se mueva** todo | Salta menos de 0,1 | CLS |

Son las tres que usa Google para valorar una página. Y no vale que te salga a ti: tienen que cumplirse **en tres de cada cuatro visitas**.

La segunda la mediste en el [capítulo 18](18-pixel.md). Aquí van las otras dos.

## Construcción

### 1 · La cola

Una página no llega de golpe. Llega el HTML y, al leerlo, el navegador descubre qué más tiene que pedir.

Estas doce descargas no son un dibujo: las hemos grabado con un Chrome de verdad, limitándole la conexión. La página es siempre la misma, con sus estilos, un programa de 180 kB y una foto de 77.

:::{tip} Predice
Con mala cobertura, mueve **solo** el programa a `defer`. ¿Cuándo se verá algo: a la mitad de tiempo, igual o más tarde?
:::

```{anywidget} ../widgets/carga.mjs
{"titulo": "Lo que llega, y cuándo", "etiqueta": "1 · La cola", "idea": "Con los mismos archivos, busca la manera más rápida de ver la foto. Después, la más lenta.", "modo": "cola"}
```

A menos de la mitad: de 1,60 segundos a **0,75**. No pesa menos. Solo ha cambiado **quién espera a quién**.

- **Un programa en la cabecera lo para todo.** Con `<script src="…" defer>`, se pide pronto y se ejecuta al final.
- **La foto, en el HTML.** Si la pone un programa, el navegador no sabe que existe hasta que el programa llega. De 1,47 a **2,30** segundos.
- **`lazy`, solo para lo de abajo.** En la foto principal es decirle «no tengas prisa». Aquí cuesta casi cuatro décimas.

La idea: lo importante tiene que poder encontrarse **leyendo el HTML**.

### 2 · Que no se mueva

Vas a tocar «Apuntarme», y en ese instante llega un aviso y lo empuja todo hacia abajo.

:::{tip} Predice
Pulsa «Abrir la página» y ve a por «Apuntarme». ¿Qué acabarás tocando?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El botón que se escapa", "etiqueta": "2 · El salto", "idea": "Pulsa «Abrir la página» y, **sin pararte a mirar**, «Apuntarme».", "ancho": true, "marco": 240, "lee": "empuja", "css": "{modo}", "ve": "{modo}", "liso": true, "js": "var salto=0,toca='';const $=x=>document.querySelector(x);$('#abre').onclick=()=>{$('#abre').hidden=true;$('#abre').style.display='none';$('#ficha').classList.remove('oculto');const antes=$('#apuntar').getBoundingClientRect().top;setTimeout(()=>{const b=document.createElement('button');b.className='socio';b.textContent='Hazte socio por 20 € al mes';b.onclick=()=>{toca='socio';$('#que').textContent='Has tocado «Hazte socio».'};$('#hueco').append(b);salto=Math.round($('#apuntar').getBoundingClientRect().top-antes)},1100)};$('#apuntar').onclick=()=>{toca='apuntar';$('#que').textContent='Has tocado «Apuntarme».'};", "base": "body{background:#fff}button,.boton{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}a{color:#7A1F36}p{margin:10px 0}.hoja{padding:14px}.oculto{display:none}.socio{display:block;width:100%;min-height:62px;background:#7A1F36;color:#fff;border-color:#7A1F36}#que{min-height:24px}#ficha button{min-height:44px}", "html": "<button id=\"abre\">Abrir la página</button><div id=\"ficha\" class=\"oculto\"><p><b>El Peón de Papel</b></p><div id=\"hueco\"></div><p><button id=\"apuntar\">Apuntarme</button></p><p id=\"que\" role=\"status\"></p></div>", "mandos": [{"nombre": "modo", "opciones": [["#hueco {\n  /* nada: ya crecerá cuando llegue */\n}", "Sin guardar sitio"], ["#hueco {\n  min-height: 62px;   /* lo que va a medir */\n}", "Guardando el sitio"]], "valor": "#hueco {\n  /* nada: ya crecerá cuando llegue */\n}"}]}
```

Si la prisa te ha podido, «Hazte socio». El arreglo es **guardar el sitio** de lo que todavía no ha llegado, aunque se quede un rato vacío.

Con las fotos ya lo hiciste, en el [capítulo 3](03-enlaces.md): para eso son `width` y `height`.

### 3 · Dónde se va el tiempo

El primer consejo siempre es el mismo: «haz las fotos más pequeñas». Está bien, pero mira lo que pasa en las páginas **lentas** de verdad, medidas por Google en visitas reales:

| Mientras tanto… | Buenas | Lentas |
|---|---|---|
| El servidor prepara la página | 0,60 s | **2,27 s** |
| La foto espera a que la pidan | 0,35 s | **1,29 s** |
| La foto baja | 0,16 s | 0,35 s |
| La foto ya está, y no se pinta | 0,23 s | 0,36 s |

Bajar la foto es **lo que menos tarda**. Casi todo se va antes, en no haberla pedido todavía.

Así que, por orden:

1. **Que el servidor conteste pronto.** Una página ya hecha gana a una que se prepara en cada visita.
2. **Que lo importante se pida lo primero.** Lo que acabas de ver.
3. **Que pese lo justo.** La foto, del tamaño que toca. El texto, comprimido: suele hacerlo el servidor.
4. **Quita.** Lo que más corre es lo que no se envía. Aquella estadística que nadie mira, la tercera letra, el vídeo de fondo.

### 4 · En tu casa va bien

Siempre va bien en tu casa: tienes buena conexión, un buen ordenador y la página ya guardada.

Esta tabla la rellena **tu navegador**, ahora, con la página que estás leyendo:

```{anywidget} ../widgets/carga.mjs
{"titulo": "Esta misma página, en tu aparato", "etiqueta": "4 · Aquí y ahora", "idea": "Ábrela en el móvil, en la calle, y compara.", "modo": "esta"}
```

Hay dos maneras de medir, y hacen falta las dos:

- **En el laboratorio.** En el inspector, pestaña de red: «Lento 4G» o parecido, y sin caché. Siempre igual, y sirve para comparar un cambio.
- **En la calle.** Lo que les pasa a tus visitas. [PageSpeed Insights](https://pagespeed.web.dev) enseña las dos cosas, si la página tiene bastantes visitas.

La página del club, sin nada que estorbe:

```{literalinclude} ../paginas/21-club.html
:language: html
```

[Ábrela aquí](https://frontend.antonychanes.com/paginas/21-club.html). Los estilos van dentro porque son cuatro líneas: es un viaje menos.

::::{div}
:class: afondo
### 5 · Un empujón al navegador

- **`fetchpriority="high"`** en la foto principal: «esta, la primera». Va en todos los navegadores desde octubre de 2024. En **una**: si todo es urgente, nada lo es.
- **`<link rel="preload">`** para lo que el HTML no enseña, como una letra que solo se nombra en el CSS.
- **La letra.** Con `font-display: swap` el texto sale enseguida con otra, y cambia al llegar la buena. A cambio, puede dar un saltito. Lo más rápido es la del sistema.
- **Partir el programa.** Que cada página lleve lo suyo, y lo demás se pida cuando haga falta. Está en el libro de [TypeScript](https://typescript.antonychanes.com/capitulos/modulos).
- **Abrir antes de que toquen.** Con las *speculation rules* el navegador prepara la página siguiente. Van en Chrome, en Edge y en el Safari más nuevo. En Firefox no hacen nada, y por eso se pueden poner.

### 6 · Cuánto es 0,1

El salto se mide multiplicando dos partes de la pantalla: la que se ha visto **afectada** y lo que se ha **movido**, comparado con el lado más largo.

En un móvil de 400 por 800, un bloque de 400 de alto baja 80. Afecta a 480, contando de dónde sale y adónde llega:

$$\frac{480}{800} \cdot \frac{80}{800} = 0{,}6 \cdot 0{,}1 = 0{,}06$$

Está por debajo de 0,1. Si baja 200, sale 0,19: mal. Lo que se mueve porque **has tocado tú** no cuenta: se da medio segundo de margen.

### 7 · Medirlo desde el programa

```javascript
new PerformanceObserver((lista) => {
  const ultima = lista.getEntries().at(-1);
  console.log("Lo importante:", ultima.startTime, ultima.element);
}).observe({ type: "largest-contentful-paint", buffered: true });
```

Te dice cuánto y **qué**. A menudo no es la foto que creías. Va en todos los navegadores desde diciembre de 2025. El del salto, `layout-shift`, solo en Chrome y en Edge.
::::

## Conexiones

- Lo que tarda algo en bajar es $\frac{\text{peso}}{\text{velocidad}}$, más un viaje de ida y vuelta. Una foto de 77 kB son 616 kilobits: a 1600 por segundo, 0,39 segundos. El viaje, a veces, tarda más que la carga.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "sql", "ruta": "/capitulos/rendimiento", "texto": "Cuando quien tarda es la base de datos."}, {"libro": "git", "ruta": "/capitulos/pages", "texto": "Una página ya hecha, servida gratis."}, {"libro": "julia", "ruta": "/capitulos/rendimiento", "texto": "Medir antes de tocar nada."}]}
```

## La grieta

La página va bien en el móvil, en el ordenador, sin ratón, de oído y en el autobús.

Y entonces alguien pulsa **imprimir**, para colgar el horario en la puerta del club. Sale el menú, sale el botón de «Apuntarme», y la tabla se corta por el jueves.

## Ejercicios

1. **¿Cuál de las tres?** «Pulso y no pasa nada». «He tocado el anuncio sin querer». «Está en blanco».

2. **Ordena.** La portada tiene una foto grande arriba y veinte pequeñas abajo. ¿Dónde pones `loading="lazy"`? ¿Y `fetchpriority="high"`?

3. **¿Por qué tarda?** La foto pesa 20 kB y sale a los cuatro segundos. Da dos motivos que no tengan que ver con su peso.

4. **La media engaña.** De ocho visitas, la página ha tardado 1, 1, 1, 2, 2, 2, 6 y 9 segundos. ¿Cumple los 2,5 en tres de cada cuatro? ¿Cuánto da la media?

5. **Hazlo.** Mira tu web en PageSpeed Insights. Apunta las tres medidas y qué dice que es lo más grande.

::::{div}
:class: afondo
6. **Calcula.** El mismo móvil, de 800 de alto. Un bloque de 300 baja 100. ¿Cuánto da? ¿Va bien?
::::

## Solucionario

1. La respuesta al toque (INP), el salto (CLS) y lo importante (LCP).

2. `lazy` en las veinte de abajo, y en la grande no. `fetchpriority`, solo en la grande.

3. El servidor tarda en contestar, la pone un programa, espera detrás de otro en la cabecera, o lleva `lazy`. Con dos basta.

4. Seis de ocho están por debajo de 2,5: justo tres de cada cuatro, y **cumple**. La media da 3, y diría que no. Tampoco cuenta lo mal que lo han pasado los dos últimos.

5. Cada web da lo suyo. Si no hay datos «de la calle», es que tiene pocas visitas.

::::{div}
:class: afondo
6. Afecta a 400: $\frac{400}{800} \cdot \frac{100}{800} = 0{,}0625$. Va bien.
::::
