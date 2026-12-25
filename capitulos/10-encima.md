---
title: "Encima y debajo"
subtitle: ¿Por qué se esconde detrás?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo es entero «A fondo»
Si vas por la ruta base, pasa al siguiente y vuelve el día que algo se te esconda detrás. Ese día llega.
:::

## Punto de partida

Dos carpetas en una mesa, una encima de la otra. En la de abajo metes una hoja y la pones **la primera de todas**.

¿Está por encima de la carpeta de arriba? No. Es la primera **de su carpeta**.

## La pregunta

El menú se despliega y se mete **detrás** de la foto. Le pones `z-index: 10`. Sigue detrás. Le pones 9999.

Sigue detrás. ¿Cuánto hay que poner?

## La idea

No es cuestión de cuánto. El `z-index` solo se compara **dentro de la misma carpeta**.

| | |
|---|---|
| Sin decir nada | Lo que va después en el HTML tapa a lo de antes |
| `position` | Saca algo de su sitio, o lo clava |
| `z-index` | Ordena lo que está en la misma carpeta |
| Una carpeta | Algunas propiedades la crean, y casi nunca avisan |

En inglés, la carpeta se llama *stacking context*.

## Construcción

### 1 · Salir de la fila

Cada caja va donde le toca, una detrás de otra. Con `position` cambias eso.

:::{tip} Predice
Una cinta con `top: 0`. ¿Con cuáles se queda arriba al bajar por la página?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "La cinta del torneo", "etiqueta": "1 · position", "idea": "Elige una y **baja por la página** del recuadro.", "marco": 230, "lee": "sitio", "html": "<h3>El Peón de Papel</h3><div class=\"cinta\">Torneo de invierno</div><p>Los lunes, iniciación.</p><p>Los martes, aperturas.</p><p>Los miércoles, finales de torre.</p><p>Los jueves, problemas de mate en dos.</p><p>Los viernes, partidas rápidas.</p><p>Los sábados, torneo.</p><p>En enero, el torneo de invierno.</p><p>En junio, simultáneas en la plaza.</p>", "css": ".cinta {\n  position: {modo};\n  top: {arriba}px;\n}", "base": ".hoja{padding:0 14px}h3{margin:0;padding:16px 0;font-size:20px;line-height:28px}.cinta{background:#7A1F36;color:#fff;padding:6px 10px;height:36px;box-sizing:border-box;width:200px}p{margin:0;padding:12px 0;height:46px;box-sizing:border-box}", "mandos": [{"nombre": "modo", "opciones": [["static", "static"], ["relative", "relative"], ["absolute", "absolute"], ["fixed", "fixed"], ["sticky", "sticky"]], "valor": "static"}, {"nombre": "arriba", "texto": "top", "min": 0, "max": 40, "valor": 0, "unidad": "px"}]}
```

Con `fixed` y con `sticky`. La diferencia es el sitio:

- **`fixed`** se sale de la página y se clava en la ventana. Lo de debajo sube a ocupar su hueco.
- **`sticky`** guarda su sitio, y solo se pega cuando llega arriba. Para una cabecera, casi siempre es la que quieres.

`absolute` se coloca respecto a la primera caja de fuera que tenga `position`. Si no hay ninguna, respecto a la página. Por eso se ven tantos `position: relative` sin nada más: marcan **de dónde se mide**.

### 2 · El 9999 que no sirve

El menú está dentro de la cabecera. La foto, fuera, con `z-index: 2`.

:::{tip} Predice
La cabecera tiene un 1. ¿Qué número necesita el menú para tapar la foto?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "El menú y la foto", "etiqueta": "2 · Carpetas", "idea": "Sube el número del menú. Después cambia el de la cabecera.", "lienzo": 320, "lee": "pila", "html": "<div class=\"cabecera\">El Peón de Papel<div class=\"menu\">Horario<br>Torneos<br>Apúntate</div></div><div class=\"foto\">Foto</div>", "css": ".cabecera {\n  position: relative;\n  z-index: {cab};\n}\n.menu {\n  position: absolute;\n  z-index: {menu};\n}\n.foto {\n  position: relative;\n  z-index: 2;\n}", "base": ".hoja{min-height:190px}.cabecera{background:#CDEAE5;padding:10px}.menu{left:120px;top:36px;background:#fff;border:2px solid #111;padding:8px 14px}.foto{margin-top:26px;height:110px;width:210px;background:#ECC9D2;padding:10px;box-sizing:border-box}", "mandos": [{"nombre": "menu", "opciones": [["1", "Menú: 1"], ["10", "Menú: 10"], ["9999", "Menú: 9999"]], "valor": "10"}, {"nombre": "cab", "opciones": [["1", "Cabecera: 1"], ["3", "Cabecera: 3"], ["auto", "Cabecera: auto"]], "valor": "1"}]}
```

