#!/bin/bash

# Skill Installer Script
# Verwendung: ./install-skill.sh <skill-name> [source]
# Erstellt automatisch Backup vor Installation

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SKILLS_DIR="$PROJECT_ROOT/.agent/skills"
SOURCES_FILE="$PROJECT_ROOT/.agent/skills-sources.json"

# Farben für Output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Funktionen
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

# Prüfe ob jq installiert ist
if ! command -v jq &> /dev/null; then
    log_error "jq ist nicht installiert. Installiere mit: brew install jq"
    exit 1
fi

# Prüfe ob curl installiert ist
if ! command -v curl &> /dev/null; then
    log_error "curl ist nicht installiert"
    exit 1
fi

# Lade Sources-Konfiguration
if [ ! -f "$SOURCES_FILE" ]; then
    log_error "Sources-Datei nicht gefunden: $SOURCES_FILE"
    exit 1
fi

# Parse Arguments
SKILL_NAME="$1"
SOURCE="${2:-openclaw-repo}"

if [ -z "$SKILL_NAME" ]; then
    log_error "Usage: $0 <skill-name> [source]"
    echo ""
    echo "Verfügbare Quellen:"
    jq -r '.sources | to_entries[] | "  - \(.key): \(.value.name)"' "$SOURCES_FILE"
    exit 1
fi

# Erstelle Skills-Verzeichnis falls nicht vorhanden
mkdir -p "$SKILLS_DIR"

# Funktion: Backup erstellen
backup_existing() {
    local skill_path="$SKILLS_DIR/$SKILL_NAME"
    if [ -d "$skill_path" ]; then
        local backup_dir="$PROJECT_ROOT/.agent/skills-backup/$(date +%Y%m%d_%H%M%S)"
        mkdir -p "$backup_dir"
        log_info "Erstelle Backup von existierendem Skill..."
        cp -r "$skill_path" "$backup_dir/"
        log_success "Backup erstellt: $backup_dir/$SKILL_NAME"
    fi
}

# Funktion: Skill von GitHub Directory herunterladen
download_from_github_directory() {
    local source_key="$1"
    local base_url=$(jq -r ".sources.\"$source_key\".baseUrl" "$SOURCES_FILE")
    local skill_url="$base_url/$SKILL_NAME/SKILL.md"
    
    log_info "Lade Skill von: $skill_url"
    
    # Prüfe ob Skill existiert
    local http_code=$(curl -s -o /dev/null -w "%{http_code}" "$skill_url")
    
    if [ "$http_code" != "200" ]; then
        log_error "Skill nicht gefunden (HTTP $http_code)"
        return 1
    fi
    
    # Erstelle Skill-Verzeichnis
    local skill_dir="$SKILLS_DIR/$SKILL_NAME"
    mkdir -p "$skill_dir"
    
    # Lade SKILL.md
    curl -s "$skill_url" -o "$skill_dir/SKILL.md"
    
    if [ $? -eq 0 ] && [ -f "$skill_dir/SKILL.md" ]; then
        log_success "Skill heruntergeladen: $skill_dir/SKILL.md"
        
        # Prüfe Format (sollte YAML Frontmatter haben)
        if grep -q "^---" "$skill_dir/SKILL.md"; then
            log_success "Format validiert: YAML Frontmatter gefunden"
        else
            log_warn "Kein YAML Frontmatter gefunden - könnte trotzdem funktionieren"
        fi
        
        return 0
    else
        log_error "Download fehlgeschlagen"
        return 1
    fi
}

# Funktion: Skill von ClawHub herunterladen
download_from_clawhub() {
    log_warn "ClawHub Download noch nicht implementiert"
    log_info "Nutze stattdessen: clawhub install $SKILL_NAME"
    return 1
}

# Funktion: Skill-Liste von Quelle abrufen
list_skills_from_source() {
    local source_key="$1"
    local list_url=$(jq -r ".sources.\"$source_key\".listUrl" "$SOURCES_FILE")
    
    if [ "$list_url" != "null" ] && [ -n "$list_url" ]; then
        log_info "Suche Skill in Quelle: $source_key"
        local skills=$(curl -s "$list_url" | jq -r '.[] | select(.type=="dir") | .name' 2>/dev/null)
        
        if echo "$skills" | grep -q "^${SKILL_NAME}$"; then
            return 0
        fi
    fi
    
    return 1
}

# Automatisches Projekt-Backup vor Installation
BACKUP_SCRIPT="$SCRIPT_DIR/backup.sh"
if [ -f "$BACKUP_SCRIPT" ]; then
    log_info "Erstelle Projekt-Backup vor Skill-Installation..."
    "$BACKUP_SCRIPT" create > /dev/null 2>&1 || log_warn "Backup fehlgeschlagen, fahre trotzdem fort..."
fi

# Haupt-Logik
log_info "Installiere Skill: $SKILL_NAME"
log_info "Quelle: $SOURCE"

# Prüfe ob Skill bereits existiert
if [ -d "$SKILLS_DIR/$SKILL_NAME" ]; then
    overwrite=$(jq -r '.install.overwriteExisting' "$SOURCES_FILE")
    if [ "$overwrite" = "true" ]; then
        backup_existing
        rm -rf "$SKILLS_DIR/$SKILL_NAME"
    else
        log_error "Skill existiert bereits: $SKILLS_DIR/$SKILL_NAME"
        log_info "Lösche manuell oder setze 'install.overwriteExisting: true'"
        exit 1
    fi
fi

# Prüfe ob Quelle existiert
if ! jq -e ".sources.\"$SOURCE\"" "$SOURCES_FILE" > /dev/null; then
    log_error "Quelle nicht gefunden: $SOURCE"
    exit 1
fi

# Prüfe ob Quelle aktiviert ist
if [ "$(jq -r ".sources.\"$SOURCE\".enabled" "$SOURCES_FILE")" != "true" ]; then
    log_error "Quelle ist deaktiviert: $SOURCE"
    exit 1
fi

# Backup erstellen falls aktiviert
if [ "$(jq -r '.install.autoBackup' "$SOURCES_FILE")" = "true" ]; then
    backup_existing
fi

# Lade Skill basierend auf Quelle
source_type=$(jq -r ".sources.\"$SOURCE\".type" "$SOURCES_FILE")

case "$source_type" in
    "github-directory")
        if download_from_github_directory "$SOURCE"; then
            log_success "Skill erfolgreich installiert!"
            echo ""
            log_info "Skill-Pfad: $SKILLS_DIR/$SKILL_NAME/SKILL.md"
            exit 0
        else
            log_error "Installation fehlgeschlagen"
            exit 1
        fi
        ;;
    "clawhub")
        download_from_clawhub
        exit 1
        ;;
    *)
        log_error "Unbekannter Source-Typ: $source_type"
        exit 1
        ;;
esac
