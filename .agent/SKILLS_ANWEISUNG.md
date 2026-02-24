# 📚 Skills-Anweisung für Claude Code CLI

**Datum:** 24. Februar 2026  
**Zweck:** Anweisung für Claude Code CLI zur Skills-Übergabe an Agenten

---

## 📁 Skills-Struktur

### Verzeichnisse

```
activi/
├── skills/                    # Projekt-übergreifende Skills (global)
│   └── [skill-name]/
│       └── SKILL.md
│
└── .agent/
    ├── workflows/            # Projekt-spezifische Workflows
    └── skills/              # Projekt-spezifische Skills (nur für activi)
        └── [skill-name]/
            └── SKILL.md
```

### Skill-Datei-Format

Jeder Skill muss eine `SKILL.md` Datei enthalten:

```markdown
# Skill-Name

## Beschreibung
Kurze Beschreibung was der Skill macht.

## Verwendung
Wann sollte dieser Skill verwendet werden?

## Anweisungen
Detaillierte Anweisungen für den Agenten.

## Beispiele
Beispiel-Verwendung.
```

---

## 🔄 Skills an Agenten übertragen

### Methode 1: Automatische Übergabe (Empfohlen)

**Claude Code CLI erkennt automatisch Skills in:**
1. `~/.cursor/skills/` (Global)
2. `~/.agents/skills/` (Global)
3. `./skills/` (Projekt-Root)
4. `./.agent/skills/` (Projekt-spezifisch)

**Aktivierung:**
```bash
# Skills werden automatisch geladen wenn:
# 1. Skill-Ordner existiert
# 2. SKILL.md Dateien vorhanden sind
# 3. Agent-Mode aktiviert ist
```

---

### Methode 2: Explizite Übergabe via CLI

**Syntax:**
```bash
claude-code --skill ./skills/admin-dashboard/SKILL.md --task "Erstelle Dashboard"
```

**Mit mehreren Skills:**
```bash
claude-code \
  --skill ./skills/admin-dashboard/SKILL.md \
  --skill ./.agent/skills/monitoring/SKILL.md \
  --task "Implementiere Monitoring"
```

---

### Methode 3: Via Konfigurationsdatei

**Erstelle `.agent/config.json`:**
```json
{
  "skills": {
    "global": [
      "./skills/admin-dashboard/SKILL.md",
      "./skills/auth/SKILL.md"
    ],
    "project": [
      "./.agent/skills/monitoring/SKILL.md",
      "./.agent/skills/activi-patterns/SKILL.md"
    ]
  },
  "autoLoad": true
}
```

**Verwendung:**
```bash
claude-code --config .agent/config.json --task "Implementiere Feature"
```

---

## 📋 Skill-Übergabe an Sub-Agenten

### Automatische Weitergabe

Wenn ein Haupt-Agent Sub-Agenten startet, werden Skills automatisch weitergegeben:

```typescript
// Haupt-Agent startet Sub-Agent
mcp_task({
  subagent_type: "explore",
  prompt: "Analysiere Dashboard-Struktur",
  // Skills werden automatisch aus .agent/skills/ geladen
})
```

### Explizite Weitergabe

```typescript
mcp_task({
  subagent_type: "explore",
  prompt: "Analysiere Dashboard-Struktur",
  attachments: [
    "./.agent/skills/admin-dashboard/SKILL.md",
    "./skills/monitoring/SKILL.md"
  ]
})
```

---

## 🎯 Skills-Priorität

Skills werden in folgender Reihenfolge geladen:

1. **Projekt-spezifisch** (`.agent/skills/`) - Höchste Priorität
2. **Projekt-Root** (`./skills/`)
3. **Global** (`~/.agents/skills/` oder `~/.cursor/skills/`)

**Bei Konflikten:** Projekt-spezifische Skills überschreiben globale Skills.

---

## 📝 Beispiel: Skill erstellen und verwenden

### Schritt 1: Skill erstellen

```bash
# Erstelle Skill-Verzeichnis
mkdir -p .agent/skills/admin-dashboard

# Erstelle SKILL.md
cat > .agent/skills/admin-dashboard/SKILL.md << 'EOF'
# Admin Dashboard Skill

## Beschreibung
Spezialisiertes Wissen für das Activi Admin Dashboard.

## Verwendung
Verwende diesen Skill wenn:
- Admin-Dashboard-Features implementiert werden
- Dashboard-Patterns benötigt werden
- Best Practices für Dashboard-Komponenten gesucht werden

## Anweisungen
- Verwende Tailwind CSS für Styling
- Implementiere Dark Mode Support
- Verwende Recharts für Charts
- Folgende Struktur: StatusOverview, MetricsGrid, SystemStatus, ActivityLog

## Beispiele
- "Erstelle Status-Card mit CPU-Metrik"
- "Implementiere Chart für Metriken-Verlauf"
EOF
```

### Schritt 2: Skill verwenden

**Via CLI:**
```bash
claude-code --skill .agent/skills/admin-dashboard/SKILL.md --task "Erstelle neue Status-Card"
```

**Via Code (Agent-Mode):**
```typescript
// Agent lädt automatisch Skills aus .agent/skills/
// Skill wird automatisch verwendet wenn relevant
```

---

## 🔍 Skill-Discovery

