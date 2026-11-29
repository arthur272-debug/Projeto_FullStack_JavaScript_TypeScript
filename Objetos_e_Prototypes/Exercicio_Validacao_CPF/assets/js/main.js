// Algoritmo para validar CPF

const btnValidar = document.getElementById("validar-cpf");
const btnLimpar = document.getElementById("limpar-cpf");
const resultado = document.getElementById("resultado");

// 10 9 8 7 6 5 4 3 2
// 1  9 9 0 6 3 3 6 7 6 5
//10+81+72+0+36+15+12+18+14

btnValidar.addEventListener("click", () => {
  const inputCPF = document.getElementById("cpf-texto");
  validarCPF(inputCPF.value);
});

btnLimpar.addEventListener("click", () => {
  const inputCPF = document.getElementById("cpf-texto");
  inputCPF.value = "";
  resultado.textContent = "";
});

function validarCPF(cpf) {
  // Função para validar o CPF

  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    retornarResultado(false);
    return;
  }
  cpf = cpf.replace(/[^\d]+/g, ""); // Remove caracteres não numéricos
  let cpfValido = cpf.substring(0, 9); // Pega os 9 primeiros dígitos do CPF
  let soma = 0;
  let contador = 10;

  //Cálculo do primeiro dígito verificador
  for (let i = 0; i < cpfValido.length; i++) {
    soma += parseInt(cpfValido.charAt(i)) * contador;
    contador--;
  }
  let primeiroDigito = 11 - (soma % 11);
  if (primeiroDigito > 9) {
    primeiroDigito = 0;
  }
  cpfValido += primeiroDigito;

  //Cálculo do segundo dígito verificador
  soma = 0;
  contador = 11;
  for (let i = 0; i < cpfValido.length; i++) {
    soma += parseInt(cpfValido.charAt(i)) * contador;
    contador--;
  }
  let segundoDigito = 11 - (soma % 11);
  if (segundoDigito > 9) {
    segundoDigito = 0;
  }
  cpfValido += segundoDigito;
  // Verificar se os dígitos verificadores são válidos
  if (cpfValido === cpf) {
    retornarResultado(true);
  } else {
    retornarResultado(false);
  }
}

function retornarResultado(validacao) {
  if (validacao) {
    resultado.textContent = "CPF VÁLIDO!";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "CPF INVÁLIDO!";
    resultado.style.color = "red";
  }
}
