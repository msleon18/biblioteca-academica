function CatalogoLibros({ libros, onEliminar, onEditar }) {
  if (libros.length === 0) {
    return <p className="sin-resultados">No se encontraron libros.</p>;
  }

  return (
    <div>
      <h2>Catálogo de Libros ({libros.length})</h2>
      <table className="tabla-libros">
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Categoría</th>
            <th>Año</th>
            <th>Disponible</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {libros.map((libro) => (
            <tr key={libro.id}>
              <td>{libro.titulo}</td>
              <td>{libro.autor}</td>
              <td>{libro.categoria}</td>
              <td>{libro.anio}</td>
              <td>{libro.disponible ? "✅ Sí" : "❌ No"}</td>
              <td>
                <button className="btn-editar" onClick={() => onEditar(libro)}>Editar</button>
                <button className="btn-eliminar" onClick={() => onEliminar(libro.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CatalogoLibros;