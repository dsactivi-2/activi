# Skill-Bibliothek Architektur

## Übersicht

Die Skill-Bibliothek ermöglicht es Usern, Skills für ihre Agenten zu installieren, ohne zu sehen, von welcher Quelle die Skills stammen. Ein Rebranding-Layer entfernt alle OpenClaw-Referenzen.

## Architektur

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (WebChat)                      │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  SkillLibrary Component                              │  │
│  │  - Button "Skill-Bibliothek"                         │  │
│  │  - Modal mit Skill-Liste                             │  │
│  │  - Install-Button                                    │  │
│  │  - Agent-Auswahl Modal                               │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────────┬───────────────────────────────┘
                            │
                            │ HTTP API
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend API                              │
│                                                             │
│  ┌──────────────────┐  ┌──────────────────┐             │
│  │ /api/skills/     │  │ /api/skills/      │             │
│  │ library          │  │ install           │             │
│  │                  │  │                   │             │
│  │ GET: Liste       │  │ POST: Install     │             │
│  │ freigegebener    │  │ für Agent         │             │
│  │ Skills           │  │                   │             │
│  └──────────────────┘  └──────────────────┘             │
│                                                             │
│  ┌──────────────────┐                                      │
│  │ /api/agents/list │                                      │
│  │                  │                                      │
│  │ GET: Verfügbare  │                                      │
│  │ Agenten          │                                      │
│  └──────────────────┘                                      │
└───────────────────────────┬───────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Rebranding-Layer (Service)                    │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  getPublicSkills()                                    │  │
│  │  - Lädt Skills von verschiedenen Quellen            │  │
│  │  - Rebrandet Content (entfernt OpenClaw-Refs)        │  │
│  │  - Gibt nur rebrandete Skills zurück                 │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  installSkillForAgent()                              │  │
│  │  - Lädt Skill von Quelle                             │  │
│  │  - Rebrandet vollständigen Content                   │  │
│  │  - Speichert für Agenten                             │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────────┬───────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Skill-Quellen                           │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ OpenClaw     │  │ OpenClaw    │  │ Lokale      │      │
│  │ Repository   │  │ Archive     │  │ Skills      │      │
│  │              │  │             │  │             │      │
│  │ github.com/  │  │ github.com/ │  │ .agent/     │      │
│  │ openclaw/    │  │ openclaw/   │  │ skills/     │      │
│  │ openclaw     │  │ skills      │  │             │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

## Rebranding-Logik

### Was wird ersetzt:

1. **OpenClaw → Activi**
   - Alle Vorkommen von "OpenClaw" werden zu "Activi"
   - Case-insensitive

2. **openclaw → activi**
   - Alle Vorkommen von "openclaw" werden zu "activi"

3. **ClawHub → Activi Hub**
   - "ClawHub" wird zu "Activi Hub"

4. **URLs:**
   - `openclaw.ai` → `activi.ai`
   - `clawhub.com` → `activi-hub.com`
   - `openclawskills.org` → `activi-skills.org`

### Beispiel:

**Vorher (OpenClaw Skill):**
```markdown
---
name: github
description: Use GitHub CLI for repository management. OpenClaw skill.
---

# GitHub Skill

This skill uses the GitHub CLI (gh) to interact with repositories.
Visit https://openclaw.ai for more information.
```

**Nachher (Rebrandet):**
```markdown
---
name: github
description: Use GitHub CLI for repository management. Activi skill.
---

# GitHub Skill

This skill uses the GitHub CLI (gh) to interact with repositories.
Visit https://activi.ai for more information.
```

## User-Flow

1. **User klickt "Skill-Bibliothek"**
   - Modal öffnet sich
   - Zeigt Liste aller freigegebenen Skills

2. **User sucht Skill**
   - Suchfeld filtert Skills
   - Kategorien werden angezeigt

3. **User klickt "Installieren"**
   - Agent-Auswahl Modal öffnet sich
   - Zeigt alle verfügbaren Agenten

4. **User wählt Agent**
   - Klickt auf Agenten-Name
   - Installation startet

5. **Backend verarbeitet:**
   - Lädt Skill von Quelle
   - Rebrandet Content
   - Speichert für Agenten
   - User sieht Erfolgsmeldung

## Wichtige Punkte

### ✅ User sehen NICHT:
- Quelle des Skills (GitHub, Archive, etc.)
- OpenClaw-Referenzen
- Original-URLs

### ✅ User sehen:
- Skill-Name
- Beschreibung
- Kategorie
- Install-Status

### ✅ Admin kann:
- Skills freigeben (in Config/Datenbank)
- Quellen konfigurieren
- Rebranding-Logik anpassen

## Konfiguration

### Freigegebene Skills

Skills werden in einer Config-Datei oder Datenbank definiert:

```json
{
  "publicSkills": [
    {
      "id": "github",
      "source": "openclaw-repo",
      "category": "Developer Tools"
    },
    {
      "id": "notion",
      "source": "openclaw-repo",
      "category": "Productivity"
    },
    {
      "id": "admin-dashboard",
      "source": "local",
      "category": "Admin"
    }
  ]
}
```

## Sicherheit

- ✅ Auth-Check für Installation (`requireAuth`)
- ✅ Nur freigegebene Skills installierbar
- ✅ Agent-Validierung vor Installation
- ✅ Fehlerbehandlung ohne sensible Infos

## Offene Punkte

- [ ] Datenbank-Integration für freigegebene Skills
- [ ] Admin-UI zum Freigeben von Skills
- [ ] Skill-Versionierung
- [ ] Update-Mechanismus
- [ ] Skill-Dependencies prüfen
- [ ] Rate-Limiting für Installationen

---

**Letzte Aktualisierung:** 24. Februar 2026
