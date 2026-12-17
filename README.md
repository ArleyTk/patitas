# Patitas Motor (v1.0)

Motor de estructuras de datos en JavaScript (Node.js) desarrollado para gestionar historiales clínicos, recepción de turnos con prioridad, deshacer/rehacer de operaciones y catálogo jerárquico de servicios de la clínica veterinaria **Patitas**.

## Estructura del proyecto

- `src/estructuras/`: implementaciones base desde cero (`Nodo.js`, `ListaEnlazada.js`, `Cola.js`, `Pila.js`).
- `src/dominio/`: lógica de negocio (`RegistroClinico.js`, `Recepcion.js`, `Editor.js`, `catalogo.js`).
- `src/reporte.js` y `src/simulacion.js`: simulación completa de la mañana del sábado y generación de reportes.
- `pruebas/`: pruebas independientes por módulo y suite completa (`todo.js`).
- `demo.js`: demostración integrada de la versión v1.0.
- `bitacora.md`: diagramas, trazas manuales, mediciones y análisis de complejidad.

## Cómo ejecutar

```bash
# Ejecutar todas las pruebas
node pruebas/todo.js

# Ejecutar la simulación de recepción (v0.2)
node src/simulacion.js

# Ejecutar la demostración completa (v1.0)
node demo.js
```
