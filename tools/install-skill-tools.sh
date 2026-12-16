#!/usr/bin/env bash
# Installs the free command-line tools that some skills in this repository need.
# Run on a Mac:   bash tools/install-skill-tools.sh
# It installs nothing paid, signs in to nothing and changes no Claude settings.
# Steps that need you (sign-ins, keys) are listed at the end.
set -u
OK=(); FAILED=()
step() { local name="$1"; shift; printf '  %-46s' "$name"; if "$@" >/tmp/skill-tools.log 2>&1; then echo "ok"; OK+=("$name"); else echo "FAILED"; FAILED+=("$name"); sed 's/^/      /' /tmp/skill-tools.log | tail -3; fi; }

if [ "$(uname)" != "Darwin" ]; then echo "This script is for macOS."; exit 1; fi
command -v brew >/dev/null || { echo "Homebrew is required. Install it from https://brew.sh, then run this again."; exit 1; }
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "Base tools"
for pkg in node uv ffmpeg; do step "brew $pkg" bash -c "brew list $pkg >/dev/null 2>&1 || brew install $pkg"; done
step "bun (for reanimate)" bash -c "command -v bun >/dev/null || brew install oven-sh/bun/bun"

echo "Tools for skills"
step "21st cli (21st-* skills)" bash -c "command -v 21st >/dev/null || npm install -g @21st-dev/cli"
step "agent-browser" bash -c "command -v agent-browser >/dev/null || npm install -g agent-browser"
step "agent-browser: its browser" bash -c "agent-browser install"
step "graphify" bash -c "command -v graphify >/dev/null || uv tool install graphifyy"
step "scrapling" bash -c "command -v scrapling >/dev/null || uv tool install 'scrapling[all]'"
step "scrapling: its browsers" bash -c "scrapling install"
step "hyperframes (first run downloads it)" bash -c "npx -y hyperframes --version"
step "openfilm (first run downloads it)" bash -c "npx -y openfilm@latest --version"
if [ -f "$HOME/.claude/skills/reanimate/scripts/setup.sh" ]; then
  step "reanimate: its packages" bash "$HOME/.claude/skills/reanimate/scripts/setup.sh"
elif [ -f "$REPO_ROOT/.claude/skills/reanimate/scripts/setup.sh" ]; then
  step "reanimate: its packages" bash "$REPO_ROOT/.claude/skills/reanimate/scripts/setup.sh"
fi

echo
echo "Done: ${#OK[@]} ok, ${#FAILED[@]} failed."
[ ${#FAILED[@]} -gt 0 ] && printf '  failed: %s\n' "${FAILED[@]}"
cat <<'NOTE'

Still needs you (nothing below was done by this script):
  1. 21st.dev sign-in:        21st login
  2. REA (reverse engineering): npx rea-agents setup
     It adds a tool server to Claude, so run it yourself only if you want it.
  3. Craft Anything:          needs its own program; ask Claude to set it up when you want it.
  4. Google Stitch:           connect it in Claude's connector settings.
  5. Robinhood:               sign in from claude.ai connector settings (paper trading only).
  6. Paid keys, only if you decide to use them: LTX (video upscale), kie.ai (images),
     and the paid sources of last30days. Claude states the cost and waits for a yes first.
NOTE
