# Bash-Script Installation - macOS/Linux

## ✅ Funktioniert auf macOS und Linux

### Ein-Zeilen-Befehl (Download & Ausführung)

**macOS/Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github
```

**Mit spezifischer Quelle:**
```bash
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github openclaw-repo
```

### Lokal ausführen (wenn bereits heruntergeladen)

```bash
# Script herunterladen
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh -o install-agent-universal.sh

# Ausführbar machen
chmod +x install-agent-universal.sh

# Ausführen
./install-agent-universal.sh github
```

## Vergleich: Windows vs macOS/Linux

| Plattform | Befehl |
|-----------|--------|
| **Windows PowerShell** | `irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 \| iex; install-agent-universal github` |
| **macOS/Linux Bash** | `curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh \| bash -s github` |

## Voraussetzungen

### macOS
```bash
# Installiere Abhängigkeiten
brew install curl jq
```

### Linux (Debian/Ubuntu)
```bash
sudo apt-get update
sudo apt-get install curl jq
```

### Linux (RHEL/CentOS)
```bash
sudo yum install curl jq
```

## Verfügbare Befehle

### Skill installieren
```bash
# Standard-Quelle
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github

# Spezifische Quelle
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github openclaw-repo
```

### Hilfe anzeigen
```bash
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s
```

## Funktionsweise

1. **Download:** Script wird von GitHub heruntergeladen
2. **Ausführung:** Script wird direkt ausgeführt (pipe zu bash)
3. **Installation:** Skill wird heruntergeladen und installiert
4. **Konfiguration:** Erstellt automatisch `skills-sources.json` falls nicht vorhanden

## Beispiel-Workflow

```bash
# 1. Skill installieren
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github

# 2. Erfolg prüfen
ls -la .agent/skills/github/

# 3. Skill anzeigen
cat .agent/skills/github/SKILL.md
```

## Troubleshooting

### "curl: command not found"
```bash
# macOS
brew install curl

# Linux
sudo apt-get install curl  # Debian/Ubuntu
sudo yum install curl      # RHEL/CentOS
```

### "jq: command not found"
```bash
# macOS
brew install jq

# Linux
sudo apt-get install jq  # Debian/Ubuntu
sudo yum install jq      # RHEL/CentOS
```

### "404 Not Found"
- Prüfe ob Repo existiert: `curl -s https://api.github.com/repos/dsactivi-2/activi | jq '.name'`
- Prüfe ob Script gepusht wurde: `curl -I https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh`

### "Permission denied"
```bash
# Script ausführbar machen
chmod +x install-agent-universal.sh
```

## Sicherheit

- Script wird direkt von GitHub ausgeführt (keine lokale Speicherung)
- Prüft HTTP-Status-Codes vor Installation
- Erstellt automatisch Backups bei Überschreibung
- Validiert YAML Frontmatter Format

## Weitere Scripts

| Script | Beschreibung | URL |
|--------|--------------|-----|
| `install-agent-universal.sh` | Skill-Installer (Bash) | `https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh` |
| `backup.sh` | Backup-Script | Lokal verfügbar |
| `install-skill.sh` | Legacy Skill-Installer | Lokal verfügbar |
