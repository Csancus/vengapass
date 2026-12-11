#!/bin/bash
# Runs one Playwright suite against a fresh `next start` on :3311 from a clean build snapshot.
# Usage (from repo root):  bash tests/e2e/build.sh && bash tests/e2e/run.sh <suite> [stripe]
# Suites: e2e commerce partner-lifecycle partner comm iban email i18n seo places stripe (stripe needs the 2nd arg) run in
# preview (memory) mode: the Supabase/Resend keys in .env.local are blanked so nothing real is touched.
# Database mode (Supabase TEST project from .env.test): bash tests/e2e/build.sh db && bash tests/e2e/run.sh supabase
# Also: supabase-partner, supabase-commerce, supabase-content, supabase-reviews, and supabase-stripe (fake Stripe keys set automatically).
# Why a snapshot: the on-disk ISR cache survives restarts (an archived offer would 404 in the next suite);
# the per-IP rate limits of the server actions also need a fresh server per suite.
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; SNAP="$ROOT/.next-clean"; OUT="$ROOT/tests/e2e/out"
mkdir -p "$OUT"
kill_port() {
  if command -v taskkill >/dev/null 2>&1; then
    for pid in $(netstat -ano 2>/dev/null | grep ":3311 .*LISTENING" | awk '{print $5}' | sort -u); do taskkill //PID $pid //F >/dev/null 2>&1 || true; done
  else
    (fuser -k 3311/tcp || lsof -ti tcp:3311 | xargs -r kill -9) >/dev/null 2>&1 || true
  fi
}
kill_port
cd "$ROOT"
[ -d "$SNAP" ] || cp -r .next "$SNAP"
rm -rf .next && cp -r "$SNAP" .next
export CRON_SECRET=testcron
# Real env vars win over .env.local in Next.js: blank the live services for the preview-mode suites.
# Database suites use the TEST project (.env.test, or env vars already set by CI), never the live one.
# supabase*: every suite whose name starts with "supabase" (supabase, supabase-partner, ...). E-mails stay in the
# Admin › Emails outbox (no Resend key) and payments are simulated (no Stripe keys) unless the 2nd arg is stripe.
case "$1" in supabase*) DBSUITE=1 ;; *) DBSUITE= ;; esac
if [ -n "$DBSUITE" ] && [ -f .env.test ]; then set -a; . ./.env.test; set +a; fi
if [ -n "$DBSUITE" ]; then export RESEND_API_KEY= STRIPE_SECRET_KEY= STRIPE_WEBHOOK_SECRET= ALLOW_SIMULATED_PAYMENT=1; fi  # test project only: simulated payment
if [ -z "$DBSUITE" ]; then export NEXT_PUBLIC_SUPABASE_URL= NEXT_PUBLIC_SUPABASE_ANON_KEY= SUPABASE_SERVICE_ROLE_KEY= RESEND_API_KEY= STRIPE_SECRET_KEY= STRIPE_WEBHOOK_SECRET=; fi
# supabase-stripe always needs the fake keys (the weekly CI runs every supabase*.mjs without a 2nd argument).
if [ "$2" = stripe ] || [ "$1" = supabase-stripe ]; then export STRIPE_SECRET_KEY=sk_test_invalid STRIPE_WEBHOOK_SECRET=whsec_test123; fi
(npx next start -p 3311 > "$OUT/server.log" 2>&1 &)
for i in $(seq 1 30); do curl -s -o /dev/null localhost:3311 && break; sleep 1; done
node "tests/e2e/$1.mjs" "$OUT" > "$OUT/$1.txt" 2>&1 || true
echo "$1: PASS $(grep -c PASS "$OUT/$1.txt") FAIL $(grep -c FAIL "$OUT/$1.txt")"; grep FAIL "$OUT/$1.txt" | head -5 || true
kill_port
