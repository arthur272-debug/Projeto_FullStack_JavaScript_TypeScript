// Aprendendo sobre Object Map()

const pessoas = [
  { id: 1, nome: "Luiz", idade: 65 },
  { id: 2, nome: "Maria", idade: 30 },
  { id: 3, nome: "Eduardo", idade: 25 },
  { id: 4, nome: "Letícia", idade: 19 },
];

const idadePessoas = new Map();

for (const pessoa of pessoas) {
  const { id, idade } = pessoa;
  idadePessoas.set(id, idade);
}

idadePessoas.delete(2);
console.log(idadePessoas.size);
console.log(idadePessoas);

idadePessoas.set(5, 20);
console.log(idadePessoas);
