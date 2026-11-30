
import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import TaskStats from "./components/TaskStats.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskFilters from "./components/TaskFilters.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskNotifications from "./components/TaskNotifications.jsx";
import { obtenerTareas } from "./services/taskService.js";

function App() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todas");
  const [prioridad, setPrioridad] = useState("Todas");
  const [orden, setOrden] = useState("ninguno");
  const [categoria, setCategoria] = useState("Todas");
  const [inicializado, setInicializado] = useState(false);

  // Cargar tareas guardadas o consultar el archivo JSON
  useEffect(() => {
    const cargarTareas = async () => {
      try {
        const guardadas = localStorage.getItem("taskflow-tareas");

        if (guardadas !== null) {
          setTareas(JSON.parse(guardadas));
        } else {
          const datos = await obtenerTareas();
          setTareas(datos);
        }

        setError(null);
      } catch (err) {
        console.error("Error al cargar las tareas:", err);
        setError("No fue posible cargar las tareas.");
      } finally {
        setCargando(false);
        setInicializado(true);
      }
    };

    cargarTareas();
  }, []);

  // Guardar automáticamente los cambios
  useEffect(() => {
    if (inicializado) {
      localStorage.setItem("taskflow-tareas", JSON.stringify(tareas));
    }
  }, [tareas, inicializado]);

  // Agregar una tarea
  const agregarTarea = (nuevaTarea) => {
    setTareas((anteriores) => [...anteriores, nuevaTarea]);
  };

  // Completar o reabrir una tarea
  const cambiarEstado = (id) => {
    setTareas((anteriores) =>
      anteriores.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completed: !tarea.completed }
          : tarea
      )
    );
  };

  // Editar una tarea
  const editarTarea = (id, cambios) => {
    setTareas((anteriores) =>
      anteriores.map((tarea) =>
        tarea.id === id
          ? { ...tarea, ...cambios }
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

  // Buscar y filtrar tareas
  const tareasFiltradas = tareas
    .filter((tarea) => {
      const coincideBusqueda = tarea.title
        .toLowerCase()
        .includes(busqueda.toLowerCase());

      const coincideFiltro =
        filtro === "Todas" ||
        (filtro === "Pendientes" && !tarea.completed) ||
        (filtro === "Completadas" && tarea.completed);

      const coincidePrioridad =
        prioridad === "Todas" || tarea.priority === prioridad;

      const coincideCategoria =
        categoria === "Todas" || tarea.category === categoria;

      return (
        coincideBusqueda &&
        coincideFiltro &&
        coincidePrioridad &&
        coincideCategoria
      );
    })
    .sort((a, b) => {
      if (orden === "prioridad") {
        const niveles = { Alta: 1, Media: 2, Baja: 3 };
        return niveles[a.priority] - niveles[b.priority];
      }

      if (orden === "fecha") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }

      if (orden === "nombre") {
        return a.title.localeCompare(b.title);
      }

      return 0;
    });

  return (
    <div className="app-container">
      <Header />

      <main className="main-content">
        <TaskStats tareas={tareas} />

        <TaskNotifications tareas={tareas} />

        <TaskForm agregarTarea={agregarTarea} />

        <TaskFilters
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          filtro={filtro}
          setFiltro={setFiltro}
          prioridad={prioridad}
          setPrioridad={setPrioridad}
          orden={orden}
          setOrden={setOrden}
          categoria={categoria}
          setCategoria={setCategoria}
        />

        <TaskList
          tareas={tareasFiltradas}
          cargando={cargando}
          error={error}
          cambiarEstado={cambiarEstado}
          eliminarTarea={eliminarTarea}
          editarTarea={editarTarea}
        />
      </main>
    </div>
  );
}

export default App;