**Ninguno.** La cabecera es una carpeta con un 1, y la foto tiene un 2. El menú va dentro, y sus 9999 no salen de ahí.

Se arregla en la cabecera: con un 3, sube la carpeta entera. O con `auto`, que es no hacer carpeta.

### 3 · Carpetas que nadie ha pedido

:::{tip} Predice
El menú está encima de la foto. Pones la tarjeta un poco transparente, al 99 %. ¿Cambia algo?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Una línea inocente", "etiqueta": "3 · Quién hace carpeta", "idea": "El menú lleva 9999 y la foto, 1. Cambia una sola línea de la tarjeta.", "lienzo": 320, "lee": "grupo", "html": "<div class=\"tarjeta\">Lunes<div class=\"menu\">Cambiar<br>Borrar</div></div><div class=\"foto\">Foto</div>", "css": ".tarjeta {\n  {linea};\n}\n.menu {\n  position: absolute;\n  z-index: 9999;\n}\n.foto {\n  position: relative;\n  z-index: 1;\n}", "base": ".hoja{min-height:160px}.tarjeta{background:#CDEAE5;padding:10px}.menu{left:120px;top:30px;background:#fff;border:2px solid #111;padding:8px 14px}.foto{margin-top:12px;height:100px;width:210px;background:#ECC9D2;padding:10px;box-sizing:border-box}", "mandos": [{"nombre": "linea", "opciones": [["opacity: 1", "opacity: 1"], ["opacity: 0.99", "opacity: 0.99"], ["transform: scale(1)", "transform: scale(1)"], ["isolation: isolate", "isolation: isolate"]], "valor": "opacity: 1"}]}
```

Cambia todo. A simple vista la tarjeta es la misma, pero ahora **es una carpeta**. Hacen carpeta, entre otras:

- `position` con un `z-index` que sea un número. `fixed` y `sticky`, siempre.
- `opacity` por debajo de 1.
- `transform`, `filter`, `clip-path` o `mask`.
- Una pieza de una fila o de una cuadrícula, si tiene `z-index`.
- `isolation: isolate`, que no hace **nada más**. Sirve para pedir una carpeta a propósito, y que los números de una pieza no se escapen.

Cuando algo se esconda, sube por sus cajas en el inspector hasta dar con la que hace carpeta. Ahí está el número que cuenta.

### 4 · La capa de arriba

Para menús, avisos y ventanas hay algo mejor que pelearse con los números. El navegador tiene una **capa por encima de todo**.

:::{tip} Predice
La tarjeta corta lo que se le sale. ¿Se verá entero el menú?
:::

```{anywidget} ../widgets/viva.mjs
{"titulo": "Por encima de todo", "etiqueta": "4 · popover", "idea": "Primero, el menú de siempre. Después, el mismo con `popover`.", "marco": 190, "lee": "capa", "ve": "<div class=\"tarjeta\">\n  Lunes\n  <div class=\"menu\" {modo}>…</div>\n</div>\n<div class=\"foto\">Foto</div>", "html": "<div class=\"tarjeta\">Lunes<div class=\"menu\">Cambiar<br>Borrar</div></div><div class=\"foto\">Foto</div>", "css": "", "base": ".hoja{padding:12px}.tarjeta{position:relative;z-index:0;overflow:hidden;background:#CDEAE5;padding:10px;height:58px;box-sizing:border-box}.menu{position:absolute;z-index:9999;inset:auto;margin:0;left:90px;top:14px;background:#fff;color:#111;border:2px solid #111;padding:8px 14px;font:inherit}.menu[popover]{position:fixed;left:102px;top:26px}.foto{position:relative;z-index:1;margin-top:-6px;height:90px;width:190px;background:#ECC9D2;padding:10px;box-sizing:border-box}", "mandos": [{"nombre": "modo", "opciones": [["style=\"z-index: 9999\"", "z-index: 9999"], ["popover", "popover"]], "valor": "style=\"z-index: 9999\""}]}
```

Con `popover`, sí. Ya no compite con nadie: ni lo tapan ni lo cortan. Con un botón, funciona **sin JavaScript**:

```{literalinclude} ../paginas/10-menu.html
:language: html
```

Se cierra al pulsar fuera o con la tecla Escape. Va en todos los navegadores desde enero de 2025. Volverás a verlo en el capítulo 15.

### 5 · Cuatro detalles

- **`sticky` que no se pega.** Le falta el `top`, o alguna caja de fuera tiene `overflow: hidden`. También deja de estar pegado cuando se acaba **su** caja.
- **`fixed` que se mueve.** Si una caja de fuera tiene `transform` o `filter`, deja de clavarse en la ventana y se clava en esa caja.
- **`z-index` sin `position`** no hace nada, salvo en una fila o en una cuadrícula.
- **Pegar una cosa a otra**, como una ayuda a su botón, ya se puede solo con CSS. Se llama *anchor positioning*, y está en todos los navegadores desde diciembre de 2026. Es recién llegado: quien no haya actualizado no lo verá.

## Conexiones

- Lo que está encima no lo decide un número, sino una **lista de números**: el de la carpeta de fuera, el de la siguiente, y así hasta la pieza. Se comparan como en el capítulo 5: el primero distinto decide.
- El menú es (1, 9999) y la foto, (2). Gana la foto en la primera comparación.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "python", "ruta": "/capitulos/funciones", "texto": "Un nombre que solo cuenta dentro de su función."}, {"libro": "typescript", "ruta": "/capitulos/pagina", "texto": "La página, cuando alguien pulsa un botón."}]}
```

