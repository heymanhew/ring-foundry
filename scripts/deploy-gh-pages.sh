#!/usr/bin/env bash
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$DIR"

# Build BOTH Stable (dist/) and Developer Mode (dist/dev/) when 'stable' branch exists
if git show-ref --verify --quiet refs/heads/stable; then
  bash "$DIR/scripts/build-dual.sh"
else
  npm run build
fi

TMP_WORKTREE="$(mktemp -d)"
cleanup() {
  git worktree remove --force "$TMP_WORKTREE" >/dev/null 2>&1 || rm -rf "$TMP_WORKTREE"
}
trap cleanup EXIT

if git show-ref --verify --quiet refs/heads/gh-pages; then
  git worktree add "$TMP_WORKTREE" gh-pages
elif git ls-remote --exit-code --heads origin gh-pages >/dev/null 2>&1; then
  git fetch origin gh-pages:gh-pages
  git worktree add "$TMP_WORKTREE" gh-pages
else
  git worktree add --orphan -b gh-pages "$TMP_WORKTREE"
fi

# Clean old files in gh-pages worktree (preserving .git)
find "$TMP_WORKTREE" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
cp -r "$DIR/dist/." "$TMP_WORKTREE/"
touch "$TMP_WORKTREE/.nojekyll"

cd "$TMP_WORKTREE"
git add -A
if git diff --cached --quiet; then
  echo "gh-pages is already up to date."
else
  git commit -m "Deploy Ring Foundry Studio (Stable + Dev Mode) to GitHub Pages"
fi
GIT_TERMINAL_PROMPT=0 git push -u origin gh-pages
echo ""
echo "Deployed both channels to gh-pages!"
echo "  Stable URL:         https://heymanhew.github.io/ring-foundry/"
echo "  Developer Mode URL: https://heymanhew.github.io/ring-foundry/dev/"
