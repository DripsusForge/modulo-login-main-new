document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const btn = document.getElementById("btnLogin");
    const msgError = document.getElementById("msgError");

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span>Verificando...';
    msgError.style.display = 'none';

    try {
        const res = await fetch("http://localhost:3000/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const result = await res.json();

        if (result.token) {
            localStorage.setItem("token", result.token);
            localStorage.setItem("rol", result.rol);
            localStorage.setItem("nombre", result.nombre);
            window.location.href = "dashboard.html";
        } else {
            msgError.textContent = result.message || "Credenciales incorrectas.";
            msgError.style.display = 'block';
            btn.disabled = false;
            btn.textContent = 'Entrar';
        }
    } catch (error) {
        console.error("Error en login:", error);
        msgError.textContent = "No se pudo conectar con el servidor.";
        msgError.style.display = 'block';
        btn.disabled = false;
        btn.textContent = 'Entrar';
    }
});