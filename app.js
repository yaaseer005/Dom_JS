const ficha = document
  .querySelector("#ficha");
const boton = document
  .querySelector("#favorito");

function alternarFavorito() {
  const activo = ficha.classList.toggle("destacada");
  boton.setAttribute(
    "aria-pressed", String(activo)
  );
  actualizarTexto(activo);
}

function actualizarTexto(activo) {
  if (activo) {
    boton.textContent = "Quitar favorito";
  } else {
    boton.textContent = "Añadir favorito";
  }
}

boton.addEventListener(
  "click", alternarFavorito
);

const boton2 = document.querySelector("#ver");
const info = document.querySelector("#info");

function alternar() {
  info.hidden = !info.hidden;
  const abierta = !info.hidden;
  boton2.setAttribute(
    "aria-expanded", String(abierta)
  );
  if (abierta) {
    boton2.textContent = "Ocultar información";
  } else {
    boton2.textContent = "Mostrar información";
  }
}

boton2.addEventListener("click", alternar
);

// --- Ejercicio E5: Pregunta frecuente de Aita Mari ---
const botonPregunta = document.querySelector("#pregunta");
const respuesta = document.querySelector("#respuesta");

function alternarColaboracion() {
  respuesta.hidden = !respuesta.hidden;
  const abierta = !respuesta.hidden;
  botonPregunta.setAttribute("aria-expanded", String(abierta));

  if (abierta) {
    botonPregunta.textContent = "Ocultar cómo colaborar";
  } else {
    botonPregunta.textContent = "Mostrar cómo colaborar";
  }
}

botonPregunta.addEventListener("click", alternarColaboracion);


