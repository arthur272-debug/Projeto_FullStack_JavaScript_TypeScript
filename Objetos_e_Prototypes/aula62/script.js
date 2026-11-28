// Aprendendo sobre Herança em JavaScript  --> Em Objetos e Prototypes
function Veiculo(tipo, alimentacao) {
  this.tipo = tipo;
  this.alimentacao = alimentacao;
}

Veiculo.prototype.ligar = function () {
  console.log(`O ${this.tipo} está agora ligado!`);
};

Veiculo.prototype.desligar = function () {
  console.log(`O ${this.tipo} está agora desligado!`);
};

function Carro(tipo, alimentacao, portas, marca) {
  // Função simples que vai herdar de Veiculo
  Veiculo.call(this, tipo, alimentacao);
  this.portas = portas;
  this.marca = marca;
}
Carro.prototype = Object.create(Veiculo.prototype); // Aqui estamos herdando os métodos do Veiculo para o Carro
Carro.prototype.constructor = Carro; // Aqui estamos corrigindo o construtor do Carro

Carro.prototype.ligar = function () {
  console.log(`O ${this.marca} ${this.tipo} está agora ligado!`);
};

const carro1 = new Carro("carro", "gasolina", 4, "Toyota");
const veiculo1 = new Veiculo("moto", "gasolina");
carro1.ligar();
carro1.desligar();
veiculo1.ligar();
veiculo1.desligar();
