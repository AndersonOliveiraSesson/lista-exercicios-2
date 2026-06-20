
let produto = {
  nome: "Bomba d'água",
  preco: 300,
  categoria: "Peças para carros",
  quantidadeEstoque: 10
};

// adicionando nova propriedade
produto.desconto = 10; // 10%


// for...in percorre as propriedades do objeto
for (let propriedade in produto) {
  console.log(propriedade + ": " + produto[propriedade]);
}

// calculando preço final
let precoFinal = produto.preco - (produto.preco * produto.desconto / 100);

console.log("Preço final: R$ " + precoFinal);