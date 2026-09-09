const contador = document.querySelector("#contador");

function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const aleatorio = numeroAleatorio(1000, 2000);

contador.innerText = aleatorio;



const btn = document.querySelector("#buscar");

btn.addEventListener("click", () => {
    alert("Você buscou")
})