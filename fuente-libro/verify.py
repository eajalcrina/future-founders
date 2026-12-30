#!/usr/bin/env python3
"""Compara el texto de la fuente con el PDF oficial, párrafo por párrafo.

Uso: python3 verify.py [id-capítulo ...]
Antes hay que construir esos capítulos con ./build.sh, que deja en salida/ el texto
de cada bloque (libro-cap-XX-bloques.json).

No corrige nada. Escribe la lista de diferencias en salida/diferencias-cap-XX.md:
  1. Bloques de la fuente cuyo texto no aparece tal cual en la página del PDF oficial,
     con la diferencia palabra por palabra contra el pasaje más parecido.
  2. Texto del PDF oficial que no quedó en ningún bloque de la fuente.
Las cabezas, folios y pestañas no se comparan aquí; los genera construir.mjs.
"""
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
# En los párrafos los espacios cuentan. En títulos y rótulos no: pdftotext no ve los espacios
# estrechos de la Archivo condensada y junta las palabras («Lanocheenque»).
PROSA = {"p", "li"}


def normal(t):
    t = unicodedata.normalize("NFC", t).replace("\u00a0", " ").replace("\u202f", " ").replace("\u00ad", "")
    return re.sub(r"\s+", " ", t).strip()


def sin_espacios(t):
    return re.sub(r"\s+", "", t)


def texto_pagina(pdf, pagina):
    r = subprocess.run(["pdftotext", "-raw", "-f", str(pagina), "-l", str(pagina), str(pdf), "-"],
                       capture_output=True, text=True, check=True)
    return normal(r.stdout)


def quitar(texto, trozo):
    """Quita la primera aparición de trozo, ignorando espacios. Devuelve (texto, encontrado)."""
    m = re.search(r"(?<!\S)" + re.escape(trozo) + r"(?!\S)", texto)   # palabra entera primero
    if m:
        return texto[:m.start()] + " " + texto[m.end():], True
    i = texto.find(trozo)
    if i >= 0:
        return texto[:i] + " " + texto[i + len(trozo):], True
    # búsqueda sin espacios: mapea posiciones
    compacto, mapa = [], []
    for k, c in enumerate(texto):
        if not c.isspace():
            compacto.append(c)
            mapa.append(k)
    s = "".join(compacto)
    j = s.find(sin_espacios(trozo))
    if j < 0:
        return texto, False
    a, b = mapa[j], mapa[j + len(sin_espacios(trozo)) - 1] + 1
    return texto[:a] + " " + texto[b:], True


def parecido(bloque, pagina):
    """Pasaje de la página más parecido al bloque, comparando palabras."""
    pb, pp = bloque.split(), pagina.split()
    n = len(pb)
    mejor, ratio = "", 0.0
    for largo in {max(1, n - 2), n, n + 2}:
        for i in range(0, max(1, len(pp) - largo + 1)):
            cand = pp[i:i + largo]
            r = difflib.SequenceMatcher(None, pb, cand, autojunk=False).ratio()
            if r > ratio:
                mejor, ratio = " ".join(cand), r
    return mejor, ratio


def diff_palabras(fuente, pdf):
    a, b = fuente.split(), pdf.split()
    partes = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            continue
        f, o = " ".join(a[i1:i2]), " ".join(b[j1:j2])
        partes.append(f"fuente «{f}» / PDF «{o}»" if f and o else (f"solo en la fuente «{f}»" if f else f"solo en el PDF «{o}»"))
    return "; ".join(partes)


def verificar(cap, libro):
    pdf_oficial = (RAIZ / libro["pdf_oficial"]).resolve()
    desfase = libro.get("desfase_pdf_oficial", 0)
    nombre = f"libro-cap-{cap['id']}"
    bloques = json.loads((RAIZ / "salida" / f"{nombre}-bloques.json").read_text())
    pdf_nuevo = RAIZ / "salida" / f"{nombre}.pdf"
    primera = cap["paginas"][0]
    folios = sorted({b["folio"] for b in bloques})

    filas_dif, filas_resto, total, iguales = [], [], 0, 0
    for folio in folios:
        oficial = texto_pagina(pdf_oficial, folio + desfase)
        nuevo = texto_pagina(pdf_nuevo, folio - primera + 1)
        resto_of, resto_nu = oficial, nuevo
        # Primero los bloques largos, para que un rótulo corto no se lleve un trozo de un párrafo.
        for b in sorted((x for x in bloques if x["folio"] == folio), key=lambda x: -len(x["texto"])):
            t = normal(b["texto"])
            total += 1
            prosa = b["tipo"] in PROSA
            if t in resto_of:
                resto_of, _ = quitar(resto_of, t)
                iguales += 1
            elif not prosa and sin_espacios(t) in sin_espacios(resto_of):
                resto_of, _ = quitar(resto_of, t)
                iguales += 1
            else:
                pas, r = parecido(t, oficial)
                filas_dif.append((folio, b["tipo"], t, pas, r))
                if r > 0.6:
                    resto_of, _ = quitar(resto_of, pas)
            resto_nu, _ = quitar(resto_nu, t)
        # Lo que sobra en el PDF oficial y no sobra en el nuevo (cabezas, folios y pestañas se cancelan).
        sobra_nu = resto_nu.split()
        quedan = []
        for w in resto_of.split():
            if w in sobra_nu:
                sobra_nu.remove(w)
            else:
                quedan.append(w)
        if quedan:
            filas_resto.append((folio, " ".join(quedan)))

    out = [f"# Diferencias de texto, capítulo {cap['numero']}: {cap['titulo']}", "",
           f"Fuente: `{cap['archivo']}`. PDF oficial: `{libro['pdf_oficial']}` (páginas {primera + desfase} a {cap['paginas'][1] + desfase} del PDF, libro {primera} a {cap['paginas'][1]}).", "",
           f"Bloques comparados: {total}. Iguales al PDF: {iguales}. Con diferencias: {len(filas_dif)}.", ""]
    out += ["## 1. Bloques de la fuente que no coinciden con el PDF", ""]
    if not filas_dif:
        out.append("Ninguno.")
    for folio, tipo, t, pas, r in filas_dif:
        out += [f"- **p. {folio}** ({tipo}, parecido {r:.0%}): {diff_palabras(t, pas) or 'solo espacios'}",
                f"  - Fuente: {t}", f"  - PDF: {pas}"]
    out += ["", "## 2. Texto del PDF oficial que no está en la fuente", ""]
    if not filas_resto:
        out.append("Ninguno.")
    for folio, t in filas_resto:
        out.append(f"- **p. {folio}**: {t}")
    out += ["", "Este informe no corrige nada: solo lista diferencias para revisarlas a mano.", ""]
    destino = RAIZ / "salida" / f"diferencias-cap-{cap['id']}.md"
    destino.write_text("\n".join(out))
    print(f"{destino.relative_to(RAIZ)}: {iguales}/{total} bloques iguales, {len(filas_dif)} con diferencias, {len(filas_resto)} páginas con texto sin fuente")


def main():
    libro = json.loads((RAIZ / "libro.json").read_text())
    ids = sys.argv[1:]
    for cap in libro["capitulos"]:
        if not ids or cap["id"] in ids:
            verificar(cap, libro)


if __name__ == "__main__":
    main()
