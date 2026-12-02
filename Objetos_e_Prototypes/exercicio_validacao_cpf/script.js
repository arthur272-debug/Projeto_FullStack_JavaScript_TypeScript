// Exercício de validação de CPF através de objetos e prototypes
// terminar de fazer o exercício
function ValidarCPF(cpf) {
  this.cpf = cpf;
  Object.defineProperty(this, "cpfLimpo", {
    get: function () {
      return this.cpf.replace(/\D+/g, "");
    },
  });
}
