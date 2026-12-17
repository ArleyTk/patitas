const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");
const { generarReporte } = require("./reporte");

const DURACION_CONSULTA = 20;

const agendaSabado = [
  { llegada: 480, hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", costo: 60000 },
  { llegada: 485, hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", costo: 60000 },
  { llegada: 490, hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", costo: 150000 },
  { llegada: 500, hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", costo: 35000 },
  { llegada: 505, hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", costo: 120000 },
  { llegada: 520, hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", costo: 45000 },
  { llegada: 540, hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", costo: 180000 },
];

function formatearMinutos(totalMin) {
  const hh = Math.floor(totalMin / 60);
  const mm = String(totalMin % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function ejecutarSimulacion() {
  const recepcion = new Recepcion();
  const registro = new RegistroClinico();
  const editor = new Editor(registro);

  let indice = 0;
  let minutoActual = agendaSabado[0].llegada;
  const resultados = [];

  let sumaUrgencias = 0;
  let totalUrgencias = 0;
  let sumaGenerales = 0;
  let totalGenerales = 0;
  let errorSimulado = false;

  console.log("=== SIMULACIÓN MAÑANA DEL SÁBADO (PATITAS v0.2) ===\n");

  while (indice < agendaSabado.length || recepcion.hayEsperando()) {
    while (indice < agendaSabado.length && agendaSabado[indice].llegada <= minutoActual) {
      recepcion.registrarLlegada(agendaSabado[indice]);
      indice += 1;
    }

    if (!recepcion.hayEsperando()) {
      minutoActual = agendaSabado[indice].llegada;
      continue;
    }

    const paciente = recepcion.llamarSiguiente();
    const espera = minutoActual - paciente.llegada;

    if (paciente.tipo === "Urgencia") {
      sumaUrgencias += espera;
      totalUrgencias += 1;
    } else {
      sumaGenerales += espera;
      totalGenerales += 1;
    }

    const registroAtencion = {
      fecha: "Sábado",
      motivo: paciente.motivo,
      veterinario: "Turno sábado",
      costo: paciente.costo,
    };

    // Simulación de un error humano corregido mediante deshacer()
    if (!errorSimulado && paciente.mascota === "Luna") {
      console.log("[Editor] Error detectado: atención de Luna registrada en Toby.");
      editor.agregar("Toby", registroAtencion);
      editor.deshacer();
      console.log("[Editor] Deshacer aplicado. Registrando en el historial correcto (Luna).\n");
      errorSimulado = true;
    }

    editor.agregar(paciente.mascota, registroAtencion);

    resultados.push({
      mascota: paciente.mascota,
      tipo: paciente.tipo,
      llegada: paciente.hora,
      atencion: formatearMinutos(minutoActual),
      espera,
    });

    minutoActual += DURACION_CONSULTA;
  }

  // Validación de seguridad con sala vacía
  const vacio = recepcion.llamarSiguiente();
  if (vacio === null) {
    console.log("[Seguridad] Sala de espera vacía: no hay más pacientes por llamar.\n");
  }

  console.log("Orden de atención:");
  resultados.forEach((r, i) => {
    console.log(
      `${i + 1}. ${r.mascota.padEnd(6)} | ${r.tipo.padEnd(8)} | Llegó: ${r.llegada} | Atendido: ${r.atencion} | Espera: ${r.espera} min`
    );
  });

  const promUrgencias = totalUrgencias ? (sumaUrgencias / totalUrgencias).toFixed(2) : "0.00";
  const promGenerales = totalGenerales ? (sumaGenerales / totalGenerales).toFixed(2) : "0.00";

  console.log(`\nEspera promedio Urgencias: ${promUrgencias} min`);
  console.log(`Espera promedio Generales: ${promGenerales} min\n`);

  generarReporte(registro);
}

if (require.main === module) {
  ejecutarSimulacion();
}

module.exports = { ejecutarSimulacion, agendaSabado };
