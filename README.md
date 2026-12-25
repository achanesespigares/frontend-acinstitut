# Mirar y ver · FrontEnd · cómo piensa una página

[![DOI](https://zenodo.org/badge/github/1510819957.svg)](https://doi.org/10.5281/zenodo.25641644)

Libro de FrontEnd de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo»). En <https://frontend.antonychanes.com>. Siete partes y 27 capítulos. La parte VII (24 a 27) caduca: lleva su fecha y se revisa cada mes (abajo se dice cómo).

```
capitulos/                 un fichero por capítulo
widgets/viva.mjs           una página viva: su CSS, el resultado de verdad y lo que mide
widgets/escribe.mjs        escribe HTML y mira qué cajas, qué índice o qué enlaces entiende el navegador
widgets/imagen.mjs         una foto que tarda, o que no llega
widgets/formulario.mjs     un formulario de verdad, que no envía nada
widgets/quien.mjs         qué regla gana, y por qué
widgets/contraste.mjs     la misma letra en casa y al sol
widgets/pide.mjs          lo que tu aparato ya ha dicho de ti
widgets/trabajo.mjs       cuánto tarda tu aparato en cada cosa
widgets/teclado.mjs       una página para recorrerla con las teclas, también desde el móvil
widgets/oye.mjs           lo que el navegador le cuenta a un lector de pantalla
widgets/carga.mjs         doce descargas grabadas, y lo que ha tardado la página que se lee
widgets/pagina.mjs        una página entera del club, con el ancho que elijas
widgets/hojas.mjs         la misma página, impresa en papel paso a paso
widgets/pintor.mjs        qué piezas toca cada versión de la misma página (a mano, React, Vue, Svelte, Astro)
widgets/revisa.mjs        siete preguntas a una página que parece terminada
widgets/elige.mjs          casos cortos para decidir
widgets/{rutas,hilo}.mjs   las dos rutas y «el mismo hilo en otros libros», comunes a la colección
paginas/                   las páginas completas que se copian y se abren con doble clic
proyectos/                 las mismas páginas con cada herramienta: su código, compila.mjs y medidas.json (sale paginas/{24,25,26})
comprobaciones/{01,05,06,11,14,19,22,24}.py lo que afirman el texto y los solucionarios, medido con Chromium, Firefox y WebKit si están
herramientas/graba-carga.py graba las descargas del capítulo 21 en un Chrome de verdad (carga.json)
herramientas/graba-hojas.py imprime con Chrome las hojas del capítulo 22 (paginas/hojas)
herramientas/vista.py      vista previa en una sola página, sin MyST
```

En `viva.mjs` nada está dibujado: el trozo de página se monta con el HTML y el CSS del capítulo, aislado del resto, y las medidas salen del navegador de quien lee. `LEE` dice qué se cuenta en cada caso.

## Revisar la parte VII

1. En `proyectos/`: `npm outdated`, sube las versiones en `package.json`, `npm install` y `node compila.mjs`. Salen las páginas y `medidas.json`.
2. `python3 comprobaciones/24.py` dice qué frase o qué número del texto ya no cuadra.
3. A mano: las recomendaciones de react.dev, vuejs.org, svelte.dev y docs.astro.build, la tabla de versiones del capítulo 26 y los estudios del 27.
4. Cambia la fecha de los cuatro capítulos.

## Cómo citarlo

Chanes Espigares, A. (2026). *Mirar y ver · FrontEnd · cómo piensa una página* (versión 0.1.0). AC Institut. <https://doi.org/10.5281/zenodo.25641645>

Ese DOI lleva siempre a la 0.1.0. Para recomendar el libro en general, usa <https://doi.org/10.5281/zenodo.25641644>, que lleva a la última versión.

## Licencia

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). © Antonio Chanes Espigares · AC Institut.
