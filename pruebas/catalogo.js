const assert = require("assert");
const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

assert.strictEqual(buscarServicio(catalogo, "Rabia").precio, 45000);
assert.strictEqual(buscarServicio(catalogo, "Gata").precio, 280000);
assert.strictEqual(buscarServicio(catalogo, "Peluquería"), null);

assert.deepStrictEqual(rutaDeServicio(catalogo, "Gata"), [
  "Patitas",
  "Cirugías",
  "Esterilización",
  "Gata",
]);
assert.strictEqual(rutaDeServicio(catalogo, "Peluquería"), null);

const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
assert.strictEqual(precioPaquete(cirugias), 702000);

const enRango = serviciosEnRango(catalogo, 80000, 150000);
assert.strictEqual(enRango.length, 5);

console.log("Todas las pruebas de catalogo pasaron correctamente.");
