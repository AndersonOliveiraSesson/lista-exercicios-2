let contatos = [

 {
  nome:"Carlos",
  telefone:"12345-6789",
  email:"carlos@gmail.com"
 },

 {
  nome:"Ana",
  telefone:"99820-0976",
  email:"ana@gmail.com"
 },

 {
  nome:"Pedro",
  telefone:"13579-2468",
  email:"pedro@gmail.com"
 }

];


// listar contatos

contatos.forEach(function(contato){

 console.log(
 "Nome: " + contato.nome +
 "\nTelefone: " + contato.telefone +
 "\nEmail: " + contato.email
 );

});



// busca

let procurar = "Ana";

let encontrado = false;


for(let contato of contatos){


 if(contato.nome == procurar){

 console.log("Contato encontrado:");

 console.log(contato);

 encontrado = true;

 }

}


if(encontrado == false){

 console.log("Não encontrado");

}