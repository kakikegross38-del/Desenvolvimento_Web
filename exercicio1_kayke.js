// Exercício 1 Kayke
// Sistema de Cadastro de Produtos

function exibirProduto(produto) {
  const precoConvertido = Number(produto.preco);

  if (isNaN(precoConvertido)) {
    console.log("Preço inválido");
    return;
  }

  produto.preco = precoConvertido;

  console.log(`Produto: ${produto.nome}`);
  console.log(`Categoria: ${produto.categoria}`);
  console.log(`Preço: R$ ${produto.preco}`);

  if (produto.estoque < 10) {
    console.log("Estoque baixo");
  } else {
    console.log("Estoque adequado");
  }

  console.log(Object.keys(produto));

  console.log("Propriedades e valores:");
  for (let propriedade in produto) {
    console.log(`${propriedade}: ${produto[propriedade]}`);
  }

  console.log("Tipos das informações:");
  for (let propriedade in produto) {
    console.log(`${propriedade}: ${typeof produto[propriedade]}`);
  }
}

const produto1 = {
  nome: "Monitor",
  categoria: "Informática",
  preco: "899.90",
  estoque: 5
};

const produto2 = {
  nome: "Cadeira",
  categoria: "Escritório",
  preco: "450",
  estoque: 30
};

console.log("===== Exercício 1 Kayke =====");
console.log("Entrada 1:");
exibirProduto(produto1);

console.log("-------------------------");

console.log("Entrada 2:");
exibirProduto(produto2);
