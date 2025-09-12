// referencias
let texto1 = document.getElementById("texto1");
let textoExtra = document.getElementById("textoExtra");

const btnColocar = document.getElementById("btnColocar");
const btnQuitar = document.getElementById("btnQuitar");
const btnInterruptor = document.getElementById("btnInterruptor");

let focoPrendido = document.getElementById("focoPrendido");
let focoApagado = document.getElementById("focoApagado");

// Agregar texto inicial
texto1.textContent += " Hola mundo";

// --- Estilos al texto y manejo de imágenes ---
function colocar() {
    texto1.classList.add("prueba");
    focoPrendido.classList.remove("oculto");
    focoApagado.classList.add("oculto");

    // 👉 Agrandar el texto extra
    textoExtra.classList.add("texto-grande");
}

function quitar() {
    texto1.classList.remove("prueba");
    focoPrendido.classList.add("oculto");
    focoApagado.classList.remove("oculto");

    // 👉 Volver al tamaño normal
    textoExtra.classList.remove("texto-grande");
}

// --- Eventos (botones prender/apagar) ---
btnColocar.addEventListener("click", colocar);
btnQuitar.addEventListener("click", quitar);

// --- Interruptor ---
btnInterruptor.addEventListener("click", function() {
    const prendidoVisible = !focoPrendido.classList.contains("oculto");
    if (prendidoVisible) {
        quitar();
    } else {
        colocar();
    }
});
