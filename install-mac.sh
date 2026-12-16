#!/bin/bash
# macOS installer for the AI stack. Safe to re-run: finished steps are skipped.
# Usage: bash install-mac.sh
# Optional keys, exported before running, add the matching search/data servers:
#   EXA_API_KEY  BRAVE_API_KEY  TAVILY_API_KEY  ALPHAVANTAGE_API_KEY
set -u

STACK="${STACK_DIR:-$HOME/ai-stack}"
LOG="$STACK/install.log"
REPO_ROOT="$(cd "$(dirname "$0")" && git rev-parse --show-toplevel 2>/dev/null || true)"
OK=() FAILED=() SKIPPED=()

mkdir -p "$STACK"
: > "$LOG"

step() {
  local name="$1"; shift
  printf '  %-44s ' "$name"
  if "$@" >>"$LOG" 2>&1; then echo ok; OK+=("$name"); else echo FAILED; FAILED+=("$name"); fi
}
skip() { printf '  %-44s skipped (%s)\n' "$1" "$2"; SKIPPED+=("$1: $2"); }

if [ "$(uname)" != "Darwin" ]; then echo "This script is for macOS."; exit 1; fi
if ! command -v brew >/dev/null; then
  echo "Homebrew is required. Install it from https://brew.sh, then run this script again."
  exit 1
fi

echo "System packages"
for pkg in git node python@3.12 uv ffmpeg cairo pango pkg-config; do
  step "brew $pkg" bash -c "brew list $pkg >/dev/null 2>&1 || brew install $pkg"
done
step "Blender (3D app, free)" bash -c "[ -d /Applications/Blender.app ] || brew install --cask blender"
echo "Craft Anything (free, github.com/storytold/craft-anything)"
CA_VER=0.6.1
if [ -x "$HOME/.local/bin/craft-anything-cli" ]; then skip "craft-anything-cli" "already installed"; else
  step "craft-anything-cli $CA_VER" bash -c "cd \"\$(mktemp -d)\" && curl -fLO https://github.com/storytold/craft-anything/releases/download/v$CA_VER/craft-anything-cli-$CA_VER-macos-universal.zip && ditto -x -k craft-anything-cli-$CA_VER-macos-universal.zip . && mkdir -p \"$HOME/.local/bin\" && mv craft-anything-cli-$CA_VER-macos-universal/craft-anything-cli \"$HOME/.local/bin/\""
fi
echo "  The desktop app is a separate download: https://github.com/storytold/craft-anything/releases/latest (file ending macos-universal.dmg)"
echo "  Other free apps from the same team (Craft App Suite): PhotoCraft, VectorCraft, FilmCraft, LightCraft, PdfCraft, EffectCraft, DesignCraft, FigCraft, WordCraft, SoundCraft, DeckCraft, CADCraft, GridCraft, TextureCraft, MaterialCraft: https://getartcraft.com"
PY="$(brew --prefix python@3.12)/bin/python3.12"

echo "Claude Code servers"
mcp() {
  local name="$1"; shift
  if claude mcp get "$name" >/dev/null 2>&1; then skip "mcp $name" "already added"; return; fi
  step "mcp $name" claude mcp add -s user "$name" "$@"
}
if command -v claude >/dev/null; then
  mcp memory -- npx -y @modelcontextprotocol/server-memory
  [ -x "$HOME/.local/bin/craft-anything-cli" ] && mcp craft-anything -- "$HOME/.local/bin/craft-anything-cli" mcp
  mcp fetch -- uvx mcp-server-fetch
  mcp sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking
  mcp time -- uvx mcp-server-time
  mcp playwright -- npx -y @playwright/mcp@latest
  mcp context7 -- npx -y @upstash/context7-mcp
  mcp filesystem -- npx -y @modelcontextprotocol/server-filesystem "$STACK"
  if [ -n "$REPO_ROOT" ]; then mcp git -- uvx mcp-server-git --repository "$REPO_ROOT"
  else skip "mcp git" "run this script from inside the cloned repo"; fi
  mcp robinhood-trading --transport http https://agent.robinhood.com/mcp/trading
  keyed() {
    local name="$1" var="$2" pkg="$3"
    if [ -z "${!var:-}" ]; then skip "mcp $name" "$var not set"; return; fi
    mcp "$name" -e "$var=${!var}" -- npx -y "$pkg"
  }
  keyed exa EXA_API_KEY exa-mcp-server
  keyed brave BRAVE_API_KEY @modelcontextprotocol/server-brave-search
  keyed tavily TAVILY_API_KEY tavily-mcp
  keyed alpha-vantage ALPHAVANTAGE_API_KEY alpha-vantage-mcp
else
  skip "Claude Code servers" "the claude command is not on PATH"
fi

