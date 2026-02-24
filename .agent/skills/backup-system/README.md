# Backup-System Skill

CLI-Skill für das Backup-System mit Rollback-Funktion.

## Verfügbarkeit

Dieser Skill ist automatisch verfügbar für alle Agenten, die im `.agent/skills/backup-system/` Verzeichnis geladen werden.

## Verwendung durch Agenten

Agenten können das Backup-System nutzen durch:

- "Erstelle ein Backup"
- "Zeige alle Backups"
- "Stelle Backup X wieder her"
- "Rollback zu backup-YYYYMMDD-HHMMSS"

## Scripts

- `.agent/scripts/backup.sh` - Shell-Script
- `.agent/scripts/backup.ts` - TypeScript-Version

## Dokumentation

- Skill-Dokumentation: `SKILL.md`
- System-Dokumentation: `BACKUP_SYSTEM.md`
