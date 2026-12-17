const Pila = require("../estructuras/Pila");

class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ operacion: "AGREGAR", mascota, atencion });
    this.pilaRehacer.vaciar();
  }

  eliminar(mascota, predicado) {
    const expediente = this.registro.obtenerHistorial(mascota);
    if (!expediente || expediente.estaVacia()) return null;

    let previo = null;
    let cursor = expediente.cabeza;
    while (cursor !== null && !predicado(cursor.dato)) {
      previo = cursor.dato;
      cursor = cursor.siguiente;
    }

    const borrada = expediente.eliminar(predicado);
    if (borrada === null) return null;

    this.pilaDeshacer.apilar({
      operacion: "ELIMINAR",
      mascota,
      atencion: borrada,
      previo,
    });
    this.pilaRehacer.vaciar();
    return borrada;
  }

  deshacer() {
    const movimiento = this.pilaDeshacer.desapilar();
    if (!movimiento) return null;

    const expediente = this.registro.obtenerHistorial(movimiento.mascota);

    if (movimiento.operacion === "AGREGAR") {
      expediente?.eliminar((item) => item === movimiento.atencion);
    } else if (movimiento.operacion === "ELIMINAR" && expediente) {
      if (movimiento.previo === null) {
        expediente.agregarAlInicio(movimiento.atencion);
      } else {
        const colocado = expediente.insertarDespuesDe(
          (item) => item === movimiento.previo,
          movimiento.atencion
        );
        if (!colocado) expediente.agregarAlFinal(movimiento.atencion);
      }
    }

    this.pilaRehacer.apilar(movimiento);
    return movimiento;
  }

  rehacer() {
    const movimiento = this.pilaRehacer.desapilar();
    if (!movimiento) return null;

    if (movimiento.operacion === "AGREGAR") {
      this.registro.registrarAtencion(movimiento.mascota, movimiento.atencion);
    } else if (movimiento.operacion === "ELIMINAR") {
      const expediente = this.registro.obtenerHistorial(movimiento.mascota);
      expediente?.eliminar((item) => item === movimiento.atencion);
    }

    this.pilaDeshacer.apilar(movimiento);
    return movimiento;
  }
}

module.exports = Editor;
