let historico = [];


// visitar página

function visitar(pagina){

 historico.push(pagina);

 console.log(
 "Visitando: " + pagina
 );

}


// voltar

function voltar(){

 let removida = historico.pop();

 console.log(
 "Voltando de: " + removida
 );

}


// página atual

function paginaAtual(){

 console.log(
 "Página atual:",
 historico[historico.length - 1]
 );

}



// simulando

visitar("google.com");

visitar("youtube.com");

visitar("facebook.com");

visitar("instagram.com");


paginaAtual();


voltar();

paginaAtual();


voltar();

paginaAtual();