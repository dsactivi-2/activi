#!/bin/bash

# Automatisches Backup vor wichtigen Operationen
# Wird automatisch aufgerufen vor:
# - Skill-Installation
# - Konfigurationsänderungen
# - Großen Updates

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKUP_SCRIPT="$SCRIPT_DIR/backup.sh"

# Erstelle Backup im Hintergrund (non-blocking)
"$BACKUP_SCRIPT" create > /dev/null 2>&1 &

echo "Backup wird im Hintergrund erstellt..."
