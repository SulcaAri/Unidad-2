let frutas = ["manzana", "pera", "banana", "naranja"];
document.getElementById("original").innerHTML = frutas

//agragar dos frutas al final
frutas.push("uva", "kiwi");
document.getElementById("demon1").innerHTML = frutas
//eliminar una fruta al final
frutas.pop();
document.getElementById("demon2").innerHTML = frutas

//agregar dos frutas al inicio
frutas.unshift("fresa", "mora");
document.getElementById("demon3").innerHTML = frutas

//eliminar una al inicio
frutas.shift();
document.getElementById("demon4").innerHTML = frutas