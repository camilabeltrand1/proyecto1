//const saldoInicial=100000

$(function () {

  function mostrarAlerta(mensaje, tipo) {
    $("#alerta")
      .removeClass("d-none alert-success alert-danger")
      .addClass(`alert-${tipo}`)
      .html(mensaje)
      .fadeIn();

    setTimeout(function () {
      $("#alerta").fadeOut();
    }, 2000);
  }

  let saldoActual = 60000;

  $("#depositForm").submit(function (e) {
    e.preventDefault();

    const montoDeposito = Number($("#depositAmount").val());

    if (montoDeposito <= 0 || isNaN(montoDeposito)) {
      mostrarAlerta('<i class="bi bi-exclamation-triangle-fill me-2"></i>Ingresa un monto válido', 'danger');
      return;
    }

    const btn = $("#btn-deposit");
    const btnText = $("#btn-text");
    const btnSpinner = $("#btn-spinner");
    btn.prop("disabled", true); // Bloquea el botón
    btnText.text("Procesando pago...");
    btnSpinner.removeClass("d-none"); // Muestra el círculo de carga

    setTimeout(function () {
      // Actualizar saldo
      saldoActual += montoDeposito;
      $("#saldo").text(saldoActual);
      //$("#saldo").text(formatearDinero(saldoActual));
      mostrarAlerta(`<i class="bi bi-check-circle-fill me-2"></i> ¡Depósito exitoso! Has abonado $${montoDeposito} a tu cuenta.`, 'success')


      $("#depositAmount").val("");
      //return; 
      btn.prop("disabled", false);
      btnText.text("Confirmar Depósito");
      btnSpinner.addClass("d-none");
      $("#depositAmount").val("");

    }, 1500);
  });

});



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