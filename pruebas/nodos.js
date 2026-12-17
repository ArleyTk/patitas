const Nodo = require("../src/estructuras/Nodo");

const atencion1 = { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const atencion2 = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const atencion3 = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

const n1 = new Nodo(atencion1);
const n2 = new Nodo(atencion2);
const n3 = new Nodo(atencion3);

n1.siguiente = n2;
n2.siguiente = n3;
const cabeza = n1;

console.log("=== Recorrido de atenciones de Lola ===");
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total del historial: $${total.toLocaleString("es-CO")}`);

// Prueba de enlace perdido
console.log("\n=== Simulando enlace perdido (n1.siguiente = null) ===");
n1.siguiente = null;
actual = cabeza;
while (actual !== null) {
  console.log(`Visible: ${actual.dato.motivo}`);
  actual = actual.siguiente;
}
