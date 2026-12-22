// Aprendendo sobre os métodos estáticos e instâncias em JavaScript

class Celular {
  constructor(marca, modelo, cor, ligado) {
    this.marca = marca;
    this.modelo = modelo;
    this.cor = cor;
    this.ligado = ligado;
  }

  static alertarPerigoExtremo() {
    console.log("Perigo extremo! Atente-se aos alertas!");
  }

  static alertarPerigoProximo() {
    console.log("Perigo próximo! Atente-se aos alertas!");
  }

  ligarAparelho() {
    if (this.ligado) return;
    this.ligado = true;
    console.log("O aparelho está ligado!");
  }

  desligarAparelho() {
    if (!this.ligado) return;
    this.ligado = false;
    console.log("O aparelho está desligado!");
  }
}

const celular1 = new Celular("Samsung", "Galaxy S21", "Preto", false);

celular1.ligarAparelho();
celular1.desligarAparelho();
Celular.alertarPerigoExtremo();
Celular.alertarPerigoProximo();
