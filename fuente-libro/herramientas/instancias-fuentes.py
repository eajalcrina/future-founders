#!/usr/bin/env python3
"""Genera las fuentes estáticas que usa el libro a partir de las variables (fuentes/variables/).

Chromium incrusta las fuentes variables como Type 3, que no conviene para imprenta (KDP).
Con instancias estáticas el PDF lleva TrueType, como el PDF oficial de R3.
Si agregas un peso o un ancho nuevo en libro.css, agrégalo aquí y en @font-face.
Uso: python3 herramientas/instancias-fuentes.py   (requiere fonttools)
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

D = Path(__file__).resolve().parent.parent / "fuentes"
V = D / "variables"
ESTATICAS = D / "estaticas"

INSTANCIAS = [
    # (variable, nombre de archivo, ejes)
    ("Archivo.ttf", "Archivo-400-100", {"wght": 400, "wdth": 100}),
    ("Archivo.ttf", "Archivo-700-100", {"wght": 700, "wdth": 100}),
    ("Archivo.ttf", "Archivo-600-87.5", {"wght": 600, "wdth": 87.5}),
    ("Archivo.ttf", "Archivo-700-87.5", {"wght": 700, "wdth": 87.5}),
    ("Archivo.ttf", "Archivo-700-75", {"wght": 700, "wdth": 75}),
    ("Archivo.ttf", "Archivo-800-75", {"wght": 800, "wdth": 75}),
    ("Archivo.ttf", "Archivo-850-75", {"wght": 850, "wdth": 75}),
    ("Caveat.ttf", "Caveat-400", {"wght": 400}),
    ("SourceSerif4.ttf", "SourceSerif4-400-opsz10", {"wght": 400, "opsz": 10}),
    ("SourceSerif4.ttf", "SourceSerif4-700-opsz10", {"wght": 700, "opsz": 10}),
    ("SourceSerif4-Italic.ttf", "SourceSerif4-Italic-400-opsz10", {"wght": 400, "opsz": 10}),
    ("SourceSerif4-Italic.ttf", "SourceSerif4-Italic-400-opsz8.5", {"wght": 400, "opsz": 8.5}),
    ("SourceSerif4-Italic.ttf", "SourceSerif4-Italic-400-opsz11.34", {"wght": 400, "opsz": 11.34}),
]


def renombrar(f, nombre):
    familia = "DA " + nombre          # nombre interno único, para que el PDF no mezcle instancias
    for r in f["name"].names:
        if r.nameID in (1, 16):
            r.string = familia
        elif r.nameID in (2, 17):
            r.string = "Regular"
        elif r.nameID == 4:
            r.string = familia
        elif r.nameID == 6:
            r.string = familia.replace(" ", "").replace(".", "_")


def main():
    ESTATICAS.mkdir(exist_ok=True)
    for var, nombre, ejes in INSTANCIAS:
        f = instantiateVariableFont(TTFont(V / var), ejes, updateFontNames=False)
        renombrar(f, nombre)
        f.save(ESTATICAS / f"{nombre}.ttf")
        print("ok", nombre)


if __name__ == "__main__":
    main()
