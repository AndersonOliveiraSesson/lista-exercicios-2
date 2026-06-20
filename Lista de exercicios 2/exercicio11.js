let fila = [];


// adicionando paciente

function chegarPaciente(nome){

 fila.push(nome);

 console.log(
 nome + " entrou na fila"
 );

}


// chamando paciente

function chamarProximo(){

 let paciente = fila.shift();


 console.log(
 paciente + " foi atendido"
 );

}


// mostrar fila

function exibirFila(){

 console.log(
 "Fila atual:"
 );

 console.log(fila);

}



// simulando

chegarPaciente("João");

chegarPaciente("Maria");

chegarPaciente("Carlos");

chegarPaciente("Ana");

chegarPaciente("Pedro");


exibirFila();


chamarProximo();

chamarProximo();

chamarProximo();


exibirFila();