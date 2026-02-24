#!/usr/bin/env bash
# Activi Admin Dashboard – Install (Dependencies + DB)
# Nutzung: ./scripts/install.sh (aus apps/admin-dashboard)

set -e
cd "$(dirname "$0")/.."

echo ">>> npm install"
npm install

echo ">>> Prisma generate"
npm run db:generate

if [ -n "$SKIP_MIGRATE" ]; then
  echo ">>> DB-Migration übersprungen (SKIP_MIGRATE gesetzt)"
else
  echo ">>> DB-Migration"
  npm run db:migrate 2>/dev/null || npm run db:push -- --accept-data-loss 2>/dev/null || true
fi

if [ -z "$SKIP_SEED" ]; then
  echo ">>> DB-Seed (falls vorhanden)"
  npm run db:seed 2>/dev/null || true
fi

echo ">>> Install abgeschlossen. Dev: npm run dev"
