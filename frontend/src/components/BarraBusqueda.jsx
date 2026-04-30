import { useState } from "react";

function BarraBusqueda({ onBuscar }) {
  const [texto, setTexto] = useState("");

  const handleChange = (e) => {
    setTexto(e.target.value);
    onBuscar(e.target.value);
  };

  const limpiar = () => {
    setTexto("");
    onBuscar("");
  };

  return (
    <div className="barra-busqueda">
      <input
        type="text"
        placeholder="🔍 Buscar por título, autor, ISBN o categoría..."
        value={texto}
        onChange={handleChange}
      />
      {texto && <button onClick={limpiar}>✕</button>}
    </div>
  );
}

export default BarraBusqueda;