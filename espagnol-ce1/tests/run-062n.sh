#!/usr/bin/env bash
# Full Spanish suite, actual local distribution; no real user data.
set -euo pipefail
cd "$(dirname "$0")/../.."
chrome="${CHROMIUM:-/tmp/chromium}"
out="${RESULT_DIR:-/tmp/mr-esp-062n}"
mkdir -p "$out"
out="$(realpath "$out")"
port="${TEST_PORT:-8774}"
python3 -m http.server "$port" --bind 127.0.0.1 >"$out/http.log" 2>&1 &
sp=$!
trap 'kill "$sp" 2>/dev/null || true' EXIT
for _ in $(seq 1 50); do if curl -fsS "http://127.0.0.1:$port/espagnol-ce1/" >/dev/null;then break;fi;sleep .2;done
test -x "$chrome"
for f in espagnol-ce1/tests/*-data.cjs;do n="$(basename "$f" .cjs)";node "$f" 2>&1 | tee "$out/$n.log";done
for f in espagnol-ce1/tests/*-preview.py espagnol-ce1/tests/*-integration.py espagnol-ce1/tests/check-062n-year.py;do
 n="$(basename "$f" .py)";url="http://127.0.0.1:$port/";[[ "$n" == *preview ]]&&url="${url}espagnol-ce1/"
 timeout 300 python3 "$f" --url "$url" --chromium "$chrome" 2>&1 | tee "$out/$n.log"
done
