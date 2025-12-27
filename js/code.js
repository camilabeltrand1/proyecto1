let btnLogin = document.getElementById("btnLogin");

// Función para mostrar mensajes por 5 segundos
function mostrarMensaje(texto, tipo) {
  mensajeDiv.textContent = texto;
  mensajeDiv.className = tipo;
  mensajeDiv.style.display = "block";

  // Ocultar después de 5 segundos
  setTimeout(function() {
    mensajeDiv.style.display = "none";
  }, 5000);
}
// Función estándar para Iniciar Sesión
function iniciarSesion() {
  let usuario = usuarioInput.value.trim();
  let password = passwordInput.value.trim();

  if (password === "1234") {
    mostrarMensaje("USUARIO LOGEADO CORRECTAMENTE", "exito");
  } else {
    mostrarMensaje("PASSWORD INGRESADO INCORRECTO", "error");
  }
}