## La grieta

Todo está en su sitio: la letra, las filas, la cuadrícula y lo que va encima. En **tu** pantalla.

La abres en el móvil. La letra sale diminuta, la foto se corta y para leer hay que mover la página de lado.

## Ejercicios

1. **¿Quién tapa?** Dos cajas que se montan, sin `position` ni `z-index`. ¿Cuál queda encima?

2. **¿Cuál usas?** Para cada cosa: una cabecera que se queda arriba al bajar; una pegatina «Nuevo» en la esquina de una tarjeta; un botón de ayuda siempre visible.

3. **No se pega.** Has escrito `.cabecera { position: sticky; }` y al bajar se va con la página. ¿Qué falta?

4. **La pegatina.** Con `position: absolute; top: 0; right: 0`, la pegatina sale en la esquina de la **página**. ¿Qué línea pones, y dónde?

5. **Busca la carpeta.** Un aviso con `z-index: 500` queda detrás de una foto con `z-index: 3`. El aviso está dentro de una tarjeta que al pasar el ratón crece con `transform: scale(1.05)`. ¿Qué pasa?

6. **Hazlo.** Abre `menu.html`, el de la parte 4, y quita la palabra `popover`. ¿Qué cambia?

## Solucionario

1. La que va después en el HTML.

2. `sticky`, `absolute` y `fixed`.

3. Dónde se pega: `top: 0`.

4. `position: relative`, en la tarjeta. Así se mide desde ella.

5. Al crecer, `transform` hace carpeta. El 500 se queda dentro, y la tarjeta, que no tiene número, va por debajo del 3 de la foto.

6. El menú se ve desde el principio, ocupa sitio en la página y el botón ya no hace nada.