### Verfügbare Skills auflisten

```bash
# Alle Skills finden
find . -name "SKILL.md" -type f | grep -v node_modules

# Projekt-spezifische Skills
find .agent/skills -name "SKILL.md" -type f

# Globale Skills
find skills -name "SKILL.md" -type f
```

### Skill-Info anzeigen

```bash
# Skill-Inhalt anzeigen
cat .agent/skills/admin-dashboard/SKILL.md

# Skill-Struktur prüfen
ls -la .agent/skills/*/
```

---

## ⚙️ Konfiguration

### Environment-Variablen

```bash
# Skills-Verzeichnis setzen
export CLAUDE_SKILLS_DIR="./.agent/skills"

# Auto-Load aktivieren
export CLAUDE_AUTO_LOAD_SKILLS=true

# Skill-Cache deaktivieren
export CLAUDE_SKILL_CACHE=false
```

### CLI-Flags

```bash
# Skills-Verzeichnis angeben
claude-code --skills-dir ./.agent/skills --task "..."

# Auto-Load deaktivieren
claude-code --no-auto-load-skills --task "..."

# Spezifische Skills laden
claude-code --skill skill1.md --skill skill2.md --task "..."
```

---

## 🚀 Best Practices

### 1. Skill-Struktur

```
.agent/skills/
├── admin-dashboard/
│   └── SKILL.md
├── monitoring/
│   └── SKILL.md
└── auth/
    └── SKILL.md
```

### 2. Skill-Namen

- ✅ Klar und beschreibend: `admin-dashboard`, `monitoring`, `auth`
- ❌ Vage: `skill1`, `test`, `misc`

### 3. Skill-Inhalt

- ✅ Spezifisch für ein Thema
- ✅ Klare Anweisungen
- ✅ Beispiele enthalten
- ❌ Zu allgemein
- ❌ Zu lang (max. 500 Zeilen)

### 4. Skill-Organisation

- **Projekt-spezifisch:** `.agent/skills/` für activi-spezifische Patterns
- **Global:** `./skills/` für wiederverwendbare Skills
- **Ein Skill pro Thema:** Nicht alles in eine Datei

---

## 📊 Skill-Verwendung im Agent-Mode

### Automatische Skill-Erkennung

Wenn ein Agent eine Aufgabe erhält, werden relevante Skills automatisch geladen:

```typescript
// Agent erhält Task
task: "Erstelle Admin-Dashboard Status-Card"

// Agent sucht relevante Skills
// 1. Prüft .agent/skills/admin-dashboard/SKILL.md
// 2. Prüft skills/admin-dashboard/SKILL.md
// 3. Lädt gefundene Skills

// Agent verwendet Skill-Anweisungen
// Implementiert Status-Card gemäß Skill-Anweisungen
```

### Skill-Referenzierung

Agenten können Skills explizit referenzieren:

```markdown
Verwende den Skill aus `.agent/skills/admin-dashboard/SKILL.md` 
um die Status-Card zu erstellen.
```

---

## 🔧 Troubleshooting

### Problem: Skills werden nicht geladen

**Lösung 1:** Prüfe ob Skill-Verzeichnis existiert
```bash
ls -la .agent/skills/
```

**Lösung 2:** Prüfe ob SKILL.md vorhanden ist
```bash
find .agent/skills -name "SKILL.md"
```

**Lösung 3:** Prüfe Berechtigungen
```bash
chmod -R 755 .agent/skills/
```

### Problem: Falsche Skills werden geladen

**Lösung:** Prüfe Priorität (Projekt > Global)
```bash
# Projekt-spezifische Skills haben Vorrang
# Entferne oder benenne um wenn Konflikt
```

### Problem: Skills werden nicht an Sub-Agenten weitergegeben

**Lösung:** Explizit in attachments angeben
```typescript
mcp_task({
  attachments: [".agent/skills/admin-dashboard/SKILL.md"]
})
```

---

## 📚 Beispiel-Konfiguration

### Vollständige `.agent/config.json`

```json
{
  "version": "1.0.0",
  "skills": {
    "autoLoad": true,
    "directories": [
      "./.agent/skills",
      "./skills",
      "~/.agents/skills"
    ],
    "project": [
      "./.agent/skills/admin-dashboard/SKILL.md",
      "./.agent/skills/monitoring/SKILL.md"
    ],
    "global": [
      "./skills/auth/SKILL.md"
    ]
  },
  "workflows": {
    "directory": "./.agent/workflows"
  }
}
```

---

## ✅ Checkliste

- [ ] Skill-Verzeichnis erstellt (`.agent/skills/`)
- [ ] SKILL.md Dateien erstellt
- [ ] Skill-Inhalt strukturiert und klar
- [ ] Konfiguration erstellt (optional)
- [ ] Skills getestet mit CLI
- [ ] Skills funktionieren mit Agent-Mode
- [ ] Dokumentation aktualisiert

---

## 📖 Weitere Ressourcen

- [Claude Code Skills Dokumentation](https://docs.cursor.sh/skills)
- [Agent-Mode Dokumentation](https://docs.cursor.sh/agents)
- [CLI Referenz](https://docs.cursor.sh/cli)

---

**Letzte Aktualisierung:** 24. Februar 2026
