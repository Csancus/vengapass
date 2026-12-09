#!/bin/bash
# Production build for the Playwright suites. Default: preview (memory) mode, the Supabase keys in .env.local
# are blanked (NEXT_PUBLIC_* are inlined at build time). `db`: build against the Supabase TEST project.
set -e
cd "$(dirname "$0")/../.."
rm -rf .next-clean
# db: the Supabase TEST project (.env.test or CI env), never the live project in .env.local.
if [ "$1" = db ] && [ -f .env.test ]; then set -a; . ./.env.test; set +a; fi
if [ "$1" != db ]; then export NEXT_PUBLIC_SUPABASE_URL= NEXT_PUBLIC_SUPABASE_ANON_KEY= SUPABASE_SERVICE_ROLE_KEY=; fi
npm run build
