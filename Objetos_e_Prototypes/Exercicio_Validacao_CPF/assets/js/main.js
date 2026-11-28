// Algoritmo para validar CPF

const btnValidar = document.getElementById("validar-cpf");
const btnLimpar = document.getElementById("limpar-cpf");
const resultado = document.getElementById("resultado");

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
  console.log(cpf);
  //cpf = cpf.replace(/[^\d]+/g, ""); // Remove caracteres não numéricos
}
