document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formCadastro");
  if (!formulario) return;

  const campos = {
    nome: document.getElementById("nome"),
    email: document.getElementById("email"),
    telefone: document.getElementById("telefone"),
    nascimento: document.getElementById("nascimento"),
    senha: document.getElementById("senha"),
    confirmarSenha: document.getElementById("confirmarSenha"),
    termos: document.getElementById("termos"),
  };

  const feedback = document.getElementById("feedbackCadastro");

  campos.telefone.addEventListener("input", function () {
    let numeros = campos.telefone.value.replace(/\D/g, "").slice(0, 11);

    if (numeros.length > 10) {
      numeros = numeros.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    } else if (numeros.length > 5) {
      numeros = numeros.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else if (numeros.length > 2) {
      numeros = numeros.replace(/(\d{2})(\d{0,5})/, "($1) $2");
    } else if (numeros.length > 0) {
      numeros = numeros.replace(/(\d{0,2})/, "($1");
    }

    campos.telefone.value = numeros.trim();
  });

  function validarNome() {
    const valor = campos.nome.value.trim();
    if (valor.length === 0) return "Por favor, digite seu nome completo.";
    if (valor.length < 3) return "O nome precisa ter pelo menos 3 letras.";
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s']+$/.test(valor)) return "Use apenas letras no nome.";
    if (valor.trim().split(/\s+/).length < 2) return "Digite nome e sobrenome.";
    return "";
  }

  function validarEmail() {
    const valor = campos.email.value.trim();
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (valor.length === 0) return "Por favor, digite seu e-mail.";
    if (!padraoEmail.test(valor)) return "Digite um e-mail válido, como nome@exemplo.com.";
    return "";
  }

  function validarTelefone() {
    const valor = campos.telefone.value.trim();
    const padraoTelefone = /^\(\d{2}\) \d{4,5}-\d{4}$/;
    if (valor.length === 0) return "Por favor, digite seu telefone.";
    if (!padraoTelefone.test(valor)) return "Digite um telefone válido: (00) 00000-0000.";
    return "";
  }

  function validarNascimento() {
    const valor = campos.nascimento.value;
    if (!valor) return "Selecione sua data de nascimento.";

    const dataNascimento = new Date(valor + "T00:00:00");
    const hoje = new Date();
    if (dataNascimento > hoje) return "A data de nascimento não pode estar no futuro.";

    let idade = hoje.getFullYear() - dataNascimento.getFullYear();
    const aindaNaoFezAniversario =
      hoje.getMonth() < dataNascimento.getMonth() ||
      (hoje.getMonth() === dataNascimento.getMonth() && hoje.getDate() < dataNascimento.getDate());
    if (aindaNaoFezAniversario) idade--;

    if (idade < 18) return "A idade mínima para cadastro é 18 anos.";
    if (idade > 100) return "Verifique a data de nascimento informada.";
    return "";
  }

  function validarSenha() {
    const valor = campos.senha.value;
    if (valor.length === 0) return "Crie uma senha.";
    if (valor.length < 6) return "A senha precisa ter pelo menos 6 caracteres.";
    if (!/[a-zA-Z]/.test(valor) || !/[0-9]/.test(valor)) return "Use letras e números na senha.";
    return "";
  }

  function validarConfirmarSenha() {
    if (campos.confirmarSenha.value.length === 0) return "Confirme sua senha.";
    if (campos.confirmarSenha.value !== campos.senha.value) return "As senhas não coincidem.";
    return "";
  }

  function validarTermos() {
    return campos.termos.checked ? "" : "É preciso aceitar os termos de uso.";
  }

  const validadores = {
    nome: validarNome,
    email: validarEmail,
    telefone: validarTelefone,
    nascimento: validarNascimento,
    senha: validarSenha,
    confirmarSenha: validarConfirmarSenha,
    termos: validarTermos,
  };

  function aplicarResultadoValidacao(nomeCampo, mensagemErro) {
    const grupo = campos[nomeCampo].closest(".form-group") || campos[nomeCampo].closest(".checkbox-group");
    const spanErro = document.getElementById("erro-" + nomeCampo);

    if (mensagemErro) {
      if (grupo) grupo.classList.add("has-error");
      if (spanErro) spanErro.textContent = mensagemErro;
      return false;
    } else {
      if (grupo) grupo.classList.remove("has-error");
      if (spanErro) spanErro.textContent = "";
      return true;
    }
  }

  function validarCampo(nomeCampo) {
    const mensagemErro = validadores[nomeCampo]();
    return aplicarResultadoValidacao(nomeCampo, mensagemErro);
  }

  Object.keys(campos).forEach(function (nomeCampo) {
    const elemento = campos[nomeCampo];
    const evento = elemento.type === "checkbox" ? "change" : "blur";
    elemento.addEventListener(evento, function () { validarCampo(nomeCampo); });
  });
  campos.senha.addEventListener("input", function () {
    if (campos.confirmarSenha.value) validarCampo("confirmarSenha");
  });

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nomesDosCampos = Object.keys(campos);
    const resultados = nomesDosCampos.map(validarCampo);
    const formularioValido = resultados.every(Boolean);

    if (!formularioValido) {
      mostrarFeedback("Verifique os campos destacados em vermelho antes de continuar.", "error");
      const primeiroCampoInvalido = nomesDosCampos[resultados.indexOf(false)];
      campos[primeiroCampoInvalido].focus();
      return;
    }

    const primeiroNome = campos.nome.value.trim().split(" ")[0];
    mostrarFeedback("Cadastro realizado com sucesso! Bem-vindo(a) à Doce Encanto, " + primeiroNome + ". 🍰", "success");

    formulario.reset();
    nomesDosCampos.forEach(function (nomeCampo) { aplicarResultadoValidacao(nomeCampo, ""); });
  });

  function mostrarFeedback(mensagem, tipo) {
    feedback.textContent = mensagem;
    feedback.className = "form-feedback is-visible " + tipo;
    feedback.setAttribute("role", tipo === "error" ? "alert" : "status");
    if (tipo === "success") {
      setTimeout(function () { feedback.classList.remove("is-visible"); }, 6000);
    }
  }
});
