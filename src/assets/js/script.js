// Interações do site: carrossel, abas, galeria, menu e navegação.

const botaoTopo = document.getElementById("botao-topo");
const botaoMenuMobile = document.getElementById("botao-menu-mobile");
const listaMenu = document.getElementById("lista-menu");
const slidesBanner = document.querySelectorAll(".slide-banner");
const botaoSlideAnterior = document.getElementById("botao-slide-anterior");
const botaoSlideProximo = document.getElementById("botao-slide-proximo");
const indicadoresSlide = document.getElementById("indicadores-slide");

let indiceSlideAtual = 0;
let intervaloCarrossel = null;
const intervaloCarrosselMs = 2200;

// Scroll suave nos links internos e fecha o menu mobile após clicar.
function ativarScrollSuave() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (evento) => {
      const idDestino = link.getAttribute("href");
      const destino = document.querySelector(idDestino);
      if (!destino) return;
      evento.preventDefault();
      destino.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.innerWidth <= 760 && listaMenu) {
        listaMenu.classList.add("menu-fechado");
      }
    });
  });
}

// Mostra ou esconde o botão flutuante conforme a rolagem da página.
function controlarBotaoTopo() {
  if (!botaoTopo) return;

  window.addEventListener("scroll", () => {
    botaoTopo.classList.toggle("oculto", window.scrollY < 320);
  });

  botaoTopo.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Abre e fecha o menu em telas pequenas.
function configurarMenuMobile() {
  if (!botaoMenuMobile || !listaMenu) return;

  if (window.innerWidth <= 760) listaMenu.classList.add("menu-fechado");

  botaoMenuMobile.addEventListener("click", () => {
    const aberto = !listaMenu.classList.contains("menu-fechado");
    listaMenu.classList.toggle("menu-fechado");
    botaoMenuMobile.setAttribute("aria-expanded", aberto ? "false" : "true");
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      listaMenu.classList.remove("menu-fechado");
      botaoMenuMobile.setAttribute("aria-expanded", "false");
    } else if (botaoMenuMobile.getAttribute("aria-expanded") === "false") {
      listaMenu.classList.add("menu-fechado");
    }
  });
}

// --- Carrossel do hero ---

function atualizarSlides(indice) {
  slidesBanner.forEach((slide, posicao) => {
    slide.classList.toggle("ativo", posicao === indice);
  });

  document.querySelectorAll(".indicador-slide").forEach((indicador, posicao) => {
    indicador.classList.toggle("ativo", posicao === indice);
  });
}

function mudarSlide(direcao) {
  indiceSlideAtual += direcao;
  if (indiceSlideAtual < 0) indiceSlideAtual = slidesBanner.length - 1;
  if (indiceSlideAtual >= slidesBanner.length) indiceSlideAtual = 0;
  atualizarSlides(indiceSlideAtual);
}

function iniciarCarrosselAutomatico() {
  if (!slidesBanner.length) return;
  clearInterval(intervaloCarrossel);
  intervaloCarrossel = setInterval(() => {
    mudarSlide(1);
  }, intervaloCarrosselMs);
}

// Cria indicadores, botões e rotação automática das imagens do banner.
function configurarCarrossel() {
  if (!slidesBanner.length || !indicadoresSlide) return;

  indicadoresSlide.innerHTML = "";
  slidesBanner.forEach((_, indice) => {
    const indicador = document.createElement("button");
    indicador.className = `indicador-slide ${indice === 0 ? "ativo" : ""}`;
    indicador.setAttribute("aria-label", `Ir para slide ${indice + 1}`);
    indicador.addEventListener("click", () => {
      indiceSlideAtual = indice;
      atualizarSlides(indiceSlideAtual);
      iniciarCarrosselAutomatico();
    });
    indicadoresSlide.appendChild(indicador);
  });

  if (botaoSlideAnterior) {
    botaoSlideAnterior.addEventListener("click", () => {
      mudarSlide(-1);
      iniciarCarrosselAutomatico();
    });
  }

  if (botaoSlideProximo) {
    botaoSlideProximo.addEventListener("click", () => {
      mudarSlide(1);
      iniciarCarrosselAutomatico();
    });
  }

  atualizarSlides(indiceSlideAtual);
  iniciarCarrosselAutomatico();
}

