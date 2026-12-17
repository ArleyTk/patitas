class Nodo {
  /**
   * Unidad elemental de las estructuras enlazadas de Patitas.
   * @param {*} dato - Información almacenada (atención clínica, turno o acción).
   */
  constructor(dato) {
    this.dato = dato;
    this.siguiente = null;
  }
}

module.exports = Nodo;
