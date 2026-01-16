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

  let saldoDisponible = 60000;

  // Contactos iniciales
    let contactos = [
        { nombre: "Teletón", rut: "71.238.300-3", banco: "Banco de Chile", cuenta: "24500-03" , mail: "teleton@teleton.cl"}
        ];




//mostrar contactos
function mostrarContactos(){
  const contenedor = $("#lista-contactos");
  contenedor.empty();

  contactos.forEach((c, index) => {
    contenedor.append(`<div class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <strong>${c.nombre}</strong><br>
          <small>${c.banco} - ${c.cuenta}</small>
        </div>
        <button class="btn btn-sm btn-outline-primary btn-select" data-index="${index}">Seleccionar</button>
      </div>
    `);
  })
}

/* $(function () {
  mostrarContactos();
});
 */

$("#btn-addcontact").on("click", function () {
  $("#addContact").slideToggle(300);
  $("#lista-contactos").hide();
});

$("#btn-guardar").on("click", function () {

    const nombre= $("#nuevoNombre").val();
    const rut= $("#rut").val();
    const banco= $("#banco").val();
    const cuenta= $("#numerocuenta").val();
    const mail= $("#mail").val();
    if (nombre && rut && banco && cuenta) {
      contactos.push({ nombre, rut, banco, cuenta });
      mostrarAlerta("Contacto agregado correctamente", "success");

    // limpiar campos y actualizar lista
    $("#addContact input").val("");
    $("#addContact").hide();
    mostrarContactos();
    $("#lista-contactos").show();
    }
    else {
      mostrarAlerta("Completa los campos obligatorios", "danger");
    }
  });


$("#btn-contactos").on("click", function() {
        mostrarContactos();
        $("#lista-contactos").slideToggle();
        $("#addContact").hide();
    });

$(document).on("click", ".btn-select", function () {

  const index = $(this).data("index");
  const contactoSeleccionado = contactos[index];

  // (opcional) mostrar a quién vas a transferir
  $("#contact").val(contactoSeleccionado.nombre);

  // mostrar sección de monto
  $("#sendMoney").slideDown(300);
  $("#btn-transferir").fadeIn(200);

});


$("#btn-transferir").on("click", function () {
  //$("#sendMoney").slideToggle(300);
  const monto = Number($("#montoDinero").val());

  if (!monto || monto <= 0) {
    mostrarAlerta(
      '<i class="bi bi-exclamation-triangle-fill me-2"></i>Ingresa un monto válido',
      "danger"
    );
    return;
  }

  if (monto > saldoDisponible) {
    mostrarAlerta(
      '<i class="bi bi-x-circle-fill me-2"></i>Saldo insuficiente',
      "danger"
    );
    return;
  }
  saldoDisponible -= monto;
  $("#saldo-display").text(saldoDisponible);
        $("#montoDinero").val("");
        $("#sendMoney").hide();
  mostrarAlerta(
    '<i class="bi bi-check-circle-fill me-2"></i>Transferencia realizada con éxito',
    "success"
  );
  $("#montoDinero").val("");
});

});