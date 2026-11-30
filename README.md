# Organix – Gestor de tareas

## 1. Descripción del proyecto

Organix es una aplicación web desarrollada con React que permite organizar y administrar tareas de manera sencilla. Su objetivo es ayudar al usuario a registrar sus actividades, establecer prioridades, asignar categorías y controlar las fechas de entrega.

La aplicación permite gestionar las tareas desde una interfaz interactiva y guardar la información para conservarla al volver a ingresar.

## 2. Tecnologías utilizadas

- React: desarrollo de interfaces mediante componentes.
- JavaScript: programación de la lógica de la aplicación.
- Vite: configuración y ejecución del entorno de desarrollo.
- HTML5: estructura de la aplicación.
- CSS3: diseño y estilos visuales.
- JSON: almacenamiento de datos iniciales.
- Fetch API: consumo asíncrono de información.
- LocalStorage: persistencia de las tareas en el navegador.

## 3. Funcionalidades principales

- Crear nuevas tareas.
- Editar y eliminar tareas.
- Marcar tareas como completadas o pendientes.
- Asignar prioridades y categorías.
- Buscar y filtrar tareas.
- Ordenar las tareas.
- Establecer fechas de vencimiento.
- Identificar tareas vencidas y próximas a vencer.
- Consultar estadísticas de las tareas.
- Guardar automáticamente la información en el navegador.
- Mostrar estados de carga, error y ausencia de tareas.

## 4. Arquitectura del proyecto

El proyecto está organizado mediante componentes reutilizables:

- `Header.jsx`: encabezado de la aplicación.
- `TaskStats.jsx`: estadísticas de las tareas.
- `TaskForm.jsx`: formulario para crear tareas.
- `TaskFilters.jsx`: búsqueda y filtros.
- `TaskItem.jsx`: representación individual de una tarea.
- `TaskList.jsx`: listado de tareas.
- `TaskNotifications.jsx`: notificaciones sobre fechas de vencimiento.

La carpeta `services` contiene `taskService.js`, encargado de obtener los datos iniciales mediante Fetch API.

## 5. Consumo de datos asíncronos

Organix utiliza Fetch API junto con async/await para obtener información del archivo `tasks-prueba.json`, ubicado en la carpeta `public`.

La respuesta se convierte a formato JSON y posteriormente se utiliza para actualizar el estado de la aplicación.

También se manejan posibles errores durante la solicitud.

## 6. Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir una terminal.
4. Instalar las dependencias:

```bash
npm install
```

5. Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

6. Abrir en el navegador la dirección que proporciona Vite, normalmente `http://localhost:5173/`.

## 7. Autor

Proyecto académico desarrollado como evidencia de la asignatura Desarrollo de Aplicaciones Web y Sistemas Operativos.