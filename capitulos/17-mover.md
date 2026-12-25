---
title: "Que se mueva"
subtitle: ¿Cuándo ayuda una animación?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Un camarero te retira el plato. Lo ves venir, ves la mano, ves el plato irse. Ni levantas la vista de la conversación.

Ahora imagina que el plato **desaparece**. De golpe, delante de ti.

## La pregunta

En una página las cosas aparecen, se van y cambian de sitio **de golpe**, todo el rato.

¿Cuándo conviene enseñar el camino? ¿Y cuándo es solo un adorno que hace esperar?

## La idea

Una animación ayuda si contesta a una de estas tres preguntas:

| Pregunta | Ejemplo |
|---|---|
| ¿De dónde sale? | El menú se despliega desde su botón |
| ¿Adónde ha ido? | La clase borrada se va, y las demás se juntan |
| ¿Qué ha cambiado? | El número nuevo entra donde estaba el viejo |

Si no contesta a ninguna, sobra. Y si alguien ha pedido menos movimiento, sobra casi siempre: lo viste en el [capítulo 13](13-prefiere.md).

## Construcción

### 1 · Cuánto dura

`transition` dice «cuando esto cambie, no saltes: ve». Le das la propiedad, el tiempo y el ritmo.

:::{tip} Predice
Ponla en 1200 milésimas y muévela diez veces. ¿Cuándo empieza a cansarte?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "La ficha que se mueve", "etiqueta": "1 · El tiempo", "idea": "Cambia el sitio, y después el tiempo. El ritmo se nota más con 400 o más.", "lienzo": 330, "ancho": true, "lee": "salto", "html": "<div class=\"ficha\">♜</div>", "css": ".ficha {\n  translate: {sitio};\n  transition: translate {t}ms {ritmo};\n}", "base": ".hoja{height:84px}.ficha{width:70px;height:70px;margin-top:7px;background:#7A1F36;color:#fff;font-size:44px;line-height:70px;text-align:center;border-radius:8px}", "mandos": [{"nombre": "sitio", "opciones": [["0 0", "A la izquierda"], ["250px 0", "A la derecha"]], "valor": "0 0"}, {"nombre": "ritmo", "opciones": [["linear", "linear"], ["ease-in", "ease-in"], ["ease-out", "ease-out"]], "valor": "ease-out"}, {"nombre": "t", "texto": "Dura", "min": 0, "max": 1500, "valor": 300, "paso": 50, "unidad": " ms"}]}
```

Entre **100 y 500** está casi todo lo que verás en una página. Lo pequeño, más rápido. Lo que cruza la pantalla, algo más lento.

En cuanto al ritmo: `linear` parece una máquina. `ease-out` sale deprisa y **frena al llegar**, y va bien para lo que entra. `ease-in` es al revés, y va bien para lo que se va.

### 2 · ¿Cuál se ha ido?

:::{tip} Predice
Siete clases, y quitamos una al azar. ¿Sabrás decir cuál, sin repasar la lista?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Una menos", "etiqueta": "2 · Adónde ha ido", "idea": "Pruébalo tres o cuatro veces de cada manera. No leas la respuesta hasta haberlo pensado.", "ancho": true, "liso": true, "marco": 352, "lee": "quitada", "js": "{modo}", "antes": "const todas = [\"lunes\", \"martes\", \"miércoles\", \"jueves\", \"viernes\", \"sábado\", \"domingo\"], que = [\"iniciación\", \"aperturas\", \"finales de torre\", \"problemas\", \"rápidas\", \"torneo\", \"análisis\"];\nlet clases = todas.map((d, i) => ({ dia: d, que: que[i], n: i })), ida = \"\"; const lista = document.querySelector(\"ul\"), quita = document.querySelector(\"button\");\nfunction ficha(c) { const l = document.createElement(\"li\"); l.textContent = c.dia[0].toUpperCase() + c.dia.slice(1) + \": \" + c.que; l.style.viewTransitionName = \"clase-\" + c.n; return l; }\nfunction pinta() { lista.replaceChildren(...clases.map(ficha)); }\nfunction alAzar() { const i = Math.floor(Math.random() * (clases.length - 1)); ida = clases[i].dia; return i; }\nquita.addEventListener(\"click\", () => { if (clases.length < 3) clases = todas.map((d, i) => ({ dia: d, que: que[i], n: i })); }, true); pinta();", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}li{background:#fff}::view-transition-group(*){animation-duration:.45s}@media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}", "html": "<button>Quitar una</button><ul></ul>", "mandos": [{"nombre": "modo", "opciones": [["quita.addEventListener(\"click\", () => {\n  clases.splice(alAzar(), 1);\n  pinta();\n});", "De golpe"], ["quita.addEventListener(\"click\", () => {\n  clases.splice(alAzar(), 1);\n  document.startViewTransition(pinta);\n});", "Enseñando el camino"]], "valor": "quita.addEventListener(\"click\", () => {\n  clases.splice(alAzar(), 1);\n  pinta();\n});"}]}
```

