# 📚 Biblioteca Académica

Sistema web para gestionar y consultar el catálogo de una biblioteca universitaria.

## Tecnologías

- **Frontend:** React + Vite
- **Backend:** FastAPI (Python)
- **Persistencia:** JSON
- **Algoritmos:** Merge Sort, Búsqueda Lineal, Recursión

---

## Estructura del proyecto
---

## Instalación y ejecución

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn
uvicorn main:app --reload
```

La API queda disponible en: http://127.0.0.1:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación queda disponible en: http://localhost:5173

---

## Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /libros | Lista todos los libros |
| GET | /libros/{id} | Obtiene un libro por ID |
| POST | /libros | Crea un nuevo libro |
| PUT | /libros/{id} | Actualiza un libro |
| DELETE | /libros/{id} | Elimina un libro |
| GET | /libros/buscar?texto=... | Busca libros por texto |
| GET | /libros/ordenar?campo=... | Ordena libros por campo |
| GET | /categorias/arbol | Retorna el árbol de categorías |

---

## Algoritmos implementados

### Búsqueda Lineal — O(n)
Recorre todos los libros comparando el texto ingresado contra título, autor, ISBN y categoría. Funciona correctamente con cualquier conjunto de datos sin necesidad de que estén ordenados.

### Merge Sort — O(n log n)
Algoritmo de ordenamiento por división y conquista. Divide la lista en mitades, ordena cada mitad recursivamente y las combina. Se aplica al ordenar por título, autor, año o disponibilidad.

### Recursión — O(n)
El árbol de categorías se recorre de forma recursiva. Cada nodo llama a la misma función sobre sus hijos hasta llegar a las hojas (caso base: nodo sin hijos).

---

## Datos de prueba

El sistema incluye 25 libros académicos distribuidos en las siguientes categorías:

- **Ingeniería:** Programación, Algoritmos, Desarrollo Web, Redes, Seguridad Informática
- **Ciencias:** Matemáticas, Física
- **Humanidades:** Filosofía, Historia

---

## Integrante

- MAYCOL STIVEN LEÓN OSPINA
- codigo 2245144
