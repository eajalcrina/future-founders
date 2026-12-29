# Traspaso: web de Future Founders

Fecha: 29-dic-2026. Sesión de origen: https://claude.ai/code/session_0138EnzVtctGk4Mc

## Estado

- Producción (futurefounders.pe) corre `main` en d0d2b45, que incluye los retratos de Eddie y Lorenzo (eajalcrina/future-founders#11).
- La auditoría completa (rapidez, UX/UI, redundancias, mensajes, SEO y textos en inglés) está implementada en la rama `claude/clever-edison-pcwxrr`, en 3 commits que **no están publicados**:
  - 72de9a5 «Auditoría: correcciones visuales»: `ConFlecha` (palabra final + flecha sin partirse), tabla de programas con nivel, calculadoras, pie de página, carrusel de pliegos en celular en /libro, entre otros.
  - 657f2cc «Auditoría: mensajes, SEO y textos en inglés»: propuesta de valor sin «fraccionar», etiqueta del hero «El método de Doble Agente», botones en infinitivo, Open Graph y Twitter completos por página, `llms.txt`, fechas reales en el sitemap, 404 con noindex, redirecciones permanentes, `/descargas` con noindex.
  - 7c59054 «Auditoría: rapidez»: fuentes instanciadas (de 447 KB a unos 195 KB), parallax en CSS (`view-timeline`) en lugar de framer-motion, y se quitaron framer-motion, lucide-react y react-hook-form.
- Controles pasados sobre esa rama: `rendimiento.mjs` 34/34 (peso total 1042 a 1445 KB, antes 1543 a 1991), `tsc` limpio, eslint sin errores (1 aviso viejo del toolkit), `npm test` sin fallas. Celular, contraste y anclas pasaron antes del cambio de fuentes.

El detalle completo de los cinco revisores está en `docs/auditoria-diciembre.md`.

## Pendientes, en orden

1. **Revisión visual de las fuentes nuevas**: capturas de escritorio y celular de todas las rutas (es y en) con los scripts de QA del plugin `rediseno-web` (`capturas`, `hojas.py`, `celular`, `contraste`), comparando con producción. Ojo con Caveat en las cifras y con Archivo en anchos estrechos.
2. **Publicar**: PR de `claude/clever-edison-pcwxrr` a `main`, merge y verificar que corra la acción «Deploy production (Vercel)»; después revisar producción.
3. Decisiones del dueño que la auditoría dejó sin aplicar (reglas congeladas en `docs/reglas-diseno.md` §6 bis, 6 ter y 7, o necesitan visto bueno):
   - Confirmar la etiqueta y el texto nuevos del hero.
   - Orden del inicio: «Nosotros» antes de Programas.
   - Densidad de las tarjetas de arquetipos en celular (o carrusel).
   - Cerrar las Partes 02 a 05 de las 21 ideas en escritorio.
   - Fechas y precios de los programas.
   - Correo de contacto `ff@redesignlab.org` en otro dominio.
   - Dos atribuciones distintas de la cifra de USD 26M.
   - Contradicción entre /terminos y /libro sobre el pago con Mercado Pago.
   - Enlace a la agenda en los CTA de cierre.
   - Formulario del kit duplicado en /kit.
   - Slugs en inglés, palabra «baja» en los correos en inglés.
   - JSON-LD: `availableLanguage`, `@id`, BreadcrumbList y WebSite en español.
   - Robots para agentes de IA.
   - Línea de credenciales de Lorenzo.
   - Lo que ya está en `PENDIENTES-WEB.md` (hero en inglés, «Book 30 minutes», «own income», «part-time role» frente a «fractional», nombres de programas en inglés, idioma de los programas, cuatro textos R7).
4. Rapidez, lo que quedó: separar las ilustraciones SVG de `src/components/site/ui.tsx` (unos 20 KB por chunk) y borrar `src/app/(es)/toolkit` y `src/components/toolkit`.
5. Mover el PDF del libro a un repositorio privado.
6. Fuera del código: URLs de Amazon, Mercado Pago y agenda; Libro de Reclamaciones; revisión legal; ISBN; prueba física de KDP.

## Ramas

| Rama | Estado |
|---|---|
| `main` | Producción, d0d2b45. No se tocó. |
| `claude/clever-edison-pcwxrr` | Rama de trabajo. 6 commits por delante de `main` (la auditoría, un merge y este traspaso). Lista para la revisión visual y el PR. |
| `claude/brave-carson-b71gdg` | No es de esta sesión. Último commit d5d1cce («Reglas al estado publicado, README real y retiro del PDF completo de public/»), sin fusionar en `main`. Revisar antes de borrarla. |

## Variables (solo nombres)

En Vercel (proyecto de producción):

- `NEXT_PUBLIC_AMAZON_URL`
- `NEXT_PUBLIC_CHECKOUT_URL`
- `NEXT_PUBLIC_AGENDA_URL`
- `APPS_SCRIPT_URL`: falta que Eddie la cargue.
- `APPS_SCRIPT_SECRET`: falta que Eddie la cargue.

En GitHub (entorno de la acción `.github/workflows/deploy-production.yml`, solo acepta `main`):

- Secreto `VERCEL_TOKEN`
- `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID` van escritos en el propio workflow.

En Google Apps Script (propiedades del script, `apps-script/Code.gs`):

- `SECRET` (debe coincidir con `APPS_SCRIPT_SECRET`)
- `AVISOS` (correos que reciben los avisos, separados por coma)

## Tareas programadas

Ninguna depende de esta sesión. Revisé la lista de tareas de la cuenta el 29-dic-2026: ninguna apunta a esta sesión ni al repositorio de la web.

## Notas para retomar

- Next.js 16: leer `node_modules/next/dist/docs/` antes de tocar código (ver `AGENTS.md`).
- `gh pr` y otros comandos de alto nivel fallan en estas sesiones; usar `gh api` (REST).
- Los textos para lectores siguen las reglas de voz sin IA y `docs/reglas-diseno.md`, `docs/terminos.txt`.
- Las fuentes variables originales siguen en el historial de git (antes de 7c59054) por si hay que volver a instanciarlas con fonttools.
