const ficha = document.getElementById("ficha");
const botonSeleccionar = document.getElementById("seleccionar");

function alternarSeleccion() {
  const activa = ficha.classList.toggle("seleccionada");

  if (activa) {
    botonSeleccionar.textContent = "Quitar de mi selección";
  } else {
    botonSeleccionar.textContent = "Añadir a mi selección";
  }

  botonSeleccionar.setAttribute("aria-pressed", String(activa));
  console.log("Seleccionada:", activa);
}

botonSeleccionar.addEventListener("click", alternarSeleccion);
