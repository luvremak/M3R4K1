#!/usr/bin/env bash
# Puts the new phone app (docs/next) and what it uses into www/ for the Android app.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf www && mkdir -p www
cp -r ../docs/next www/next
cp ../docs/app.css www/
cp -r ../docs/vendor ../docs/fonts ../docs/icons www/
rm -f www/next/sw.js www/next/manifest.webmanifest
# the plugins' own code, bundled (Filesystem, App, MediaSession)
npx esbuild capnative-entry.js --bundle --format=iife --minify --outfile=www/next/js/capnative.js
node -e "
const fs = require('fs'); const p = 'www/next/index.html'; let s = fs.readFileSync(p, 'utf8');
s = s.replace('<link rel=\"manifest\" href=\"manifest.webmanifest\" />', '');
if (!s.includes('<script type=\"module\" src=\"js/main.js\"></script>')) throw new Error('index.html changed: main.js tag not found');
s = s.replace('<script type=\"module\" src=\"js/main.js\"></script>', '<script src=\"js/capnative.js\"></script>\n  <script type=\"module\" src=\"js/main.js\"></script>');
fs.writeFileSync(p, s);
"
cat > www/index.html <<'HTML'
<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><script>location.replace('next/index.html' + location.hash)</script></head><body style="background:#000"></body></html>
HTML
echo "www ready: $(find www -type f | wc -l) files"
