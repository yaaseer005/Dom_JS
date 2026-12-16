const x = document.querySelector("#imagen");
const fotos = [
  { ruta: "imagenes/bosque.svg", nombre: "Bosque",
    alt: "Ilustración de un bosque" },
  { ruta: "imagenes/mar.svg", nombre: "Mar",
    alt: "Ilustración del mar" }
];
function ver() {
  x.src = fotos[posicion].ruta;
  x.alt = fotos[posicion].alt;
  p.textContent = fotos[posicion].nombre;
}
const p = document.querySelector("#nombre");
const b = document.querySelector("#cambiar");
function cambiar() {
  posicion++;
  if (posicion === fotos.length) posicion = 0;
  ver();
}
b.addEventListener("click", cambiar);
let posicion = 0;
ver();
