
function TaskNotifications({ tareas }) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const fechaHoy = [
    hoy.getFullYear(),
    String(hoy.getMonth() + 1).padStart(2, "0"),
    String(hoy.getDate()).padStart(2, "0")
  ].join("-");

  const limite = new Date(hoy);
  limite.setDate(limite.getDate() + 3);

  const fechaLimite = [
    limite.getFullYear(),
    String(limite.getMonth() + 1).padStart(2, "0"),
    String(limite.getDate()).padStart(2, "0")
  ].join("-");

  const tareasPendientes = tareas.filter(
    (tarea) => !tarea.completed && tarea.dueDate
  );

  const vencidas = tareasPendientes.filter(
    (tarea) => tarea.dueDate < fechaHoy
  );

  const paraHoy = tareasPendientes.filter(
    (tarea) => tarea.dueDate === fechaHoy
  );

  const proximas = tareasPendientes.filter(
    (tarea) =>
      tarea.dueDate > fechaHoy &&
      tarea.dueDate <= fechaLimite
  );

  const totalAlertas =
    vencidas.length + paraHoy.length + proximas.length;

  return (
    <section className="task-list">
      <h2>Centro de notificaciones</h2>

      {totalAlertas === 0 ? (
        <p className="message">
          ¡Excelente! No tienes tareas que requieran atención.
        </p>
      ) : (
        <div>
          {vencidas.length > 0 && (
            <div className="message error">
              <strong>Tareas vencidas: {vencidas.length}</strong>
              {vencidas.map((tarea) => (
                <p key={tarea.id}>{tarea.title}</p>
              ))}
            </div>
          )}

          {paraHoy.length > 0 && (
            <div className="message">
              <strong>Tareas para hoy: {paraHoy.length}</strong>
              {paraHoy.map((tarea) => (
                <p key={tarea.id}>{tarea.title}</p>
              ))}
            </div>
          )}

          {proximas.length > 0 && (
            <div className="message">
              <strong>Próximas a vencer: {proximas.length}</strong>
              {proximas.map((tarea) => (
                <p key={tarea.id}>{tarea.title}</p>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default TaskNotifications;
