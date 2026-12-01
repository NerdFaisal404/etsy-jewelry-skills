#!/usr/bin/env bash
# Link these skills into Claude Code (~/.claude/skills) and Codex (~/.codex/skills).
# Symlinks mean `git pull` updates the installed skills automatically.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGETS=("$HOME/.claude/skills" "$HOME/.codex/skills")

for target in "${TARGETS[@]}"; do
  mkdir -p "$target"
  for skill in "$REPO_DIR"/skills/*/; do
    name="$(basename "$skill")"
    dest="$target/$name"
    if [ -e "$dest" ] && [ ! -L "$dest" ]; then
      echo "Skipping $dest (a real folder already exists there)"
      continue
    fi
    ln -sfn "${skill%/}" "$dest"
    echo "Linked $name -> $dest"
  done
done

echo "Done. Restart Claude Code / Codex to pick up the skills."
