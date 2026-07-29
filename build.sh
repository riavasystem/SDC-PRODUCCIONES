#!/bin/bash
# Genera un ZIP listo para subir a cPanel (File Manager / FTP).
# Uso: ./build.sh
set -e

cd "$(dirname "$0")"

STAMP=$(date +%Y%m%d-%H%M)
OUT_DIR="build"
ZIP_NAME="sdc-producciones-${STAMP}.zip"

mkdir -p "$OUT_DIR"

TMP_ZIP=$(mktemp -t sdc-build).zip
rm -f "$TMP_ZIP"

zip -rq "$TMP_ZIP" . \
  -x ".git/*" \
  -x ".claude/*" \
  -x "build/*" \
  -x "*.DS_Store" \
  -x "build.sh" \
  -x ".gitignore" \
  -x "CLAUDE.md"

mv "$TMP_ZIP" "$OUT_DIR/$ZIP_NAME"

echo "Build creado: $OUT_DIR/$ZIP_NAME"
