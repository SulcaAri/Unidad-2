let frutas = ["Manzana", "Banana", "Cereza", "Durazno"];

console.log(frutas)

//metodo para agregar un elemento al array
//agregar adelante
frutas.unshift("Fresa");

//agregar al final
frutas.push("Kiwi");

console.log(frutas);

//metodos para eliminar elementos del array
//eliminar el primero
frutas.shift();

//eliminar el ultimo
frutas.pop();
console.log(frutas);

//editar un valor del areglo
frutas[1] = "papaya";
console.log(frutas);

//prosesar para el html
for (let fruta of frutas) {
    document.getElementById("contenido").innerHTML += fruta + "<br>";
}

// Ordenar alfabéticamente
frutas.sort();

// Mostrar lista ordenada
document.getElementById("lista").innerHTML += "<br><b>Lista ordenada</b><br>";
for (let fruta of frutas) {
  document.getElementById("lista").innerHTML += `<li>${fruta}</li>`;
}

//procesar para colocar las frutas en la ul
for (let fruta of frutas){
    document.getElementById("Canasta").innerHTML += `<li>${fruta}</li>`
}