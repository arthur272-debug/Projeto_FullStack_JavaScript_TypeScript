// Vendo herança de classes

class Veiculo {
  constructor(marca, modelo, ligado) {
    this.marca = marca;
    this.modelo = modelo;
    this.ligado = ligado;
  }

  ligarVeiculo() {
    if (this.ligado) {
      console.log(`O ${this.modelo} está ligado!`);
      return;
    }
    this.ligado = true;
    console.log(`O ${this.modelo} foi ligado!`);
  }

  desligarVeiculo() {
    if (!this.ligado) {
      console.log(`O ${this.modelo} já está desligado!`);
      return;
    }
    this.ligado = false;
    console.log(`O ${this.modelo} foi desligado!`);
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, ligado, portas) {
    super(marca, modelo, ligado);
    this.portas = portas;
  }

  ligarVeiculo() {
    if (this.ligado) {
      console.log(`O ${this.modelo} já está ligado!`);
      return;
    }
    this.ligado = true;
    console.log(`O ${this.modelo} já foi ligado!`);
  }
}

const veiculo01 = new Veiculo("Honda", "Civic", false);
const carro01 = new Carro("Toyota", "Corolla", false, 4);

veiculo01.ligarVeiculo();
carro01.ligarVeiculo();
veiculo01.desligarVeiculo();
carro01.desligarVeiculo();
