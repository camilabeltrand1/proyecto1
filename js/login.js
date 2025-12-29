
// Usuario de test
/* let usuarioValida = "102345678";
let contrasenaValida = "12345"; */



/* const inputUsuario = document.getElementById("usuario");
const inputPassword = document.getElementById("password");
const  btnLogin = document.getElementById("btnLogin"); */



//Evento "click" para chequear usuario valido y contraseña:

/* btnLogin.addEventListener("click", function () {
  const usuarioIngresado = inputUsuario.value;
  const contrasenaIngresada = inputPassword.value;

  if (usuarioIngresado !== usuarioValida || 
    contrasenaIngresada !== contrasenaValida) {
    //console.log("Usuario y/o contraeña incorrectas")}
    mostrarError();}
else { 
    window.location.href = "menu.html";
    }
  })
function mostrarError() {
  alert("Usuario y/o contraseña incorrectas");
}

 */

$(function () {
  $("#loginForm").submit(function (e) {
    e.preventDefault();

  // Usuario de test
  const usuarioValida = "102345678";
  const contrasenaValida = "12345";

  $("#btnLogin").on("click", function () {

    const usuarioIngresado = $("#usuario").val();
    const contrasenaIngresada = $("#password").val();

    if (usuarioIngresado !== usuarioValida ||
        contrasenaIngresada !== contrasenaValida) {
      //alert("Usuario y/o contraseña incorrectas");
      $("#alerta-login")
        .removeClass("d-none alert-success")
        .addClass("alert-danger")
        .html(`<i class="bi bi-exclamation-triangle-fill me-2"></i>Usuario y/o contraseña incorrectas`);
        //.text("Usuario y/o contraseña incorrectas");
    } else {
      $("#alerta-login")
        .removeClass("d-none alert-danger")
        .addClass("alert-success")
        .html(`<i class="bi bi-check-circle-fill me-2"></i>Ingreso exitoso. Bienvenido/a`);
       // .text("Ingreso exitoso. Bienvenido/a");
      setTimeout(() => {
        window.location.href = "menu.html";
      }, 1500);    }

  });
})

  // Mensaje de ayuda para RUT
  let rutTimeout;

  $("#usuario").on("focus", function () {
    $("#rut-msg").fadeIn();

    clearTimeout(rutTimeout);
    rutTimeout = setTimeout(function () {
      $("#rut-msg").fadeOut();
    }, 3000);
  });

});
