// Construye el PDF del libro a partir de los capítulos en HTML.
// Uso: node herramientas/construir.mjs [id-capítulo ...] [--png]
//   Sin ids, construye todos los capítulos de libro.json, en orden.
//   --png guarda además una imagen por página en salida/paginas/.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const libro = JSON.parse(readFileSync(join(raiz, 'libro.json'), 'utf8'));
const args = process.argv.slice(2);
const conPng = args.includes('--png');
const ids = args.filter(a => !a.startsWith('--'));
const capitulos = libro.capitulos.filter(c => ids.length === 0 || ids.includes(c.id));
if (capitulos.length === 0) { console.error('No hay capítulos que construir.'); process.exit(1); }

const leer = p => readFileSync(join(raiz, p), 'utf8');
const icono = nombre => leer(`figuras/iconos/${nombre}.svg`).trim();
const figura = nombre => leer(`figuras/${nombre}`).replace(/<\?xml[^>]*>\s*/, '').trim();

function mobiliario(seccion, cap) {
  // Agrega cabeza, folio y pestañas según data-folio y data-cabeza.
  const folio = Number(seccion.match(/data-folio="(\d+)"/)[1]);
  const lado = folio % 2 === 0 ? 'verso' : 'recto';
  const cabeza = (seccion.match(/data-cabeza="([^"]+)"/) || [])[1] || 'capitulo';
  const folioOculto = /data-folio-oculto/.test(seccion);
  const nombreParte = libro.partes[cap.parte];
  let texto = '';
  if (cabeza === 'capitulo') texto = `<div class="cabeza"><span class="etiqueta gris">Capítulo ${cap.numero}<span class="sep"></span>${cap.titulo}</span></div>`;
  if (cabeza === 'parte') texto = `<div class="cabeza"><span class="etiqueta gris">Parte ${cap.parte}<span class="sep"></span>${nombreParte}</span></div>`;
  const pestanas = '<div class="pestanas">' + libro.pestanas.map(p => p === cap.parte
    ? `<div class="pestana activa">${p}<span class="vertical">${nombreParte}</span></div>`
    : `<div class="pestana">${p}</div>`).join('') + '</div>';
  const pie = folioOculto ? '' : `<div class="folio">${folio}</div>`;
  return seccion
    .replace(/<section class="pagina/, `<section class="pagina ${lado}`)
    .replace(/<div class="caja">/, `<div class="caja">${texto}${pie}`)
    .replace(/<\/section>$/, `${pestanas}</section>`);
}

let cuerpo = '';
for (const cap of capitulos) {
  let html = leer(cap.archivo).replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/<i class="icono" data-icono="([^"]+)"([^>]*)><\/i>/g, (_, n, resto) => `<i class="icono"${resto}>${icono(n)}</i>`);
  html = html.replace(/<i class="figura" data-figura="([^"]+)"><\/i>/g, (_, n) => figura(n));
  html = html.replace(/<section class="pagina[\s\S]*?<\/section>/g, s => mobiliario(s, cap));
  cuerpo += html;
}

const salida = join(raiz, 'salida');
mkdirSync(salida, { recursive: true });
const pagina = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${libro.titulo}</title>
<link rel="stylesheet" href="../estilos/libro.css"></head><body>${cuerpo}</body></html>`;
const archivoHtml = join(salida, 'libro.html');
writeFileSync(archivoHtml, pagina);

const nombre = ids.length ? `libro-cap-${ids.join('-')}` : 'libro';
const navegador = await chromium.launch();
const p = await navegador.newPage();
await p.goto('file://' + archivoHtml, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: join(salida, `${nombre}.pdf`), printBackground: true, preferCSSPageSize: true });
// Texto por bloque, para que verify.py lo compare con el PDF oficial (después de imprimir).
const bloques = await p.evaluate(() => {
  document.querySelectorAll('.sep').forEach(e => e.before(' '));      // el separador es una barra dibujada
  const BLOQUES = 'p,h1,h2,h3,h4,div,table,tr,td,th,li,ul,ol,section,svg';
  const out = [];
  for (const sec of document.querySelectorAll('section.pagina')) {
    const folio = Number(sec.dataset.folio);
    const visitar = e => {
      if (e.matches('.cabeza, .folio, .pestanas')) return;
      if (e.tagName === 'svg') { e.querySelectorAll('text').forEach(t => out.push({ folio, tipo: 'svg', texto: t.textContent })); return; }
      const hijos = [...e.children].filter(h => h.matches(BLOQUES) || h.querySelector(BLOQUES));
      if (!e.querySelector(BLOQUES)) { const t = e.innerText.replace(/\s+/g, ' ').trim(); if (t) out.push({ folio, tipo: e.tagName.toLowerCase(), texto: t }); return; }
      const suelto = [...e.childNodes].filter(n => !hijos.includes(n)).map(n => n.nodeType === 1 ? n.innerText : n.textContent).join(' ').replace(/\s+/g, ' ').trim();
      if (suelto) out.push({ folio, tipo: e.tagName.toLowerCase(), texto: suelto });
      hijos.forEach(visitar);
    };
    visitar(sec);
  }
  return out;
});
writeFileSync(join(salida, `${nombre}-bloques.json`), JSON.stringify(bloques, null, 1));
if (conPng) {
  const dir = join(salida, 'paginas');
  if (existsSync(dir)) rmSync(dir, { recursive: true });
  mkdirSync(dir);
  await p.emulateMedia({ media: 'print' });
  const secciones = await p.locator('section.pagina').all();
  for (const s of secciones) {
    const folio = await s.getAttribute('data-folio');
    await s.screenshot({ path: join(dir, `p${folio.padStart(3, '0')}.png`) });
  }
}
await navegador.close();
console.log(`Listo: salida/${nombre}.pdf (${capitulos.length} capítulo(s))`);
