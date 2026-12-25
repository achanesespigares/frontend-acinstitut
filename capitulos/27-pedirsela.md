---
title: "Pedírsela a una IA"
subtitle: ¿Cómo sé si está bien hecha?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo caduca
Comprobado el **25 de diciembre de 2026**. Los modelos cambian cada pocos meses, y los estudios que se citan son de 2026. Las siete preguntas duran más. Se revisa cada mes.
:::

## Punto de partida

Te enseñan un piso reformado. Paredes blancas, suelo nuevo, luz preciosa.

Abres un grifo. No sale agua.

## La pregunta

La página que te ha hecho una IA tiene buena pinta. ¿Qué grifos abres, y en qué orden?

## La idea

**Que se vea bien no quiere decir que esté bien.** Hasta hace poco, una página bonita solía llevar detrás horas de alguien. Ya no: lo bonito es lo que sale gratis.

Lo que no se ve en una captura de pantalla cabe en siete preguntas. Ya las conoces todas:

| Pregunta | De dónde sale |
|---|---|
| ¿En qué idioma está? | [Lo que oye quien no ve](20-oido.md) |
| ¿Se lee al sol? | [Letra y color](07-letra.md) |
| ¿Tiene nombre cada cosa? | [Un formulario](04-formulario.md) |
| ¿Va con el teclado? | [Solo con el teclado](19-teclado.md) |
| ¿Cabe en 320 píxeles? | [Sin medidas fijas](11-medidas.md) |
| ¿Y si pulso sin rellenar? | [Un formulario](04-formulario.md) |
| ¿Es verdad lo que pone? | Esa solo la sabes tú |

## Construcción

### 1 · Una que parece terminada

Es la inscripción al torneo de invierno. El encargo decía: sábado 16 de enero, a las 10:00, siete rondas, en la Calle del Alfil, 8.

:::{tip} Predice
Mírala diez segundos. ¿La publicarías? Escribe qué le cambiarías, y después hazle las siete preguntas.
:::

```{anywidget} ../widgets/revisa.mjs
{"titulo": "¿La publicarías?", "etiqueta": "1 · Siete preguntas", "idea": "Cada pregunta se le hace de verdad a la página, en tu navegador. Lo rojo es lo que falla.", "paginas": [["La primera", "27-primera.html"], ["La revisada", "27-revisada.html"]], "datos": ["sábado 16 de enero", "10:00", "siete rondas", "Calle del Alfil, 8"]}
```

Falla las siete, y se veía muy bien. Está hecha a propósito para este libro, con fallos de los que se repiten.

La peor es la sexta. Dice «¡Plaza confirmada!» a quien no ha escrito nada, y no ha apuntado a nadie. El 16 de enero vendrá gente que cree que tiene sitio.

Y la revisada se ve **casi igual**.

### 2 · ¿Son fallos raros?

Dos estudios de este año lo han contado:

