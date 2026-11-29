
import TaskItem from "./TaskItem.jsx";

function TaskList({
  tareas,
  cargando,
  error,
  cambiarEstado,
  eliminarTarea,
  editarTarea
}) {
  console.log("EDITAR TAREA RECIBIDA:", editarTarea);

  if (cargando) {
    return <p className="message">Cargando tareas...</p>;
  }

  if (error) {
    return <p className="message error">{error}</p>;
  }

  if (tareas.length === 0) {
    return (
      <p className="message">
        No hay tareas para mostrar.
      </p>
    );
  }

  return (
    <section className="task-list">
      <h2>Mis tareas</h2>

      {tareas.map((tarea) => (
        <TaskItem
          key={tarea.id}
          tarea={tarea}
          cambiarEstado={cambiarEstado}
          eliminarTarea={eliminarTarea}
          editarTarea={editarTarea}
        />
      ))}
    </section>
  );
}

export default TaskList;
