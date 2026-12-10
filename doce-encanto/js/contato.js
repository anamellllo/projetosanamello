document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formContato");
  if (!formulario) return;

  const campos = {
    contatoNome: document.getElementById("contatoNome"),
    contatoEmail: document.getElementById("contatoEmail"),
    contatoMensagem: document.getElementById("contatoMensagem"),
  };
  const feedback = document.getElementById("feedbackContato");

  function validarNome() {
    const valor = campos.contatoNome.value.trim();
    if (valor.length === 0) return "Digite seu nome.";
    if (valor.length < 2) return "Digite um nome válido.";
    return "";
  }

  function validarEmail() {
    const valor = campos.contatoEmail.value.trim();
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (valor.length === 0) return "Digite seu e-mail.";
    if (!padraoEmail.test(valor)) return "Digite um e-mail válido.";
    return "";
  }

  function validarMensagem() {
    const valor = campos.contatoMensagem.value.trim();
    if (valor.length === 0) return "Escreva sua mensagem.";
    if (valor.length < 10) return "Conte um pouco mais (mínimo de 10 caracteres).";
    return "";
  }

  const validadores = {
    contatoNome: validarNome,
    contatoEmail: validarEmail,
    contatoMensagem: validarMensagem,
  };

  function aplicarResultadoValidacao(nomeCampo, mensagemErro) {
    const grupo = campos[nomeCampo].closest(".form-group");
    const spanErro = document.getElementById("erro-" + nomeCampo);

    if (mensagemErro) {
      if (grupo) grupo.classList.add("has-error");
      if (spanErro) spanErro.textContent = mensagemErro;
      return false;
    }
    if (grupo) grupo.classList.remove("has-error");
    if (spanErro) spanErro.textContent = "";
    return true;
  }

  function validarCampo(nomeCampo) {
    return aplicarResultadoValidacao(nomeCampo, validadores[nomeCampo]());
  }

  Object.keys(campos).forEach(function (nomeCampo) {
    campos[nomeCampo].addEventListener("blur", function () { validarCampo(nomeCampo); });
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nomesDosCampos = Object.keys(campos);
    const resultados = nomesDosCampos.map(validarCampo);

    if (!resultados.every(Boolean)) {
      feedback.textContent = "Verifique os campos destacados antes de enviar.";
      feedback.className = "form-feedback is-visible error";
      campos[nomesDosCampos[resultados.indexOf(false)]].focus();
      return;
    }

    feedback.textContent = "Mensagem enviada! Nossa equipe responde em até 1 dia útil. 💌";
    feedback.className = "form-feedback is-visible success";
    formulario.reset();
    nomesDosCampos.forEach(function (nomeCampo) { aplicarResultadoValidacao(nomeCampo, ""); });
    setTimeout(function () { feedback.classList.remove("is-visible"); }, 6000);
  });
});
