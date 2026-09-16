// Contador de visitas aleatótio

const contador = document.querySelector("#contador");

function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const aleatorio = numeroAleatorio(1000, 2000);

contador.innerText = aleatorio;

// Alerta no botão de busca

const btn = document.querySelector("#buscar");

btn.addEventListener("click", () => {
    alert("Aguarde Busca")
})

// Condicional de número de visitas que aparece no console

if(parseInt(contador.innerText) > 1500) {
    console.log("Maior de mil e quinhentos")
}
else {
    console.log("Menor que mil e quinhentos")
}