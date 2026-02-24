---
name: Backup-System
description: Automatisches Backup-System mit Rollback-Funktion. Behält die letzten 10 Backups und ermöglicht Wiederherstellung.
version: 1.0.0
author: Activi
category: infrastructure
tags:
  - backup
  - rollback
  - recovery
  - infrastructure
---

# Backup-System Skill

## Übersicht

Dieser Skill ermöglicht es Agenten, automatische Backups zu erstellen, zu verwalten und Rollbacks durchzuführen. Das System behält automatisch die letzten 10 Backups und löscht ältere.

## Verfügbare Befehle

### Backup erstellen

Erstellt ein neues Backup des Projekts.

**Verwendung:**
```
Erstelle ein Backup
Backup erstellen
Neues Backup anlegen
```

**Beispiel:**
```
User: Erstelle ein Backup vor der Skill-Installation
Agent: [Führt backup.sh create aus]
```

**Ausgabe:**
- Backup-Name (z.B. `backup-20260224-072456`)
- Liste der gesicherten Items
- Anzahl der vorhandenen Backups

### Backups auflisten

Zeigt alle verfügbaren Backups an.

**Verwendung:**
```
Zeige alle Backups
Liste Backups auf
Welche Backups gibt es?
```

**Beispiel:**
```
User: Zeige mir alle verfügbaren Backups
Agent: [Führt backup.sh list aus]
```

**Ausgabe:**
- Nummerierte Liste aller Backups
- Timestamp jedes Backups
- Gesamtanzahl

### Rollback durchführen

Stellt ein Backup wieder her.

**Verwendung:**
```
Stelle Backup X wieder her
Rollback zu backup-20260224-072456
Wiederherstelle Backup vom 24.02.2026
```

**Beispiel:**
```
User: Stelle das Backup von heute Morgen wieder her
Agent: [Führt backup.sh rollback backup-20260224-072456 aus]
```

**Wichtig:**
- Erfordert explizite Bestätigung (`yes`)
- Erstellt automatisch ein Sicherheits-Backup vor Rollback
- Überschreibt aktuelle Dateien

### Backup-Info anzeigen

Zeigt Details zu einem spezifischen Backup.

**Verwendung:**
```
Zeige Info zu Backup X
Details von backup-20260224-072456
Was ist in Backup X enthalten?
```

**Beispiel:**
```
User: Zeige mir Details zum letzten Backup
Agent: [Führt backup.sh info backup-20260224-072456 aus]
```

**Ausgabe:**
- Backup-Metadaten (Name, Timestamp, Items)
- Größe des Backups

### Alte Backups bereinigen

Löscht Backups über dem Limit (10).

**Verwendung:**
```
Bereinige alte Backups
Lösche alte Backups
Cleanup Backups
```

**Hinweis:** Wird automatisch beim Erstellen neuer Backups ausgeführt.

## Gesicherte Inhalte

Folgende Verzeichnisse/Dateien werden automatisch gesichert (komplette Konfiguration):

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

### Root-Konfiguration
- `package.json` - Root Dependencies
- `tsconfig.json` - Root TypeScript-Config
- `.gitignore` - Git-Konfiguration
- `.env*` - Environment-Variablen

### Dokumentation & Architektur
- `docs/` - Komplette Dokumentation
- `GATEWAY_ARCHITECTURE.md` - Gateway-Architektur
- `GATEWAY_PROTOCOL.md` - Gateway-Protokoll

### Scripts & Packages
- `scripts/` - Alle Scripts
- `packages/` - Packages (falls vorhanden)
- `skills/` - Root-Level Skills

## Automatische Integration

Das Backup-System wird automatisch aufgerufen vor:

- Skill-Installation (`install-skill.sh`)
- Skill-Installation via API (`installSkillForAgent`)

## Workflow-Beispiele

### Vor wichtigen Änderungen

```
User: Ich werde jetzt große Änderungen machen, erstelle ein Backup
Agent: [Erstellt Backup]
Agent: Backup erstellt: backup-20260224-143022
```

### Nach Problemen: Rollback

```
User: Die letzten Änderungen haben Probleme verursacht, stelle das Backup wieder her
Agent: [Zeigt Backup-Liste]
Agent: Welches Backup soll ich wiederherstellen?
User: Das von heute Morgen
Agent: [Führt Rollback durch]
Agent: Rollback abgeschlossen! Sicherheits-Backup erstellt: backup-20260224-143530
```

### Backup-Status prüfen

```
User: Wie viele Backups haben wir?
Agent: [Listet Backups]
Agent: Verfügbare Backups:
  1. backup-20260224-143022 (2026-02-24T12:30:22Z)
  2. backup-20260224-072456 (2026-02-24T06:24:56Z)
  
  Gesamt: 2 Backup(s)
```

## Technische Details

### Scripts

- **Shell:** `.agent/scripts/backup.sh`
- **TypeScript:** `.agent/scripts/backup.ts`

### Backup-Verzeichnis

- **Pfad:** `.backups/`
- **Format:** `backup-YYYYMMDD-HHMMSS`
- **Metadaten:** `.backup-info.json` in jedem Backup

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

## Sicherheit

- ✅ Backups enthalten keine Secrets (`.env.local` wird gesichert, sollte keine Secrets enthalten)
- ✅ Rollback erfordert Bestätigung
- ✅ Automatisches Sicherheits-Backup vor Rollback
- ✅ Backup-Verzeichnis sollte in `.gitignore` sein

## Fehlerbehandlung

### Backup fehlgeschlagen

```
Agent: Backup fehlgeschlagen: [Fehler]
Agent: Fahre trotzdem fort mit der Operation
```

### Rollback ohne Backup

```
Agent: Backup nicht gefunden: backup-XXXXXX
Agent: Verfügbare Backups:
  1. backup-20260224-072456
  2. ...
```

### Keine Backups vorhanden

```
Agent: Keine Backups gefunden
Agent: Erstelle zuerst ein Backup mit: backup.sh create
```

## Best Practices

1. **Vor großen Änderungen:** Immer Backup erstellen
2. **Regelmäßig prüfen:** Backup-Status überwachen
3. **Nach Problemen:** Rollback durchführen, nicht manuell reparieren
4. **Backup-Limit:** System behält automatisch die letzten 10 Backups

## Integration in Agent-Workflows

### Beispiel: Skill-Installation mit Backup

```
1. User: Installiere Skill X
2. Agent: Erstelle Backup vor Installation...
3. Agent: Backup erstellt: backup-20260224-143022
4. Agent: Installiere Skill X...
5. Agent: Skill erfolgreich installiert
```

### Beispiel: Rollback nach Fehler

```
1. User: Die Installation hat Probleme verursacht
2. Agent: Welches Backup soll ich wiederherstellen?
3. User: Das letzte vor der Installation
4. Agent: Wiederherstelle backup-20260224-143022...
5. Agent: Rollback abgeschlossen!
```

## Verfügbare Scripts

- `backup.sh create` - Backup erstellen
- `backup.sh list` - Backups auflisten
- `backup.sh rollback <name>` - Rollback durchführen
- `backup.sh info <name>` - Backup-Info anzeigen
- `backup.sh cleanup` - Alte Backups bereinigen

## Dokumentation

- Vollständige Dokumentation: `BACKUP_SYSTEM.md`
- Backup-Verzeichnis: `.backups/README.md`

---

**Version:** 1.0.0  
**Letzte Aktualisierung:** 24. Februar 2026
