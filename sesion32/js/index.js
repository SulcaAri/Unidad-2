document.addEventListener("DOMContentLoaded", function () {
  const elLogueo = document.getElementById("logeoModal");
  const elRegistro = document.getElementById("registroModal");
  const btnRegistro = document.getElementById("btnRegistro");

  const logeoModal = new bootstrap.Modal(elLogueo);
  const registroModal = new bootstrap.Modal(elRegistro);

  btnRegistro.addEventListener("click", () => {
    // 🔹 Forzar quitar focus de cualquier elemento
    document.activeElement.blur();

    // Primero cerrar el modal de login
    logeoModal.hide();

    // Esperar a que se cierre bien antes de abrir el registro
    elLogueo.addEventListener(
      "hidden.bs.modal",
      () => {
        registroModal.show();
      },
      { once: true } // 🔹 Solo ejecutar una vez
    );
  });
});
//Registrar usuarios
btnCrearUsuario = document.getElementById("crearUsuario")
btnCrearUsuario = document.getElementById("btnCrearUsuario");
let nombre = document.getElementById("nombres").value
let correo = document.getElementById("correo").value
let contraseña = document.getElementById("Contraseña").value
let confirmar = document.getElementById("confirmPassword").value
let telefono = document.getElementById("telefono").value
let DNI = document.getElementById("dni").value

