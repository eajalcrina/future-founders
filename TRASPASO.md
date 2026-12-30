# Traspaso de la sesión «Doble Agente»

Fecha: 29 de diciembre de 2026, 3:45 p. m. (hora de Lima). Actualizado el 29/12/2026, 9:25 p. m., antes de mover la sesión al proyecto Productos.
Repositorio: `eajalcrina/future-founders`.

## Estado

- La rama de trabajo `claude/wizardly-meitner-yk3aym` queda para el material editorial: el libro, el workbook, el kit, la cubierta y el paquete de Amazon KDP (carpeta `entregables/`). La web se trabaja en otra rama.
- La rama salió de `main` en `d0d2b45` («Retratos de Eddie y Lorenzo en alta, alineados (#11)») y solo suma material editorial: este archivo, el ajuste de `vercel.json` y la carpeta `fuente-libro/`.
- **La versión vigente del libro sigue siendo el PDF de R3** (`entregables/doble-agente-libro-con-portada.pdf`, 15/11/2026). No hubo ronda R4.
- La reconstrucción de la fuente editable está **en pausa** desde el 29/12/2026. El capítulo 1 está hecho y queda como molde (ver «Pendientes»).
- Los PDF vigentes están en `entregables/` (ronda R3, 15 de noviembre de 2026). El detalle de cada archivo está en `entregables/README.md` y la guía de publicación en `entregables/amazon-kdp/GUIA-KDP.md`.

## Ramas

| Rama | Para qué | Estado frente a `main` |
|---|---|---|
| `main` | Producción. Cada subida a `main` publica en Vercel con GitHub Actions (`.github/workflows/deploy-production.yml`). | — |
| `claude/wizardly-meitner-yk3aym` | Libro y material editorial (esta sesión). | `main` más el traspaso y la fuente del capítulo 1 (`fuente-libro/`). Sin publicar. |
| `claude/clever-edison-pcwxrr` | Web: auditoría y ronda R7. | 5 commits por delante, sin publicar. Espera el «publica» del dueño. |
| `claude/brave-carson-b71gdg` | Web: reglas, README y retiro del PDF completo de `public/`. | 1 commit por delante y 21 por detrás. Parece superada por el commit #8 de `main`, que ya quitó el PDF; revisar antes de borrarla. |

## Pendientes

Del libro (esta rama):

- **La fuente original del libro se perdió.** La maqueta `maqueta-v3` (y `maqueta-v3-imprenta`, `kdp-tools`, `build.sh`, `verify.py`) no está en este repositorio, en ninguna rama ni en la sesión. Aquí solo quedan los PDF finales de R3. No hubo ronda R4: el PDF de R3 es la última versión.
- **Reconstrucción en pausa.** Se rehace una fuente editable en HTML y CSS que se imprime con Chromium, como la original (el PDF de R3 lo generó Chromium). Está en `fuente-libro/`.
  - Hecho: capítulo 1, «El riesgo que no se ve» (libro págs. 33 a 42), con todas sus figuras. `verify.py` da 163 de 163 bloques de texto iguales al PDF de R3. Diferencias conocidas: en 4 párrafos (págs. 37 a 40) una línea corta en otra palabra porque cambió la versión de Chromium; el texto es el mismo. La comparación lado a lado está en `fuente-libro/salida/comparacion-cap-01.pdf`.
  - El capítulo 1 sirve de **molde** para el resto: componentes (caso, idea, marco, recuadros, gráfico, KPI, errores, plantilla, cierre), medidas, tipografía y verificación.
  - **Plan acordado con el dueño:** primero el dueño revisa el PDF completo de R3 y anota sus cambios. Después se reconstruye todo el libro **una sola vez**, con esos cambios incluidos. No se avanza con más capítulos antes de esa revisión.
  - Reglas que siguen vigentes: el texto oficial es el PDF de R3, salvo los cambios que entregue el dueño; el manuscrito del 30/10 (https://claude.ai/artifact/CkGPGXoeuMyrhuNsm9bdZx) sirve solo para títulos y estructura; no se corrige ni se reescribe nada por cuenta propia; cada avance se entrega en un zip y no se sube a GitHub hasta que el dueño lo confirme.
- Puerta de impresión (de `PENDIENTES-WEB.md`): antes de mandar el libro a imprenta, cada plantilla con «Calculadora en línea» del workbook debe tener su calculadora en `/workbook/<id>` en producción, y `futurefounders.pe/workbook`, `/kit`, `/actualizaciones` y `/agenda` deben responder.

De la web: la lista completa sigue en `PENDIENTES-WEB.md` (enlaces de Amazon, Mercado Pago y agenda, Apps Script, revisión legal, Libro de Reclamaciones, decisiones del sitio en inglés y de la R7).

Ajuste aplicado en este commit: `vercel.json` suma `"claude/*": false`, para que las subidas a ramas `claude/*` no generen vistas previas automáticas en Vercel y no gasten el cupo diario del plan gratuito. Producción sigue saliendo solo de `main` por GitHub Actions.

## Variables (solo nombres)

En Vercel (ver `.env.example`):

- `NEXT_PUBLIC_AMAZON_URL`
- `NEXT_PUBLIC_CHECKOUT_URL`
- `NEXT_PUBLIC_AGENDA_URL`
- `APPS_SCRIPT_URL` (solo servidor)
- `APPS_SCRIPT_SECRET` (solo servidor)

En GitHub Actions (entorno `vercel-deploy`, solo acepta `main`):

- Secreto `VERCEL_TOKEN`
- `VERCEL_ORG_ID` y `VERCEL_PROJECT_ID` (escritas en el propio workflow)

Propiedades del Apps Script (`apps-script/Code.gs`):

- `SECRET` (mismo valor que `APPS_SCRIPT_SECRET`)
- `AVISOS`

Entorno de la nube de Claude Code («future founders»): sin variables, sin secretos de red y sin script de arranque.

## Tareas programadas que dependen de esta sesión

Ninguna. Se revisaron todas las tareas programadas de la cuenta el 29 de diciembre de 2026 y ninguna dispara en esta sesión ni trabaja sobre este repositorio.

## Para retomar en el proyecto

1. Clonar `eajalcrina/future-founders` y cambiar a `claude/wizardly-meitner-yk3aym`.
2. Leer este archivo, `entregables/README.md`, `docs/reglas-diseno.md` y `fuente-libro/README.md`.
3. Pedir al dueño su revisión del PDF completo de R3 (la lista de cambios). Sin ella, la reconstrucción sigue en pausa.
4. Para comprobar que el molde funciona:
   - Requisitos: Node 18 o más con Playwright y Chromium, Python 3 y `pdftotext` (poppler-utils). En la nube de Claude Code ya vienen instalados; en Node hay que usar `NODE_PATH` hacia los módulos globales si `require('playwright')` falla.
   - `cd fuente-libro && ./build.sh 01` genera `salida/libro-cap-01.pdf`.
   - `python3 verify.py 01` debe dar 163 de 163 bloques iguales.
5. Con los cambios del dueño, reconstruir el libro completo en un solo pase siguiendo el molde del capítulo 1: un HTML por capítulo en `fuente-libro/capitulos/`, sumarlo a `libro.json`, sacar las figuras con `herramientas/extraer-figura.mjs`, y aplicar los cambios del dueño sobre el texto de R3. `verify.py` tiene que mostrar como diferencias solo esos cambios.
6. Si se usa un peso o ancho de letra nuevo, agregarlo en `herramientas/instancias-fuentes.py` y en `@font-face`: las fuentes variables salen como Type 3 en el PDF, y KDP no las quiere.
