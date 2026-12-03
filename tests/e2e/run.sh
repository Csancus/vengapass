#!/bin/bash
# Runs one Playwright suite against a fresh `next start` on :3311 from a clean build snapshot.
# Usage (from repo root, after `npm run build`):  bash tests/e2e/run.sh <suite> [stripe]
# Suites: e2e commerce partner-lifecycle partner comm iban email stripe (stripe needs the 2nd arg).
# Why a snapshot: the on-disk ISR cache survives restarts (an archived offer would 404 in the next suite);
# the per-IP rate limits of the server actions also need a fresh server per suite.
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; SNAP="$ROOT/.next-clean"; OUT="$ROOT/tests/e2e/out"
mkdir -p "$OUT"
kill_port() { for pid in $(netstat -ano 2>/dev/null | grep ":3311 .*LISTENING" | awk '{print $5}' | sort -u); do taskkill //PID $pid //F >/dev/null 2>&1 || kill $pid; done; }
kill_port
cd "$ROOT"
[ -d "$SNAP" ] || cp -r .next "$SNAP"
rm -rf .next && cp -r "$SNAP" .next
export CRON_SECRET=testcron
if [ "$2" = stripe ]; then export STRIPE_SECRET_KEY=sk_test_invalid STRIPE_WEBHOOK_SECRET=whsec_test123; fi
(npx next start -p 3311 > "$OUT/server.log" 2>&1 &)
for i in $(seq 1 30); do curl -s -o /dev/null localhost:3311 && break; sleep 1; done
node "tests/e2e/$1.mjs" "$OUT" > "$OUT/$1.txt" 2>&1 || true
echo "$1: PASS $(grep -c PASS "$OUT/$1.txt") FAIL $(grep -c FAIL "$OUT/$1.txt")"; grep FAIL "$OUT/$1.txt" | head -5 || true
kill_port
