import { clases } from "../comun/clases.js";
import { tarjeta } from "./tarjeta.js";

function pinta() {
  document.querySelector("#total").textContent = clases.reduce((a, c) => a + c.libres, 0);
  document.querySelector("#lista").replaceChildren(...clases.map((c) => tarjeta(c, apunta)));
}

function apunta(clase) {
  clase.libres = clase.libres - 1;
  pinta();                                   // todo otra vez
}

pinta();
