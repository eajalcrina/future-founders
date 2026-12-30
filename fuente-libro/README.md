# Doble Agente, fuente editable reconstruida

La maqueta original (maqueta-v3, con build.sh y verify.py) se perdió. Esta carpeta la reconstruye
a partir del PDF oficial de la ronda R3 del 15/11/2026
(`../entregables/doble-agente-libro-con-portada.pdf`, en este mismo repositorio).
El texto se copió del PDF sin corregir nada. El manuscrito del 30/10 se usó solo para títulos y estructura.

## Estado

| Parte | Páginas del libro | Estado |
|---|---|---|
| Capítulo 1, El riesgo que no se ve | 33 a 42 | Reconstruido. Sirve de molde para el resto. |
| Resto del libro | | En pausa: se reconstruye una sola vez, después de la revisión del PDF completo. |

## Cómo se construye

Requiere Node 18 o más, Playwright con Chromium y, para verificar, Python 3 con `pdftotext` (poppler-utils).

```bash
./build.sh 01          # PDF del capítulo 1 en salida/libro-cap-01.pdf
./build.sh             # todos los capítulos de libro.json
python3 verify.py 01   # compara el texto con el PDF oficial: salida/diferencias-cap-01.md
```

`verify.py` busca el PDF oficial en la ruta `pdf_oficial` de `libro.json`
(por defecto `../entregables/doble-agente-libro-con-portada.pdf`).

## Carpetas

- `capitulos/`: un HTML por capítulo. Cada `<section class="pagina">` es una página del libro.
  Los bloques `.b` llevan su posición vertical en puntos desde el borde superior de la página
  (la maqueta original era de página fija, así que se conservan las posiciones exactas).
- `estilos/libro.css`: tipografía, colores, medidas de página y componentes (caso, idea, marco,
  recuadros, gráfico, KPI, errores, plantilla, cierre).
- `figuras/`: ilustraciones (SVG vectorial extraído del PDF, o PNG si en el PDF era imagen),
  iconos y el QR del workbook.
- `fuentes/`: Archivo, Source Serif 4, Caveat y JetBrains Mono, con sus licencias OFL.
- `herramientas/construir.mjs`: arma el libro, agrega cabezas, folios y pestañas, e imprime el PDF
  a 150 × 220 mm. `herramientas/extraer-figura.mjs` saca una figura vectorial de una página del PDF oficial.
- `libro.json`: orden de capítulos, partes y páginas.
- `salida/`: lo generado (no se edita a mano). En git solo se guarda `comparacion-cap-01.pdf`, el capítulo 1 lado a lado con el PDF oficial.

## Tipografía medida en el PDF oficial

- Cuerpo: Source Serif 4, 10/14,17 pt, tamaño óptico 10, sangría 10 pt, sin justificar, `text-wrap: pretty`.
- Titulares: Archivo 800 al 75 % de ancho. Subtítulos y frase de la idea: Archivo 600 a 700 al 87,5 %.
- Rótulos: JetBrains Mono 6,52 pt en mayúsculas con espaciado 0,1 em.
- Siglas en el cuerpo (USD, CVM, CTS, AFP): versalitas con espaciado 0,04 em.
- Valores manuscritos de la plantilla: Caveat 13,47 pt.
- Columna de lectura: 242,6 pt, pegada al lomo.
