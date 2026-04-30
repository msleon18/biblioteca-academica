import { useState, useEffect } from "react";
import axios from "axios";
import CatalogoLibros from "./components/CatalogoLibros";
import FormularioLibro from "./components/FormularioLibro";
import BarraBusqueda from "./components/BarraBusqueda";
import OrdenarLibros from "./components/OrdenarLibros";
import ArbolCategorias from "./components/ArbolCategorias";
import "./App.css";

const API = "http://127.0.0.1:8000";

function App() {
  const [libros, setLibros] = useState([]);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [libroEditar, setLibroEditar] = useState(null);
  const [vista, setVista] = useState("catalogo");

  const cargarLibros = async () => {
    try {
      const res = await axios.get(`${API}/libros`);
      setLibros(res.data);
    } catch {
      setError("Error al cargar los libros");
    }
  };

  useEffect(() => {
    cargarLibros();
  }, []);

  const mostrarMensaje = (msg, esError = false) => {
    if (esError) setError(msg);
    else setMensaje(msg);
    setTimeout(() => { setMensaje(null); setError(null); }, 3000);
  };

  const buscar = async (texto) => {
    if (!texto.trim()) { cargarLibros(); return; }
    try {
      const res = await axios.get(`${API}/libros/buscar?texto=${texto}`);
      setLibros(res.data);
    } catch {
      mostrarMensaje("Error en la búsqueda", true);
    }
  };

  const ordenar = async (campo) => {
    try {
      const res = await axios.get(`${API}/libros/ordenar?campo=${campo}`);
      setLibros(res.data);
    } catch {
      mostrarMensaje("Error al ordenar", true);
    }
  };

  const guardarLibro = async (libro) => {
    try {
      if (libroEditar !== null) {
        await axios.put(`${API}/libros/${libroEditar.id}`, libro);
        mostrarMensaje("Libro actualizado correctamente");
      } else {
        await axios.post(`${API}/libros`, libro);
        mostrarMensaje("Libro registrado correctamente");
      }
      setLibroEditar(null);
      setVista("catalogo");
      cargarLibros();
    } catch {
      mostrarMensaje("Error al guardar el libro", true);
    }
  };

  const eliminarLibro = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este libro?")) return;
    try {
      await axios.delete(`${API}/libros/${id}`);
      mostrarMensaje("Libro eliminado correctamente");
      cargarLibros();
    } catch {
      mostrarMensaje("Error al eliminar el libro", true);
    }
  };

  const editarLibro = (libro) => {
    setLibroEditar(libro);
    setVista("formulario");
  };

  return (
    <div className="app">
      <header className="header">
        <h1>📚 Biblioteca Académica</h1>
        <nav>
          <button onClick={() => { setVista("catalogo"); setLibroEditar(null); }}>Catálogo</button>
          <button onClick={() => { setVista("formulario"); setLibroEditar(null); }}>Nuevo Libro</button>
          <button onClick={() => setVista("categorias")}>Categorías</button>
        </nav>
      </header>

      {mensaje && <div className="mensaje-exito">✅ {mensaje}</div>}
      {error && <div className="mensaje-error">❌ {error}</div>}

      {vista === "catalogo" && (
        <main>
          <div className="controles">
            <BarraBusqueda onBuscar={buscar} />
            <OrdenarLibros onOrdenar={ordenar} />
          </div>
          <CatalogoLibros libros={libros} onEliminar={eliminarLibro} onEditar={editarLibro} />
        </main>
      )}

      {vista === "formulario" && (
        <main>
          <FormularioLibro onGuardar={guardarLibro} libroEditar={libroEditar} onCancelar={() => { setVista("catalogo"); setLibroEditar(null); }} />
        </main>
      )}

      {vista === "categorias" && (
        <main>
          <ArbolCategorias />
        </main>
      )}
    </div>
  );
}

export default App;