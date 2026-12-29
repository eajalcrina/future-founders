# Traspaso de la sesión «Doble Agente»

Fecha: 29 de diciembre de 2026, 3:45 p. m. (hora de Lima).
Repositorio: `eajalcrina/future-founders`.

## Estado

- La rama de trabajo `claude/wizardly-meitner-yk3aym` queda para el material editorial: el libro, el workbook, el kit, la cubierta y el paquete de Amazon KDP (carpeta `entregables/`). La web se trabaja en otra rama.
- Antes de este commit la rama era idéntica a `main` (último commit `d0d2b45`, «Retratos de Eddie y Lorenzo en alta, alineados (#11)»). Este commit solo suma este archivo y el ajuste de `vercel.json` descrito abajo.
- En esta sesión todavía no se hizo trabajo sobre el libro: solo se definió el uso de la rama.
- Los PDF vigentes están en `entregables/` (ronda R3, 15 de noviembre de 2026). El detalle de cada archivo está en `entregables/README.md` y la guía de publicación en `entregables/amazon-kdp/GUIA-KDP.md`.

## Ramas

| Rama | Para qué | Estado frente a `main` |
|---|---|---|
| `main` | Producción. Cada subida a `main` publica en Vercel con GitHub Actions (`.github/workflows/deploy-production.yml`). | — |
| `claude/wizardly-meitner-yk3aym` | Libro y material editorial (esta sesión). | Igual a `main` más este commit. |
| `claude/clever-edison-pcwxrr` | Web: auditoría y ronda R7. | 5 commits por delante, sin publicar. Espera el «publica» del dueño. |
| `claude/brave-carson-b71gdg` | Web: reglas, README y retiro del PDF completo de `public/`. | 1 commit por delante y 21 por detrás. Parece superada por el commit #8 de `main`, que ya quitó el PDF; revisar antes de borrarla. |

## Pendientes

Del libro (esta rama):

- Definir con el dueño la primera tarea sobre el libro.
- La fuente editable del libro (el proyecto que genera los PDF) no está en este repositorio: aquí solo hay los PDF finales. Hay que ubicarla y traerla a esta rama, o anotar dónde vive, antes de editar el libro.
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
2. Leer este archivo, `entregables/README.md` y `docs/reglas-diseno.md`.
3. Confirmar con el dueño dónde está la fuente del libro y la primera tarea.
