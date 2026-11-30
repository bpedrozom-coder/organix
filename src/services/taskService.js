
export const obtenerTareas = async () => {
 const respuesta = await fetch("/tasks-prueba.json");

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar las tareas");
  }

  const tareas = await respuesta.json();

  return tareas;
};
