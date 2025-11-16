// Espera que cargue el HTML
document.addEventListener("DOMContentLoaded", () => {

    // Recupera el nombre del usuario guardado
    const usuario = localStorage.getItem("usuario");

    // Si no hay usuario guardado (por ejemplo, entró sin loguearse)
    if(!usuario) {
        alert("⚠️ Debes iniciar sesión primero");
        window.location.href = "../html/login.html"; //redirige al login
        return;
    }
    // Muestra el mensaje personalizado
    const mensajeBienvenida = document.getElementById("bienvenida");
    bienvenida.textContent = `👋 Bienvenido, ${usuario}!`;

    // Control del botón "Cerrar sesión"
    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("usuario"); //borra el ususario guardado
        window.location.href = "../html/login.html"; // volvemos al login
    });
});