// Llega sin parar a nadie, y escribe en un hueco que ya estaba guardado
const dia = new Date().getDay();
document.querySelector("#hoy").textContent =
  dia === 2 || dia === 4 ? "Hoy hay clase." : "Hoy no hay clase.";