echo "Repositories -> $STACK"
clone() {
  local dir="$STACK/$(basename "$1")"
  if [ -d "$dir/.git" ]; then skip "clone $1" "already cloned"; return; fi
  step "clone $1" git clone --depth 1 "https://github.com/$1" "$dir"
}
for repo in \
  tauricresearch/TradingAgents kingabzpro/BetterTradingAgents renee-jia/trading-bot \
  heygen-com/hyperframes OpenMontageInc/OpenMontage lemomo-ai/lemo-opuscar HBAI-Ltd/Toonflow-app \
  GongRzhe/Office-PowerPoint-MCP-Server icip-cas/PPTAgent nexu-io/codex-slides \
  ahujasid/mcp-for-blender flamexnreal/davinci-resolve-ai-bridge-mcp awslabs/mcp; do
  clone "$repo"
done

echo "Trading tools"
[ -d "$STACK/TradingAgents" ] && step "build TradingAgents" bash -c "cd '$STACK/TradingAgents' && npm install && npm run build"
[ -d "$STACK/BetterTradingAgents" ] && step "BetterTradingAgents deps" bash -c "cd '$STACK/BetterTradingAgents' && uv sync"
VENV="$STACK/trading-venv"
step "trading python env" bash -c "[ -x '$VENV/bin/python' ] || '$PY' -m venv '$VENV'"
step "trading python packages" "$VENV/bin/pip" install --quiet \
  alpaca-py openai anthropic newsapi-python yfinance pandas numpy scipy ta beautifulsoup4 pytest
step "freqtrade (best effort)" "$VENV/bin/pip" install --quiet freqtrade
if [ -n "$REPO_ROOT" ] && [ -d "$REPO_ROOT/nq-pb-bot" ]; then
  step "NQ bot tests" bash -c "cd '$REPO_ROOT/nq-pb-bot' && '$VENV/bin/python' -m pytest -q tests"
fi

echo "Design skills"
step "astryx cli" bash -c "command -v astryx >/dev/null || npm install -g @astryxdesign/cli"
step "21st cli" bash -c "command -v 21st >/dev/null || npm install -g @21st-dev/cli"
if command -v claude >/dev/null && [ -n "$REPO_ROOT" ]; then
  for p in hallmark@hallmark unslop@heydamir motionsites-web-builder@motionsites; do
    step "plugin $p" bash -c "cd '$REPO_ROOT' && claude plugin install --scope project '$p'"
  done
else
  skip "design plugins" "needs the claude command and the cloned repo"
fi

echo "Claude skills (copied into ~/.claude/skills so every Claude Code session on this Mac has them)"
if [ -n "$REPO_ROOT" ] && [ -d "$REPO_ROOT/.claude/skills" ]; then
  # Keep a dated copy of whatever skills are already on this Mac before anything is copied over them.
  SKILLS_BACKUP="$HOME/.claude/skills-backup-$(date +%Y%m%d-%H%M%S)"
  step "back up existing skills to $SKILLS_BACKUP" bash -c "if [ -d '$HOME/.claude/skills' ]; then cp -R '$HOME/.claude/skills' '$SKILLS_BACKUP'; fi"
  step "copy repo skills to ~/.claude/skills" bash -c "mkdir -p '$HOME/.claude/skills' && cp -R '$REPO_ROOT/.claude/skills/.' '$HOME/.claude/skills/'"
  step "motion skill: node dependency" bash -c "cd '$HOME/.claude/skills/motion' && npm install --no-audit --no-fund"
else
  skip "Claude skills" "needs the cloned repo"
fi

echo "Automation, video and slides"
if [ -n "$REPO_ROOT" ] && [ -f "$REPO_ROOT/tools/download-video-repos.sh" ]; then
  step "video repos (15, download only, about 720 MB)" bash "$REPO_ROOT/tools/download-video-repos.sh" "$STACK/video-repos"
else
  skip "video repos" "needs the cloned repo"
fi
step "n8n" bash -c "command -v n8n >/dev/null || npm install -g n8n"
MEDIA="$STACK/media-venv"
step "media python env" bash -c "[ -x '$MEDIA/bin/python' ] || '$PY' -m venv '$MEDIA'"
step "manim + python-pptx" "$MEDIA/bin/pip" install --quiet manim python-pptx
step "motion skill: python packages" "$MEDIA/bin/pip" install --quiet numpy Pillow opencv-python-headless
step "yt-dlp (video downloader)" "$MEDIA/bin/pip" install --quiet yt-dlp
step "whisper (speech to text; large download)" "$MEDIA/bin/pip" install --quiet openai-whisper
# The "Motion Video Director" skill has no licence, so it is not stored in this repository.
# It is copied straight from its own downloaded repository onto this Mac only, unchanged.
MVD="$STACK/video-repos/mattypark_Motion-graphics-skill/skills/motion-video-director"
if [ -d "$MVD" ]; then
  step "motion-video-director skill (this Mac only)" bash -c "mkdir -p '$HOME/.claude/skills' && rm -rf '$HOME/.claude/skills/motion-video-director' && cp -R '$MVD' '$HOME/.claude/skills/motion-video-director'"
else
  skip "motion-video-director skill" "its repository was not downloaded"
