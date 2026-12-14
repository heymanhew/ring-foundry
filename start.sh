#!/usr/bin/env bash
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

if [ ! -f "$DIR/dist/index.html" ]; then
  if [ ! -d "$DIR/node_modules" ]; then
    echo "Installing dependencies (first run after git clone)..."
    npm install
  fi
  echo "Building Ring Foundry Studio bundle..."
  npm run build
fi

PORT="${PORT:-4173}"
node "$DIR/server.mjs" "$@"
