import { useState } from "react";

export default function ComponenteIntegrador() {
  //spread operator para el set de los nuevos elementos con el array anterior
  const [elementos, setElementos] = useState([]);
  const [tarea, setTareas] = useState("");

  function handleElementos() {
    tarea.trim() !== "" &&
      setElementos([
        ...elementos,
        {
          texto: tarea,
          completada: false,
        },
      ]);

    setTareas("");
  }

  function handleInput(inputValue) {}

  //funcion para marcar o desmarcar una tarea
  function handleCheckbox(index) {
    const nuevosElementos = [...elementos];

    nuevosElementos[index].completada = !nuevosElementos[index].completada;

    setElementos(nuevosElementos);
  }

  //funcion para eliminar una tarea
  function handleEliminar(index) {
    const nuevosElementos = elementos.filter((elemento, i) => i !== index);

    setElementos(nuevosElementos);
  }

  //funcion para contar las tareas pendientes
  const tareasPendientes = elementos.filter(
    (elemento) => elemento.completada === false,
  ).length;

  //placeholder es la entrada de texto que esta dentro dentro del input
  //como guardar la nueva tarea en una nueva carrilla
  return (
    <>
      <div>
        <input
          type="text"
          placeholder="ingreso de tareas"
          id="tareas"
          name="tareas"
          value={tarea}
          onChange={(event) => setTareas(event.target.value)}
        />

        <button onClick={handleElementos}>Agregar tarea</button>

        {/* texto que muestra las tareas pendientes */}
        <p>Te faltan {tareasPendientes} tareas por completar</p>

        {elementos &&
          elementos.map((elemento, index) => (
            <div key={index}>
              <p
                style={{
                  textDecoration: elemento.completada ? "line-through" : "none",
                }}
              >
                {elemento.texto}
              </p>

              <input
                type="checkbox"
                checked={elemento.completada}
                onChange={() => handleCheckbox(index)}
              />

              <button onClick={() => handleEliminar(index)}>x</button>
            </div>
          ))}
      </div>
    </>
  );
}
//set tareas sirve para modificar el valor
//si esta marcado es true sino esta marcado es false
//checkbox es como un placeholder solo que en ves de mostrar
//una entrada de texto, podes marcar opciones dependiendo de
//las que haya
//en isquierda marca que esta comprado y en derecha marca para borrar
