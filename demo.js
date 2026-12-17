const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");
const { ejecutarSimulacion } = require("./src/simulacion");
const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("./src/dominio/catalogo");

console.log("========================================");
console.log("     DEMOSTRACIÓN MOTOR PATITAS v1.0    ");
console.log("========================================\n");

// 1. Simulación de recepción + editor
ejecutarSimulacion();

// 2. Catálogo recursivo
console.log("\n=== CATÁLOGO DE SERVICIOS ===");
listarCatalogo(catalogo);

const servicioBuscado = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
console.log("\nBúsqueda 'Gata':", servicioBuscado);
console.log("Ruta 'Gata':", ruta ? ruta.join(" › ") : "No encontrada");
console.log("Ruta 'Peluquería':", rutaDeServicio(catalogo, "Peluquería"));

const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log(`Precio paquete Cirugías (-10%): $${precioPaquete(cirugias).toLocaleString("es-CO")}`);

const rango = serviciosEnRango(catalogo, 80000, 150000);
console.log("Servicios entre $80.000 y $150.000:", rango.map((s) => `${s.nombre} ($${s.precio.toLocaleString("es-CO")})`));

// 3. Lista enlazada recursiva
console.log("\n=== HISTORIAL EN ORDEN INVERSO (RECURSIÓN) ===");
const registro = new RegistroClinico();
const editor = new Editor(registro);
editor.agregar("Lola", { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
editor.agregar("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
editor.agregar("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

const historialLola = registro.obtenerHistorial("Lola");
console.log("Tamaño recursivo:", historialLola.tamanioRecursivo());
console.log("Costo total recursivo: $" + historialLola.costoTotalRecursivo().toLocaleString("es-CO"));
console.log("De la más reciente a la más antigua:");
historialLola.imprimirAlReves((a) => console.log(`  - ${a.fecha}: ${a.motivo} ($${a.costo.toLocaleString("es-CO")})`));
