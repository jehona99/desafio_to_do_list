// Arreglo inicial con 3 tareas
let tareas = [
  { id: 1, descripcion: "Estudiar JavaScript", completada: false },
  { id: 2, descripcion: "Sacar la basura", completada: true },
  { id: 3, descripcion: "Llamar al banco", completada: false },
  {id: 4, descripcion: "bañar al perro", completada : true}
];

const listaTareas = document.getElementById("listaTareas");
const totalTareas = document.getElementById("totalTareas");
const tareasRealizadas = document.getElementById("tareasRealizadas");
const inputTarea = document.getElementById("nuevaTarea");
const botonAgregar = document.getElementById("agregarBtn");

// Función para renderizar la lista de tareas
function renderizarTareas() {
  listaTareas.innerHTML = "";

  tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="${tarea.completada ? 'realizada' : ''}">${tarea.descripcion}</span>
      <div>
        <button onclick="cambiarEstado(${tarea.id})">✔️</button>
        <button onclick="borrarTarea(${tarea.id})">🗑️</button>
      </div>
    `;
    listaTareas.appendChild(li);
  });

  actualizarContadores();
}

// Agregar nueva tarea
botonAgregar.addEventListener("click", () => {
  const descripcion = inputTarea.value.trim();
  if (descripcion === "") return alert("Por favor escribe una tarea");

  const nuevaTarea = {
    id: Date.now(),
    descripcion,
    completada: false
  };

  tareas.push(nuevaTarea);
  inputTarea.value = "";
  renderizarTareas();
});

// Borrar tarea
function borrarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  renderizarTareas();
}

// Cambiar estado de tarea
function cambiarEstado(id) {
  const tarea = tareas.find(t => t.id === id);
  tarea.completada = !tarea.completada;
  renderizarTareas();
}

// Actualizar contadores
function actualizarContadores() {
  totalTareas.textContent = tareas.length;
  tareasRealizadas.textContent = tareas.filter(t => t.completada).length;
}

// Render inicial
renderizarTareas();
