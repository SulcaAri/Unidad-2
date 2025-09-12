// Objeto usuario inicial
let usuario = {
  nombre: "Maria",
  edad: 17,
  genero: "F",
  estudios: {
    primaria: "jsc",
    secundaria: "jsc"
  }
};

// Mostrar en consola el objeto
console.log(usuario);
console.log(usuario.nombre);

// Cambiar el valor
usuario.nombre = "Juana";
console.log(usuario.nombre);

// Función para recibir datos del formulario
function enviar() {
  // Obtener valores directamente de los inputs
  usuario.nombre = document.getElementById("nombre").value.trim();
  usuario.edad = document.getElementById("edad").value;
  usuario.genero = document.getElementById("genero").value;

  console.log(usuario);

  // Mostrar los datos en la lista del HTML
  let lista = document.getElementById("datos");
  lista.innerHTML = `
    <li>Nombre: ${usuario.nombre}</li>
    <li>Edad: ${usuario.edad}</li>
    <li>Género: ${usuario.genero}</li>
  `;

  // Mostrar también un resumen en el div resultado
  let resultado = document.getElementById("resultado");
  resultado.innerHTML = `
    <strong>Registro completado:</strong><br>
    Hola ${usuario.nombre}, tienes ${usuario.edad} años y tu género es ${usuario.genero}.
  `;
}

// ---------------------
// Mostrar héroes (si existen en heroes.js)
// ---------------------
if (typeof heroes !== "undefined") {
  console.log(heroes);
  console.log(heroes.squadName);
  console.log(heroes.members[0]);
  console.log(heroes.members[0].powers);
} else {
  console.warn("El objeto 'heroes' no está definido. Revisa tu archivo heroes.js");
}

// ---------------------
// Cargar JSON externo
// ---------------------
async function cargajson() {
  try {
    // Obtiene el JSON
    const answer = await fetch("usuario.json");

    // Convierte a objeto JavaScript
    const datos = await answer.json();

    // Recorre el array y muestra el nombre de cada usuario
    datos.forEach(u => {
      console.log(u.nombre); // ojo: debe coincidir con las claves reales de tu JSON
    });
  } catch (error) {
    console.error("Error al cargar usuario.json:", error);
  }
}

// Ejecutar la función
cargajson();
