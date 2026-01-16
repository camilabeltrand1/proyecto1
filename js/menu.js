$(function () {
    const nombreUsuario = "Vera Rubin";
    $("#nombre-usuario").text(nombreUsuario);

    $("#btn-logout").on("click", function () {
    window.location.href = "login.html";
  });


    $("#btn-datoscuenta").on("click", function () {
        $("#panel").slideToggle(300); // aparece y desaparece sin animación
        $("#icon-toggle").toggleClass("bi-chevron-down bi-chevron-up");
    });
});