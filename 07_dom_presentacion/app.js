const talleres = [
  {
    titulo: "Diseño web", hora: "10:00",
    texto: "Crea una web accesible."
  },
  {
    titulo: "Robótica", hora: "12:00",
    texto: "Programa un robot sencillo."
  },
  {
    titulo: "Impresión 3D", hora: "16:00",
    texto: "Prepara tu primer modelo."
  }
];
const titulo = document.querySelector("#titulo");
const horario = document.querySelector("#horario");
const descripcion = document.querySelector("#descripcion");
const selector = document.querySelector("#taller");
function mostrarTaller(){
    const indice = Number(selector.value);
    const taller = talleres[indice];
    titulo.textContent = taller.titulo;
    horario.textContent = "Horario" + taller.hora;
    descripcion.textContent = taller.texto;
}
selector.addEventListener("change", mostrarTaller);
mostrarTaller();