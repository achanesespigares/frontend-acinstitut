---
title: "Enlaces e imágenes"
subtitle: ¿Y si la foto no llega?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Le lees un periódico por teléfono a tu abuela. Llegas a una foto.

No dices «hay una foto» y sigues. Tampoco describes cada píxel. Dices lo que hace falta para entender la noticia: «salen los dos campeones, dándose la mano».

## La pregunta

Una foto puede tardar, o no llegar nunca. Y hay quien no la ve aunque llegue.

¿Qué queda en su lugar?

## La idea

Un enlace y una imagen se parecen: los dos **señalan algo que está en otro sitio**. Y los dos necesitan unas palabras.

| | Adónde señala | Las palabras |
|---|---|---|
| Enlace, `a` | `href` | Lo que va dentro |
| Imagen, `img` | `src` | `alt`, el texto alternativo |

## Construcción

### 1 · La dirección

:::{tip} Predice
Estás en `/torneos/2026.html` y un enlace dice `horario.html`. ¿Busca el horario en la carpeta de los torneos, o en la primera?
:::

```{anywidget} ../widgets/escribe.mjs
{"titulo": "Seis maneras de decir adónde", "etiqueta": "1 · La dirección", "idea": "La página del ejemplo es `https://peon.example/torneos/2026.html`. Cambia un `href` y mira la última columna.", "lee": "enlaces", "desde": "https://peon.example/torneos/2026.html", "alto": 190, "base": "a{display:block;margin-bottom:6px;color:#7A1F36}", "casos": [{"nombre": "Direcciones", "html": "<a href=\"horario.html\">Horario</a>\n<a href=\"../fotos/\">Fotos</a>\n<a href=\"/socios/alta.html\">Hazte socio</a>\n<a href=\"#bases\">Las bases</a>\n<a href=\"https://git.antonychanes.com\">El libro de Git</a>\n<a href=\"mailto:hola@peon.example\">Escríbenos</a>", "nota": "Estamos en `/torneos/2026.html`. Fíjate en qué cambia con cada comienzo."}]}
```

| Empieza por | Se busca |
|---|---|
| Un nombre | En la **misma carpeta** que la página |
| `../` | En la carpeta de fuera |
| `/` | Desde el principio de la web |
| `#` | En esta misma página, donde ponga ese `id` |
| `https://` | En otra web |

Menos la de `#`, funcionan igual para las imágenes. Y ojo: en muchos servidores `Torre.jpg` y `torre.jpg` son dos archivos distintos. En tu ordenador puede que no, y por eso falla al publicar.

### 2 · El texto del enlace

```{anywidget} ../widgets/escribe.mjs
{"titulo": "Lo que se lee", "etiqueta": "2 · El texto", "idea": "Quien usa un lector de pantalla puede pedir la lista de enlaces, sin lo de alrededor. Lee solo la primera columna.", "lee": "enlaces", "desde": "https://peon.example/", "alto": 150, "base": "a{color:#7A1F36}p{margin:0 0 8px}", "casos": [{"nombre": "«Aquí»", "html": "<p>Para ver el horario, pincha <a href=\"horario.html\">aquí</a>.</p>\n<p>Para las fotos, pincha <a href=\"fotos.html\">aquí</a>.</p>\n<p>¿Quieres ser socio? <a href=\"alta.html\">Leer más</a></p>", "nota": "Aquí, aquí y leer más. **¿Adónde va cada uno?**"}, {"nombre": "Con sentido", "html": "<p>Consulta el <a href=\"horario.html\">horario</a>.</p>\n<p>Mira las <a href=\"fotos.html\">fotos del último torneo</a>.</p>\n<p><a href=\"alta.html\">Hazte socio</a></p>", "nota": "Se entienden **sueltos**. Y además hay más letra donde acertar con el dedo."}]}
```

### 3 · Una foto que tarda

La foto llega **después** que el texto. Mientras tanto, el navegador no sabe cuánto mide.

:::{tip} Predice
Estás leyendo la frase de debajo y llega la foto. ¿Qué le pasa a la frase?
:::

```{anywidget} ../widgets/imagen.mjs
{"titulo": "La foto de la torre", "etiqueta": "3 · Tarda, o no llega", "idea": "Prueba primero sin marcar nada. Mientras carga, intenta leer la frase de debajo."}
```

Con `width` y `height`, el navegador guarda el hueco **antes** de tener la foto, y nada salta. Son las medidas del archivo, en píxeles. Que luego se vea más pequeña o se adapte al móvil es cosa del CSS, en el capítulo 11.

### 4 · Qué poner en `alt`

