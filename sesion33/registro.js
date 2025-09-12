document.addEventListener("DOMContentLoaded", () => {
    const registerButton = document.getElementById("registerButton");

    if (registerButton) {
        registerButton.addEventListener('click', () => {
            // Obtener los valores de los campos de registro
            const nombre = document.getElementById("registerName").value.trim();
            const email = document.getElementById("registerEmail").value.trim();
            const password = document.getElementById("registerPassword").value.trim();

            // Verificar que los campos no estén vacíos
            if (!nombre || !email || !password) {
                alert("Por favor, completa todos los campos para registrarte.");
                return;
            }

            // ✅ Mostrar en consola la info del formulario
            console.log("Datos del formulario:", { nombre, email, password });

            // Limpiar formulario
            document.getElementById("registerName").value = "";
            document.getElementById("registerEmail").value = "";
            document.getElementById("registerPassword").value = "";

            // Cerrar modal
            const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
            if (registerModal) {
                registerModal.hide();
            }
        });
    }
});
