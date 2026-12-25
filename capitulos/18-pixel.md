---
title: "De un cambio a un píxel"
subtitle: ¿Cuánto trabajo le doy al navegador?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Este capítulo es entero «A fondo»
Si vas por la ruta base, pasa al siguiente y vuelve el día que algo vaya a tirones.
:::

## Punto de partida

Quieres cambiar algo en el salón. Hay tres precios:

- **Mover un cuadro.** Un minuto.
- **Pintar una pared.** Una tarde.
- **Tirar un tabique.** Hay que volver a medir la casa entera.

## La pregunta

Una animación pinta la página sesenta veces por segundo. Tiene **16 milésimas** para cada dibujo.

De lo que tú cambias, ¿qué es un cuadro, qué es una pared y qué es un tabique?

## La idea

Desde que cambias algo hasta que se ve, el navegador hace hasta cuatro cosas:

| Paso | Qué hace | Lo provoca |
|---|---|---|
| **Estilo** | Decide qué regla gana (capítulo 5) | Cualquier cambio |
| **Colocar** | Mide todas las cajas | `width`, `top`, `font-size`, añadir texto |
| **Pintar** | Rellena los píxeles | `color`, `background`, `box-shadow` |
| **Juntar** | Pone unas capas sobre otras | `transform`, `opacity` |

Quien provoca un paso, paga también **los de debajo**. Lo barato es entrar por el último.

## Construcción

### 1 · Medir y tocar, medir y tocar

Colocar es caro, y el navegador lo deja para el final: junta todos los cambios y mide **una vez**. Salvo que le preguntes una medida. Entonces tiene que ponerse a medir **ya**.

:::{tip} Predice
Dos programas que ponen 600 cajas al mismo ancho. El resultado es idéntico. ¿Cuántas veces más tarda el peor?
:::

```{anywidget} ../widgets/trabajo.mjs
{"modo": "mezcla", "titulo": "Seiscientas cajas", "etiqueta": "1 · Colocar", "idea": "El tiempo se mide en tu aparato, ahora. Repítelo: cambia un poco de una vez a otra."}
```

En el primero, cada vuelta **pregunta y cambia**. Al preguntar, hay que volver a medirlo todo, y son seiscientas veces. En el segundo se pregunta una vez, y luego se cambia todo.

La regla: **primero lee, después escribe**. Preguntan medidas `offsetWidth`, `getBoundingClientRect()`, `scrollTop` y otras parecidas.

### 2 · El que no depende de nadie

Dos bolas que hacen el mismo camino. Una cambia `left`. La otra, `transform`.

:::{tip} Predice
A mitad de camino, el programa se queda un segundo haciendo cuentas. ¿Qué bola se para?
:::

```{anywidget} ../widgets/trabajo.mjs
{"modo": "bolas", "titulo": "Dos bolas", "etiqueta": "2 · Juntar", "idea": "Pulsa y no pierdas de vista las dos."}
```

La página la lleva **una sola persona**: ejecuta tu programa, mide y pinta. Si está ocupada, no puede hacer nada más.

Pero `transform` y `opacity` no necesitan medir ni pintar. Solo hay que mover una capa ya pintada, y de eso puede encargarse **otra persona**. Lo hemos filmado en Chrome y en Firefox: `left` se queda clavada y `transform` no se para. En Safari no lo hemos podido filmar; si tienes uno, el dibujo te lo dice.

Por eso, para animar, casi siempre esas dos:

| En vez de animar | Anima |
|---|---|
| `left`, `top`, `margin` | `translate` |
| `width`, `height` | `scale` |
| `display`, `visibility` | `opacity` |

### 3 · El toque que no contesta

La misma persona atiende los toques. Si tu programa tarda, el botón **no reacciona**.

:::{tip} Predice
Un cálculo de 600 milésimas. Si lo partes en trozos, ¿acaba antes?
:::

```{anywidget} ../widgets/trabajo.mjs
{"modo": "espera", "titulo": "Un cálculo largo", "etiqueta": "3 · Contestar", "idea": "Pulsa los dos con 600. Después baja el mando y busca cuándo deja de molestar."}
```

No acaba antes. Pero **contesta** enseguida, y entre trozo y trozo la página atiende lo que haga falta.

```javascript
boton.addEventListener("click", async () => {
  aviso.textContent = "Calculando…";
  for (const trozo of trozos) {
    await new Promise((sigue) => setTimeout(sigue));   // deja pasar a los demás
    calcula(trozo);
  }
  aviso.textContent = "Calculado.";
});
```

Lo que has medido tiene nombre: **INP**, del toque al siguiente dibujo. Es una de las medidas con las que Google valora una página. Hasta **200** milésimas va bien. Por encima de **500**, mal. Volverá en el capítulo 21.

### 4 · ¿Qué precio tiene?

