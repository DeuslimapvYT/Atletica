let fotos = ["imagens/logo-fanatica.jpg", "imagens/image.jpeg", "imagens/image.jpeg"];
let indice = 0;

function mudarFoto(direcao) {
  indice += direcao;
  if (indice < 0) indice = fotos.length - 1;
  if (indice >= fotos.length) indice = 0;
  document.getElementById("fotoAtual").src = fotos[indice];
} 

// Daqui pra baixo é o menu
const toggleButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggleButton.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const links = navLinks.querySelectorAll("a");
links.forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      navLinks.classList.remove("show");
    }
  });
});

function abrirGaleria(evento) {
    document.body.classList.add('no-scroll'); // trava o scroll
    document.getElementById(`menu-${evento}`).classList.add('ativo');
}

function fecharGaleria() {
    document.body.classList.remove('no-scroll'); // libera o scroll
    document.querySelectorAll('.menu-fotos').forEach(menu => menu.classList.remove('ativo'));
}
// Bloqueia clique direito em qualquer imagem do site
document.addEventListener("contextmenu", function (e) {
    if (e.target.tagName === "IMG") {
        e.preventDefault();
    }
});

// Impede arrastar qualquer imagem
document.addEventListener("dragstart", function (e) {
    if (e.target.tagName === "IMG") {
        e.preventDefault();
    }
});

function trocarProduto(botao, direcao) {
    const img = botao.parentElement.querySelector("img");
    const frente = img.dataset.frente;
    const verso = img.dataset.verso;

    img.src = img.src.includes("frente") ? verso : frente;
}

const categorias = ["Camisas", "Copos"];
const grupos = ["Diretoria", "Membros", "Atletas"];

let catIndex = 0;
let grupoIndex = 0;

function trocarCategoria(dir) {
    catIndex = (catIndex + dir + categorias.length) % categorias.length;
    document.getElementById("categoriaAtual").innerText = categorias[catIndex];
}

function trocarGrupo(dir) {
    grupoIndex = (grupoIndex + dir + grupos.length) % grupos.length;
    document.getElementById("grupoAtual").innerText = grupos[grupoIndex];
}

function trocarCamisa(btn) {
    const img = btn.parentElement.querySelector("img");
    img.src = img.src.includes(img.dataset.frente)
        ? img.dataset.verso
        : img.dataset.frente;
}






