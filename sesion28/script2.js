//suamr los elementos de una array
let numeros = [2, 8, 5, 9, 21];
let total= 0;

for (let i = 0; i < numeros.length; i++) {
    total += numeros[i];
}
console.log(total); // Debería mostrar 45

//sumar todos los numeros del 0 al 100
let total2= 0;

for (let i = 0; i <= 1000; i++) {
    if (i % 2 === 0) {
        total2 += i;
    }
}

console.log(total2); // Debería mostrar 2550

//while Y do..while
//mostrar los numeros del 1 al 10
let numero=1
do{
 console.log(numero)
 numero += 1
}while(numero <= 10)

//sumar los numeros divisible entre 3 del 1 al 100
let sumaDiv3 = 0;

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0) {
        sumaDiv3 += i;
    }
}

console.log(sumaDiv3);