```{anywidget} ../widgets/elige.mjs
{"titulo": "Cuadro, pared o tabique", "etiqueta": "4 · El precio", "idea": "Cinco cambios. ¿Hasta dónde hay que volver?", "casos": [{"texto": "Al pasar por encima, la tarjeta sube un poco: `translate: 0 -4px`.", "opciones": ["Colocar", "Pintar", "Solo juntar"], "bien": 2, "porque": "Las demás ni se enteran. Se mueve la capa, y ya está."}, {"texto": "Al pasar por encima, la tarjeta sube un poco: `margin-top: -4px`.", "opciones": ["Colocar", "Pintar", "Solo juntar"], "bien": 0, "porque": "Se ve casi igual, pero ha cambiado de sitio de verdad. Hay que medir otra vez lo que tiene alrededor."}, {"texto": "El enlace pasa de vino a negro.", "opciones": ["Colocar", "Pintar", "Solo juntar"], "bien": 1, "porque": "Nada cambia de tamaño. Solo hay que rellenar otra vez esos píxeles."}, {"texto": "Un acordeón que se abre animando `height`.", "opciones": ["Colocar", "Pintar", "Solo juntar"], "bien": 0, "porque": "En **cada** dibujo hay que recolocar todo lo de debajo. En una página corta no se nota. En una larga, en un móvil, sí."}, {"texto": "Una ventana que aparece con `opacity`.", "opciones": ["Colocar", "Pintar", "Solo juntar"], "bien": 2, "porque": "Se pinta una vez, y después solo cambia lo transparente que está."}]}
```

### 5 · Míralo tú

En el inspector de Chrome hay una pestaña de rendimiento. Graba tres segundos mientras usas la página, y sale una tira de colores con los cuatro pasos y cuánto ha durado cada uno. Los trozos largos de tu programa vienen **marcados en rojo**.

En la misma pestaña puedes hacer que el ordenador vaya cuatro o seis veces más lento. Se parece más al móvil de tu tía que el tuyo.

**No arregles nada sin haberlo medido.** Casi siempre el culpable es otro.

### 6 · Cuatro detalles

- **Lo que no se ve, que espere.** `content-visibility: auto` en los apartados de una página larguísima hace que no se midan ni se pinten hasta que estén cerca. Desde septiembre de 2025.
- **`will-change` no es una vitamina.** Pide una capa por adelantado, y cada capa gasta memoria. Póntelo solo si has medido un problema, y quítalo después.
- **Los oídos que van deprisa.** `scroll` y `pointermove` avisan muchísimas veces. Apunta el dato, y pinta una sola vez por dibujo, con `requestAnimationFrame`.
- **Para cuentas largas de verdad**, un *worker*: otra persona, con su propio programa, que no puede tocar la página pero te pasa el resultado.

## Conexiones

- A 60 dibujos por segundo hay $1000 / 60 \approx 16{,}7$ milésimas para cada uno. En una pantalla de 120, la mitad.
- Colocar $n$ cajas cuesta, a ojo, proporcional a $n$. Hacerlo una vez por caja, a $n^2$. Con 600 cajas no son 600 más, sino 600 **veces** más.

```{anywidget} ../widgets/hilo.mjs
{"hilos": [{"libro": "typescript", "ruta": "/capitulos/bucle", "texto": "La cola de tareas, y quién va delante."}, {"libro": "c", "ruta": "/capitulos/rendimiento", "texto": "Medir antes de tocar, en otro mundo."}, {"libro": "mojo", "ruta": "/capitulos/hilos", "texto": "Repartir el trabajo entre varios."}]}
```

## La grieta

La página responde, trae sus datos y va fina. La has probado cien veces. Con el ratón.

Desenchúfalo.

## Ejercicios

1. **¿Dónde está el tabique?** De estos cuatro cambios, ¿cuáles obligan a colocar? `font-size`, `opacity`, `background-color`, `padding`.

2. **Reescríbelo.** Una tarjeta que se agranda al pasar por encima con `width: 110%`. ¿Con qué lo harías?

3. **Ordena.** Este trozo mide y cambia por turnos. Sepáralo en dos vueltas:

   ```javascript
   for (const c of columnas) {
     c.style.height = c.scrollHeight + "px";
   }
   ```

4. **Haz la cuenta.** Un programa tarda 90 milésimas. A 60 dibujos por segundo, ¿cuántos se pierden?

5. **Hazlo.** Graba tres segundos en la pestaña de rendimiento con una web que te parezca lenta. ¿Qué color manda?

6. **¿Quién ha sido?** Un botón tarda medio segundo en reaccionar. Su función dura 5 milésimas. ¿Puede ser?

## Solucionario

1. `font-size` y `padding`. El fondo, solo pintar. `opacity`, solo juntar.

2. Con `scale: 1.1`. Lo de alrededor no se mueve, que además es lo que casi siempre quieres.

3. Primero, `const altos = columnas.map((c) => c.scrollHeight)`. Después, otra vuelta que pone cada `height`. Si `columnas` no es una lista normal, antes `[...columnas]`.

4. $90 / 16{,}7 \approx 5{,}4$. Se pierden 5.

5. Depende de la web. En muchas manda el del programa, no el de colocar ni el de pintar.

6. Sí. Cuando has tocado, la página estaba ocupada con otra cosa. El toque ha tenido que esperar su turno.
