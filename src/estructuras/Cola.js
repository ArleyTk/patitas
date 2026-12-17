const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this.cantidad;
  }

  verFrente() {
    return this.frente ? this.frente.dato : null;
  }

  /**
   * Agrega un elemento al final de la fila en tiempo O(1).
   */
  encolar(dato) {
    const nodo = new Nodo(dato);
    if (this.final === null) {
      this.frente = nodo;
      this.final = nodo;
    } else {
      this.final.siguiente = nodo;
      this.final = nodo;
    }
    this.cantidad += 1;
  }

  /**
   * Retira y devuelve el elemento del frente en tiempo O(1).
   */
  desencolar() {
    if (this.frente === null) return null;

    const saliente = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.cantidad -= 1;

    if (this.frente === null) {
      this.final = null;
    }

    return saliente;
  }
}

module.exports = Cola;
