function menuMobile() {
  const botaoAbriMenu = document.getElementById("js-abrir-menu");
  const botaoFecharMenu = document.getElementById("js-fechar-menu");
  const html = document.documentElement;

  botaoAbriMenu.addEventListener("click", () => {
    html.classList.add("ativo");
  });

  botaoFecharMenu.addEventListener("click", () => {
    html.classList.remove("ativo");
  });

  window.addEventListener("resize", () => {
    const larguraTela = window.innerWidth > 768;

    if (larguraTela) {
      html.classList.remove("mobile");
    }
  });
}

function scrollPagina() {
  const links = document.querySelectorAll(".links a[href^='#']");

  function scrollSuave(event) {
    event.preventDefault();

    const href = event.currentTarget.getAttribute("href");
    const sections = document.querySelector(href);
    const favorito = sections.classList.contains("s-favoritos");
    const posicaoInicial = sections.offsetTop;

    if (favorito) {
      window.scrollTo({
        top: posicaoInicial + 120,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({
        top: posicaoInicial,
        behavior: "smooth",
      });
    }
  }

  links.forEach((link) => {
    link.addEventListener("click", scrollSuave);
  });
}

function botaoTopo() {
  const topo = document.querySelector(".js-topo");
  topo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  document.addEventListener("scroll", () => {
    const eixoY = window.pageYOffset;

    if (eixoY > 150) {
      topo.classList.add("ativo");
    } else {
      topo.classList.remove("ativo");
    }
  });
}

function ativarSlides() {
  const jsLi = document.querySelectorAll(".js-lista li");
  const slides = document.querySelectorAll(".js-slides .slide");
  const classAtivo = "js-ativo";
  jsLi[0].classList.add(classAtivo);
  slides[0].classList.add(classAtivo);

  jsLi.forEach((li, index) => {
    li.addEventListener("click", () => {
      jsLi.forEach((li) => {
        li.classList.remove("js-ativo");
      });
      li.classList.add(classAtivo);

      slides.forEach((slide) => {
        slide.classList.remove(classAtivo);
      });
      slides[index].classList.add(classAtivo);
    });
  });
}

function faq() {
  const accordion = document.querySelectorAll(".Accordion h4");
  accordion[0].classList.add("ativo");
  accordion[0].nextElementSibling.classList.add("ativo");
  accordion.forEach((item) => {
    item.addEventListener("click", (event) => {
      event.currentTarget.classList.toggle("ativo");

      event.currentTarget.nextElementSibling.classList.toggle("ativo");
    });
  });
}

const form = document.querySelector(".formulario");
const input = document.querySelector(".formulario input")

form.addEventListener("submit", (event) => {
  // const valorInput = event.target.value
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if(!emailRegex.test(input.value.trim())){

    form.classList.add("ativo")
    event.preventDefault()
  } else{
    form.classList.remove("ativo")
    event.preventDefault()
  }
});

console.log(form);

scrollPagina();
botaoTopo();
ativarSlides();
faq();
menuMobile();

input.addEventListener("blur",()=>{
  form.classList.remove("ativo")
})
