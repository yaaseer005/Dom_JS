const servicios = [
  { nombre: "Revisión básica", precio: 25,
    detalle: "Diagnóstico y limpieza externa." },
  { nombre: "Instalación SSD", precio: 65,
    detalle: "Instalación y comprobación del disco." },
  { nombre: "Puesta a punto", precio: 40,
    detalle: "Actualización y revisión del equipo." }
];
const selector = document.querySelector("#servicio");
const titulo = document.querySelector("#titulo");
const importe = document.querySelector("#importe");
const detalle = document.querySelector("#detalle");

function mostrarServicios(){
    const indice = Number(selector.value);
    const servicios = talleres[indice];
    titulo.textContent = servicios.titulo;
    importe.textContent = "precios" + servicios.precios;
    detalle.textContent = servicios.detalle;
}
selector.addEventListener("change", mostrarServicios);
mostrarServicios();