De golpe, lo único que sabes es que hay menos. Con el camino a la vista, no hay nada que repasar.

`document.startViewTransition(pinta)` hace una foto de antes, pinta, hace otra de después y **va de una a otra**. Para que sepa que «martes» es la misma antes y después, cada una lleva su nombre:

```css
li { view-transition-name: clase-martes; }
```

Va en todos los navegadores desde octubre de 2025. Donde no esté, conviene pintar sin más:

```javascript
if (document.startViewTransition) document.startViewTransition(pinta);
else pinta();
```

El programa sigue siendo el del capítulo 14: evento, estado, pintar. Lo que se mueve no es asunto suyo.

### 3 · Cuatro reglas

- **Que no haga esperar.** Se tiene que poder pulsar otra vez aunque no haya acabado.
- **Lo que se repite, corto o nada.** Una entrada bonita se ve una vez. Un menú, cincuenta al día.
- **Nada que se mueva solo sin parar.** Si dura más de cinco segundos y hay algo que leer al lado, la norma de accesibilidad pide que se pueda parar.
- **Nada que parpadee deprisa.** Más de tres destellos por segundo pueden provocar una crisis a quien tiene epilepsia.

El filtro del club, enseñando el camino, y respetando a quien no lo quiere ver:

```{literalinclude} ../paginas/17-club.html
:language: html
```

::::{div}
:class: afondo
### 4 · Entrar y salir

Animar lo que **aparece** tiene un problema: antes de aparecer no estaba en ningún sitio. No hay desde dónde salir.

```{anywidget} ../widgets/viva.mjs
{"titulo": "Un aviso con entrada", "etiqueta": "4 · A fondo", "idea": "Abre y cierra el aviso de las dos maneras.", "ancho": true, "liso": true, "recarga": true, "marco": 150, "lee": "entra", "css": "{regla}", "base": "body{background:#fff}.hoja{padding:14px}button{font:600 15px Arimo,Arial,sans-serif;min-height:38px;padding:6px 14px;border:1px solid #111;border-radius:8px;background:#fff;color:#111;cursor:pointer}button[aria-pressed=true]{background:#7A1F36;color:#fff;border-color:#7A1F36}ul{list-style:none;margin:12px 0 0;padding:0}li{padding:7px 0;border-top:1px solid #ddd;min-height:24px}p{margin:10px 0}#aviso{inset:auto;margin:0;left:14px;top:66px;border:2px solid #7A1F36;border-radius:8px;padding:10px 16px;background:#fff;color:#111}@media (prefers-reduced-motion:reduce){#aviso{transition:none!important}}", "html": "<button popovertarget=\"aviso\">Avisos</button><div id=\"aviso\" popover>El lunes no hay clase.</div>", "mandos": [{"nombre": "regla", "opciones": [["/* sin ninguna regla */", "De golpe"], ["#aviso {\n  opacity: 0;\n  translate: 0 14px;\n  transition: opacity 0.35s, translate 0.35s,\n              display 0.35s allow-discrete,\n              overlay 0.35s allow-discrete;\n}\n#aviso:popover-open { opacity: 1; translate: 0 0; }\n\n@starting-style {\n  #aviso:popover-open { opacity: 0; translate: 0 14px; }\n}", "Con entrada y salida"]], "valor": "/* sin ninguna regla */"}]}
```

