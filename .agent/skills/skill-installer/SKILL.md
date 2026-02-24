# Skill Installer Skill

## Beschreibung
Spezialisiertes Wissen für die automatische Installation von Skills aus verschiedenen Quellen (OpenClaw Repository, ClawHub, etc.).

## Verwendung
Verwende diesen Skill wenn:
- User möchte einen Skill installieren
- User sagt "installiere den Skill X"
- Skills aus verschiedenen Quellen heruntergeladen werden sollen

## Anweisungen

### Skill-Installation

Wenn der User einen Skill installieren möchte:

1. **Erkenne Skill-Namen aus User-Request:**
   - "Installiere den Skill github"
   - "Lade den Skill notion"
   - "Skill slack installieren"

2. **Nutze das Install-Script:**
   ```bash
   ./.agent/scripts/install-skill.sh <skill-name> [source]
   ```

3. **Standard-Quelle:** `openclaw-repo` (falls nicht angegeben)

4. **Verfügbare Quellen:**
   - `openclaw-repo` - OpenClaw Haupt-Repository
   - `openclaw-skills-archive` - Archivierte Skills
   - `clawhub` - ClawHub Registry
   - `openclawskills-org` - OpenClaw Skills Directory

### Beispiel-Workflow

**User:** "Installiere den Skill github"

**Agent-Aktion:**
```bash
cd /Users/dsselmanovic/activi
./.agent/scripts/install-skill.sh github openclaw-repo
```

**Ergebnis:**
- Skill wird von https://raw.githubusercontent.com/openclaw/openclaw/main/skills/github/SKILL.md heruntergeladen
- Gespeichert in `.agent/skills/github/SKILL.md`
- Beim nächsten Agent-Aufruf automatisch geladen

### Verfügbare Skills auflisten

**User:** "Zeige verfügbare Skills"

**Agent-Aktion:**
```bash
./.agent/scripts/list-skills.sh
```

### Skill suchen

**User:** "Suche Skills für github"

**Agent-Aktion:**
```bash
tsx .agent/scripts/skill-manager.ts search github
```

## Code-Beispiele

### Skill installieren (Shell)

```bash
# Standard-Quelle
./.agent/scripts/install-skill.sh github

# Spezifische Quelle
./.agent/scripts/install-skill.sh notion openclaw-repo
```

### Skill installieren (TypeScript)

```typescript
// Via skill-manager.ts
execSync('tsx .agent/scripts/skill-manager.ts install github', {
  cwd: '/Users/dsselmanovic/activi',
  stdio: 'inherit'
})
```

### Verfügbare Skills prüfen

```bash
# Alle Skills auflisten
./.agent/scripts/list-skills.sh

# Skills aus spezifischer Quelle
tsx .agent/scripts/skill-manager.ts list openclaw-repo
```

## Fehlerbehandlung

**Skill nicht gefunden:**
- Prüfe ob Skill-Name korrekt ist
- Versuche andere Quelle
- Nutze `list-skills.sh` um verfügbare Skills zu sehen

**Download fehlgeschlagen:**
- Prüfe Internet-Verbindung
- Prüfe ob Quelle aktiviert ist in `skills-sources.json`
- Prüfe URL manuell

**Skill existiert bereits:**
- Setze `install.overwriteExisting: true` in `skills-sources.json`
- Oder lösche manuell: `rm -rf .agent/skills/<skill-name>`

## Konfiguration

**Quellen konfigurieren:** `.agent/skills-sources.json`

```json
{
  "sources": {
    "openclaw-repo": {
      "enabled": true,
      "baseUrl": "https://raw.githubusercontent.com/openclaw/openclaw/main/skills"
    }
  },
  "install": {
    "autoBackup": true,
    "overwriteExisting": false
  }
}
```

## Integration mit Agent-System

Nach Installation wird der Skill automatisch geladen wenn:
- Skill in `.agent/skills/<skill-name>/SKILL.md` existiert
- Agent-Mode aktiviert ist
- Skill wird beim nächsten Agent-Aufruf verfügbar sein

## Wichtige Dateien

- **Install-Script:** `.agent/scripts/install-skill.sh`
- **List-Script:** `.agent/scripts/list-skills.sh`
- **TypeScript Manager:** `.agent/scripts/skill-manager.ts`
- **Sources Config:** `.agent/skills-sources.json`
- **Dokumentation:** `.agent/README_SKILL_INSTALL.md`

---

**Letzte Aktualisierung:** 24. Februar 2026
