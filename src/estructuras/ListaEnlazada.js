const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  /**
   * Inserción al final en O(1) aprovechando la referencia a cola.
   */
  agregarAlFinal(dato) {
    const nodoNuevo = new Nodo(dato);
    if (!this.cabeza) {
      this.cabeza = nodoNuevo;
      this.cola = nodoNuevo;
    } else {
      this.cola.siguiente = nodoNuevo;
      this.cola = nodoNuevo;
    }
    this.tamanio += 1;
  }

  /**
   * Inserción al inicio en O(1) desplazando la cabeza.
   */
  agregarAlInicio(dato) {
    const nodoNuevo = new Nodo(dato);
    if (!this.cabeza) {
      this.cabeza = nodoNuevo;
      this.cola = nodoNuevo;
    } else {
      nodoNuevo.siguiente = this.cabeza;
      this.cabeza = nodoNuevo;
    }
    this.tamanio += 1;
  }

  /**
   * Recorrido secuencial O(n) aplicando una función sobre cada elemento.
   */
  recorrer(accion) {
    let cursor = this.cabeza;
    while (cursor !== null) {
      accion(cursor.dato);
      cursor = cursor.siguiente;
    }
  }

  aArreglo() {
    const elementos = [];
    let cursor = this.cabeza;
    while (cursor !== null) {
      elementos.push(cursor.dato);
      cursor = cursor.siguiente;
    }
    return elementos;
  }

  /**
   * Búsqueda lineal O(n): retorna el primer elemento que satisfaga el predicado.
   */
  buscar(predicado) {
    let cursor = this.cabeza;
    while (cursor !== null) {
      if (predicado(cursor.dato)) return cursor.dato;
      cursor = cursor.siguiente;
    }
    return null;
  }

  /**
   * Inserta un nodo justo después del primero que cumpla el predicado.
   */
  insertarDespuesDe(predicado, dato) {
    let cursor = this.cabeza;
    while (cursor !== null) {
      if (predicado(cursor.dato)) {
        const nodoNuevo = new Nodo(dato);
        nodoNuevo.siguiente = cursor.siguiente;
        cursor.siguiente = nodoNuevo;
        if (cursor === this.cola) {
          this.cola = nodoNuevo;
        }
        this.tamanio += 1;
        return true;
      }
      cursor = cursor.siguiente;
    }
    return false;
  }

  /**
   * Elimina el primer nodo que cumpla el predicado y devuelve su contenido.
   */
  eliminar(predicado) {
    if (!this.cabeza) return null;

    let previo = null;
    let cursor = this.cabeza;

    while (cursor !== null) {
      if (predicado(cursor.dato)) {
        const valorExtraido = cursor.dato;

        if (previo === null) {
          // Se remueve la cabeza
          this.cabeza = cursor.siguiente;
          if (this.cabeza === null) {
            this.cola = null;
          }
        } else {
          // Se remueve un nodo intermedio o la cola
          previo.siguiente = cursor.siguiente;
          if (cursor === this.cola) {
            this.cola = previo;
          }
        }

        this.tamanio -= 1;
        return valorExtraido;
      }

      previo = cursor;
      cursor = cursor.siguiente;
    }

    return null;
  }

  /* =========================================================
   * Métodos recursivos (MiniReto 11)
   * ========================================================= */

  tamanioRecursivo() {
    const contar = (nodo) => (nodo === null ? 0 : 1 + contar(nodo.siguiente));
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    const sumar = (nodo) => {
      if (nodo === null) return 0;
      const valor = nodo.dato && typeof nodo.dato.costo === "number" ? nodo.dato.costo : 0;
      return valor + sumar(nodo.siguiente);
    };
    return sumar(this.cabeza);
  }

  buscarRecursivo(predicado) {
    const localizar = (nodo) => {
      if (nodo === null) return null;
      return predicado(nodo.dato) ? nodo.dato : localizar(nodo.siguiente);
    };
    return localizar(this.cabeza);
  }

  imprimirAlReves(impresor = (dato) => console.log(dato)) {
    const retroceder = (nodo) => {
      if (nodo === null) return;
      retroceder(nodo.siguiente);
      impresor(nodo.dato);
    };
    retroceder(this.cabeza);
  }
}

module.exports = ListaEnlazada;
