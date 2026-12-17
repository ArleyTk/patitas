const { execSync } = require("child_process");
const path = require("path");

const scripts = [
  "nodos.js",
  "lista.js",
  "cola.js",
  "editor.js",
  "catalogo.js",
  "recursivo.js",
];

for (const script of scripts) {
  const ruta = path.join(__dirname, script);
  console.log(`\n--- Ejecutando ${script} ---`);
  execSync(`node "${ruta}"`, { stdio: "inherit" });
}

console.log("\nTodas las suites de prueba finalizaron sin errores.");
