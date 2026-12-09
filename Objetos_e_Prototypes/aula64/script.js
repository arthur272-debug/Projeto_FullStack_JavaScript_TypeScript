// Factory Functions e Prototypes
// Deixando os métodos de uma forma desacoplada

const buzinar = {
  buzinar() {
    console.log(`${this.modelo} está bizinando!`);
  },
};

const acelerar = {
  acelerar() {
    console.log(`${this.modelo} está acelerando!`);
  },
};

const frear = {
  frear() {
    console.log(`${this.modelo} está freando!`);
  },
};

const carroPrototype = { ...buzinar, ...acelerar, ...frear };

function criarCarro(modelo, cor) {
  return Object.create(carroPrototype, {
    modelo: {
      value: modelo,
    },
    cor: {
      value: cor,
    },
  });
}

const carro1 = criarCarro("Fusca", "Azul");
const carro2 = criarCarro("Gol", "Branco");

carro1.buzinar();
carro2.acelerar();
carro2.frear();
