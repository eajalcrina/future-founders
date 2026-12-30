// Extrae una ilustración vectorial del PDF oficial como SVG editable.
// Uso: node herramientas/extraer-figura.mjs <pdf> <página-pdf> <x> <y> <ancho> <alto> <salida.svg> [--sin-fondo=r,g,b;...]
// Las coordenadas van en puntos del PDF (origen arriba a la izquierda).
// Quita el texto (glifos) y los rellenos de fondo indicados que cubren casi todo el ancho;
// conserva trazos, formas, rellenos internos e imágenes.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const [pdf, pag, x, y, w, h, salida, ...resto] = process.argv.slice(2);
const sinFondo = (resto.find(a => a.startsWith('--sin-fondo=')) || '--sin-fondo=').slice(12).split(';').filter(Boolean);
const dir = mkdtempSync(join(tmpdir(), 'fig-'));
const svgPagina = join(dir, 'p.svg');
execFileSync('pdftocairo', ['-svg', '-f', pag, '-l', pag, pdf, svgPagina]);
const fuente = readFileSync(svgPagina, 'utf8');

const navegador = await chromium.launch();
const pagina = await navegador.newPage();
await pagina.setContent(`<body style="margin:0">${fuente.replace(/<\?xml[^>]*>/, '')}</body>`);
const resultado = await pagina.evaluate(({ R, sinFondo }) => {
  const svg = document.querySelector('svg');
  const caja = svg.getBoundingClientRect();
  const escala = caja.width / svg.viewBox.baseVal.width;
  const fondos = sinFondo.map(c => c.split(',').map(Number));
  const esFondo = el => {
    const f = el.getAttribute('fill') || '';
    const m = f.match(/rgb\(([\d.]+)%,\s*([\d.]+)%,\s*([\d.]+)%\)/);
    if (!m) return false;
    const rgb = [1, 2, 3].map(i => Math.round(parseFloat(m[i]) * 2.55));
    return fondos.some(c => c.every((v, i) => Math.abs(v - rgb[i]) <= 2));
  };
  const hojas = [...svg.querySelectorAll('path, use, image, rect, circle, ellipse, line, polyline, polygon')]
    .filter(el => !el.closest('defs') && !el.closest('clipPath') && !el.closest('mask'));
  for (const el of hojas) {
    const href = el.getAttribute('xlink:href') || el.getAttribute('href') || '';
    if (el.tagName === 'use' && href.startsWith('#glyph')) { el.remove(); continue; }
    const b = el.getBoundingClientRect();
    const bx = (b.left - caja.left) / escala, by = (b.top - caja.top) / escala;
    const bw = b.width / escala, bh = b.height / escala;
    // Un relleno del color de fondo que cubre casi todo el ancho es el fondo de la página o del panel.
    if (esFondo(el) && bw >= 0.9 * R.w) { el.remove(); continue; }
    const fuera = bx > R.x + R.w || by > R.y + R.h || bx + bw < R.x || by + bh < R.y;
    if (fuera) el.remove();
  }
  // Grupos vacíos
  let cambio = true;
  while (cambio) {
    cambio = false;
    for (const g of svg.querySelectorAll('g')) {
      if (!g.closest('defs') && g.children.length === 0) { g.remove(); cambio = true; }
    }
  }
  // Definiciones que ya nadie usa
  const usados = new Set();
  const texto = svg.outerHTML;
  for (const m of texto.matchAll(/(?:href="#|url\(#)([^")]+)/g)) usados.add(m[1]);
  for (const def of [...svg.querySelectorAll('defs [id]')]) {
    if (!def.isConnected || usados.has(def.id)) continue;
    // Se conserva si está dentro de otra definición usada (por ejemplo, la imagen de un patrón).
    const padre = def.parentElement.closest('[id]');
    if (padre && usados.has(padre.id)) continue;
    def.remove();
  }
  for (const g of svg.querySelectorAll('defs g')) if (g.children.length === 0 && !g.id) g.remove();
  svg.setAttribute('viewBox', `${R.x} ${R.y} ${R.w} ${R.h}`);
  svg.setAttribute('width', `${R.w}pt`);
  svg.setAttribute('height', `${R.h}pt`);
  return svg.outerHTML;
}, { R: { x: +x, y: +y, w: +w, h: +h }, sinFondo });
await navegador.close();
writeFileSync(salida, '<?xml version="1.0" encoding="UTF-8"?>\n' + resultado + '\n');
console.log('Figura guardada en', salida, (resultado.length / 1024).toFixed(1), 'KB');
