import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

function NodoCategoria({ nodo, nivel = 0 }) {
  const [expandido, setExpandido] = useState(true);
  const tieneHijos = nodo.hijos && nodo.hijos.length > 0;

  return (
    <div style={{ marginLeft: nivel * 20 + "px" }} className="nodo-categoria">
      <div className="nodo-titulo" onClick={() => setExpandido(!expandido)}>
        {tieneHijos && <span>{expandido ? "▼" : "▶"} </span>}
        {!tieneHijos && <span>📄 </span>}
        {nivel === 0 && "🏛️ "}
        {nivel === 1 && "📁 "}
        {nivel === 2 && "📂 "}
        <strong>{nodo.nombre}</strong>
      </div>
      {expandido && tieneHijos && (
        <div>
          {nodo.hijos.map((hijo, i) => (
            <NodoCategoria key={i} nodo={hijo} nivel={nivel + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function ArbolCategorias() {
  const [arbol, setArbol] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`${API}/categorias/arbol`)
      .then(res => setArbol(res.data))
      .catch(() => setError("Error al cargar las categorías"));
  }, []);

  if (error) return <p className="mensaje-error">❌ {error}</p>;
  if (!arbol) return <p>Cargando categorías...</p>;

  return (
    <div className="arbol-container">
      <h2>Jerarquía de Categorías</h2>
      <p className="arbol-descripcion">
        Explora las categorías haciendo clic en cada rama para expandir o colapsar.
      </p>
      <NodoCategoria nodo={arbol} nivel={0} />
    </div>
  );
}

export default ArbolCategorias;