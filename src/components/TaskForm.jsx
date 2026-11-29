
import { useState } from "react";

function TaskForm({ agregarTarea }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [prioridad, setPrioridad] = useState("Media");
  const [categoria, setCategoria] = useState("Universidad");
  const [fechaLimite, setFechaLimite] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!titulo.trim()) {
      return;
    }

    agregarTarea({
      id: Date.now(),
      title: titulo.trim(),
      description: descripcion,
      priority: prioridad,
      category: categoria,
      dueDate: fechaLimite,
      completed: false
    });

    setTitulo("");
    setDescripcion("");
    setPrioridad("Media");
    setCategoria("Universidad");
    setFechaLimite("");
  };

  return (
    <form className="task-form" onSubmit={manejarEnvio}>
      <h2>Nueva tarea</h2>

      <input
        type="text"
        placeholder="Nombre de la tarea"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />

      <textarea
        placeholder="Descripción de la tarea"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <select
        value={prioridad}
        onChange={(e) => setPrioridad(e.target.value)}
      >
        <option value="Alta">Prioridad alta</option>
        <option value="Media">Prioridad media</option>
        <option value="Baja">Prioridad baja</option>
      </select>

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

      <div className="date-field">
        <label htmlFor="fechaLimite">Fecha de entrega</label>

        <input
          id="fechaLimite"
          type="date"
          value={fechaLimite}
          onChange={(e) => setFechaLimite(e.target.value)}
        />
      </div>

      <button type="submit">
        + Agregar tarea
      </button>
    </form>
  );
}

export default TaskForm;
