#!/usr/bin/env bash
# Builds BOTH channels into ./dist:
#   ./dist/      -> Stable (built from the 'stable' git branch)
#   ./dist/dev/  -> Developer Mode (built from current working tree / 'main')
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$DIR"

if ! git show-ref --verify --quiet refs/heads/stable; then
  echo "Error: 'stable' branch does not exist locally." >&2
  exit 1
fi

TMP_STABLE="$(mktemp -d)"
TMP_DEV_OUT="$(mktemp -d)"
cleanup() {
  git worktree remove --force "$TMP_STABLE" >/dev/null 2>&1 || rm -rf "$TMP_STABLE"
  rm -rf "$TMP_DEV_OUT"
}
trap cleanup EXIT

echo "==> [1/2] Building Developer Mode (current branch -> dist/dev/)..."
npx vite build --outDir "$TMP_DEV_OUT" --emptyOutDir

echo "==> [2/2] Building Stable channel (branch 'stable' -> dist/)..."
git worktree add --detach "$TMP_STABLE" stable >/dev/null
ln -s "$DIR/node_modules" "$TMP_STABLE/node_modules"
(cd "$TMP_STABLE" && npx vite build --outDir "$DIR/dist" --emptyOutDir)

mkdir -p "$DIR/dist/dev"
cp -r "$TMP_DEV_OUT/." "$DIR/dist/dev/"

echo ""
echo "Dual build complete!"
echo "  Stable:         dist/index.html"
echo "  Developer Mode: dist/dev/index.html"
