const slidesContainer = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
const pontosContainer = document.querySelector('.pontos');

let index = 0;

slides.forEach((_, i) => {
  const ponto = document.createElement('div');
  ponto.classList.add('ponto');
  if(i === 0) ponto.classList.add('active');
  ponto.addEventListener('click', () => goToSlide(i));
  pontosContainer.appendChild(ponto);
});

const pontos = document.querySelectorAll('.ponto');

function goToSlide(i){
  index = i;
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;
  pontos.forEach(d => d.classList.remove('active'));
  pontos[index].classList.add('active');
}

setInterval(() => {
  index = (index + 1) % slides.length;
  goToSlide(index);
}, 3000);

/*Menu Hambuguer*/

const botaoMenu = document.getElementById("botaoMenu");
const linksMenu = document.getElementById("linksMenu");

function fecharMenu() {
    linksMenu.classList.remove("ativo");
    botaoMenu.classList.remove("ativo");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
}

function abrirMenu() {
    linksMenu.classList.add("ativo");
    botaoMenu.classList.add("ativo");
    botaoMenu.setAttribute("aria-expanded", "true");
    botaoMenu.setAttribute("aria-label", "Fechar menu");
}

botaoMenu.addEventListener("click", function() {
    const aberto = linksMenu.classList.contains("ativo");
    if (aberto) {
        fecharMenu();
    } else {
        abrirMenu();
    }
});


const link = linksMenu.querySelectorAll("a");
links.forEach(function(link) {
    link.addEventListener("click", fecharMenu);
});


document.addEventListener("click", function(e) {
    const clicouNoMenu = linksMenu.contains(e.target);
    const clicouNoBotao = botaoMenu.contains(e.target);
    if (linksMenu.classList.contains("ativo") && !clicouNoMenu && !clicouNoBotao) {
        fecharMenu();
    }
});


document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        fecharMenu();
    }
});


const links = linksMenu.querySelectorAll("a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        linksMenu.classList.remove("ativo");
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    });
});
