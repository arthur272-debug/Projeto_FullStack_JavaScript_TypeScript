//Manipulando prototypes
// function ObjetoA() {
//   chaveA = "A";
// }

// function ObjetoB() {
//   chaveB = "B";
// }

// function ObjetoC() {
//   chaveC = "C";
// }

// const objC = new Object();

// Object.setPrototypeOf(ObjetoB, ObjetoA);
// Object.setPrototypeOf(ObjetoC, ObjetoB);

// console.log(objC.chaveC);

function Aviao(tipo, marca, preco) {
  this.tipo = tipo;
  this.marca = marca;
  this.preco = preco;
}

Aviao.prototype.AumentarPreco = function (quantia) {
  this.preco += quantia;
};

Aviao.prototype.DiminuirPreco = function (quantia) {
  this.preco -= quantia;
};

const aviao1 = new Aviao("Jato", "Embraer", 1000000);
const aviao2 = {
  tipo: "Monomotor",
  marca: "Cessna",
  preco: 300000,
};

Object.setPrototypeOf(aviao2, Aviao.prototype); // está sendo conectado o prototype do aviao2 com o prototype do Aviao, assim aviao2 passa a ter acesso aos métodos do prototype do Aviao.
aviao2.AumentarPreco(10000);
aviao1.DiminuirPreco(50000);
console.log(aviao1);
console.log(aviao2);
