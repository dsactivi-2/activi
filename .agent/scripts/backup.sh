#!/bin/bash

# Backup-System mit Rollback-Funktion
# Behält die letzten 10 Backups, löscht ältere automatisch

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
BACKUP_DIR="$PROJECT_ROOT/.backups"
MAX_BACKUPS=10

# Farben
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Erstelle Backup-Verzeichnis
mkdir -p "$BACKUP_DIR"

# Funktion: Backup erstellen
create_backup() {
    local backup_name="backup-$(date +%Y%m%d-%H%M%S)"
    local backup_path="$BACKUP_DIR/$backup_name"
    
    log_info "Erstelle Backup: $backup_name"
    
    mkdir -p "$backup_path"
    
    # Backup-Inhalte - Komplette Konfiguration
    local backup_items=(
        # Agent-Konfiguration (komplett)
        ".agent"
        # Admin Dashboard (komplett)
        "apps/admin-dashboard/src"
        "apps/admin-dashboard/prisma"
        "apps/admin-dashboard/package.json"
        "apps/admin-dashboard/tsconfig.json"
        "apps/admin-dashboard/tailwind.config.js"
        "apps/admin-dashboard/next.config.js"
        "apps/admin-dashboard/.env.local"
        "apps/admin-dashboard/.env.example"
        # Root-Konfiguration
        "package.json"
        "tsconfig.json"
        "tailwind.config.js"
        ".gitignore"
        ".env"
        ".env.local"
        ".env.example"
        # Dokumentation
        "docs"
        # Gateway-Konfiguration
        "GATEWAY_ARCHITECTURE.md"
        "GATEWAY_PROTOCOL.md"
        # Scripts
        "scripts"
        # Packages (falls vorhanden)
        "packages"
        # Skills (Root-Level)
        "skills"
    )
    
    for item in "${backup_items[@]}"; do
        local source_path="$PROJECT_ROOT/$item"
        if [ -e "$source_path" ]; then
            log_info "  Backup: $item"
            cp -r "$source_path" "$backup_path/" 2>/dev/null || true
        fi
    done
    
    # Erstelle Backup-Metadaten
    cat > "$backup_path/.backup-info.json" <<EOF
{
  "name": "$backup_name",
  "timestamp": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "project": "$(basename $PROJECT_ROOT)",
  "items": $(printf '%s\n' "${backup_items[@]}" | jq -R . | jq -s .)
}
EOF
    
    log_success "Backup erstellt: $backup_path"
    
    # Bereinige alte Backups
    cleanup_old_backups
    
    # Zeige Backup-Liste
    list_backups
    
    echo "$backup_name"
}

# Funktion: Alte Backups bereinigen (behält nur MAX_BACKUPS)
cleanup_old_backups() {
    log_info "Bereinige alte Backups (behält letzten $MAX_BACKUPS)..."
    
    # Sortiere Backups nach Zeit (neueste zuerst) und behalte nur MAX_BACKUPS
    local backups=($(ls -1t "$BACKUP_DIR" | grep "^backup-" | head -$MAX_BACKUPS))
    local all_backups=($(ls -1t "$BACKUP_DIR" | grep "^backup-"))
    
    local deleted=0
    for backup in "${all_backups[@]}"; do
        local keep=false
        for keep_backup in "${backups[@]}"; do
            if [ "$backup" == "$keep_backup" ]; then
                keep=true
                break
            fi
        done
        
        if [ "$keep" == "false" ]; then
            log_info "  Lösche altes Backup: $backup"
            rm -rf "$BACKUP_DIR/$backup"
            deleted=$((deleted + 1))
        fi
    done
    
    if [ $deleted -gt 0 ]; then
        log_success "$deleted alte Backups gelöscht"
    else
        log_info "Keine alten Backups zum Löschen"
    fi
}

