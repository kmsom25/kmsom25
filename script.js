// TROQUE AQUI: Edite a lista abaixo com os slides do Excalidraw e as descrições da sua equipe
const slidesExcalidraw = [
  {
    imagem: "img/casos_de_uso.png",
    titulo: "1. Casos de Uso (Visão da Tela)",
    descricao:
      "Mostra a interface central com a lista de objetos perdidos e as duas ações principais do usuário: cadastrar um item encontrado ou reivindicar um pertence."
  },
  {
    imagem: "img/logica_if_else.png",
    titulo: "2. Lógica de Decisão (if / else)",
    descricao:
      "Define a regra de segurança para entrega: SE (if) o aluno confirmar corretamente os dados do objeto, a retirada é liberada; SENÃO (else), o item permanece pendente."
  },
  {
    imagem: "img/dados.png",
    titulo: "3. Estrutura do Banco de Dados (SQL)",
    descricao:
      "Modela as duas tabelas essenciais do sistema: Usuario (nome, matrícula e contato) e Item (nome, descrição, local encontrado e data de recebimento)."
  },
  {
    imagem: "img/laço_de_repetição.png",
    titulo: "4. Laço de Repetição (for / while)",
    descricao:
      "Explica como o código percorre todos os itens salvos no banco, montando um card na vitrine para cada registro até chegar ao final da lista."
  },
  {
    imagem: "img/LGPD_na_pratica.png",
    titulo: "5. LGPD na Prática",
    descricao:
      "Garante a privacidade em três frentes: minimização (sem CPF), consentimento explícito por checkbox na tela e descarte do contato após a devolução."
  }
];

let slideAtual = 0;

const imgEl = document.getElementById("carousel-img");
const fallbackEl = document.getElementById("carousel-fallback");
const fallbackPathEl = document.getElementById("fallback-path");
const stepEl = document.getElementById("carousel-step");
const titleEl = document.getElementById("carousel-title");
const descEl = document.getElementById("carousel-desc");
const dotsContainer = document.getElementById("carousel-dots");

function criarIndicadores() {
  dotsContainer.innerHTML = "";
  slidesExcalidraw.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot" + (index === slideAtual ? " active" : "");
    dot.setAttribute("aria-label", `Ir para etapa ${index + 1}`);
    dot.addEventListener("click", () => {
      slideAtual = index;
      atualizarCarrossel();
    });
    dotsContainer.appendChild(dot);
  });
}

function atualizarCarrossel() {
  const item = slidesExcalidraw[slideAtual];

  // Reseta visibilidade da imagem antes de carregar a próxima
  fallbackEl.style.display = "none";
  imgEl.style.display = "block";
  imgEl.src = item.imagem;
  imgEl.alt = item.titulo;
  fallbackPathEl.textContent = item.imagem;

  // Atualiza textos sincronizados
  stepEl.textContent = `Etapa ${slideAtual + 1} de ${slidesExcalidraw.length}`;
  titleEl.textContent = item.titulo;
  descEl.textContent = item.descricao;

  // Atualiza bolinhas ativas
  const dots = dotsContainer.querySelectorAll(".dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === slideAtual);
  });
}

document.getElementById("btn-prev").addEventListener("click", () => {
  slideAtual = (slideAtual - 1 + slidesExcalidraw.length) % slidesExcalidraw.length;
  atualizarCarrossel();
});

document.getElementById("btn-next").addEventListener("click", () => {
  slideAtual = (slideAtual + 1) % slidesExcalidraw.length;
  atualizarCarrossel();
});

// Suporte às setas do teclado durante o Pitch
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    slideAtual = (slideAtual - 1 + slidesExcalidraw.length) % slidesExcalidraw.length;
    atualizarCarrossel();
  } else if (e.key === "ArrowRight") {
    slideAtual = (slideAtual + 1) % slidesExcalidraw.length;
    atualizarCarrossel();
  }
});

criarIndicadores();
atualizarCarrossel();