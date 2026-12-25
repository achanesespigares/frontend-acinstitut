import { createRoot } from "react-dom/client";
import { useState } from "react";

function Clase() {
  const [libres, setLibres] = useState(3);

  function apunta() {
    setLibres(libres - 1);
  }

  return (
    <article className="clase">
      <h2>Finales</h2>
      <p>Quedan <b>{libres}</b></p>
      <button onClick={apunta} disabled={libres === 0}>Apuntarme</button>
    </article>
  );
}

createRoot(document.querySelector("#club")).render(<Clase />);
