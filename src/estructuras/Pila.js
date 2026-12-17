const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.cima = null;
    this.cantidad = 0;
  }

  estaVacia() {
    return this.cima === null;
  }

  tamanio() {
    return this.cantidad;
  }

  verTope() {
    return this.cima ? this.cima.dato : null;
  }

  apilar(dato) {
    const nodo = new Nodo(dato);
    nodo.siguiente = this.cima;
    this.cima = nodo;
    this.cantidad += 1;
  }

  desapilar() {
    if (this.cima === null) return null;

    const extraido = this.cima.dato;
    this.cima = this.cima.siguiente;
    this.cantidad -= 1;
    return extraido;
  }

  vaciar() {
    this.cima = null;
    this.cantidad = 0;
  }
}

module.exports = Pila;
