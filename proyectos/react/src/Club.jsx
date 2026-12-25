import { useState } from "react";
import { clases } from "../../comun/clases.js";

function Clase({ nombre, libres, alApuntar }) {
  return (
    <article className="clase">
      <h2>{nombre}</h2>
      <p>Quedan <b>{libres}</b></p>
      <label>Tu nombre <input /></label>
      <button disabled={libres === 0} onClick={alApuntar}>Apuntarme</button>
    </article>
  );
}

export default function Club() {
  const [lista, setLista] = useState(clases);
  const total = lista.reduce((a, c) => a + c.libres, 0);

  function apunta(nombre) {
    setLista(lista.map((c) => (c.nombre === nombre ? { ...c, libres: c.libres - 1 } : c)));
  }

  return (
    <>
      <h1>Sillas libres</h1>
      <p className="total">En el club quedan <b>{total}</b></p>
      <div className="lista">
        {lista.map((c) => (
          <Clase key={c.nombre} nombre={c.nombre} libres={c.libres} alApuntar={() => apunta(c.nombre)} />
        ))}
      </div>
    </>
  );
}
