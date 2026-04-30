# Informe de Análisis Algorítmico
## Sistema de Gestión y Consulta de Biblioteca Académica

---

## 1. Estructura de datos utilizada

El sistema almacena los libros en una lista (array) en formato JSON. Esta estructura permite:
- Acceso por índice en O(1)
- Recorrido secuencial en O(n)
- Inserción al final en O(1)

La jerarquía de categorías se representa como un árbol n-ario, donde cada nodo tiene un nombre y una lista de hijos.

---

## 2. Algoritmo de búsqueda: Búsqueda Lineal

### Implementación
```python
def busqueda_lineal(libros, texto):
    texto = texto.lower()
    return [l for l in libros if
            texto in l["titulo"].lower() or
            texto in l["autor"].lower() or
            texto in l["isbn"].lower() or
            texto in l["categoria"].lower()]
```

### Análisis de complejidad
| Caso | Complejidad |
|------|-------------|
| Mejor caso | O(1) — el primer libro coincide |
| Caso promedio | O(n) — recorre la mitad de la lista |
| Peor caso | O(n) — recorre toda la lista sin encontrar |

### Justificación
Se eligió búsqueda lineal porque:
- Los datos no están ordenados por el campo de búsqueda
- La búsqueda es por texto parcial en múltiples campos
- La búsqueda binaria requiere datos ordenados y solo funciona con igualdad exacta
- Con 25 libros el costo es despreciable; para colecciones grandes se recomendaría un índice invertido

---

## 3. Algoritmo de ordenamiento: Merge Sort

### Implementación
```python
def merge_sort(libros, campo):
    if len(libros) <= 1:
        return libros
    mid = len(libros) // 2
    izq = merge_sort(libros[:mid], campo)
    der = merge_sort(libros[mid:], campo)
    return merge(izq, der, campo)

def merge(izq, der, campo):
    resultado = []
    i = j = 0
    while i < len(izq) and j < len(der):
        val_i = izq[i][campo]
        val_j = der[j][campo]
        if isinstance(val_i, str):
            val_i = val_i.lower()
            val_j = val_j.lower()
        if val_i <= val_j:
            resultado.append(izq[i])
            i += 1
        else:
            resultado.append(der[j])
            j += 1
    resultado.extend(izq[i:])
    resultado.extend(der[j:])
    return resultado
```

### Análisis de complejidad
| Caso | Complejidad |
|------|-------------|
| Mejor caso | O(n log n) |
| Caso promedio | O(n log n) |
| Peor caso | O(n log n) |

### Traza con n=4 libros
[D, B, A, C]
↓ dividir
[D, B] | [A, C]
↓ dividir
[D] [B] | [A] [C]
↓ merge
[B, D] | [A, C]
↓ merge final
[A, B, C, D]
### Justificación
Se eligió Merge Sort porque:
- Garantiza O(n log n) en todos los casos, a diferencia de Quick Sort que tiene peor caso O(n²)
- Es estable: mantiene el orden relativo de elementos iguales
- Es adecuado para ordenar listas de objetos por diferentes campos

---

## 4. Solución recursiva: Árbol de categorías

### Implementación
```python
def obtener_subcategorias(nodo):
    resultado = []
    for hijo in nodo.get("hijos", []):
        resultado.append(hijo["nombre"])
        resultado.extend(obtener_subcategorias(hijo))
    return resultado
```

### Estructura del árbol
Biblioteca
├── Ingeniería
│   ├── Programación
│   │   ├── Desarrollo Web
│   │   └── Algoritmos
│   └── Redes
│       └── Seguridad Informática
├── Ciencias
│   ├── Matemáticas
│   └── Física
└── Humanidades
├── Filosofía
└── Historia
### Análisis de complejidad
| Elemento | Valor |
|----------|-------|
| Caso base | Nodo sin hijos → retorna lista vacía |
| Llamada recursiva | Se llama una vez por cada hijo |
| Complejidad | O(n) donde n es el número total de nodos |

### Justificación
La recursión es la solución natural para recorrer árboles porque:
- Cada nodo tiene la misma estructura que el árbol completo
- El caso base es claro: nodo hoja (sin hijos)
- La profundidad del árbol es pequeña, no hay riesgo de desbordamiento de pila

---

## 5. Comparación de eficiencia

| Algoritmo | Complejidad | Adecuado para este caso |
|-----------|-------------|------------------------|
| Búsqueda Lineal | O(n) | ✅ Sí, búsqueda por texto parcial |
| Merge Sort | O(n log n) | ✅ Sí, ordenamiento estable y eficiente |
| Recursión en árbol | O(n) | ✅ Sí, estructura jerárquica natural |

### Mejoras posibles
- Para búsqueda: implementar índice invertido para O(1) por campo exacto
- Para ordenamiento: usar Counting Sort si solo se ordena por año (O(n))
- Para el árbol: agregar caché de resultados si el árbol crece mucho

---

## 6. Conclusión

El sistema implementa correctamente los tres requerimientos algorítmicos de la guía. Las soluciones elegidas son apropiadas para el volumen de datos trabajado (25 libros, árbol de 3 niveles) y están debidamente justificadas desde el punto de vista de complejidad temporal.