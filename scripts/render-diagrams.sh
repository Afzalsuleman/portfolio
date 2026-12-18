#!/usr/bin/env bash
# Renders diagrams/*.mmd (copied verbatim from project.md) to static SVGs in public/diagrams/
# in a light and a dark theme. Needs Google Chrome (path in scripts/puppeteer.json).
# Usage: scripts/render-diagrams.sh
set -euo pipefail
cd "$(dirname "$0")/.."
export PUPPETEER_SKIP_DOWNLOAD=1
for f in diagrams/*.mmd; do
  n=$(basename "$f" .mmd)
  npx -y @mermaid-js/mermaid-cli -p scripts/puppeteer.json -i "$f" -o "public/diagrams/$n-dark.svg"  -t dark    -b transparent -q
  npx -y @mermaid-js/mermaid-cli -p scripts/puppeteer.json -i "$f" -o "public/diagrams/$n-light.svg" -t neutral -b transparent -q
  echo "rendered $n"
done
