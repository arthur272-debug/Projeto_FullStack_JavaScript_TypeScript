// Exercício de validação de CPF através de objetos e prototypes

function CpfValidado(cpf) {
  this.cpf = cpf;
  Object.defineProperty(this, "cpfLimpo", {
    get: function () {
      return this.cpf.replace(/\D+/g, "");
    },
  });

  CpfValidado.prototype.validarCpf = function () {
    if (typeof this.cpfLimpo === "undefined") return false;
    if (this.cpfLimpo.length !== 11) return false;
    if (this.isSequencia(this.cpfLimpo)) return false;
    const digito1 = this.verificarDigito(this.cpfLimpo.slice(0, -2));
    const digito2 = this.verificarDigito(this.cpfLimpo.slice(0, -1));
    return (
      digito1 === Number(this.cpfLimpo[9]) &&
      digito2 === Number(this.cpfLimpo[10])
    );
  };

  CpfValidado.prototype.isSequencia = function (cpf) {
    return cpf === cpf[0].repeat(11);
  };

  CpfValidado.prototype.verificarDigito = function (cpfLimpo) {
    let cpfArray = Array.from(cpfLimpo);
    let contador = cpfArray.length + 1;
    const somatorio = cpfArray.reduce((soma, numero) => {
      soma += Number(numero) * contador;
      contador--;
      return soma;
    }, 0);
    let digito = 11 - (somatorio % 11);
    return digito > 9 ? 0 : digito;
  };
}

const cpf1 = new CpfValidado("854.305.753-13");
const cpf2 = new CpfValidado("120.726.004-58");
const cpf3 = new CpfValidado("111.111.111-11");
console.log(cpf1.validarCpf()); // true
console.log(cpf2.validarCpf()); // false
console.log(cpf3.validarCpf()); // false
