const boton = document.getElementById("boton");
const pato = document.querySelector(".pato");

boton.addEventListener("click", () => {

  pato.classList.toggle("bailar");

});