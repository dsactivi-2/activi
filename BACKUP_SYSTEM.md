# Backup-System mit Rollback-Funktion

**Erstellt:** 24. Februar 2026  
**Status:** ✅ Aktiv

---

## Übersicht

Automatisches Backup-System das die letzten 10 Backups behält und ältere automatisch löscht.

---

## Features

- ✅ **Automatische Backups** vor wichtigen Operationen
- ✅ **Rollback-Funktion** - Stelle jeden Backup wieder her
- ✅ **Automatische Bereinigung** - Behält nur die letzten 10 Backups
- ✅ **Backup-Metadaten** - Jedes Backup enthält Info-Datei
- ✅ **Sicherheits-Backup** - Vor jedem Rollback wird automatisch ein Backup erstellt

---

## Verwendung

### Backup erstellen

```bash
# Shell-Script
./.agent/scripts/backup.sh create

# TypeScript
tsx .agent/scripts/backup.ts create
```

### Backups auflisten

```bash
./.agent/scripts/backup.sh list
```

**Ausgabe:**
```
[INFO] Verfügbare Backups:
  1. backup-20260224-072456 (2026-02-24T06:24:56Z)
  2. backup-20260224-071230 (2026-02-24T07:12:30Z)
  ...

[INFO] Gesamt: 2 Backup(s)
```

### Rollback durchführen

```bash
./.agent/scripts/backup.sh rollback backup-20260224-072456
```

**Wichtig:** Vor jedem Rollback wird automatisch ein Sicherheits-Backup erstellt!

### Backup-Info anzeigen

```bash
./.agent/scripts/backup.sh info backup-20260224-072456
```

### Alte Backups bereinigen

```bash
./.agent/scripts/backup.sh cleanup
```

---

## Gesicherte Inhalte

Folgende Verzeichnisse/Dateien werden gesichert (komplette Konfiguration):

### Agent-Konfiguration
- `.agent/` - Komplett (Skills, Configs, Workflows, Scripts)

### Admin Dashboard
- `apps/admin-dashboard/src/` - Source-Code
- `apps/admin-dashboard/prisma/` - Datenbank-Schema
- `apps/admin-dashboard/package.json` - Dependencies
- `apps/admin-dashboard/tsconfig.json` - TypeScript-Config
- `apps/admin-dashboard/tailwind.config.js` - Tailwind-Config
- `apps/admin-dashboard/next.config.js` - Next.js-Config
- `apps/admin-dashboard/.env.local` - Environment-Variablen
- `apps/admin-dashboard/.env.example` - Environment-Template

### Root-Konfiguration
- `package.json` - Root Dependencies
- `tsconfig.json` - Root TypeScript-Config
- `tailwind.config.js` - Root Tailwind-Config
- `.gitignore` - Git-Konfiguration
- `.env`, `.env.local`, `.env.example` - Environment-Variablen

### Dokumentation & Architektur
- `docs/` - Komplette Dokumentation
- `GATEWAY_ARCHITECTURE.md` - Gateway-Architektur
- `GATEWAY_PROTOCOL.md` - Gateway-Protokoll

### Scripts & Packages
- `scripts/` - Alle Scripts
- `packages/` - Packages (falls vorhanden)
- `skills/` - Root-Level Skills

---

## Backup-Struktur

```
.backups/
├── backup-20260224-072456/
│   ├── .backup-info.json      # Metadaten
│   ├── skills/                # Gesicherte Skills
│   ├── config.json            # Gesicherte Config
│   └── ...
├── backup-20260224-071230/
│   └── ...
└── README.md
```

### Backup-Info Format

```json
{
  "name": "backup-20260224-072456",
  "timestamp": "2026-02-24T06:24:56Z",
  "project": "activi",
  "items": [
    ".agent/skills",
    ".agent/config.json",
    "apps/admin-dashboard/src"
  ]
}
```

---

## Automatische Integration

### Skill-Installation

Backups werden automatisch erstellt vor:
- Skill-Installation (`install-skill.sh`)
- Skill-Installation via API (`installSkillForAgent`)

### Manuelle Backups

Erstelle Backups manuell vor:
- Großen Code-Änderungen
- Konfigurationsänderungen
- Updates

---

## Rollback-Prozess

1. **Sicherheits-Backup erstellen**
   - Automatisch vor jedem Rollback
   - Falls Rollback Probleme verursacht

2. **Backup wiederherstellen**
   - Alle gesicherten Items werden wiederhergestellt
   - Original-Dateien werden überschrieben

3. **Bestätigung erforderlich**
   - Rollback erfordert explizite Bestätigung (`yes`)
   - Verhindert versehentliche Wiederherstellung

---

## Bereinigung

### Automatisch

- Beim Erstellen neuer Backups
- Behält nur die letzten 10 Backups
- Ältere werden automatisch gelöscht

### Manuell

```bash
./.agent/scripts/backup.sh cleanup
```

---

## Sicherheit

- ✅ Backups enthalten keine Secrets (`.env.local` wird gesichert, aber sollte keine Secrets enthalten)
- ✅ Rollback erfordert Bestätigung
- ✅ Automatisches Sicherheits-Backup vor Rollback
- ✅ Backup-Verzeichnis sollte in `.gitignore` sein

---

## Beispiel-Workflow

```bash
# 1. Backup erstellen
./.agent/scripts/backup.sh create

# 2. Änderungen vornehmen
# ... Code ändern ...

# 3. Falls Probleme: Rollback
./.agent/scripts/backup.sh rollback backup-20260224-072456

# 4. Backups auflisten
./.agent/scripts/backup.sh list
```

---

## Integration in CI/CD

```bash
# Vor Deployment
./.agent/scripts/backup.sh create

# Nach erfolgreichem Deployment
# Backups bleiben erhalten für Rollback

# Bei Problemen: Rollback
./.agent/scripts/backup.sh rollback backup-XXXXXX
```

---

**Letzte Aktualisierung:** 24. Februar 2026
