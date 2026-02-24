#!/usr/bin/env bash
# =============================================================================
# Activi Universal Installer - Bash Version
# =============================================================================
# Downloads and installs skills from GitHub
# Works on macOS and Linux
#
# Usage: 
#   curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github
#   OR
#   bash install-agent-universal.sh github [source]
# =============================================================================

set -euo pipefail

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $*" >&2
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $*" >&2
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $*" >&2
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $*" >&2
}

# Check dependencies
check_dependencies() {
    local missing=()
    
    if ! command -v curl &> /dev/null; then
        missing+=("curl")
    fi
    
    if ! command -v jq &> /dev/null; then
        missing+=("jq")
    fi
    
    if [ ${#missing[@]} -gt 0 ]; then
        log_error "Fehlende Abhängigkeiten: ${missing[*]}"
        log_info "Installiere mit:"
        if [[ "$OSTYPE" == "darwin"* ]]; then
            log_info "  brew install ${missing[*]}"
        else
            log_info "  sudo apt-get install ${missing[*]}  # Debian/Ubuntu"
            log_info "  sudo yum install ${missing[*]}       # RHEL/CentOS"
        fi
        exit 1
    fi
}

# Detect if script is being piped (downloaded) or executed directly
detect_execution_mode() {
    if [ -t 0 ]; then
        # Script is executed directly (has stdin)
        EXECUTION_MODE="direct"
        SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
        PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
    else
        # Script is being piped (downloaded from internet)
        EXECUTION_MODE="piped"
        # Use current directory as project root
        PROJECT_ROOT="$(pwd)"
        SCRIPT_DIR="$PROJECT_ROOT/.agent/scripts"
    fi
}

# Download sources configuration if not present
ensure_sources_config() {
    local sources_file="$PROJECT_ROOT/.agent/skills-sources.json"
    
    if [ ! -f "$sources_file" ]; then
        log_info "Sources-Konfiguration nicht gefunden, erstelle Standard-Konfiguration..."
        mkdir -p "$(dirname "$sources_file")"
        
        cat > "$sources_file" <<'EOF'
{
  "sources": {
    "openclaw-repo": {
      "name": "OpenClaw Repository",
      "type": "github-directory",
      "baseUrl": "https://raw.githubusercontent.com/openclaw/openclaw/main/skills",
      "enabled": true
    }
  },
  "install": {
    "autoBackup": true,
    "overwriteExisting": false
  }
}
EOF
        log_success "Standard-Konfiguration erstellt: $sources_file"
    fi
}

# Main installation function
install_skill() {
    local skill_name="$1"
    local source="${2:-openclaw-repo}"
    
    local skills_dir="$PROJECT_ROOT/.agent/skills"
    local sources_file="$PROJECT_ROOT/.agent/skills-sources.json"
    
    log_info "Installiere Skill: $skill_name"
    log_info "Quelle: $source"
    
    # Ensure directories exist
    mkdir -p "$skills_dir"
    
    # Load source configuration
    if ! jq -e ".sources.\"$source\"" "$sources_file" > /dev/null 2>&1; then
        log_error "Quelle nicht gefunden: $source"
        log_info "Verfügbare Quellen:"
        jq -r '.sources | to_entries[] | "  - \(.key): \(.value.name)"' "$sources_file"
        exit 1
    fi
    
    local source_enabled=$(jq -r ".sources.\"$source\".enabled" "$sources_file")
    if [ "$source_enabled" != "true" ]; then
        log_error "Quelle ist deaktiviert: $source"
        exit 1
    fi
    
    local source_type=$(jq -r ".sources.\"$source\".type" "$sources_file")
    local base_url=$(jq -r ".sources.\"$source\".baseUrl" "$sources_file")
    
    if [ "$source_type" != "github-directory" ]; then
        log_error "Unbekannter Source-Typ: $source_type"
        exit 1
    fi
    
    local skill_url="$base_url/$skill_name/SKILL.md"
    local skill_dir="$skills_dir/$skill_name"
    
    log_info "Lade Skill von: $skill_url"
    
    # Check if skill exists
    local http_code=$(curl -s -o /dev/null -w "%{http_code}" "$skill_url")
    
    if [ "$http_code" != "200" ]; then
        log_error "Skill nicht gefunden (HTTP $http_code)"
        log_error "URL: $skill_url"
        exit 1
    fi
    
    # Backup existing skill
    if [ -d "$skill_dir" ]; then
        local overwrite=$(jq -r '.install.overwriteExisting' "$sources_file")
        if [ "$overwrite" != "true" ]; then
            log_error "Skill existiert bereits: $skill_dir"
            log_info "Lösche manuell oder setze 'install.overwriteExisting: true' in $sources_file"
            exit 1
        fi
        
        local backup_dir="$PROJECT_ROOT/.agent/skills-backup/$(date +%Y%m%d_%H%M%S)"
        mkdir -p "$backup_dir"
        log_info "Erstelle Backup von existierendem Skill..."
        cp -r "$skill_dir" "$backup_dir/"
        rm -rf "$skill_dir"
    fi
    
    # Download skill
    mkdir -p "$skill_dir"
    curl -fsSL "$skill_url" -o "$skill_dir/SKILL.md"
    
    if [ $? -eq 0 ] && [ -f "$skill_dir/SKILL.md" ]; then
        log_success "Skill erfolgreich installiert!"
        log_info "Skill-Pfad: $skill_dir/SKILL.md"
        
        # Verify format
        if grep -q "^---" "$skill_dir/SKILL.md"; then
            log_success "Format validiert: YAML Frontmatter gefunden"
        else
            log_warn "Kein YAML Frontmatter gefunden - könnte trotzdem funktionieren"
        fi
    else
        log_error "Download fehlgeschlagen"
        exit 1
    fi
}

# Show usage
show_usage() {
    cat <<EOF
${BLUE}Activi Universal Installer - Bash Version${NC}

${GREEN}Verwendung:${NC}
  curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s <skill-name> [source]
  
  Oder lokal:
  bash install-agent-universal.sh <skill-name> [source]

${GREEN}Beispiele:${NC}
  # Skill von Standard-Quelle installieren
  curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github
  
  # Skill von spezifischer Quelle installieren
  curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github openclaw-repo
  
  # Lokal ausführen
  bash install-agent-universal.sh github

${GREEN}Verfügbare Quellen:${NC}
  - openclaw-repo: OpenClaw Haupt-Repository

EOF
}

# Main
main() {
    detect_execution_mode
    
    log_info "Activi Universal Installer - Bash Version"
    log_info "Ausführungsmodus: $EXECUTION_MODE"
    log_info "Projekt-Root: $PROJECT_ROOT"
    
    check_dependencies
    ensure_sources_config
    
    local skill_name="${1:-}"
    
    if [ -z "$skill_name" ]; then
        show_usage
        exit 1
    fi
    
    local source="${2:-openclaw-repo}"
    
    install_skill "$skill_name" "$source"
}

# Run main if script is executed directly or piped
if [ "${BASH_SOURCE[0]}" == "${0}" ] || [ ! -t 0 ]; then
    main "$@"
fi
