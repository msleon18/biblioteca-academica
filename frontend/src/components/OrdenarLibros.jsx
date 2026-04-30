function OrdenarLibros({ onOrdenar }) {
  return (
    <div className="ordenar-libros">
      <label>Ordenar por: </label>
      <select onChange={(e) => onOrdenar(e.target.value)}>
        <option value="titulo">Título</option>
        <option value="autor">Autor</option>
        <option value="anio">Año</option>
        <option value="disponible">Disponibilidad</option>
      </select>
    </div>
  );
}

export default OrdenarLibros;