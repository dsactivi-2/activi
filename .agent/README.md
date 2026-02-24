# 🤖 Activi Agent Konfiguration

Dieses Verzeichnis enthält die Konfiguration für Claude Code Agenten im Activi-Projekt.

## 📁 Struktur

```
.agent/
├── README.md              # Diese Datei
├── SKILLS_ANWEISUNG.md    # Detaillierte Skills-Anweisung
├── config.example.json    # Beispiel-Konfiguration
├── workflows/             # Projekt-spezifische Workflows
└── skills/                # Projekt-spezifische Skills
    ├── admin-dashboard/
    │   └── SKILL.md
    ├── monitoring/
    │   └── SKILL.md
    └── auth/
        └── SKILL.md
```

## 🚀 Schnellstart

### 1. Konfiguration erstellen

```bash
cp .agent/config.example.json .agent/config.json
```

### 2. Skills-Verzeichnis erstellen

```bash
mkdir -p .agent/skills/{admin-dashboard,monitoring,auth}
```

### 3. Ersten Skill erstellen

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

### 4. Skill verwenden

```bash
# Via CLI
claude-code --skill .agent/skills/admin-dashboard/SKILL.md --task "..."

# Oder automatisch (wenn autoLoad: true)
claude-code --task "..."
```

## 📚 Dokumentation

- **Skills-Anweisung:** Siehe `SKILLS_ANWEISUNG.md`
- **Konfiguration:** Siehe `config.example.json`

## 🔧 Konfiguration

Die Konfiguration steuert:
- **Skills:** Welche Skills geladen werden
- **Workflows:** Welche Workflows verfügbar sind
- **Agenten:** Standard-Skills und Sub-Agent-Verhalten

## 📝 Skills erstellen

Jeder Skill benötigt eine `SKILL.md` Datei mit:
- Beschreibung
- Verwendung
- Anweisungen
- Beispiele

Siehe `SKILLS_ANWEISUNG.md` für Details.
