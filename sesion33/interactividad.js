// Espera a que el DOM esté completamente cargado antes de ejecutar el script
document.addEventListener('DOMContentLoaded', () => {
    // Obtener las instancias de los modales de Bootstrap
    const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));

    // Obtener los botones que controlan el cambio entre modales
    const openRegisterBtn = document.getElementById('openRegisterModal');
    const backToLoginBtn = document.getElementById('backToLogin');

    // Abrir modal de registro y cerrar el de login
    if (openRegisterBtn) {
        openRegisterBtn.addEventListener('click', () => {
            loginModal.hide();
            registerModal.show();

            // Forzar foco al primer input del registro
            setTimeout(() => {
                document.getElementById('registerName')?.focus();
            }, 500);
        });
    }

    // Volver al modal de login y cerrar el de registro
    if (backToLoginBtn) {
        backToLoginBtn.addEventListener('click', () => {
            registerModal.hide();
            loginModal.show();

            // Forzar foco al primer input del login
            setTimeout(() => {
                document.getElementById('loginEmail')?.focus();
            }, 500);
        });
    }
});
