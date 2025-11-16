const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const usuario = form.querySelector("input[placeholder='Usuario']").value;
  const password = form.querySelector("input[placeholder='Password']").value;

  try {
    const response = await fetch("http://localhost:8080/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario, password }),
    });

    console.log("Status:", response.status);

    // Empezamos
    const data = await response.json();
    console.log("Respuesta JSON:", data);

    // Si requiere verificación
    if (data.status === "NECESITA_VERIFICACION") {
      localStorage.setItem("usuarioId", data.usuarioId);
      window.location.href = "../html/verificacion.html";
      return;
    }

    // Si login es OK sin verificación
    if (data.status === "OK") {
      localStorage.setItem("usuario", usuario);
      window.location.href = "../html/dashboard.html";
      return;
    }

    // Si no entra a ninguno de los anteriores
    alert("Usuario o contraseña incorrectos");

  } catch (error) {
    alert("Error de conexión con el servidor");
    console.error(error);
  }
});

