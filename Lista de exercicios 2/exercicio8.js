let produtos = [

  {
    nome: "Mouse",
    preco: 50,
    quantidade: 10
  },

  {
    nome: "Teclado",
    preco: 100,
    quantidade: 5
  },

  {
    nome: "Monitor",
    preco: 800,
    quantidade: 3
  }

];


let totalGeral = 0;


// percorre todos os produtos
produtos.forEach(function(produto){

  let totalProduto =
  produto.preco * produto.quantidade;


  console.log(
    produto.nome +
    " - Total em estoque: R$ " +
    totalProduto
  );


  totalGeral += totalProduto;

});


console.log(
"Valor total do estoque: R$ " + totalGeral
);