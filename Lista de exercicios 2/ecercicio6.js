let musicas = [
  {
    titulo: "Numb",
    artista: "Linkin Park",
    duracao: 210
  },

  {
    titulo: "Believer",
    artista: "Imagine Dragons",
    duracao: 204
  },

  {
    titulo: "Yellow",
    artista: "Coldplay",
    duracao: 250
  }
];

// exibindo músicas
for (let musica of musicas) {

  let minutos =
    Math.floor(musica.duracao / 60);

  let segundos =
    musica.duracao % 60;

  console.log(
    musica.artista +
    " - " +
    musica.titulo +
    " (" +
    minutos +
    ":" +
    segundos +
    ")"
  );
}

// somando duração total
let total = 0;

musicas.forEach(function(musica) {
  total += musica.duracao;
});

let minutosTotal = Math.floor(total / 60);
let segundosTotal = total % 60;

console.log(
  "Duração total: " +
  minutosTotal +
  ":" +
  segundosTotal
);