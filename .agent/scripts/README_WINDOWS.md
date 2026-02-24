# Windows Backup-Script Anleitung

## Verfügbare Scripts

### 1. PowerShell-Script (Empfohlen)
**Datei:** `backup.ps1`

**Verwendung:**
```powershell
# Backup erstellen
.\backup.ps1 create

# Backup-Liste anzeigen
.\backup.ps1 list

# Rollback durchführen
.\backup.ps1 rollback backup-20260224-111137

# Backup-Info anzeigen
.\backup.ps1 info backup-20260224-111137

# Alte Backups bereinigen
.\backup.ps1 cleanup
```

### 2. Batch-Datei (Wrapper)
**Datei:** `backup.bat`

**Verwendung:**
```cmd
REM Backup erstellen
backup.bat create

REM Backup-Liste anzeigen
backup.bat list

REM Rollback durchführen
backup.bat rollback backup-20260224-111137

REM Backup-Info anzeigen
backup.bat info backup-20260224-111137

REM Alte Backups bereinigen
backup.bat cleanup
```

## Voraussetzungen

- **PowerShell 5.1 oder höher** (standardmäßig auf Windows 10/11)
- **Windows PowerShell** oder **PowerShell Core** (7+)

## Ausführungsrichtlinie

Falls Sie eine Fehlermeldung bezüglich der Ausführungsrichtlinie erhalten:

```powershell
# Temporär für diese Session
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process

# Oder dauerhaft (nur für aktuellen User)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Das Script verwendet `-ExecutionPolicy Bypass` automatisch, sollte aber trotzdem funktionieren.

## Vergleich Bash vs PowerShell

| Bash (Linux/Mac) | PowerShell (Windows) |
|------------------|---------------------|
| `bash backup.sh create` | `.\backup.ps1 create` |
| `bash backup.sh list` | `.\backup.ps1 list` |
| `bash backup.sh rollback <name>` | `.\backup.ps1 rollback <name>` |

## Funktionen

Beide Scripts (Bash und PowerShell) bieten die gleichen Funktionen:

- ✅ Backup erstellen
- ✅ Backup-Liste anzeigen
- ✅ Rollback durchführen
- ✅ Backup-Info anzeigen
- ✅ Alte Backups automatisch bereinigen (behält letzten 10)

## Beispiel-Workflow

```powershell
# 1. Backup erstellen
.\backup.ps1 create

# 2. Liste anzeigen
.\backup.ps1 list

# 3. Bei Bedarf: Rollback
.\backup.ps1 rollback backup-20260224-111137
```

## Troubleshooting

### "PowerShell kann nicht gefunden werden"
- Stellen Sie sicher, dass PowerShell installiert ist
- Verwenden Sie den vollständigen Pfad: `C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe`

### "Ausführungsrichtlinie verhindert Ausführung"
- Verwenden Sie die Batch-Datei `backup.bat` (umgeht automatisch die Richtlinie)
- Oder ändern Sie die ExecutionPolicy (siehe oben)

### "Pfad nicht gefunden"
- Führen Sie das Script aus dem `.agent/scripts/` Verzeichnis aus
- Oder verwenden Sie den vollständigen Pfad zum Script
