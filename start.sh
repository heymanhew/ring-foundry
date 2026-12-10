#!/usr/bin/env bash
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

if [ ! -d "$DIR/dist" ]; then
  npm run build
fi

PORT="${PORT:-4173}"
node "$DIR/server.mjs" "$@"
