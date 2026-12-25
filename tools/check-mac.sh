#!/usr/bin/env bash
# Read-only check: what from this repository is, and is not, on this Mac.
# Run on the Mac:   bash tools/check-mac.sh
# It changes nothing and installs nothing.
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SK="$HOME/.claude/skills"; STACK="$HOME/ai-stack"
echo "Repository copy: $REPO_ROOT"
echo "Last update pulled: $(git -C "$REPO_ROOT" log -1 --format='%cd' --date=short 2>/dev/null)"
behind=$(git -C "$REPO_ROOT" fetch -q origin 2>/dev/null; git -C "$REPO_ROOT" rev-list --count HEAD..@{u} 2>/dev/null)
[ -n "$behind" ] && [ "$behind" != "0" ] && echo "  NOTE: this copy is $behind updates behind GitHub. Run: git pull"
echo
echo "== Skills =="
total=0; missing=(); old=()
for d in "$REPO_ROOT"/.claude/skills/*/; do
  n=$(basename "$d"); total=$((total+1))
  if [ ! -f "$SK/$n/SKILL.md" ]; then missing+=("$n")
  elif ! diff -q "$d/SKILL.md" "$SK/$n/SKILL.md" >/dev/null 2>&1; then old+=("$n"); fi
done
echo "In the repository: $total.  On this Mac: $(ls -d "$SK"/*/ 2>/dev/null | wc -l | tr -d ' ')"
echo "NOT on this Mac (${#missing[@]}):"; for n in "${missing[@]}"; do echo "  - $n"; done
echo "On this Mac but a different version (${#old[@]}):"; for n in "${old[@]}"; do echo "  - $n"; done
echo
echo "== Mac-only skills (not stored in the repository) =="
for n in taste expectation stageshow motion-video-director; do
  [ -f "$SK/$n/SKILL.md" ] && echo "  ok       $n" || echo "  MISSING  $n"; done
[ -d "$SK/scrolltide-ai-studio/library" ] && [ "$(ls "$SK/scrolltide-ai-studio/library" | wc -l)" -gt 1 ] && echo "  ok       scrolltide library builds" || echo "  MISSING  scrolltide library builds"
echo
echo "== Downloaded repositories in $STACK =="
for f in video-repos design-repos engineering-repos; do
  if [ -d "$STACK/$f" ]; then echo "  $f: $(ls -d "$STACK/$f"/*/ 2>/dev/null | wc -l | tr -d ' ') folders"; else echo "  $f: MISSING"; fi; done
echo
echo "== Tools some skills need =="
for c in brew node uv ffmpeg bun 21st agent-browser graphify scrapling astryx claude; do
  command -v "$c" >/dev/null 2>&1 && echo "  ok       $c" || echo "  MISSING  $c"; done
echo
echo "To install what is missing:  git pull && bash install-mac.sh && bash tools/install-skill-tools.sh"
