#!/usr/bin/env bash
# Gera ../index.html a partir de app.jsx + template.html
# Requisitos: npm i -D @babel/cli @babel/core @babel/preset-react tailwindcss@3.4.16
set -e
cd "$(dirname "$0")"
npx babel app.jsx -o /tmp/app.js
npx tailwindcss -c tailwind.config.js -i tw.css -o /tmp/app.css --minify
python3 - <<'PY'
t=open('template.html').read()
t=t.replace('/*APP_CSS*/',open('/tmp/app.css').read()).replace('/*APP_JS*/',open('/tmp/app.js').read())
open('../index.html','w').write(t)
PY
echo "index.html gerado"
