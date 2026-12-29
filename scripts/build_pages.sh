#!/bin/sh
set -eu

if [ $# -ne 1 ]; then
  echo "Usage: scripts/build_pages.sh <empty output directory>" >&2
  exit 1
fi

cd "$(dirname "$0")/.."
OUT="$1"
mkdir -p "$OUT"

BASE_PATH=/ep133-export-to-daw/ \
VITE_SOURCE_URL=/ep133-export-to-daw/source.tar.gz \
  pnpm exec vite build --outDir "$OUT" --sourcemap false

cp "$OUT/index.html" "$OUT/faq.html"
cp "$OUT/index.html" "$OUT/404.html"
rm -f "$OUT/_redirects"
cp LICENSE "$OUT/LICENSE.txt"
touch "$OUT/.nojekyll"
git ls-files -co --exclude-standard | while read -r f; do [ -f "$f" ] && echo "$f"; done | tar -czf "$OUT/source.tar.gz" -T -
