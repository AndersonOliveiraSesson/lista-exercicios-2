let orcamento = {
  alimentacao: {
    planejado: 500,
    gasto: 450
  },

  transporte: {
    planejado: 300,
    gasto: 350
  },

  lazer: {
    planejado: 200,
    gasto: 180
  },

  saude: {
    planejado: 150,
    gasto: 100
  }
};

let saldoGeral = 0;

for (let categoria in orcamento) {

  let planejado =
    orcamento[categoria].planejado;

  let gasto =
    orcamento[categoria].gasto;

  if (gasto <= planejado) {
    console.log(categoria + ": dentro do orçamento");
  }
  else {
    console.log(categoria + ": acima do orçamento");
  }

  saldoGeral += planejado - gasto;
}

console.log("Saldo geral: " + saldoGeral);