let funcionario = {
  nome: "Guilherme Guimarães",
  cargo: "Programador",
  salario: 10000,
  anosExperiencia: 8
};

// exibindo dados do funcionário
for (let dado in funcionario) {
  console.log(dado + ": " + funcionario[dado]);
}

let bonus;

// calculando bônus por experiencia
if (funcionario.anosExperiencia <= 2) {
  bonus = funcionario.salario * 0.05;
}
else if (funcionario.anosExperiencia <= 5) {
  bonus = funcionario.salario * 0.10;
}
else {
  bonus = funcionario.salario * 0.15;
}

console.log("Bônus anual: R$ " + bonus);