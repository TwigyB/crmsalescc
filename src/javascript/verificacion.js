async function verificarCodigo() {
    const codigo = document.getElementById("codigo").value;
    const usuarioId =localStorage.getItem("usuarioId");

    const response = await fetch("http://localhost:8080/api/verificar-codigo", {
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify({ usuarioId, codigo})
    });

    if (response.ok) {
        alert("Verificcion correcta. Bienvenido.");
        window.location.href = "../html/dashboard.html";
    } else {
        const err = await response.text();
        alert(err);
    }

}