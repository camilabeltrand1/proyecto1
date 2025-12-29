//const saldoInicial=100000

$(function () {
    let saldoActual = 60000;
    $("#depositForm").submit(function (e) {
    e.preventDefault(); 

    const montoDeposito = Number($("#depositAmount").val());
    if (montoDeposito <= 0 || isNaN(montoDeposito)) {
      $("#alerta-deposit")
        .removeClass("d-none alert-success")
        .addClass("alert-danger")
        //.text("Ingresa un monto válido");
        .html(`<i class="bi bi-exclamation-triangle-fill me-2"></i>Ingresa un monto válido`)
        .fadeIn();
        setTimeout(function() {$("#alerta-deposit").fadeOut(); }, 1000);
      return;
    }

    // Actualizar saldo
    saldoActual += montoDeposito;
    $("#saldo").text(saldoActual);

     $("#alerta-deposit")
      .removeClass("d-none alert-danger")
      .addClass("alert-success")
      .html(`<i class="bi bi-check-circle-fill me-2"></i>Has depositado $${montoDeposito}`);
      setTimeout(function() {$("#alerta-deposit").fadeOut(); }, 1000);
      //return; 
    
      $("#depositAmount").val("");
      return; 

});

})



/* 
// Función declarada CON return (devuelve el resultado)
function saldodinero(a, b) {
  const resultado = a + b;
  return resultado; // devuelve el valor
}

function cambiarsaldo() {
    // Cambiar el saldo ??
    $('#saldo').text('nuevo saldo');

}


/* let saldoinicial = $('#saldo');
let montodeposit = $('#depositAmount') */

// Abrir modal con jQuery
  /* $("#btn-deposit").on("click", function() {
    const modal = new bootstrap.Modal(document.getElementById("miModal"));
    modal.show();
  }); */

// evento: onclick boton Depositar

/* $("#btn-deposit").on("click", function () {
    const saldoinicial = $("#saldo").val();
    const montodeposit = $("#depositAmount").val();

    const saldoactual = saldodinero(saldoinicial, montodeposit); 

    $("#alerta-deposit")
        .removeClass("d-none alert-danger")
        .addClass("alert-success")
        .html(`<i class="bi bi-check-circle-fill me-2"></i>Has depositado $(montodeposit)`);
}) */
  // alerta de 2 segundos, luego desaparece
// Actualizar saldoinicial: saldoinicial=saldoactual . 
// Tambien se debe actualizar saldo en menu.html, declarado como <h3 class="saldo">60000</h3>


// Esperar 5 segundos antes de aplicar los cambios
/* setTimeout(function() {
  
}, 5000);


});  */