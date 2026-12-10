document.addEventListener("DOMContentLoaded", function () {
  inicializarMenuMobile();
  atualizarAnoRodape();
  inicializarFavoritos();
});

function inicializarMenuMobile() {
  const botaoToggle = document.getElementById("navToggle");
  const listaNav = document.getElementById("navList");

  if (!botaoToggle || !listaNav) return;

  botaoToggle.addEventListener("click", function () {
    const estaAberto = listaNav.classList.toggle("is-open");
    botaoToggle.classList.toggle("is-active", estaAberto);
    botaoToggle.setAttribute("aria-expanded", String(estaAberto));
  });

  listaNav.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      listaNav.classList.remove("is-open");
      botaoToggle.classList.remove("is-active");
      botaoToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", function (evento) {
    const cliqueForaDoMenu = !listaNav.contains(evento.target) && !botaoToggle.contains(evento.target);
    if (cliqueForaDoMenu && listaNav.classList.contains("is-open")) {
      listaNav.classList.remove("is-open");
      botaoToggle.classList.remove("is-active");
      botaoToggle.setAttribute("aria-expanded", "false");
    }
  });
}

function atualizarAnoRodape() {
  const elementoAno = document.getElementById("anoAtual");
  if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
  }
}

const CHAVE_FAVORITOS = "doceEncantoFavoritos";

function inicializarFavoritos() {
  const botoesFavoritos = document.querySelectorAll(".fav-btn");
  if (botoesFavoritos.length === 0) return;

  const favoritosSalvos = obterFavoritosSalvos();

  botoesFavoritos.forEach(function (botao) {
    const idProduto = botao.dataset.produto;

    if (favoritosSalvos.includes(idProduto)) {
      marcarComoFavorito(botao);
    }

    botao.addEventListener("click", function () {
      const novosFavoritos = obterFavoritosSalvos();
      const indice = novosFavoritos.indexOf(idProduto);

      if (indice === -1) {
        novosFavoritos.push(idProduto);
        marcarComoFavorito(botao);
      } else {
        novosFavoritos.splice(indice, 1);
        desmarcarComoFavorito(botao);
      }

      localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(novosFavoritos));
    });
  });
}

function obterFavoritosSalvos() {
  try {
    const dados = localStorage.getItem(CHAVE_FAVORITOS);
    return dados ? JSON.parse(dados) : [];
  } catch (erro) {
    return [];
  }
}

function marcarComoFavorito(botao) {
  botao.classList.add("is-active");
  botao.setAttribute("aria-pressed", "true");
  botao.textContent = "♥";
}

function desmarcarComoFavorito(botao) {
  botao.classList.remove("is-active");
  botao.setAttribute("aria-pressed", "false");
  botao.textContent = "♡";
}
