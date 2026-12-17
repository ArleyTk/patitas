function generarReporte(registro) {
  const mascotas = registro.obtenerMascotas();
  console.log("=== REPORTE DE HISTORIALES - PATITAS ===");
  console.log(`Total de mascotas registradas: ${mascotas.length}\n`);

  let ingresosTotales = 0;

  for (const nombre of mascotas) {
    const historial = registro.obtenerHistorial(nombre);
    let subtotal = 0;

    console.log(`Paciente: ${nombre} (${historial.obtenerTamanio()} atenciones)`);
    historial.recorrer((atencion) => {
      subtotal += atencion.costo || 0;
      console.log(
        `  * ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${(atencion.costo || 0).toLocaleString("es-CO")}`
      );
    });

    console.log(`  Subtotal ${nombre}: $${subtotal.toLocaleString("es-CO")}\n`);
    ingresosTotales += subtotal;
  }

  console.log(`Ingresos acumulados: $${ingresosTotales.toLocaleString("es-CO")}`);
  return ingresosTotales;
}

module.exports = { generarReporte };
