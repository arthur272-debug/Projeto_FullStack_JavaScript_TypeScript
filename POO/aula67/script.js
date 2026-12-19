// aprendendo sobre getters e setters em POO

class Produto {
  constructor(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
  }

  //Getters
  get nome() {
    return this._nome;
  }

  get preco() {
    return this._preco;
  }

  get estoque() {
    return this._estoque;
  }
  // Setters
  set nome(valor) {
    if (typeof valor !== "string") return;
    if (valor.length <= 2) return;
    this._nome = valor;
  }

  set preco(valor) {
    if (typeof valor !== "number") return;
    if (valor < 0 || valor > 1000) return;
    this._preco = valor;
  }

  set estoque(valor) {
    if (typeof valor !== "number") return;
    if (valor < 0 || valor > 1000) return;
    this._estoque = valor;
  }
}

const produto01 = new Produto("Jersey", 100, 10);
console.log(produto01);
produto01.nome = "H";
produto01.preco = 500;
produto01.estoque = -20;
console.log(produto01);
