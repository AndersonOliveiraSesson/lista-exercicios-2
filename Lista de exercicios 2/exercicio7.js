let alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Carlos", nota: 5 },
  { nome: "Maria", nota: 3 },
  { nome: "João", nota: 7 },
  { nome: "Pedro", nota: 4 },
  { nome: "Julia", nota: 9 }
];

let somaAprovados = 0;
let qtdAprovados = 0;

let somaReprovados = 0;
let qtdReprovados = 0;

// classificando alunos
for (let aluno of alunos) {

  if (aluno.nota >= 7) {

    console.log(aluno.nome + ": Aprovado");

    somaAprovados += aluno.nota;
    qtdAprovados++;
  }

  else if (aluno.nota >= 5) {
    console.log(aluno.nome + ": Recuperação");
  }

  else {

    console.log(aluno.nome + ": Reprovado");

    somaReprovados += aluno.nota;
    qtdReprovados++;
  }
}

// médias
let mediaAprovados =
  somaAprovados / qtdAprovados;

let mediaReprovados =
  somaReprovados / qtdReprovados;

console.log(
  "Média aprovados: " +
  mediaAprovados
);

console.log(
  "Média reprovados: " +
  mediaReprovados
);