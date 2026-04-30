from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import json
import os

app = FastAPI(title="Biblioteca Académica")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_FILE = "data/libros.json"

class Libro(BaseModel):
    titulo: str
    autor: str
    isbn: str
    categoria: str
    anio: int
    disponible: bool = True

class LibroUpdate(BaseModel):
    titulo: Optional[str] = None
    autor: Optional[str] = None
    isbn: Optional[str] = None
    categoria: Optional[str] = None
    anio: Optional[int] = None
    disponible: Optional[bool] = None

def cargar_libros():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)

def guardar_libros(libros):
    os.makedirs("data", exist_ok=True)
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(libros, f, ensure_ascii=False, indent=2)

# ── Algoritmos ──────────────────────────────────────────────

def busqueda_lineal(libros, texto):
    texto = texto.lower()
    return [l for l in libros if
            texto in l["titulo"].lower() or
            texto in l["autor"].lower() or
            texto in l["isbn"].lower() or
            texto in l["categoria"].lower()]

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

def contar_libros_categoria(nodo, libros):
    """Recursión: cuenta libros en una categoría y sus subcategorías"""
    categorias = [nodo["nombre"]] + obtener_subcategorias(nodo)
    return sum(1 for l in libros if l["categoria"] in categorias)

def obtener_subcategorias(nodo):
    """Recursión: obtiene todas las subcategorías de un nodo"""
    resultado = []
    for hijo in nodo.get("hijos", []):
        resultado.append(hijo["nombre"])
        resultado.extend(obtener_subcategorias(hijo))
    return resultado

# ── Endpoints ───────────────────────────────────────────────

@app.get("/libros")
def listar_libros():
    return cargar_libros()

@app.get("/libros/buscar")
def buscar_libros(texto: str):
    libros = cargar_libros()
    return busqueda_lineal(libros, texto)

@app.get("/libros/ordenar")
def ordenar_libros(campo: str = "titulo"):
    campos_validos = ["titulo", "autor", "anio", "disponible"]
    if campo not in campos_validos:
        raise HTTPException(status_code=400, detail="Campo no válido")
    libros = cargar_libros()
    return merge_sort(libros, campo)

@app.get("/libros/{id}")
def obtener_libro(id: int):
    libros = cargar_libros()
    if id < 0 or id >= len(libros):
        raise HTTPException(status_code=404, detail="Libro no encontrado")
    return libros[id]

@app.post("/libros")
def crear_libro(libro: Libro):
    libros = cargar_libros()
    nuevo = libro.dict()
    nuevo["id"] = len(libros)
    libros.append(nuevo)
    guardar_libros(libros)
    return nuevo

@app.put("/libros/{id}")
def actualizar_libro(id: int, libro: LibroUpdate):
    libros = cargar_libros()
    if id < 0 or id >= len(libros):
        raise HTTPException(status_code=404, detail="Libro no encontrado")
    for campo, valor in libro.dict(exclude_none=True).items():
        libros[id][campo] = valor
    guardar_libros(libros)
    return libros[id]

@app.delete("/libros/{id}")
def eliminar_libro(id: int):
    libros = cargar_libros()
    if id < 0 or id >= len(libros):
        raise HTTPException(status_code=404, detail="Libro no encontrado")
    eliminado = libros.pop(id)
    for i, l in enumerate(libros):
        l["id"] = i
    guardar_libros(libros)
    return {"mensaje": "Libro eliminado", "libro": eliminado}

@app.get("/categorias/arbol")
def obtener_arbol():
    return {
        "nombre": "Biblioteca",
        "hijos": [
            {
                "nombre": "Ingeniería",
                "hijos": [
                    {
                        "nombre": "Programación",
                        "hijos": [
                            {"nombre": "Desarrollo Web", "hijos": []},
                            {"nombre": "Algoritmos", "hijos": []}
                        ]
                    },
                    {
                        "nombre": "Redes",
                        "hijos": [
                            {"nombre": "Seguridad Informática", "hijos": []}
                        ]
                    }
                ]
            },
            {
                "nombre": "Ciencias",
                "hijos": [
                    {"nombre": "Matemáticas", "hijos": []},
                    {"nombre": "Física", "hijos": []}
                ]
            },
            {
                "nombre": "Humanidades",
                "hijos": [
                    {"nombre": "Filosofía", "hijos": []},
                    {"nombre": "Historia", "hijos": []}
                ]
            }
        ]
    }