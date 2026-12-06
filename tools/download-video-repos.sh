#!/usr/bin/env bash
# Downloads the 15 "turn Claude into a video editor" repositories from a saved Instagram post (6 Dec 2026).
# It only downloads. It does not run any repository's installer and does not change Claude settings.
# Usage: bash tools/download-video-repos.sh [target folder]   (default: ~/ai-stack/video-repos)
set -u
DEST="${1:-$HOME/ai-stack/video-repos}"
mkdir -p "$DEST" && cd "$DEST" || exit 1
REPOS="yt-dlp/yt-dlp openai/whisper kajisho5/ffmpeg-skill ychoi-kr/claude-ffmpeg-skill kurbaitaev/ghost-editor
agricidaniel/claude-shorts cloudai-x/threejs-skills Impertio-Studio/Three.js-Claude-Skill-Package iart-ai/motion-skills
Barty-Bart/motion-graphics mattypark/Motion-graphics-skill LPengYang/MotionClone Bujiazi/MotionClone
heygen-com/hyperframes zhuyansen/awesome-claude-video-skills"
ok=0; bad=0
for r in $REPOS; do
  d="$(echo "$r" | tr '/' '_')"
  if [ -d "$d/.git" ]; then git -C "$d" pull -q --ff-only && echo "updated  $r" && ok=$((ok+1)) || { echo "FAILED   $r"; bad=$((bad+1)); }
  elif git clone -q --depth 1 "https://github.com/$r" "$d"; then echo "download $r"; ok=$((ok+1))
  else echo "FAILED   $r"; bad=$((bad+1)); fi
done
echo "Done: $ok downloaded or updated, $bad failed. Folder: $DEST"
[ "$bad" -eq 0 ]
