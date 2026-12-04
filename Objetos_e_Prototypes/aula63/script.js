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

function Cachorro(idade, som, comida, raca) {
  Animal.call(this, "Cachorro", idade, som, comida);
  this.raca = raca;
}

Cachorro.prototype = Object.create(Animal.prototype);
Cachorro.prototype.constructor = Cachorro;

Cachorro.prototype.exibirInformacoes = function () {
  Animal.prototype.exibirInformacoes.call(this);
  console.log(`Raça: ${this.raca}`);
};

Cachorro.prototype.fazerSom = function () {
  console.log(`O ${this.especie} da raça ${this.raca} faz o som: ${this.som}`);
};

const cachorro1 = new Cachorro(3, "Au Au", "Ração", "Labrador");
cachorro1.exibirInformacoes();
cachorro1.fazerSom();
cachorro1.comerComida();

const cachorro2 = new Cachorro(5, "Woof Woof", "Biscoitos", "Bulldog");
cachorro2.exibirInformacoes();
