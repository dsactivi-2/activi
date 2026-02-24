# 🚀 Quick Start: Skills für Claude Code CLI

## In 3 Schritten

### 1. Skills-Verzeichnis erstellen
```bash
mkdir -p .agent/skills/admin-dashboard
```

### 2. Skill erstellen
```bash
cat > .agent/skills/admin-dashboard/SKILL.md << 'EOF'
# Admin Dashboard Skill

## Beschreibung
Spezialisiertes Wissen für das Activi Admin Dashboard.

## Verwendung
Verwende diesen Skill wenn Admin-Dashboard-Features implementiert werden.

## Anweisungen
- Verwende Tailwind CSS für Styling
- Implementiere Dark Mode Support
- Verwende Recharts für Charts
EOF
```

### 3. Skill verwenden

**Via CLI:**
```bash
claude-code --skill .agent/skills/admin-dashboard/SKILL.md --task "Erstelle Status-Card"
```

**Automatisch (wenn config.json vorhanden):**
```bash
claude-code --task "Erstelle Status-Card"
# Skill wird automatisch geladen
```

## 📁 Wo liegen Skills?

```
activi/
├── skills/                    # Global (für alle Projekte)
│   └── [skill-name]/SKILL.md
│
└── .agent/
    └── skills/                # Projekt-spezifisch (nur activi)
        └── [skill-name]/SKILL.md
```

## 🔄 Wie werden Skills übertragen?

### Automatisch
- Skills werden automatisch geladen wenn:
  - Skill-Verzeichnis existiert
  - SKILL.md Dateien vorhanden sind
  - Agent-Mode aktiviert ist

### Explizit
```bash
claude-code --skill .agent/skills/admin-dashboard/SKILL.md --task "..."
```

### Via Config
```json
{
  "skills": {
    "autoLoad": true,
    "project": [
      "./.agent/skills/admin-dashboard/SKILL.md"
    ]
  }
}
```

## 📚 Weitere Infos

- **Detaillierte Anweisung:** Siehe `SKILLS_ANWEISUNG.md`
- **Konfiguration:** Siehe `config.example.json`
- **Beispiel-Skill:** Siehe `.agent/skills/admin-dashboard/SKILL.md`
