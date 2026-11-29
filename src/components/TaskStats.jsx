
function TaskStats({ tareas }) {
  const total = tareas.length;

  const completadas = tareas.filter(
    (tarea) => tarea.completed
  ).length;

  const pendientes = total - completadas;

  const progreso = total === 0
    ? 0
    : Math.round((completadas / total) * 100);

  // Obtener la fecha actual
  const hoy = new Date();
  const fechaHoy = [
    hoy.getFullYear(),
    String(hoy.getMonth() + 1).padStart(2, "0"),
    String(hoy.getDate()).padStart(2, "0")
  ].join("-");

  // Calcular los próximos tres días
  const limite = new Date();
  limite.setDate(limite.getDate() + 3);

  const fechaLimite = [
    limite.getFullYear(),
    String(limite.getMonth() + 1).padStart(2, "0"),
    String(limite.getDate()).padStart(2, "0")
  ].join("-");

  // Contar tareas vencidas
  const vencidas = tareas.filter(
    (tarea) =>
      !tarea.completed &&
      tarea.dueDate &&
      tarea.dueDate < fechaHoy
  ).length;

  // Contar tareas próximas a vencer
  const proximas = tareas.filter(
    (tarea) =>
      !tarea.completed &&
      tarea.dueDate &&
      tarea.dueDate >= fechaHoy &&
      tarea.dueDate <= fechaLimite
  ).length;

  return (
    <section className="stats">
      <div className="stat-card">
        <span>Total de tareas</span>
        <h2>{total}</h2>
      </div>

      <div className="stat-card">
        <span>Pendientes</span>
        <h2>{pendientes}</h2>
      </div>

      <div className="stat-card">
        <span>Completadas</span>
        <h2>{completadas}</h2>
      </div>

      <div className="stat-card">
        <span>Tareas vencidas</span>
        <h2>{vencidas}</h2>
      </div>

      <div className="stat-card">
        <span>Próximas a vencer</span>
        <h2>{proximas}</h2>
      </div>

      <div className="stat-card progress-card">
        <div className="progress-header">
          <span>Progreso general</span>
          <strong>{progreso}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progreso}%` }}
          ></div>
        </div>

        <small>
          {completadas} de {total} tareas completadas
        </small>
      </div>
    </section>
  );
}

export default TaskStats;
