import { useState } from "react";
//se importan los hooks para poder utilizarlos, useState, useEffect, useRef

export default function ComponenteIntegrador() {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);
  //esta funcion te permite agregar una tarea y la borra con el input
  function agregarTarea() {
    setTareas([...tareas, { nombre: tarea, comprado: false }]);
    setTarea("");
  }
  function cambiarEstado(indice) {
    const nuevasTareas = [...tareas];

    nuevasTareas[indice].comprado = !nuevasTareas[indice].comprado;

    setTareas(nuevasTareas);
  }

  return (
    <div>
      <p>Componente integrador</p>
      <input
        type="text"
        placeholder="Agregar tareas"
        value={tarea}
        onChange={(evento) => setTarea(evento.target.value)}
      />

      <button onClick={agregarTarea}>Agregar</button>

      {tareas.map((tarea, indice) => (
        <div key={indice}>
          <input
            type="checkbox"
            checked={tarea.comprado}
            onChange={() => cambiarEstado(indice)}
          />

          <p>{tarea.nombre}</p>
        </div>
      ))}
    </div>
  );
}

//spread operator para el set de los nuevos elementos con el array anterior
//funcion para marcar o desmarcar una tarea
//funcion para eliminar una tarea
//funcion para contar las tareas pendientes
//placeholder es la entrada de texto que esta dentro dentro del input
//como guardar la nueva tarea en una nueva carrilla

//set tareas sirve para modificar el valor
//si esta marcado es true sino esta marcado es false
//checkbox es como un placeholder solo que en ves de mostrar
//una entrada de texto, podes marcar opciones dependiendo de
//las que haya
//en isquierda marca que esta comprado y en derecha marca para borrar
