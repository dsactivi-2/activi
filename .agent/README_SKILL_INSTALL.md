# Skill-Installation System

## Übersicht

Dieses System ermöglicht es, Skills aus verschiedenen Quellen automatisch herunterzuladen und zu installieren.

## Quellen

Skills können aus folgenden Quellen installiert werden:

1. **OpenClaw Repository** (`openclaw-repo`)
   - Direkt vom Haupt-Repository
   - URL: https://github.com/openclaw/openclaw/tree/main/skills

2. **OpenClaw Skills Archive** (`openclaw-skills-archive`)
   - Archivierte Skills
   - URL: https://github.com/openclaw/skills

3. **ClawHub** (`clawhub`)
   - Offizielles Registry
   - URL: https://clawhub.com

4. **OpenClaw Skills Directory** (`openclawskills-org`)
   - Community Directory
   - URL: https://openclawskills.org

## Installation

### Methode 1: Shell-Script (Einfach)

```bash
# Skill installieren
./.agent/scripts/install-skill.sh <skill-name> [source]

# Beispiel
./.agent/scripts/install-skill.sh github openclaw-repo
./.agent/scripts/install-skill.sh notion
```

### Methode 2: TypeScript Script (Erweitert)

```bash
# Skill installieren
tsx .agent/scripts/skill-manager.ts install <skill-name> [source]

# Skills auflisten
tsx .agent/scripts/skill-manager.ts list [source]

# Skills suchen
tsx .agent/scripts/skill-manager.ts search <query>
```

### Methode 3: Manuell

1. Öffne die Skill-URL in deinem Browser
2. Kopiere den Inhalt von `SKILL.md`
3. Erstelle `.agent/skills/<skill-name>/SKILL.md`
4. Füge den Inhalt ein

## Verwendung mit Agenten

Wenn du zu einem Agenten sagst: **"Installiere den Skill X"**, wird automatisch:

1. Der Skill von der Standard-Quelle (`openclaw-repo`) heruntergeladen
2. In `.agent/skills/<skill-name>/` installiert
3. Beim nächsten Agent-Aufruf automatisch geladen

## Konfiguration

Bearbeite `.agent/skills-sources.json` um:

- Quellen zu aktivieren/deaktivieren
- Neue Quellen hinzuzufügen
- Install-Verhalten zu ändern

## Beispiel-Workflow

```bash
# 1. Verfügbare Skills anzeigen
./.agent/scripts/list-skills.sh

# 2. Skill installieren
./.agent/scripts/install-skill.sh github

# 3. Skill wird automatisch beim nächsten Agent-Aufruf geladen
```

## Backup

Vor jeder Installation wird automatisch ein Backup erstellt (falls aktiviert):
- Backup-Verzeichnis: `.agent/skills-backup/`
- Format: `YYYYMMDD_HHMMSS_<skill-name>`

## Troubleshooting

**Skill nicht gefunden:**
- Prüfe ob der Skill-Name korrekt ist
- Versuche eine andere Quelle
- Nutze `list-skills.sh` um verfügbare Skills zu sehen

**Download fehlgeschlagen:**
- Prüfe Internet-Verbindung
- Prüfe ob die Quelle aktiviert ist
- Prüfe die URL in `skills-sources.json`

**Format-Fehler:**
- Skills sollten `SKILL.md` mit YAML Frontmatter haben
- Prüfe die Datei manuell

## Integration mit Agent-System

Skills werden automatisch geladen wenn:
- Sie in `.agent/skills/` vorhanden sind
- Die `SKILL.md` Datei existiert
- Der Agent-Mode aktiviert ist

Siehe auch: `.agent/SKILLS_ANWEISUNG.md`
