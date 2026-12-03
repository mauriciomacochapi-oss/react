
import { useState } from "react";

export default function ComponenteIntegrador() {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  // Funcion para agregar una tarea
  function agregarTarea() {
    const texto = tarea.trim();

    // Evita agregar tareas vacias
    if (texto === "") {
      return;
    }

    // Creamos una nueva tarea
    const nuevaTarea = {
      nombre: texto,
      comprado: false
    };

    // Agregamos la tarea al arreglo
    setTareas([...tareas, nuevaTarea]);

    // Limpiamos el input
    setTarea("");
  }

  // Funcion para marcar o desmarcar una tarea
  function cambiarEstado(indice) {
    const nuevasTareas = [...tareas];

    nuevasTareas[indice].comprado = !nuevasTareas[indice].comprado;

    setTareas(nuevasTareas);
  }

  // Funcion para eliminar una tarea
  function eliminarTarea(indice) {
    const nuevasTareas = tareas.filter((tarea, posicion) => {
      return posicion !== indice;
    });

    setTareas(nuevasTareas);
  }

  // Funcion para contar tareas pendientes
  function contarPendientes() {
    const pendientes = tareas.filter((tarea) => {
      return tarea.comprado === false;
    });

    return pendientes.length;
  }

  return (
    <div>
      <p>Componente integrador</p>

      {/* Campo para escribir una tarea */}
      <input
        type="text"
        placeholder="Agregar tareas"
        value={tarea}
        onChange={(evento) => setTarea(evento.target.value)}
      />

      {/* Boton para agregar */}
      <button onClick={agregarTarea}>
        Agregar
      </button>

      {/* Contador de tareas pendientes */}
      <p>Tareas pendientes: {contarPendientes()}</p>

      {/* Mostrar todas las tareas */}
      {tareas.map((tarea, indice) => (
        <div
          key={indice}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            width: "100%"
          }}
        >
          {/* Checkbox para marcar */}
          <input
            type="checkbox"
            checked={tarea.comprado}
            onChange={() => cambiarEstado(indice)}
          />

          {/* Nombre de la tarea con tachado */}
          <p
            style={{
              textDecoration: tarea.comprado ? "line-through" : "none"
            }}
          >
            {tarea.nombre}
          </p>

          {/* Boton para eliminar */}
          <button onClick={() => eliminarTarea(indice)}>
            x
          </button>
        </div>
      ))}
    </div>
  );
}
