const assert = require("assert");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: "01/05", motivo: "A", veterinario: "Dra. Ríos", costo: 50000 };
const B = { fecha: "02/05", motivo: "B", veterinario: "Dr. Gómez", costo: 60000 };
const C = { fecha: "03/05", motivo: "C", veterinario: "Dra. Ríos", costo: 70000 };

const estado = () => (registro.obtenerHistorial("Lola")?.aArreglo() || []).map((x) => x.motivo);

editor.agregar("Lola", A);
assert.deepStrictEqual(estado(), ["A"]);

editor.agregar("Lola", B);
assert.deepStrictEqual(estado(), ["A", "B"]);

editor.eliminar("Lola", (x) => x.motivo === "A");
assert.deepStrictEqual(estado(), ["B"]);

editor.deshacer();
assert.deepStrictEqual(estado(), ["A", "B"]);

editor.deshacer();
assert.deepStrictEqual(estado(), ["A"]);

editor.rehacer();
assert.deepStrictEqual(estado(), ["A", "B"]);

editor.agregar("Lola", C);
assert.deepStrictEqual(estado(), ["A", "B", "C"]);

assert.strictEqual(editor.rehacer(), null);
assert.deepStrictEqual(estado(), ["A", "B", "C"]);

console.log("Todas las pruebas de Editor pasaron correctamente.");
