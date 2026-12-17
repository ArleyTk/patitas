# Bitácora Técnica - Patitas Motor

## MiniReto 1: Nodos y enlace perdido
```
cabeza -> [02/02 Vacunación | $85.000] -> [15/03 Control | $40.000] -> [20/05 Limpieza | $150.000] -> null
```
Cuando se asigna `n1.siguiente = null`, la referencia al segundo nodo se rompe. El ciclo `while (actual !== null)` se detiene tras imprimir el primer nodo y tanto el control de peso como la limpieza dental quedan inaccesibles en memoria.

## MiniReto 2: Inserción en ListaEnlazada
- **Lista vacía**: tanto `cabeza` como `cola` apuntan al nuevo nodo.
- **Un nodo / varios nodos al final**: `cola.siguiente = nodoNuevo` y luego `cola = nodoNuevo`.
- **Un nodo / varios nodos al inicio**: `nodoNuevo.siguiente = cabeza` y luego `cabeza = nodoNuevo`.

Complejidades:
- `agregarAlFinal`: O(1)
- `agregarAlInicio`: O(1)
- `estaVacia` / `obtenerTamanio`: O(1)
- `recorrer` / `aArreglo`: O(n)

## MiniReto 3: Eliminación en ListaEnlazada
- **Cabeza**: `cabeza = cursor.siguiente` (si queda en `null`, también `cola = null`).
- **Intermedio**: `previo.siguiente = cursor.siguiente`.
- **Cola**: `previo.siguiente = null` y `cola = previo`.

Eliminar la cola en una lista simplemente enlazada es **O(n)** porque no existe un puntero hacia el nodo anterior; es necesario recorrer desde `cabeza` para ubicar `previo`.

## MiniReto 5: Cola (FIFO) vs Arreglo con `shift()`
En una cola basada en nodos:
- `encolar`: O(1)
- `desencolar`: O(1)

En un arreglo de JavaScript con `push`/`shift`:
- `push`: O(1) amortizado
- `shift`: O(n), porque cada extracción obliga a reindexar todos los elementos restantes.

Al probar 100.000 operaciones con `console.time`, la cola con nodos completa en pocos milisegundos, mientras que `shift()` degrada cuadráticamente.

## MiniReto 6: Traza manual de la mañana del sábado
1. **8:00** – Toby (General, llegó 8:00) → Espera: 0 min
2. **8:20** – Luna (Urgencia, llegó 8:10) → Espera: 10 min
3. **8:40** – Kira (Urgencia, llegó 8:25) → Espera: 15 min
4. **9:00** – Rocky (Urgencia, llegó 9:00) → Espera: 0 min
5. **9:20** – Max (General, llegó 8:05) → Espera: 75 min
6. **9:40** – Simón (General, llegó 8:20) → Espera: 80 min
7. **10:00** – Nala (General, llegó 8:40) → Espera: 80 min

- Promedio Urgencias: (10 + 15 + 0) / 3 = **8.33 min**
- Promedio Generales: (0 + 75 + 80 + 80) / 4 = **58.75 min**

## MiniReto 7: Dos pilas para Deshacer / Rehacer
| Paso | Acción | Pila Deshacer (base → tope) | Pila Rehacer (base → tope) |
|---|---|---|---|
| 1 | agregar A | [agregar A] | [] |
| 2 | agregar B | [agregar A, agregar B] | [] |
| 3 | eliminar A | [agregar A, agregar B, eliminar A] | [] |
| 4 | deshacer | [agregar A, agregar B] | [eliminar A] |
| 5 | deshacer | [agregar A] | [eliminar A, agregar B] |
| 6 | rehacer | [agregar A, agregar B] | [eliminar A] |
| 7 | agregar C | [agregar A, agregar B, agregar C] | [] |
| 8 | rehacer | [agregar A, agregar B, agregar C] | [] |

## MiniReto 8: Tabla de estructuras del motor (v0.2)
| Estructura | Principio | Uso en Patitas | Operaciones principales |
|---|---|---|---|
| `ListaEnlazada` | Secuencial | Historiales clínicos por mascota | Insertar inicio/final O(1), buscar/eliminar O(n) |
| `Cola` | FIFO | Turnos de urgencias y generales | Encolar O(1), desencolar O(1) |
| `Pila` | LIFO | Deshacer y rehacer en `Editor` | Apilar O(1), desapilar O(1) |

## MiniReto 10: Error del descuento repetido
Si el 10 % de descuento se aplicara en cada llamada recursiva de `Cirugías`:
- `Esterilización`: (280.000 + 350.000) × 0.9 = 567.000
- `Limpieza dental`: 150.000 × 0.9 = 135.000
- `Cirugías`: (567.000 + 135.000) × 0.9 = **631.800** (incorrecto, equivale a 19 % de descuento).

Separando `sumarPrecios(categoria)` de `precioPaquete(categoria)`, el total real es 780.000 × 0.9 = **702.000**.

## MiniReto 11: Iteración vs Recursión en ListaEnlazada
| Operación | Tiempo (Iter.) | Memoria (Iter.) | Tiempo (Rec.) | Memoria (Rec.) | Versión oficial |
|---|---|---|---|---|---|
| Tamaño | O(1) (cacheado) | O(1) | O(n) | O(n) | Iterativa |
| Costo total | O(n) | O(1) | O(n) | O(n) | Iterativa |
| Buscar | O(n) | O(1) | O(n) | O(n) | Iterativa |
| Imprimir al revés | O(n) | O(n) (pila aux.) | O(n) | O(n) (call stack) | Recursiva (didáctica) |

Con 100.000 nodos, `tamanioRecursivo()` lanza `RangeError: Maximum call stack size exceeded` porque cada llamada ocupa un marco en la pila de ejecución de V8.
