
import { useState } from "react";

function TaskItem({ tarea, cambiarEstado, eliminarTarea, editarTarea }) {
  const [editando, setEditando] = useState(false);
  const [titulo, setTitulo] = useState(tarea.title);
  const [descripcion, setDescripcion] = useState(tarea.description);
  const [prioridad, setPrioridad] = useState(tarea.priority);
  const [categoria, setCategoria] = useState(tarea.category || "Universidad");
  const [fechaLimite, setFechaLimite] = useState(tarea.dueDate || "");

  const guardarCambios = () => {
    if (titulo.trim() === "") {
      alert("El título no puede estar vacío");
      return;
    }

    editarTarea(tarea.id, {
      title: titulo.trim(),
      description: descripcion,
      priority: prioridad,
      category: categoria,
      dueDate: fechaLimite,
    });

    setEditando(false);
  };

  const cancelarEdicion = () => {
    setTitulo(tarea.title);
    setDescripcion(tarea.description);
    setPrioridad(tarea.priority);
    setCategoria(tarea.category || "Universidad");
    setFechaLimite(tarea.dueDate || "");
    setEditando(false);
  };

  const formatearFecha = (fecha) => {
    if (!fecha) return "";

    const [anio, mes, dia] = fecha.split("-");
    return `${dia}/${mes}/${anio}`;
  };

  const obtenerEstadoFecha = () => {
    if (!tarea.dueDate || tarea.completed) return null;

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const fechaEntrega = new Date(`${tarea.dueDate}T00:00:00`);
    const diferencia = Math.round(
      (fechaEntrega - hoy) / (1000 * 60 * 60 * 24)
    );

    if (diferencia < 0) {
      return { texto: "Vencida", clase: "overdue" };
    }

    if (diferencia <= 3) {
      return { texto: "Próxima a vencer", clase: "due-soon" };
    }

    return { texto: "A tiempo", clase: "on-time" };
  };

  const estadoFecha = obtenerEstadoFecha();

  return (
    <article className={`task-item ${tarea.completed ? "completed" : ""}`}>
      <div className="task-info">
        {editando ? (
          <>
            <input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Título"
            />

            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Descripción"
            />

            <select
              value={prioridad}
              onChange={(e) => setPrioridad(e.target.value)}
            >
              <option value="Alta">Alta</option>
              <option value="Media">Media</option>
              <option value="Baja">Baja</option>
            </select>

            <label>Categoría</label>

            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="Universidad">Universidad</option>
              <option value="Trabajo">Trabajo</option>
              <option value="Personal">Personal</option>
              <option value="Estudio">Estudio</option>
              <option value="Otros">Otros</option>
            </select>

            <label>Fecha de entrega</label>

            <input
              type="date"
              value={fechaLimite}
              onChange={(e) => setFechaLimite(e.target.value)}
            />
          </>
        ) : (
          <>
            <h3>{tarea.title}</h3>
            <p>{tarea.description}</p>

            <span className={`priority ${tarea.priority.toLowerCase()}`}>
              Prioridad: {tarea.priority}
            </span>

            <span className="task-category">
              {tarea.category || "Sin categoría"}
            </span>

            {tarea.dueDate && (
              <div className="task-due-date">
                <span>📅</span>
                <span>Entrega: {formatearFecha(tarea.dueDate)}</span>
              </div>
            )}

            {estadoFecha && (
              <div className={`date-status ${estadoFecha.clase}`}>
                {estadoFecha.texto}
              </div>
            )}
          </>
        )}
      </div>

      <div className="task-actions">
        {editando ? (
          <>
            <button
              type="button"
              className="save-button"
              onClick={guardarCambios}
            >
              Guardar
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={cancelarEdicion}
            >
              Cancelar
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="edit-button"
              onClick={() => setEditando(true)}
            >
              Editar
            </button>

            <button
              type="button"
              className="complete-button"
              onClick={() => cambiarEstado(tarea.id)}
            >
              {tarea.completed ? "Reabrir" : "Completar"}
            </button>

            <button
              type="button"
              className="delete-button"
              onClick={() => eliminarTarea(tarea.id)}
            >
              Eliminar
            </button>
          </>
        )}
      </div>
    </article>
  );
}

export default TaskItem;
