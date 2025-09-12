//juegos de dados

let dado = Math.floor(Math.random() * 6) + 1;

document.getElementById("demon1").innerHTML = dado;

//Numero y minimo de un Array

let numeros = [1, 45, 12, 21, 10];
Math.max(...numeros);
document.getElementById("demon2").innerHTML = Math.max(...numeros);

Math.min(...numeros);
document.getElementById("demon3").innerHTML = Math.min(...numeros);

//Hallar un numero aleatorio entre 10 y 20
let numero = Math.floor(Math.random() * (20 - 10 + 1)) + 10;
document.getElementById("demon4").innerHTML = numero;

//fecha del sistema
let hoy = new Date().toLocaleDateString("es-PE");
let final= new Date(2025,12,20).toLocaleDateString("es-PE");
document.getElementById("demon5").innerHTML = `hoy es: ${hoy} y la fecha final es: ${final}`;

//Mi fecha de nacimiento es y tengo la siguiente edad
let nacimiento = new Date(2008, 2, 17);
let hoy2 = new Date();
let edad = hoy2.getFullYear() - nacimiento.getFullYear();
document.getElementById("demon6").innerHTML = `Mi fecha de nacimiento es: ${nacimiento.toLocaleDateString("es-PE")} y tengo ${edad} años`;

//Hallar el dia se la semana de una fecha
let fecha = new Date(2025, 9, 4);
let diasSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
let diaSemana = diasSemana[fecha.getDay()];
document.getElementById("demon7").innerHTML = `El día de la semana para la fecha ${fecha.toLocaleDateString("es-PE")} es: ${diaSemana}`;