`@starting-style` dice «haz como si hubieras estado así». Con eso se **entra** poco a poco, y va en todos los navegadores desde agosto de 2024.

Para **salir** hay que retrasar el momento en que se quita, y es lo que piden las dos líneas de `allow-discrete`. Aquí no están todos: hacen falta `display` y `overlay`, y `overlay`, de momento, solo lo tienen Chrome y Edge. En Firefox y en Safari el aviso entra bien y se va de golpe. No se rompe nada, y por eso se puede poner ya.

### 5 · Cuatro detalles

- **De una página a otra.** Con `@view-transition { navigation: auto; }` en las dos páginas, el paso entre ellas también se anima. Sin JavaScript. Llega ahora a todos los navegadores, en diciembre de 2026.
- **Al ritmo de quien baja.** Una animación puede avanzar con la barra de desplazamiento, con `animation-timeline`. Es de octubre de 2026. Con cuidado: es de lo que más marea.
- **Rebotar.** La función `linear()` acepta muchos puntos, y con ellos se dibuja cualquier ritmo, también un rebote.
- **Todo no.** `transition: all` anima también lo que no querías, y lo que añadas mañana. Di qué.
::::

## Conexiones

- Un ritmo es una función de $[0, 1]$ en $[0, 1]$: a cada parte del tiempo le da una parte del camino. `linear` es $f(t) = t$. Frenar al llegar quiere decir **derivada pequeña al final**.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/visualizador", "texto": "Cómo está hecho un visualizador de esta colección."}, {"libro": "julia", "ruta": "/capitulos/graficos", "texto": "Una función dibujada, y movida."}]}
```

## La grieta

En tu ordenador va como la seda. En el móvil de tu tía, con cinco años y veinte pestañas abiertas, va **a tirones**.

El programa es el mismo. ¿Qué le estás pidiendo al navegador que haga, sesenta veces por segundo?

## Ejercicios

1. **¿Ayuda?** Un logotipo que gira al cargar. Un producto que vuela hasta el carrito. Un párrafo que entra desde la izquierda al bajar. ¿A qué pregunta contesta cada uno?

2. **¿Cuánto?** Pon una duración a cada cosa: un botón que cambia de color, un panel que ocupa media pantalla, un aviso que se va.

3. **¿Qué ritmo?** Un aviso entra por la derecha y, al rato, sale por la derecha.

4. **¿Qué falla?** `transition: all 2s ease-in` en todos los botones de una web.

5. **Hazlo.** En `17-club.html`, cambia los 0,4 segundos por 3 y usa el filtro diez veces. Ya nunca se te olvidará.

::::{div}
:class: afondo
6. **A mano.** Con $f(t) = 1 - (1 - t)^2$, ¿qué parte del camino lleva a mitad de tiempo? ¿Es `ease-in` o `ease-out`? Mira la derivada al final.
::::

## Solucionario

1. El logotipo, a ninguna. El producto, a «¿adónde ha ido?». El párrafo, a ninguna: hace esperar a quien quiere leer.

2. No hay un número exacto. Alrededor de 100 a 150 milésimas para el color, de 300 a 400 para el panel y de 150 a 200 para el aviso.

3. Entra con `ease-out`, frenando. Sale con `ease-in`, cogiendo velocidad.

4. Que lo anima todo, dura demasiado y arranca despacio. Al pulsar, durante un rato parece que no pasa nada.

5. Es lo que siente quien usa tu página cada día con una animación «bonita».

::::{div}
:class: afondo
6. $f(1/2) = 1 - 1/4 = 3/4$: ya lleva tres cuartas partes. $f'(t) = 2(1 - t)$, que en 1 vale 0. Frena al llegar: es un `ease-out`.
::::
