let personagem1 = {
  nome: "Mago Negro",
  vida: 100,
  ataque: 50,
  defesa: 30
};

let personagem2 = {
  nome: "Dragão Branco de Olhos Azuis",
  vida: 80,
  ataque: 70,
  defesa: 20
};

// calculando poder dos personagens
let poder1 =
  personagem1.vida +
  personagem1.ataque +
  personagem1.defesa;

let poder2 =
  personagem2.vida +
  personagem2.ataque +
  personagem2.defesa;

// comparando entre eles
if (poder1 > poder2) {
  console.log(personagem1.nome + " é mais forte!");
} else if (poder2 > poder1) {
  console.log(personagem2.nome + " é mais forte!");
} else {
  console.log("Empate!");
}