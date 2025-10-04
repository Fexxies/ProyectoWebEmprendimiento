// ===============================
// Script principal del proyecto
// ===============================

// Mostrar mensaje de bienvenida SOLO una vez por sesión
if (!sessionStorage.getItem("bienvenidaMostrada")) {
  alert("Bienvenido al sitio de Emprendimiento 11° 🚀");
  sessionStorage.setItem("bienvenidaMostrada", "true");
}

// ===============================
// Funciones generales
// ===============================

// Validar formulario de contacto y enviar comentario a la bandeja
document.addEventListener("DOMContentLoaded", () => {
  // Navegación (solo consola)
  const botones = document.querySelectorAll("nav a");
  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      console.log("Navegaste a:", boton.textContent);
    });
  });

  // ===============================
  // Bandeja de comentarios
  // ===============================
  const form = document.getElementById("formContacto");
  const lista = document.getElementById("listaComentarios");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();

      if (!nombre || !correo || !mensaje) {
        alert("Por favor completa todos los campos 📋");
        return;
      }

      // Crear comentario en la bandeja
      const li = document.createElement("li");
      li.innerHTML = `<strong>${nombre}</strong> (${correo}): ${mensaje}`;
      lista.appendChild(li);

      alert("¡Gracias por tu comentario! ✅");
      form.reset();
    });
  }
});