fi
# The "taste" skill (senlindesign/taste-skill) has no licence either, so it is also not stored in this
# repository. It is downloaded from its own repository onto this Mac only, unchanged.
TASTE="$STACK/design-repos/senlindesign_taste-skill"
step "taste skill: download" bash -c "mkdir -p '$STACK/design-repos' && { [ -d '$TASTE/.git' ] && git -C '$TASTE' pull -q --ff-only || git clone -q --depth 1 https://github.com/senlindesign/taste-skill '$TASTE'; }"
if [ -f "$TASTE/SKILL.md" ]; then
  step "taste skill (this Mac only)" bash -c "rm -rf '$HOME/.claude/skills/taste' && mkdir -p '$HOME/.claude/skills/taste' && cp -R '$TASTE/SKILL.md' '$TASTE/references' '$HOME/.claude/skills/taste/'"
else
  skip "taste skill" "its repository was not downloaded"
fi
# The "expectation" skill (edouard38000/expectation) has no licence, so it is not stored in this
# repository. It is downloaded from its own repository onto this Mac only, unchanged.
EXPECT="$STACK/design-repos/edouard38000_expectation"
step "expectation skill: download" bash -c "mkdir -p '$STACK/design-repos' && { [ -d '$EXPECT/.git' ] && git -C '$EXPECT' pull -q --ff-only || git clone -q --depth 1 https://github.com/edouard38000/expectation '$EXPECT'; }"
if [ -f "$EXPECT/SKILL.md" ]; then
  step "expectation skill (this Mac only)" bash -c "rm -rf '$HOME/.claude/skills/expectation' && mkdir -p '$HOME/.claude/skills/expectation' && cp '$EXPECT/SKILL.md' '$HOME/.claude/skills/expectation/'"
else
  skip "expectation skill" "its repository was not downloaded"
fi
# Engineering repositories from the "four horsemen" reel. Download only: nothing here is installed
# into Claude and none of their own installers are run. gstack is about 150 MB.
ENG="$STACK/engineering-repos"
step "engineering repos folder" mkdir -p "$ENG"
for r in garrytan/gstack cursor/plugins mattpocock/skills; do
  d="$ENG/$(echo "$r" | tr '/' '_')"
  step "download $r" bash -c "[ -d '$d/.git' ] && git -C '$d' pull -q --ff-only || git clone -q --depth 1 https://github.com/$r '$d'"
done
# The "stageshow" skill (benjitaylor/skills) has no licence, so it is not stored in this repository.
# It is downloaded onto this Mac only, unchanged. The newer taste-skill is large (about 40 MB), so it
# is downloaded here too and not kept in the repository.
BENJI="$STACK/design-repos/benjitaylor_skills"
step "stageshow skill: download" bash -c "mkdir -p '$STACK/design-repos' && { [ -d '$BENJI/.git' ] && git -C '$BENJI' pull -q --ff-only || git clone -q --depth 1 https://github.com/benjitaylor/skills '$BENJI'; }"
if [ -f "$BENJI/stageshow/SKILL.md" ]; then
  step "stageshow skill (this Mac only)" bash -c "rm -rf '$HOME/.claude/skills/stageshow' && cp -R '$BENJI/stageshow' '$HOME/.claude/skills/stageshow'"
else
  skip "stageshow skill" "its repository was not downloaded"
fi
step "download Leonxlnx/taste-skill (not installed)" bash -c "d='$STACK/design-repos/Leonxlnx_taste-skill'; [ -d \"\$d/.git\" ] && git -C \"\$d\" pull -q --ff-only || git clone -q --depth 1 https://github.com/Leonxlnx/taste-skill \"\$d\""
# Scrolltide AI Studio: the skill is MIT and is in this repository, but its nine library builds may not
# be redistributed, so the full skill is downloaded from Scrolltide's own repository onto this Mac only.
SCROLL="$STACK/design-repos/scrolltide_ai-studio-skill"
step "scrolltide ai studio: download" bash -c "mkdir -p '$STACK/design-repos' && { [ -d '$SCROLL/.git' ] && git -C '$SCROLL' pull -q --ff-only || git clone -q --depth 1 https://github.com/scrolltide/ai-studio-skill '$SCROLL'; }"
if [ -d "$SCROLL/skills/scrolltide-ai-studio/library" ]; then
  step "scrolltide library builds (this Mac only)" bash -c "mkdir -p '$HOME/.claude/skills/scrolltide-ai-studio/library' && cp -R '$SCROLL/skills/scrolltide-ai-studio/library/.' '$HOME/.claude/skills/scrolltide-ai-studio/library/'"
else
  skip "scrolltide library builds" "its repository was not downloaded"
fi
step "download Karpathy LLM Wiki note" bash -c "curl -fsSL -o '$ENG/karpathy-llm-wiki.md' https://gist.githubusercontent.com/karpathy/442a6bf555914893e9891c11519de94f/raw"

echo
echo "Done: ${#OK[@]} ok, ${#FAILED[@]} failed, ${#SKIPPED[@]} skipped. Full log: $LOG"
if [ ${#FAILED[@]} -gt 0 ]; then printf '  failed: %s\n' "${FAILED[@]}"; fi
if [ ${#SKIPPED[@]} -gt 0 ]; then printf '  skipped: %s\n' "${SKIPPED[@]}"; fi
[ ${#FAILED[@]} -eq 0 ]
