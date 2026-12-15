const sumar = document
  .querySelector("#sumar");
const restar = document
  .querySelector("#restar");
const resumen = document
  .querySelector("#resumen");
let cantidad = 0;
const maximo = 5;

function pintarResumen() {
  const total = (cantidad * 12).toFixed(2);
  resumen.textContent = cantidad +
    " plazas. Total " + total + " €";
  restar.disabled = cantidad === 0;
  sumar.disabled = cantidad === maximo;
}

function aumentar() {
  if (cantidad < maximo) cantidad++;
  pintarResumen();
}

function disminuir() {
  if (cantidad > 0) cantidad--;
  pintarResumen();
}

sumar.addEventListener("click", aumentar);
restar.addEventListener("click", disminuir);

pintarResumen();
