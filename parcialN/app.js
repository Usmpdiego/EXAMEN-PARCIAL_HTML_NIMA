// VARIABLES
let cursos = [];
let cursosFiltrados = [];
let categoriaActual = "Todos";

// ELEMENTOS DEL DOM
const buscador = document.getElementById("buscador");
const botonesCategoria = document.querySelectorAll(".categorias button");

// CARGAR JSON

fetch("courses.json")
  .then((response) => response.json())
  .then((data) => {
    cursos = data;
    cursosFiltrados = data;
    mostrarCursos(cursosFiltrados);
  })
  .catch((error) => console.log("Error cargando cursos:", error));

// MOSTRAR CURSOS

function mostrarCursos(lista) {
  const contenedor = document.getElementById("catalogo");
  contenedor.innerHTML = "";

  lista.forEach((curso) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${curso.imagen}" alt="${curso.nombre}">
      <h3>${curso.nombre}</h3>
      <p>${curso.categoria} - ${curso.nivel}</p>
      <p><strong>Profesor:</strong> ${curso.profesor}</p>
      <p>${curso.duracion}</p>
      <p><strong>$${curso.precio}</strong></p>
      <p class="${curso.disponible ? "disponible" : "no-disponible"}">
        ${curso.disponible ? "Disponible" : "No disponible"}
      </p>
      <button onclick="verDetalle(${curso.id})">Ver más</button>
    `;

    contenedor.appendChild(card);
  });
}

// FILTROS

function aplicarFiltros() {
  const texto = buscador.value.toLowerCase();

  cursosFiltrados = cursos.filter((curso) => {
    const coincideCategoria =
      categoriaActual === "Todos" || curso.categoria === categoriaActual;

    const coincideBusqueda = curso.nombre.toLowerCase().includes(texto);

    return coincideCategoria && coincideBusqueda;
  });

  mostrarCursos(cursosFiltrados);
}

// EVENTOS CATEGORÍAS

botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    categoriaActual = boton.dataset.categoria;

    botonesCategoria.forEach((b) => b.classList.remove("active"));
    boton.classList.add("active");

    aplicarFiltros();
  });
});

// EVENTO BUSCADOR

buscador.addEventListener("input", () => {
  aplicarFiltros();
});

// DETALLE (placeholder)

function verDetalle(id) {
  console.log("Ver detalle de curso ID:", id);
}
// ELEMENTOS DEL MODAL
const modal = document.getElementById("modal");
const detalleCurso = document.getElementById("detalleCurso");
const cerrarModal = document.getElementById("cerrarModal");

// FUNCIÓN VER DETALLE
function verDetalle(id) {
  const curso = cursos.find((c) => c.id === id);

  detalleCurso.innerHTML = `
    <h2>${curso.nombre}</h2>
    <p><strong>Descripción:</strong> ${curso.descripcion}</p>
    <p><strong>Profesor:</strong> ${curso.profesor}</p>
    <p><strong>Duración:</strong> ${curso.duracion}</p>
    <p><strong>Nivel:</strong> ${curso.nivel}</p>
    
    <p><strong>Temario:</strong></p>
    <ul>
      ${curso.temario.map((t) => `<li>${t}</li>`).join("")}
    </ul>

    <p><strong>Precio:</strong> $${curso.precio}</p>
    <p class="${curso.disponible ? "disponible" : "no-disponible"}">
      ${curso.disponible ? "Disponible" : "No disponible"}
    </p>
  `;

  modal.classList.remove("hidden");
}

// CERRAR MODAL (botón X)
cerrarModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// CERRAR MODAL (click fuera)
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});
