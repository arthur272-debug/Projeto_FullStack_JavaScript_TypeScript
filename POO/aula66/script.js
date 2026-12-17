// Aprendendo sobre classes

class Veiculo {
  constructor(marca, modelo, ano, tipo) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
    this.tipo = tipo;
  }

  buzinarVeiculo() {
    console.log(`${this.marca} está buzinando`);
  }

  ligarVeiculo() {
    console.log(`${this.marca} está ligado`);
  }

  desligarVeiculo() {
    console.log(`${this.marca} está desligado`);
  }
}

const caminhao = new Veiculo("Volvo", "FH", 2020, "Caminhão");
caminhao.buzinarVeiculo();
caminhao.ligarVeiculo();
caminhao.desligarVeiculo();