# Funktion: Backup-Liste anzeigen
list_backups() {
    log_info "Verfügbare Backups:"
    
    local backups=($(ls -1t "$BACKUP_DIR" | grep "^backup-" 2>/dev/null || true))
    
    if [ ${#backups[@]} -eq 0 ]; then
        log_warn "Keine Backups gefunden"
        return
    fi
    
    local count=1
    for backup in "${backups[@]}"; do
        local backup_path="$BACKUP_DIR/$backup"
        local info_file="$backup_path/.backup-info.json"
        
        if [ -f "$info_file" ]; then
            local timestamp=$(jq -r '.timestamp' "$info_file" 2>/dev/null || echo "unknown")
            echo "  $count. $backup ($timestamp)"
        else
            echo "  $count. $backup"
        fi
        
        count=$((count + 1))
    done
    
    echo ""
    log_info "Gesamt: ${#backups[@]} Backup(s)"
}

# Funktion: Rollback durchführen
rollback() {
    local backup_name="$1"
    
    if [ -z "$backup_name" ]; then
        log_error "Backup-Name erforderlich"
        echo ""
        echo "Verwendung: $0 rollback <backup-name>"
        echo ""
        list_backups
        exit 1
    fi
    
    local backup_path="$BACKUP_DIR/$backup_name"
    
    if [ ! -d "$backup_path" ]; then
        log_error "Backup nicht gefunden: $backup_name"
        list_backups
        exit 1
    fi
    
    log_warn "⚠️  ROLLBACK: Stelle wieder her von: $backup_name"
    read -p "Fortfahren? (yes/no): " confirm
    
    if [ "$confirm" != "yes" ]; then
        log_info "Rollback abgebrochen"
        exit 0
    fi
    
    # Erstelle Sicherheits-Backup vor Rollback
    log_info "Erstelle Sicherheits-Backup vor Rollback..."
    local safety_backup=$(create_backup)
    
    log_info "Stelle wieder her von: $backup_name"
    
    # Stelle alle Items wieder her
    local info_file="$backup_path/.backup-info.json"
    if [ -f "$info_file" ]; then
        local items=$(jq -r '.items[]' "$info_file")
        
        for item in $items; do
            local source="$backup_path/$(basename $item)"
            local target="$PROJECT_ROOT/$item"
            
            if [ -e "$source" ]; then
                log_info "  Wiederherstelle: $item"
                mkdir -p "$(dirname "$target")"
                rm -rf "$target"
                cp -r "$source" "$target"
            fi
        done
    else
        # Fallback: Stelle alles wieder her
        log_warn "Keine Backup-Info gefunden, stelle alles wieder her..."
        for item in "$backup_path"/*; do
            if [ -d "$item" ] || [ -f "$item" ]; then
                local basename_item=$(basename "$item")
                if [ "$basename_item" != ".backup-info.json" ]; then
                    log_info "  Wiederherstelle: $basename_item"
                    cp -r "$item" "$PROJECT_ROOT/"
                fi
            fi
        done
    fi
    
    log_success "Rollback abgeschlossen!"
    log_info "Sicherheits-Backup erstellt: $safety_backup"
}

# Funktion: Backup-Info anzeigen
show_backup_info() {
    local backup_name="$1"
    
    if [ -z "$backup_name" ]; then
        log_error "Backup-Name erforderlich"
        exit 1
    fi
    
    local backup_path="$BACKUP_DIR/$backup_name"
    local info_file="$backup_path/.backup-info.json"
    
    if [ ! -f "$info_file" ]; then
        log_error "Backup-Info nicht gefunden"
        exit 1
    fi
    
    echo ""
    log_info "Backup-Info: $backup_name"
    echo ""
    cat "$info_file" | jq .
    echo ""
    
    # Zeige Größe
    local size=$(du -sh "$backup_path" | cut -f1)
    echo "Größe: $size"
}

# Haupt-Logik
command="${1:-create}"

case "$command" in
    create)
        create_backup
        ;;
    list)
        list_backups
        ;;
    rollback)
        rollback "$2"
        ;;
    info)
        show_backup_info "$2"
        ;;
    cleanup)
        cleanup_old_backups
        ;;
    *)
        echo "Verwendung: $0 [create|list|rollback|info|cleanup] [backup-name]"
        echo ""
        echo "Befehle:"
        echo "  create              - Erstelle neues Backup"
        echo "  list                - Zeige Backup-Liste"
        echo "  rollback <name>     - Stelle Backup wieder her"
        echo "  info <name>         - Zeige Backup-Info"
        echo "  cleanup             - Bereinige alte Backups"
        exit 1
        ;;
esac
