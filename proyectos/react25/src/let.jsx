import { createRoot } from "react-dom/client";

function Clase() {
  let libres = 3;

  function apunta() {
    libres = libres - 1;
    console.log("La variable vale", libres);
  }

  return (
    <article className="clase">
      <h2>Finales</h2>
      <p>Quedan <b>{libres}</b></p>
      <button onClick={apunta}>Apuntarme</button>
    </article>
  );
}

createRoot(document.querySelector("#club")).render(<Clase />);
