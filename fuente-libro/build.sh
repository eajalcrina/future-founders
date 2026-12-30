#!/usr/bin/env bash
# Construye el PDF del libro. Uso: ./build.sh [id-capítulo ...] [--png]
# Requiere Node 18 o más y Playwright con Chromium (npm i -g playwright && npx playwright install chromium).
set -euo pipefail
cd "$(dirname "$0")"
node herramientas/construir.mjs "$@"
