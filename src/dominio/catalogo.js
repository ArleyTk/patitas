const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  const propios = categoria.servicios.length;
  const enSubcategorias = categoria.subcategorias.reduce(
    (acum, sub) => acum + contarServicios(sub),
    0
  );
  return propios + enSubcategorias;
}

function listarCatalogo(categoria, nivel = 0) {
  const prefijo = "  ".repeat(nivel);
  console.log(`${prefijo}[${categoria.nombre}]`);

  categoria.servicios.forEach((srv) => {
    console.log(`${prefijo}  - ${srv.nombre}: $${srv.precio.toLocaleString("es-CO")}`);
  });

  categoria.subcategorias.forEach((sub) => listarCatalogo(sub, nivel + 1));
}

function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) return 1;
  const profundidades = categoria.subcategorias.map((sub) => profundidad(sub));
  return 1 + Math.max(...profundidades);
}

function buscarServicio(categoria, nombre) {
  const hallado = categoria.servicios.find((srv) => srv.nombre === nombre);
  if (hallado) return hallado;

  for (const sub of categoria.subcategorias) {
    const resultado = buscarServicio(sub, nombre);
    if (resultado !== null) return resultado;
  }
  return null;
}

function rutaDeServicio(categoria, nombre) {
  const hallado = categoria.servicios.find((srv) => srv.nombre === nombre);
  if (hallado) return [categoria.nombre, hallado.nombre];

  for (const sub of categoria.subcategorias) {
    const rutaParcial = rutaDeServicio(sub, nombre);
    if (rutaParcial !== null) return [categoria.nombre, ...rutaParcial];
  }
  return null;
}

function sumarPrecios(categoria) {
  const totalDirecto = categoria.servicios.reduce((acc, s) => acc + s.precio, 0);
  const totalHijos = categoria.subcategorias.reduce((acc, sub) => acc + sumarPrecios(sub), 0);
  return totalDirecto + totalHijos;
}

function precioPaquete(categoria) {
  return sumarPrecios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  const coincidentes = categoria.servicios.filter((s) => s.precio >= min && s.precio <= max);
  const deHijos = categoria.subcategorias.flatMap((sub) => serviciosEnRango(sub, min, max));
  return [...coincidentes, ...deHijos];
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};
