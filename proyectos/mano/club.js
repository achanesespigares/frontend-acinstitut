import { clases } from "../comun/clases.js";
import { tarjeta } from "./tarjeta.js";

const cajas = clases.map((c) => tarjeta(c, apunta));
document.querySelector("#lista").append(...cajas);

function alDia() {
  document.querySelector("#total").textContent = clases.reduce((a, c) => a + c.libres, 0);
  clases.forEach((c, i) => {
    cajas[i].querySelector("b").textContent = c.libres;
    cajas[i].querySelector("button").disabled = c.libres === 0;
  });
}

function apunta(clase) {
  clase.libres = clase.libres - 1;
  alDia();                                   // las mismas cajas, con lo nuevo
}

alDia();
