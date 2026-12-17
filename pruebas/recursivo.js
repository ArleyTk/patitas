const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const lista = new ListaEnlazada();
lista.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación", costo: 85000 });
lista.agregarAlFinal({ fecha: "15/03", motivo: "Control", costo: 40000 });
lista.agregarAlFinal({ fecha: "20/05", motivo: "Limpieza", costo: 150000 });

assert.strictEqual(lista.tamanioRecursivo(), lista.obtenerTamanio());
assert.strictEqual(lista.costoTotalRecursivo(), 275000);
assert.strictEqual(
  lista.buscarRecursivo((x) => x.motivo === "Control").costo,
  40000
);
assert.strictEqual(lista.buscarRecursivo((x) => x.motivo === "NoExiste"), null);

console.log("Historial en orden inverso:");
lista.imprimirAlReves((x) => console.log(`  - ${x.fecha}: ${x.motivo}`));

// Prueba de desbordamiento de pila con 100.000 nodos
const gigante = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  gigante.agregarAlFinal({ costo: 1000 });
}

try {
  gigante.tamanioRecursivo();
} catch (error) {
  console.log(`Desbordamiento esperado con 100.000 nodos: ${error.name}: ${error.message}`);
}

console.log("Todas las pruebas recursivas pasaron correctamente.");
