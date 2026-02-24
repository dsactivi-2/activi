#!/usr/bin/env bash
# Activi Admin Dashboard – Update (Pull + Install + DB + Build)
# Nutzung: ./scripts/update.sh (aus apps/admin-dashboard oder Repo-Root)

set -e
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
# Script liegt in apps/admin-dashboard/scripts/ → ein Verzeichnis hoch
APP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$APP_DIR"

echo ">>> git pull (falls im Git-Repo)"
git pull 2>/dev/null || true

echo ">>> npm install"
npm install

echo ">>> Prisma generate"
npm run db:generate

echo ">>> DB-Migration (deploy für Prod)"
if [ "$NODE_ENV" = "production" ]; then
  npm run db:migrate:deploy 2>/dev/null || true
else
  npm run db:migrate 2>/dev/null || npm run db:push -- --accept-data-loss 2>/dev/null || true
fi

echo ">>> Build"
npm run build

echo ">>> Update abgeschlossen. Start: npm run start (oder npm run dev)"