```{anywidget} ../widgets/elige.mjs
{"titulo": "¿Qué texto lleva esta foto?", "etiqueta": "4 · El texto alternativo", "idea": "El `alt` es lo que dirías si leyeras la página **por teléfono**.", "casos": [{"texto": "La foto de una partida, en una noticia sobre el torneo.", "opciones": ["`alt=\"foto\"`", "`alt=\"Dos jugadoras, en la última ronda del torneo\"`", "`alt=\"IMG_2041.jpg\"`"], "bien": 1, "porque": "Dice lo que aporta. No hace falta empezar por «foto de»: ya se sabe que es una imagen."}, {"texto": "Una fila de peones dibujados que separa dos apartados.", "opciones": ["`alt=\"\"`", "`alt=\"Peones decorativos\"`", "Sin `alt`"], "bien": 0, "porque": "Es un adorno. Con el `alt` **vacío**, el lector de pantalla se la salta. Si no pones el atributo, algunos leen el nombre del archivo."}, {"texto": "El logotipo del club, que es un enlace a la portada.", "opciones": ["`alt=\"Un peón blanco sobre fondo vino\"`", "`alt=\"El Peón de Papel, inicio\"`", "`alt=\"\"`"], "bien": 1, "porque": "Lo que importa es **adónde lleva**. Si lo dejas vacío, el enlace se queda sin nombre."}, {"texto": "Un cartel con la fecha y la hora del torneo. No están escritas en otro sitio.", "opciones": ["`alt=\"Cartel del torneo\"`", "`alt=\"Torneo de invierno: sábado 16 de enero, a las 10:00\"`"], "bien": 1, "porque": "El texto de la imagen tiene que estar en alguna parte. Mejor aún: escríbelo también en la página."}, {"texto": "Una gráfica con los puntos de veinte jugadores.", "opciones": ["Los veinte números, en el `alt`", "Un resumen corto en el `alt`, y los datos en una tabla"], "bien": 1, "porque": "El `alt` es una frase. Si hace falta más, va en la página, y así le sirve a todo el mundo."}]}
```

Un truco: borra la imagen y pon el `alt` en su sitio. Si la página se sigue entendiendo, está bien.

### 5 · La página del club, con enlaces y foto

```{literalinclude} ../paginas/03-club.html
:language: html
```

::::{div}
:class: afondo
### 6 · Que cargue solo lo que se ve

Con `loading="lazy"`, una foto que está muy abajo no se pide hasta que te acercas. Va bien para las de abajo. Para la primera, la que se ve al entrar, es al revés: la retrasa.

### 7 · Un pie de foto de verdad

`figure` junta la imagen con su pie, `figcaption`. El pie lo lee todo el mundo. El `alt`, solo quien no ve la foto. Por eso no se repiten: el `alt` dice qué se ve, y el pie, qué tiene que ver con lo que cuentas.

```html
<figure>
  <img src="final.jpg" width="640" height="360"
       alt="Rey y torre blancos contra un rey negro, arrinconado">
  <figcaption>Así acabó la última partida del torneo.</figcaption>
</figure>
```

### 8 · Abrir en otra pestaña

`target="_blank"` abre el enlace en una pestaña nueva. Quien quiera eso ya sabe hacerlo, y quien no, se pierde: el botón de volver no funciona. Guárdalo para cuando irse haría perder algo, como un formulario a medias, y avisa en el texto.
::::

## Conexiones

- Las páginas y sus enlaces forman un **grafo dirigido**: que A enlace con B no quiere decir que B enlace con A.
- Una dirección como `horario.html` es **relativa**: solo significa algo si sabes desde dónde se mira. Como un vector, que necesita un punto de partida para llegar a un sitio.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "ciberseguridad", "ruta": "/capitulos/abrir", "texto": "La misma foto, cortada en trozos que viajan por su cuenta."}, {"libro": "ciberseguridad", "ruta": "/capitulos/mensaje", "texto": "Un enlace que dice una cosa y lleva a otra."}]}
```

## La grieta

La página ya informa. Ahora el club quiere que la gente se apunte desde ella.

Alguien escribe su nombre, se olvida del correo y pulsa el botón. ¿Quién se lo dice?

## Ejercicios

1. **¿Dónde busca?** Estás en `/fotos/2026/enero.html`. ¿Adónde llevan `febrero.html`, `../2025/enero.html` y `/index.html`?

2. **En mi ordenador funciona.** La foto se ve en tu ordenador y no en la web publicada. El código dice `src="C:\Fotos\torre.jpg"`. ¿Qué pasa?

3. **Arregla el texto.** «Para descargar las bases del torneo en PDF, haz clic aquí».

4. **¿Vacío o no?** ¿Qué `alt` le pones a una lupa que está dentro del botón de buscar, si el botón no lleva ninguna palabra?

5. **Hazlo.** Pon una foto tuya en la página del club, con sus medidas y su `alt`. Después cambia una letra del `src` y recarga. ¿Se entiende?

::::{div}
:class: afondo
6. **El pie y el `alt`.** Una foto lleva el pie «El equipo juvenil, en Girona». Propón un `alt`.
::::

## Solucionario

1. A `/fotos/2026/febrero.html`, a `/fotos/2025/enero.html` y a la portada.

2. Esa dirección es de **tu** ordenador. En el de los demás no existe. Copia la foto junto a la página y pon `src="torre.jpg"`.

3. «Descarga las [bases del torneo, en PDF]». El enlace es lo que va entre corchetes, y dice también el formato.

4. `alt="Buscar"`. Es lo único que dice para qué sirve el botón.

5. Se tiene que entender qué falta. Si solo sale un cuadro roto, revisa el `alt`.

::::{div}
:class: afondo
6. Lo que se ve y el pie no dice: «Seis chicas y chicos con camiseta vino, delante de un tablero gigante».
::::