// Anima blocos quando entram na área visível da tela.
function configurarAnimacaoSecoes() {
  const elementosAnimados = document.querySelectorAll(".animar-entrada-esquerda, .animar-entrada-direita");
  if (!elementosAnimados.length) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("animar-visivel");
        observador.unobserve(entrada.target);
      });
    },
    { threshold: 0.2 }
  );

  elementosAnimados.forEach((elemento) => observador.observe(elemento));
}

// --- Abas da seção Benefícios ---

function configurarAbasBeneficios() {
  const abas = document.querySelectorAll(".aba-beneficio");
  const paineis = document.querySelectorAll(".conteudo-aba-beneficio");
  if (!abas.length || !paineis.length) return;

  const ativarAba = (abaSelecionada) => {
    const alvo = abaSelecionada.dataset.aba;

    abas.forEach((aba) => {
      const ativa = aba === abaSelecionada;
      aba.classList.toggle("aba-beneficio--ativa", ativa);
      aba.setAttribute("aria-selected", ativa ? "true" : "false");
      aba.tabIndex = ativa ? 0 : -1;
    });

    paineis.forEach((painel) => {
      const visivel = painel.id === `painel-beneficio-${alvo}`;
      painel.hidden = !visivel;
      painel.classList.toggle("conteudo-aba-beneficio--visivel", visivel);
    });
  };

  abas.forEach((aba) => {
    aba.addEventListener("click", () => ativarAba(aba));

    aba.addEventListener("keydown", (evento) => {
      const indiceAtual = Array.from(abas).indexOf(aba);
      let proximoIndice = indiceAtual;

      if (evento.key === "ArrowRight") proximoIndice = (indiceAtual + 1) % abas.length;
      else if (evento.key === "ArrowLeft") proximoIndice = (indiceAtual - 1 + abas.length) % abas.length;
      else return;

      evento.preventDefault();
      abas[proximoIndice].focus();
      ativarAba(abas[proximoIndice]);
    });
  });
}

// --- Galeria da seção Compromisso ---

function configurarGaleriaCompromisso() {
  const imagemPrincipal = document.getElementById("imagem-principal-compromisso");
  const miniaturas = document.querySelectorAll(".miniatura-compromisso");
  if (!imagemPrincipal || !miniaturas.length) return;

  let indiceAtual = 0;
  let intervaloGaleria = null;
  const intervaloGaleriaMs = 4000;

  const atualizarImagemPorIndice = (indice) => {
    const miniatura = miniaturas[indice];
    if (!miniatura) return;
    const novaImagem = miniatura.dataset.imagemGrande;
    const novoAlt = miniatura.dataset.altGrande;
    if (!novaImagem) return;

    imagemPrincipal.src = novaImagem;
    if (novoAlt) imagemPrincipal.alt = novoAlt;

    miniaturas.forEach((item) => item.classList.remove("ativa"));
    miniatura.classList.add("ativa");
    indiceAtual = indice;
  };

  const iniciarRotacaoAutomatica = () => {
    clearInterval(intervaloGaleria);
    intervaloGaleria = setInterval(() => {
      const proximoIndice = (indiceAtual + 1) % miniaturas.length;
      atualizarImagemPorIndice(proximoIndice);
    }, intervaloGaleriaMs);
  };

  miniaturas.forEach((miniatura) => {
    miniatura.addEventListener("click", () => {
      const indiceSelecionado = Array.from(miniaturas).indexOf(miniatura);
      atualizarImagemPorIndice(indiceSelecionado);
      iniciarRotacaoAutomatica();
    });

    miniatura.addEventListener("mouseenter", () => clearInterval(intervaloGaleria));
    miniatura.addEventListener("mouseleave", () => iniciarRotacaoAutomatica());
  });

  imagemPrincipal.addEventListener("mouseenter", () => clearInterval(intervaloGaleria));
  imagemPrincipal.addEventListener("mouseleave", () => iniciarRotacaoAutomatica());

  const miniaturaInicial = document.querySelector(".miniatura-compromisso.ativa");
  if (miniaturaInicial) {
    const indiceInicial = Array.from(miniaturas).indexOf(miniaturaInicial);
    atualizarImagemPorIndice(indiceInicial >= 0 ? indiceInicial : 0);
  } else {
    atualizarImagemPorIndice(0);
  }
  iniciarRotacaoAutomatica();
}

// Inicialização ao carregar a página.
ativarScrollSuave();
controlarBotaoTopo();
configurarMenuMobile();
configurarCarrossel();
configurarAbasBeneficios();
configurarAnimacaoSecoes();
configurarGaleriaCompromisso();
