import { useState, useEffect } from "react";

const categorias = [
  "Algoritmos", "Programación", "Desarrollo Web",
  "Redes", "Seguridad Informática", "Matemáticas",
  "Física", "Filosofía", "Historia"
];

function FormularioLibro({ onGuardar, libroEditar, onCancelar }) {
  const [form, setForm] = useState({
    titulo: "", autor: "", isbn: "",
    categoria: "Algoritmos", anio: 2024, disponible: true
  });

  useEffect(() => {
    if (libroEditar) setForm(libroEditar);
  }, [libroEditar]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar({ ...form, anio: parseInt(form.anio) });
  };

  return (
    <div className="formulario-container">
      <h2>{libroEditar ? "Editar Libro" : "Registrar Nuevo Libro"}</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <label>Título</label>
        <input name="titulo" value={form.titulo} onChange={handleChange} required />

        <label>Autor</label>
        <input name="autor" value={form.autor} onChange={handleChange} required />

        <label>ISBN</label>
        <input name="isbn" value={form.isbn} onChange={handleChange} required />

        <label>Categoría</label>
        <select name="categoria" value={form.categoria} onChange={handleChange}>
          {categorias.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <label>Año</label>
        <input name="anio" type="number" value={form.anio} onChange={handleChange} required />

        <label className="checkbox-label">
          <input name="disponible" type="checkbox" checked={form.disponible} onChange={handleChange} />
          Disponible
        </label>

        <div className="form-botones">
          <button type="submit" className="btn-guardar">
            {libroEditar ? "Actualizar" : "Registrar"}
          </button>
          <button type="button" className="btn-cancelar" onClick={onCancelar}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}

export default FormularioLibro;