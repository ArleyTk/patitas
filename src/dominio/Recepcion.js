const Cola = require("../estructuras/Cola");

class Recepcion {
  constructor() {
    this.colaUrgencias = new Cola();
    this.colaGenerales = new Cola();
  }

  registrarLlegada(turno) {
    const destino = turno.tipo === "Urgencia" ? this.colaUrgencias : this.colaGenerales;
    destino.encolar(turno);
  }

  llamarSiguiente() {
    if (!this.colaUrgencias.estaVacia()) {
      return this.colaUrgencias.desencolar();
    }
    return this.colaGenerales.desencolar();
  }

  hayEsperando() {
    return !this.colaUrgencias.estaVacia() || !this.colaGenerales.estaVacia();
  }

  totalEsperando() {
    return this.colaUrgencias.tamanio() + this.colaGenerales.tamanio();
  }
}

module.exports = Recepcion;
