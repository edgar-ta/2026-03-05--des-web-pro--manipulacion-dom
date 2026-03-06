// 1) Selección de elementos (herramientas DOM)
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id; // lee data-id
console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
  titulo.textContent = "Panel de Noticias (Actualizado)";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
  nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src (ejemplo real)
btnCambiarImagen.addEventListener("click", () => {
  const nueva =
    "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";

  imgNota.setAttribute("src", nueva);
  texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});

const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// tareas en memoria y sincronización con localStorage
let tareas = [];

function guardarTareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function cargarTareas() {
  const guardadas = localStorage.getItem("tareas");
  if (!guardadas) return;
  try {
    tareas = JSON.parse(guardadas);
  } catch (err) {
    console.error("Error parseando tareas desde localStorage", err);
    tareas = [];
  }
  tareas.forEach((t) => {
    const item = crearItem(t);
    if (t.destacada) item.classList.add("destacada");
    lista.append(item);
  });
}

// cargar inmediatamente al arrancar la página
cargarTareas();

// Crear elemento de lista (agregar nodos)
function crearItem(tarea) {
  const li = document.createElement("li");
  li.className = "item";
  li.dataset.id = tarea.id;

  li.innerHTML = `
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">Destacar</button>
      <button data-action="delete">Eliminar</button>
    </div>
  `;

  li.querySelector(".item__title").textContent = tarea.titulo;
  li.querySelector(".pill").textContent = tarea.tag;
  li.querySelector(".muted").textContent =
    `Creado: ${tarea.creado}`;

  return li;
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
  e.preventDefault();

  const tituloVal = inpTitulo.value.trim();
  const tagVal = inpTag.value.trim();

  if (!tituloVal || !tagVal) return;

  const nueva = {
    id: Date.now().toString(),
    titulo: tituloVal,
    tag: tagVal,
    creado: new Date().toLocaleString(),
    destacada: false,
  };

  tareas.unshift(nueva);
  guardarTareas();

  const item = crearItem(nueva);
  lista.prepend(item); // agrega al inicio

  formAdd.reset();
  inpTitulo.focus();
});

// Delegación de eventos (eliminar y toggle sin agregar listeners por item)
lista.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const li = e.target.closest(".item");
  const action = btn.dataset.action;
  const id = li.dataset.id;
  const idx = tareas.findIndex((t) => t.id === id);

  if (action === "delete") {
    if (idx !== -1) {
      tareas.splice(idx, 1);
      guardarTareas();
    }
    li.remove(); // eliminar nodo
  }

  if (action === "toggle") {
    li.classList.toggle("destacada");
    if (idx !== -1) {
      tareas[idx].destacada = li.classList.contains("destacada");
      guardarTareas();
    }
  }
});