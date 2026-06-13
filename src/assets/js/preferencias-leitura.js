// Preferências de leitura: tamanho da fonte, modo escuro e menu de acessibilidade.

document.addEventListener("DOMContentLoaded", function () {
  const ESCALA_MINIMA = 80;
  const ESCALA_MAXIMA = 130;
  const PASSO_ESCALA = 10;
  let escalaPercentual = 100;

  const botaoMaisFonte = document.getElementById("aumentar-fonte");
  const botaoMenosFonte = document.getElementById("diminuir-fonte");
  const botaoModoEscuro = document.getElementById("alternar-modo-escuro");
  const botaoMenuAcesso = document.getElementById("botao-acessibilidade");
  const listaOpcoesAcesso = document.getElementById("opcoes-acessibilidade");

  // Aplica o zoom de fonte no elemento html (em porcentagem).
  function aplicarEscalaFonte() {
    document.documentElement.style.fontSize = `${escalaPercentual}%`;
    document.body.style.fontSize = "";
  }

  if (botaoMaisFonte) {
    botaoMaisFonte.addEventListener("click", function () {
      if (escalaPercentual >= ESCALA_MAXIMA) return;
      escalaPercentual += PASSO_ESCALA;
      aplicarEscalaFonte();
    });
  }

  if (botaoMenosFonte) {
    botaoMenosFonte.addEventListener("click", function () {
      if (escalaPercentual <= ESCALA_MINIMA) return;
      escalaPercentual -= PASSO_ESCALA;
      aplicarEscalaFonte();
    });
  }

  // Atualiza rótulos do botão conforme o tema ativo.
  function atualizarBotaoModoEscuro() {
    if (!botaoModoEscuro) return;
    const ativo = document.body.classList.contains("modo-escuro");
    botaoModoEscuro.setAttribute("aria-pressed", ativo ? "true" : "false");
    botaoModoEscuro.setAttribute(
      "aria-label",
      ativo ? "Desativar modo escuro" : "Ativar modo escuro"
    );
  }

  if (botaoModoEscuro) {
    botaoModoEscuro.addEventListener("click", function () {
      document.body.classList.toggle("modo-escuro");
      atualizarBotaoModoEscuro();
    });
    atualizarBotaoModoEscuro();
  }

  if (!botaoMenuAcesso || !listaOpcoesAcesso) return;

  // Sincroniza aria-expanded e classe no body quando o painel abre ou fecha.
  function atualizarEstadoMenu() {
    const menuAberto = !listaOpcoesAcesso.classList.contains("apresenta-lista");
    document.body.classList.toggle("menu-acesso-aberto", menuAberto);
    botaoMenuAcesso.setAttribute("aria-expanded", menuAberto ? "true" : "false");
    botaoMenuAcesso.setAttribute(
      "aria-label",
      menuAberto ? "Fechar menu de acessibilidade" : "Abrir menu de acessibilidade"
    );
  }

  botaoMenuAcesso.addEventListener("click", function (evento) {
    evento.stopPropagation();
    botaoMenuAcesso.classList.toggle("rotacao-botao");
    listaOpcoesAcesso.classList.toggle("apresenta-lista");
    atualizarEstadoMenu();
  });

  // Fecha o menu ao clicar fora dele.
  document.addEventListener("click", function (evento) {
    if (
      !listaOpcoesAcesso.classList.contains("apresenta-lista") &&
      !evento.target.closest(".menu-acessibilidade")
    ) {
      botaoMenuAcesso.classList.add("rotacao-botao");
      listaOpcoesAcesso.classList.add("apresenta-lista");
      atualizarEstadoMenu();
    }
  });

  // Fecha o menu com a tecla Esc.
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && !listaOpcoesAcesso.classList.contains("apresenta-lista")) {
      botaoMenuAcesso.classList.add("rotacao-botao");
      listaOpcoesAcesso.classList.add("apresenta-lista");
      atualizarEstadoMenu();
      botaoMenuAcesso.focus();
    }
  });

  atualizarEstadoMenu();
});

