#!/bin/bash
# بيجمع ملفات tools/lantern لـ lab/lantern/page.js و scene.js (three.js جوّاه، ما في CDN). التشغيل: bash tools/lantern/build.sh
set -e
cd "$(dirname "$0")"; B=${TMPDIR:-/tmp}/lantern-build; mkdir -p "$B"; [ -d "$B/node_modules/three" ] || (cd "$B" && npm init -y >/dev/null && npm i three@0.188.0 esbuild >/dev/null)
O=../../lab/lantern
NODE_PATH="$B/node_modules" "$B/node_modules/.bin/esbuild" scene.js page.js --bundle --minify --target=es2019,safari14 --supported:destructuring=true --format=iife --charset=utf8 --legal-comments=eof --outdir=$O
v(){ md5sum "$1" | cut -c1-8; }
sed -i "s/scene\.js?v=[0-9a-f]*/scene.js?v=$(v $O/scene.js)/" $O/page.js
sed -i "s/\(\"page\.js?v=\)[0-9a-f]*/\1$(v $O/page.js)/" $O/index.html
sed -i "s/\(lantern\/og\.jpg?v=\)[0-9a-f]*/\1$(v $O/og.jpg)/" $O/index.html
