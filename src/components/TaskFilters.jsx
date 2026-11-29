
function TaskFilters({
  busqueda,
  setBusqueda,
  filtro,
  setFiltro,
  prioridad,
  setPrioridad,
  orden,
  setOrden,
  categoria,
  setCategoria
}) {
  return (
    <section className="filters">
      <input
        type="text"
        placeholder="Buscar tarea..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <select
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      >
        <option value="Todas">Todas las tareas</option>
        <option value="Pendientes">Pendientes</option>
        <option value="Completadas">Completadas</option>
      </select>

      <select
        value={prioridad}
        onChange={(e) => setPrioridad(e.target.value)}
      >
        <option value="Todas">Todas las prioridades</option>
        <option value="Alta">Prioridad alta</option>
        <option value="Media">Prioridad media</option>
        <option value="Baja">Prioridad baja</option>
      </select>

      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="Todas">Todas las categorías</option>
        <option value="Universidad">Universidad</option>
        <option value="Trabajo">Trabajo</option>
        <option value="Personal">Personal</option>
        <option value="Estudio">Estudio</option>
        <option value="Otros">Otros</option>
      </select>

      <select
        value={orden}
        onChange={(e) => setOrden(e.target.value)}
      >
        <option value="ninguno">Orden original</option>
        <option value="prioridad">Por prioridad</option>
        <option value="fecha">Por fecha de entrega</option>
        <option value="nombre">Por nombre</option>
      </select>
    </section>
  );
}

export default TaskFilters;
