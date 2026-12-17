const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const a1 = { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const a2 = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const a3 = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

// Caso 1: agregarAlFinal en lista vacía
const l1 = new ListaEnlazada();
l1.agregarAlFinal(a1);
assert.strictEqual(l1.obtenerTamanio(), 1);
assert.strictEqual(l1.cabeza, l1.cola);

// Caso 2: agregarAlFinal en lista con un nodo
l1.agregarAlFinal(a2);
assert.strictEqual(l1.obtenerTamanio(), 2);
assert.strictEqual(l1.cabeza.dato, a1);
assert.strictEqual(l1.cola.dato, a2);

// Caso 3: agregarAlFinal en lista con varios nodos
l1.agregarAlFinal(a3);
assert.deepStrictEqual(l1.aArreglo(), [a1, a2, a3]);

// Caso 4: agregarAlInicio en lista vacía
const l2 = new ListaEnlazada();
l2.agregarAlInicio(a2);
assert.strictEqual(l2.cabeza, l2.cola);

// Caso 5: agregarAlInicio en lista con un nodo
l2.agregarAlInicio(a1);
assert.deepStrictEqual(l2.aArreglo(), [a1, a2]);

// Caso 6: agregarAlInicio en lista con varios nodos
l2.agregarAlInicio(a3);
assert.deepStrictEqual(l2.aArreglo(), [a3, a1, a2]);

// Casos borde de eliminar e insertarDespuesDe
const vacia = new ListaEnlazada();
assert.strictEqual(vacia.eliminar(() => true), null);

const unica = new ListaEnlazada();
unica.agregarAlFinal(a1);
assert.strictEqual(unica.eliminar((x) => x.motivo === "Vacunación"), a1);
assert.strictEqual(unica.cabeza, null);
assert.strictEqual(unica.cola, null);
assert.strictEqual(unica.obtenerTamanio(), 0);

const l3 = new ListaEnlazada();
l3.agregarAlFinal(a1);
l3.agregarAlFinal(a2);
assert.strictEqual(l3.insertarDespuesDe((x) => x.motivo === "Control de peso", a3), true);
assert.strictEqual(l3.cola.dato, a3);

assert.strictEqual(l3.eliminar((x) => x.motivo === "Vacunación"), a1);
assert.strictEqual(l3.cabeza.dato, a2);

assert.strictEqual(l3.eliminar((x) => x.motivo === "Limpieza dental"), a3);
assert.strictEqual(l3.cola.dato, a2);
assert.strictEqual(l3.cola.siguiente, null);

assert.strictEqual(l3.eliminar((x) => x.motivo === "Inexistente"), null);
assert.strictEqual(l3.obtenerTamanio(), 1);

console.log("Todas las pruebas de ListaEnlazada pasaron correctamente.");
