const API_URL = "http://localhost:3000/motorcycles";

const botoes = document.querySelectorAll(".nav-btn");
const cards = document.querySelectorAll("main > div");

// ---------- NAVEGAÇÃO ----------
function mostrarCard(pagina) {
  cards.forEach((card) => card.classList.add("hidden"));
  document.getElementById(pagina + "-card").classList.remove("hidden");
}

botoes.forEach((botao) => {
  botao.addEventListener("click", () => mostrarCard(botao.dataset.page));
});

// ---------- INÍCIO ----------
mostrarCard("read");