$(function () {
    const saldoFinalDeseado = 60000;
    // como no trabajaré con local storage, simularé aquí algunos movimientos
    const movimientos = [
        { fecha: '28 Dic', detalle: 'Transferencia a Teletón', tipo: 'egreso', monto: 5000 },
        { fecha: '25 Dic', detalle: 'Depósito por Caja', tipo: 'ingreso', monto: 20000 },
        { fecha: '20 Dic', detalle: 'Pago cuenta de Luz', tipo: 'egreso', monto: 12500 },
        { fecha: '15 Dic', detalle: 'Transferencia de Mamá', tipo: 'ingreso', monto: 10000 },
        { fecha: '10 Dic', detalle: 'Compra en Supermercado', tipo: 'egreso', monto: 8000 }
    ];
    // calculo saldo inicial para empezar cálculo

    let sumaMovimientos = 0;
    movimientos.forEach(mov => {
        if (mov.tipo === 'ingreso') {
            sumaMovimientos += mov.monto;
        } else {
            sumaMovimientos -= mov.monto;
        }
    });
    const saldoInicial = saldoFinalDeseado - sumaMovimientos;

    function formatearCLP(monto) {
        return monto.toLocaleString('es-CL');
    }

    $("#saldo-inicial").text(formatearCLP(saldoInicial));
    $("#saldo-final").text(formatearCLP(saldoFinalDeseado));

    // mostrar movimientos en la página

    const tabla = $("#lista-movimientos");
    movimientos.forEach(mov => {
        // color según tipo
        const esIngreso = mov.tipo === 'ingreso';
        const colorClase = esIngreso ? 'text-success' : 'text-danger';
        const signo = esIngreso ? '+' : '-';

        const fila = `
            <tr>
                <td><small class="text-muted">${mov.fecha}</small></td>
                <td>
                    <div class="fw-bold" style="font-size: 0.9rem;">${mov.detalle}</div>
                    <small class="text-uppercase text-muted" style="font-size: 0.7rem;">${mov.tipo}</small>
                </td>
                <td class="text-end fw-bold ${colorClase}">
                    ${signo}$${formatearCLP(mov.monto)}
                </td>
            </tr>
        `;
        tabla.append(fila);
    });
});