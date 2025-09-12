ciudades = ["Lima", "Arequipa", "Iquitos", "Piura"];
document.getElementById("demon5").innerHTML = ciudades.slice(2).join(", ");

//crear un subarreglo de la posicion 2 al final
let subCiudades = ciudades.slice(2, ciudades.length);
document.getElementById("demon5").innerHTML = subCiudades

//reemplazar Piura y Iquitos por la Cajamarca y La Libertad
ciudades.splice(2, 2, "Cajamarca", "La Libertad");
document.getElementById("demon6").innerHTML = ciudades

//verificar si existe Cajamarca luego hallar su posición
if (ciudades.includes("Cajamarca")) {
    document.getElementById("demon7").innerHTML = "Cajamarca se encuentra en la posición: " + ciudades.indexOf("Cajamarca");
}else{
    document.getElementById("demon7").innerHTML = "No se encontró la ciudad";
}