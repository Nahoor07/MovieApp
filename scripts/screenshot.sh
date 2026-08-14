#!/usr/bin/env bash
# Captures the booted iOS simulator into docs/screenshots/<name>.png
#
#   ./scripts/screenshot.sh watch
#
# simctl cannot always write directly into the project directory, so the shot
# is taken in a temp file and moved into place.
set -euo pipefail

if [ $# -ne 1 ]; then
  echo "usage: $0 <name>   e.g. $0 seat-map" >&2
  exit 1
fi

name="$1"
root="$(cd "$(dirname "$0")/.." && pwd)"
out="$root/docs/screenshots/$name.png"
tmp="$(mktemp -t movieapp-shot).png"

mkdir -p "$root/docs/screenshots"
xcrun simctl io booted screenshot "$tmp" >/dev/null
mv "$tmp" "$out"

echo "saved $out"
