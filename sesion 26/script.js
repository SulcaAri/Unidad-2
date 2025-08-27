//variales

let edadJuan= 15
let edadMaria= 19

//Determinar si el usuario es mayor de edad mostrar en consola
if (edadJuan >= 18) {
    console.log("Usuario es mayor de edad");
} else {
    console.log("Usuario es menor de edad");
}
if (edadMaria >= 18) {
    console.log("Usuario es mayor de edad");
} else {
    console.log("Usuario es menor de edad");
}
let clima = "nublado"
//si el clima es nublado usar chompa sino no usar chompa
if (clima == "nublado") {
    console.log("Usar chompa");
} else {
    console.log("No usar chompa");
}
/*si el usuario es mayor a 18 es mayor de edad, si el usuario es mayor a 13 años es adoloescente, si el usuario es menor a 13 años es niño.*/
 let edad = -5
if (edad >= 18) {
    console.log("Usuario es mayor de edad");
} else if (edad >= 13) {
    console.log("Usuario es adolescente");
} else if (edad <= 13) {
    console.log("Usuario es niño");
} else if (edad > 0) {
    console.log("Esa edad no existe");
}

    if (edadMaria >= 18) {
    console.log("Usuario es mayor de edad");
} else if (edadMaria >= 13) {
    console.log("Usuario es adolescente");
} else {
    console.log("Usuario es niño");
}

let nota= 16
//si la nota es mayor o igual a 18 colocar exelente
//si la nota es mayor o igual a 16 colocar muy bien
//si la nota es mayor o igual a 14 colocar bien
//si la nota es mayor o igual a 11 colocar debes mejorar
//si la nota es mayor o igual a 7 deves estudiar mas
//si la nota es mayor a 2 debes pedir ayuda
if (nota >= 18) {
    console.log("Excelente");
} else if (nota >= 16) {
    console.log("Muy bien");
} else if (nota >= 14) {
    console.log("Bien");
} else if (nota >= 11) {
    console.log("Debes mejorar");
} else if (nota >= 7) {
    console.log("Debes estudiar más");
} else if (nota > 2) {
    console.log("Debes pedir ayuda");
}
//Operadores Logicos "Y" (&&) "O" (||) 
isRestauranteAbierto = true;
isMoney = true;

//ejemplo usando la &&
//podemos compar pizza
if (isRestauranteAbierto == true && isMoney == true) {
    console.log("Si puede comprar pizza");
} else {
    console.log("No puede comprar pizza");
}

isSabado = true;
isDomingo = false;

//si es sabado o domingo puedo salir a jugar, caso contrario debo is a estudiar
if (isSabado == true || isDomingo == true) {
    console.log("Puedo salir a jugar");
} else {
    console.log("Debo ir a estudiar");
}