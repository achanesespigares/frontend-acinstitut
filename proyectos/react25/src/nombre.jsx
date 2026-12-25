import { createRoot } from "react-dom/client";
import { useState } from "react";

function Lista() {
  const [clases, setClases] = useState(["Finales", "Rápidas"]);

  return (
    <>
      <button onClick={() => setClases(["Iniciación", ...clases])} disabled={clases.length > 2}>Añadir Iniciación</button>
      <ul>
        {clases.map((c) => (
          <li key={c}>
            <label>{c}: notas <input /></label>
          </li>
        ))}
      </ul>
    </>
  );
}

createRoot(document.querySelector("#club")).render(<Lista />);
