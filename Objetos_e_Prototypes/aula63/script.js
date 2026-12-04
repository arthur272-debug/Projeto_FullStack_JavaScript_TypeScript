// Aprendendo sobre Polimorfismo em JavaScript

function Animal(especie, idade, som, comida) {
  this.especie = especie;
  this.idade = idade;
  this.som = som;
  this.comida = comida;
}

Animal.prototype.fazerSom = function () {
  console.log(`O ${this.especie} faz o som: ${this.som}`);
};

Animal.prototype.comerComida = function () {
  console.log("O " + this.especie + " está comendo " + this.comida);
};

Animal.prototype.exibirInformacoes = function () {
  console.log(`Espécie: ${this.especie}`);
  console.log(`Idade: ${this.idade}`);
  console.log(`Som: ${this.som}`);
  console.log(`Comida: ${this.comida}`);
};

