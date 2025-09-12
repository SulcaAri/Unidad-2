let precios = [20, 15, 5, 12, 10];
document.getElementById("original").innerHTML = precios.join(", ")

//aumentar una a cada valor

let nuevosPrecios = precios.map(function(value) {
    return value + 1;
});
document.getElementById("demon1").innerHTML = nuevosPrecios.join(", ");

//Filtrar precios mayores a 12

let precios3 = precios.filter(function(value) {
    return value > 12;
});
document.getElementById("demon2").innerHTML = precios3.join(", ");

//sumar los precios
let precios4 = precios.reduce(function(total, value) {
    return total + value;
}, 0);
document.getElementById("demon3").innerHTML = precios4;

//ordenar precios ascendentemente
let preciosAsc = precios.slice().sort(function(a, b) {
    return a - b;
});
document.getElementById("demon4").innerHTML = preciosAsc.join(", ");

//ordenar precios descendentemente
let preciosDesc = precios.slice().sort(function(a, b) {
    return b - a;
});
document.getElementById("demon5").innerHTML = preciosDesc.join(", ");

//Mostrar los valores del arreglo de una lista desordenada
precios.forEach(function(valor,i=i+i) {
    document.getElementById("demon6").innerHTML += 
    `<li>${i+1} - ${valor}</li>`;
});