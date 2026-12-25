// Hace una tarjeta con los datos que le dan
export function tarjeta(clase, alApuntar) {
  const caja = document.createElement("article");
  caja.className = "clase";
  caja.innerHTML = `
    <h2></h2>
    <p>Quedan <b></b></p>
    <label>Tu nombre <input></label>
    <button>Apuntarme</button>`;
  caja.querySelector("h2").textContent = clase.nombre;
  caja.querySelector("b").textContent = clase.libres;
  caja.querySelector("button").disabled = clase.libres === 0;
  caja.querySelector("button").addEventListener("click", () => alApuntar(clase, caja));
  return caja;
}
