const musica = document.getElementById("musica");
const btnEntrar = document.getElementById("btnEntrar");
const inicio = document.getElementById("inicio");
const galeria = document.getElementById("galeria");
const carta = document.getElementById("carta");
const contenidoFotos = document.getElementById("contenidoFotos");
const btnGaleria = document.getElementById("btnGaleria");

btnEntrar.addEventListener("click", function () {
    musica.play();
  
    inicio.style.display = "none";
    galeria.classList.remove("oculto");
  });

carta.addEventListener("click", function () {
  carta.classList.add("abierta");

  setTimeout(function () {
    btnGaleria.classList.remove("oculto");
  }, 1000);
});

btnGaleria.addEventListener("click", function (event) {
    event.stopPropagation();
  
    carta.style.display = "none";
    contenidoFotos.classList.remove("oculto");
  
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });