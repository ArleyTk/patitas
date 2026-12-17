const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.expedientes = new Map();
  }

  registrarAtencion(mascota, atencion) {
    let lista = this.expedientes.get(mascota);
    if (!lista) {
      lista = new ListaEnlazada();
      this.expedientes.set(mascota, lista);
    }
    lista.agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.expedientes.get(mascota) || null;
  }

  obtenerMascotas() {
    return [...this.expedientes.keys()];
  }
}

module.exports = RegistroClinico;
