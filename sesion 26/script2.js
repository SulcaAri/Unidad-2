//switch/case

numday=5
let monday
//*averiguar el dia de la semana, sabiendo que
/*
1--> Lunes
2--> Martes
3--> Miércoles
4--> Jueves
5--> Viernes
6--> Sábado
7--> Domingo
otro -> fin de semana
*/
switch (numday) {
    case 1:
        monday="Lunes"
        break;
    case 2:
        monday="Martes"
        break;
    case 3:
        monday="Miércoles"
        break;
    case 4:
        monday="Jueves"
        break;
    case 5:
        monday="Viernes"
        break;
    case 6:
        monday="Sábado"
        break;
    case 7:
        monday="Domingo"
        break;
    default:
        monday="Fin de semana"
        break;
}
console.log(monday);

/*En una maquina expendedora de bebidas, se tiene obciones de bebidas
A--> Coca cola
B--> Pepsi
C--> Sprite
D--> Fanta
E--> Agua
F--> Jugo
G--> Café
*/
let opcion= "E";
switch (opcion) {
    case "A":
        console.log("Has seleccionado Coca cola");
        break;
    case "B":
        console.log("Has seleccionado Pepsi");
        break;
    case "C":
        console.log("Has seleccionado Sprite");
        break;
    case "D":
        console.log("Has seleccionado Fanta");
        break;
    case "E":
        console.log("Has seleccionado Agua");
        break;
    case "F":
        console.log("Has seleccionado Jugo");
        break;
    case "G":
        console.log("Has seleccionado Café");
        break;
    default:
        console.log("Opción no válida");
        break;
}

/*Determinar que es:
caso 1: niño es menor a 12 años
caso 2: adolescente entre 12 y 18 años
caso 3: adulto entre 19 y 60 años
default: adulto mayor mayor a 60 años
*/
let age= 17
switch (true) {
    case (age < 12):
        console.log("Niño");
        break;
    case (age >= 12 && age <= 18):
        console.log("Adolescente");
        break;
    case (age >= 19 && age <= 60):
        console.log("Adulto");
        break;
    default:
        console.log("Adulto mayor");
        break;
}