- [Uno](https://arxiv.org/pdf/2611.29822) pidió 90 webs a varios asistentes de programación. **Ninguna** quedó del todo accesible. El contraste fallaba en las 90, y en 58 había controles sin su nombre o sin su papel.
- [Otro](https://faculty.washington.edu/wobbrock/pubs/assets-26.04.pdf) pidió piezas de formulario a cinco modelos, 26.100 veces. Lo que más pesaba era **qué modelo** usabas. Darles instrucciones de accesibilidad mejoró mucho a uno, y a otro lo empeoró.

Así que pedirlo bien ayuda, pero no es una garantía. La garantía es **mirarlo**.

### 3 · Pedirla bien

:::{tip} Predice
«Hazme una página para apuntarse al torneo». ¿Qué se va a tener que inventar?
:::

La hora, las rondas, la dirección, qué pasa al pulsar. Lo que no digas saldrá igual, y con la misma seguridad.

```
Haz una página para apuntarse al torneo de invierno de un club de ajedrez.

Datos, y ninguno más: sábado 16 de enero, a las 10:00. Siete rondas.
Calle del Alfil, 8. Si te falta alguno, pregúntame.

La usará gente de 8 a 80 años, casi toda con el móvil.

Pide nombre y correo, con su label. Si falta algo, que lo diga.
El envío todavía no existe: no digas que está confirmado.

HTML y CSS, en un solo archivo, sin librerías.
Explícame qué hace cada parte, y cómo compruebo que va bien.
```

| Parte | Para qué |
|---|---|
| Los datos, y «ninguno más» | Que no adorne con «más de 500 jugadores» |
| Quién la usará | Que decida el tamaño y el contraste pensando en alguien |
| Qué pasa si falta algo | El caso feo, que nadie pide |
| Lo que **no** existe | Que no finja que funciona |
| Sin librerías | Que puedas leerla entera |

### 4 · Que mire una máquina, y luego tú

Hay programas que revisan páginas. Uno muy usado es **axe**. Se lo pasamos a la primera página. De los siete fallos, vio **dos**:

| Fallo | ¿Lo ve axe? |
|---|---|
| El idioma | Sí |
| El contraste | Sí |
| Los campos sin rótulo | No: le vale el texto gris de dentro |
| El botón que no lo es | No: para él es un trozo de texto |
| Los 504 píxeles | No |
| La plaza confirmada | No |
| Las nueve rondas | No |

Pásalo siempre, porque tarda un segundo. Pero que salga limpio quiere decir «no he visto nada», y no «está bien».

### 5 · Cinco minutos tuyos

Con cualquier página, la haya hecho quien la haya hecho:

1. **Suelta el ratón.** Tabulador hasta el final. ¿Llegas a todo? ¿Ves dónde estás?
2. **Estrecha la ventana** todo lo que puedas. ¿Hay que ir de lado?
3. **Amplía al 200 %.** ¿Se pisa algo?
4. **Hazlo mal.** Sin rellenar, con un correo sin arroba, dos veces seguidas.
5. **Lee cada dato en voz alta** y pregúntate de dónde ha salido.
6. **Ábrela en un móvil de verdad**, en la calle.

Lo que falle, dilo con el fallo delante: «con el tabulador no llego a Apuntarme». Es mejor que «hazla más accesible». Y vuelve a mirar: al arreglar una cosa se puede romper otra.

### 6 · Si no la entiendes, no es tuya

Cuando se rompa, y se romperá, la llamada te llega a ti.

- Pregúntale qué hace cada parte. Lo que ni así entiendas, fuera.
- Si te pide instalar algo, [búscalo antes](https://ciberseguridad.antonychanes.com/capitulos/piezas): a veces se inventan el nombre de un paquete, y alguien lo registra con un programa malo dentro.
- Ninguna contraseña ni clave en la página. Todo lo que está en la página [lo puede leer cualquiera](01-navegador.md).

Para eso han servido los veintiséis capítulos de antes. No para escribir más rápido que una máquina: para saber si lo que ha escrito **vale**.

::::{div}
:class: afondo
### 7 · Que no se vuelva a romper

Lo que has mirado a mano una vez se puede dejar escrito, y que se mire solo en cada cambio. Con [Playwright](https://playwright.dev), que maneja un navegador de verdad:

```{literalinclude} ../proyectos/pruebas/torneo.spec.js
:language: javascript
```

La revisada pasa las cuatro, y la primera falla las cuatro. Está comprobado con las dos. Pídeselas también a la IA, pero antes de fiarte **rompe algo a propósito**: una prueba que nunca falla no prueba nada.

### 8 · De poco en poco

Pide un cambio, míralo y guárdalo. Luego, el siguiente. Si pides diez cosas a la vez y algo se rompe, no sabrás cuál ha sido. Con [Git](https://git.antonychanes.com), cada paso bueno queda guardado, y se puede volver.
::::

## Conexiones

- axe ve 2 de 7: un $\dfrac{2}{7} \approx 29\,\%$ **en esta página**. En otra será otro número. Para hablar de todas harían falta muchas páginas, y elegidas sin mirar.
- «Si está bien, no salen avisos» no es lo mismo que «si no salen avisos, está bien». La segunda es la **recíproca**, y es falsa.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "ciberseguridad", "ruta": "/capitulos/ordenes", "texto": "Cuando la que recibe las órdenes es la IA."}, {"libro": "git", "ruta": "/capitulos/pages", "texto": "Guardar cada paso, y publicarla."}, {"libro": "typescript", "ruta": "/capitulos/pruebas", "texto": "Pruebas que se repiten solas."}]}
```

## Y hasta aquí

En el primer capítulo, una página era algo que salía al escribir una dirección. Ahora sabes qué pasa entre medias:

- Que es un **texto**, y que cada etiqueta dice **qué es** cada cosa.
- Que todo son **cajas**, y por qué una gana a otra.
- Que no sabes en qué pantalla se verá, y que no hace falta saberlo.
- Que lo que se ve sale de lo que se **sabe**.
- Que hay quien no usa ratón, quien no ve, y quien tiene un móvil de hace seis años.
- Y que las herramientas hacen eso mismo, más deprisa.

El Peón de Papel no existe. Pero su página podría ser la de tu instituto, la de tu barrio o la tuya. Ábrela en un móvil, dásela a alguien y **no le digas nada**. Mira dónde se para.

Ahí empieza la siguiente versión.

## Ejercicios

1. **¿Qué falta en el encargo?** «Hazme una web para mi clínica dental, moderna y bonita». Escribe cuatro cosas que se va a inventar.

2. **Dilo mejor.** «El formulario no va bien, arréglalo». Escríbelo de manera que se pueda comprobar.

3. **¿Quién lo ve?** Un programa que revisa, o tú: una foto sin `alt`. Una foto con `alt="foto"`. Un teléfono con una cifra mal.

4. **¿Te fías?** Le preguntas «¿es accesible?» y contesta «Sí, cumple todas las normas». ¿Qué haces?

5. **Hazlo.** Pídele a una IA una página sencilla y hazle las siete preguntas. Apunta cuántas pasa. Arregla una tú, sin pedírselo.

::::{div}
:class: afondo
6. **Rompe la prueba.** ¿Qué cambiarías en la página revisada para que falle solo la del tabulador?

7. **Cuidado con el dos de siete.** Alguien dice: «axe encuentra el 29 % de los fallos». ¿Qué le contestas?
::::

## Solucionario

1. Por ejemplo: el horario, los precios, el teléfono y las opiniones de pacientes. Las opiniones inventadas, además, engañan a quien las lee.

2. «Si dejo el correo vacío y pulso Enviar, sale “Recibido”. Tiene que decir qué falta y no enviar nada».

3. La foto sin `alt`, el programa. La otra, tú: para el programa tiene texto, aunque no diga nada. El teléfono, solo tú.

4. Mirarlo. Con el tabulador, en 320 píxeles y sin rellenar. Tardas cinco minutos.

5. No hay una respuesta. Si pasa las siete, prueba con algo que se pueda pulsar: los interruptores y las contraseñas son de lo que peor les sale.

::::{div}
:class: afondo
6. Cambiar el `button` por un `div`. Falla solo esa. Y fíjate en lo que **no** falla: el formulario ya no se puede enviar, y las otras tres pruebas no se enteran. Falta una quinta: rellenarlo bien y ver que contesta.

7. Que son siete fallos, elegidos, de una sola página. Vale para enseñar que se le escapan cosas, y no para decir cuántas.
::::
