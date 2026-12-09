#!/bin/bash
# Production build for the Playwright suites. Default: preview (memory) mode, the Supabase keys in .env.local
# are blanked (NEXT_PUBLIC_* are inlined at build time). `db`: build with the real Supabase env from .env.local.
set -e
cd "$(dirname "$0")/../.."
rm -rf .next-clean
if [ "$1" != db ]; then export NEXT_PUBLIC_SUPABASE_URL= NEXT_PUBLIC_SUPABASE_ANON_KEY= SUPABASE_SERVICE_ROLE_KEY=; fi
npm run build
