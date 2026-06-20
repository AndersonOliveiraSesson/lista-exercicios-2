class Lista{


constructor(){

this.inicio = null;

}



adicionar(tarefa){


let novo = new No(tarefa);



if(this.inicio == null){

 this.inicio = novo;

}

else{


let atual = this.inicio;


while(atual.proximo != null){

 atual = atual.proximo;

}


atual.proximo = novo;


}



}



exibir(){


let atual = this.inicio;


while(atual != null){

console.log(atual.valor);

atual = atual.proximo;

}


}


remover(tarefa){


let atual = this.inicio;

let anterior = null;


while(atual != null){


if(atual.valor == tarefa){


if(anterior == null){

this.inicio = atual.proximo;

}

else{

anterior.proximo = atual.proximo;

}


return;


}


anterior = atual;

atual = atual.proximo;


}



}



}




// teste

let tarefas = new Lista();


tarefas.adicionar("Estudar");

tarefas.adicionar("Fazer exercício");

tarefas.adicionar("Treinar JavaScript");

tarefas.adicionar("Ler");


console.log("Antes:");

tarefas.exibir();



tarefas.remover("Treinar JavaScript");


console.log("Depois:");

tarefas.exibir();