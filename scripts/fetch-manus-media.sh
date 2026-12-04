#!/usr/bin/env bash
# Downloads every image, video and document the site loads from /manus-storage/
# into client/public/media/, then rewrites the links to point there.
# Run from the project folder on a machine with internet access, BEFORE the Manus site is shut down.
set -euo pipefail
SITE="${1:-https://www.ipxcom.com}"
mkdir -p client/public/media
grep -rhoE '/manus-storage/[^"'"'"') ,]+' client/index.html client/public | sort -u | while read -r path; do
  name="${path#/manus-storage/}"
  echo "Fetching $name"
  curl -fsSL "$SITE$path" -o "client/public/media/$name"
done
grep -rlE '/manus-storage/' client/index.html client/public | xargs sed -i.bak 's#/manus-storage/#/media/#g'
find client -name '*.bak' -delete
echo "Done. Check: grep -r manus-storage client  (should print nothing)"
