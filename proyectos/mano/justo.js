import { clases } from "../comun/clases.js";
import { tarjeta } from "./tarjeta.js";

document.querySelector("#total").textContent = clases.reduce((a, c) => a + c.libres, 0);
document.querySelector("#lista").append(...clases.map((c) => tarjeta(c, apunta)));

function apunta(clase, caja) {
  clase.libres = clase.libres - 1;
  caja.querySelector("b").textContent = clase.libres;   // solo ese número
  caja.querySelector("button").disabled = clase.libres === 0;
}
