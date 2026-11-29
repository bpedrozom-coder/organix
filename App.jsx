
import { useState, useEffect } from "react";

import Header from "./components/Header";
import TaskStats from "./components/TaskStats";
import TaskForm from "./components/TaskForm";
import TaskFilters from "./components/TaskFilters";
import TaskList from "./components/TaskList";

import { obtenerTareas } from "./services/taskService";

function App() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todas");

  // Cargar tareas desde el archivo JSON
  useEffect(() => {
    const cargarTareas = async () => {
      try {
        setCargando(true);
        const datos = await obtenerTareas();
        setTareas(datos);
        setError(null);
      } catch (error) {
        setError("No fue posible cargar las tareas.");
      } finally {
        setCargando(false);
      }
    };

    cargarTareas();
  }, []);

  // Agregar una nueva tarea
  const agregarTarea = (nuevaTarea) => {
    setTareas((anteriores) => [...anteriores, nuevaTarea]);
  };

  // Cambiar estado de una tarea
  const cambiarEstado = (id) => {
    setTareas((anteriores) =>
      anteriores.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completed: !tarea.completed }
          : tarea
      )
    );
  };

  // Eliminar una tarea
  const eliminarTarea = (id) => {
    setTareas((anteriores) =>
      anteriores.filter((tarea) => tarea.id !== id)
    );
  };

  // Aplicar búsqueda y filtros
  const tareasFiltradas = tareas.filter((tarea) => {
    const coincideBusqueda = tarea.title
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideFiltro =
      filtro === "Todas" ||
      (filtro === "Pendientes" && !tarea.completed) ||
      (filtro === "Completadas" && tarea.completed);

    return coincideBusqueda && coincideFiltro;
  });

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">

        <TaskStats tareas={tareas} />

        <TaskForm agregarTarea={agregarTarea} />

        <TaskFilters
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          filtro={filtro}
          setFiltro={setFiltro}
        />

        <TaskList
          tareas={tareasFiltradas}
          cargando={cargando}
          error={error}
          cambiarEstado={cambiarEstado}
          eliminarTarea={eliminarTarea}
        />

      </main>
    </div>
  );
}

export default App;
