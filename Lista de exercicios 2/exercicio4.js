let inventario = {
  espada: 1,
  pocao: 5,
  escudo: 2
};

// exibindo itens inventário
for (let item in inventario) {
  console.log(item + ": " + inventario[item]);
}

// item escolhido
let itemUsado = "pocao";

// verificando quantidade restante
if (inventario[itemUsado] > 0) {
  inventario[itemUsado]--;
  console.log("Você usou 1 " + itemUsado);
}
else {
  console.log("Item esgotado");
}

console.log(inventario);