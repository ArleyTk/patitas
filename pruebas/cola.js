const assert = require("assert");
const Cola = require("../src/estructuras/Cola");

const cola = new Cola();
const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "8:00", motivo: "Vacuna" },
  { mascota: "Toby", tutor: "Luis", horaLlegada: "8:05", motivo: "Control" },
  { mascota: "Mía", tutor: "Sofía", horaLlegada: "8:10", motivo: "Revisión" },
  { mascota: "Max", tutor: "Carlos", horaLlegada: "8:15", motivo: "Alergia" },
  { mascota: "Nala", tutor: "Elena", horaLlegada: "8:20", motivo: "Desparasitación" },
];

turnos.forEach((t) => cola.encolar(t));
assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.verFrente().mascota, "Lola");

const atendidos = [];
while (!cola.estaVacia()) {
  atendidos.push(cola.desencolar().mascota);
}

assert.deepStrictEqual(atendidos, ["Lola", "Toby", "Mía", "Max", "Nala"]);
assert.strictEqual(cola.desencolar(), null);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);

// Benchmark 100.000 turnos
const N = 100000;
console.time("Cola con nodos (100k)");
const cBench = new Cola();
for (let i = 0; i < N; i++) cBench.encolar(i);
for (let i = 0; i < N; i++) cBench.desencolar();
console.timeEnd("Cola con nodos (100k)");

console.time("Arreglo con push/shift (100k)");
const arrBench = [];
for (let i = 0; i < N; i++) arrBench.push(i);
for (let i = 0; i < N; i++) arrBench.shift();
console.timeEnd("Arreglo con push/shift (100k)");

console.log("Todas las pruebas de Cola pasaron correctamente.");
