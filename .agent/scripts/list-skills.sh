#!/bin/bash

# Skill-Liste Script
# Zeigt verfügbare Skills aus verschiedenen Quellen

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SOURCES_FILE="$PROJECT_ROOT/.agent/skills-sources.json"
SKILLS_DIR="$PROJECT_ROOT/.agent/skills"

# Farben
BLUE='\033[0;34m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

# Prüfe jq
if ! command -v jq &> /dev/null; then
    echo "jq ist nicht installiert. Installiere mit: brew install jq"
    exit 1
fi

echo "=== Verfügbare Skills ==="
echo ""

# Lokale Skills
if [ -d "$SKILLS_DIR" ]; then
    local_skills=$(find "$SKILLS_DIR" -name "SKILL.md" -type f | wc -l | tr -d ' ')
    echo "📁 Lokale Skills: $local_skills"
    find "$SKILLS_DIR" -name "SKILL.md" -type f | sed "s|$SKILLS_DIR/||;s|/SKILL.md||" | sort | sed 's/^/  - /'
    echo ""
fi

# Skills aus Quellen
echo "=== Skills aus Quellen ==="
echo ""

jq -r '.sources | to_entries[] | select(.value.enabled == true) | "\(.key): \(.value.name)"' "$SOURCES_FILE" | while read -r source_info; do
    source_key=$(echo "$source_info" | cut -d: -f1)
    source_name=$(echo "$source_info" | cut -d: -f2- | xargs)
    
    echo "🔗 $source_name ($source_key)"
    
    list_url=$(jq -r ".sources.\"$source_key\".listUrl" "$SOURCES_FILE")
    
    if [ "$list_url" != "null" ] && [ -n "$list_url" ]; then
        skills=$(curl -s "$list_url" 2>/dev/null | jq -r '.[] | select(.type=="dir") | .name' 2>/dev/null | head -10)
        
        if [ -n "$skills" ]; then
            echo "$skills" | sed 's/^/  - /'
            echo "  ... (weitere verfügbar)"
        else
            echo "  (Konnte nicht geladen werden)"
        fi
    else
        echo "  (Keine Liste-URL verfügbar)"
    fi
    
    echo ""
done

echo ""
echo "=== Installation ==="
echo "Nutze: ./install-skill.sh <skill-name> [source]"
echo "Beispiel: ./install-skill.sh github openclaw-repo"
