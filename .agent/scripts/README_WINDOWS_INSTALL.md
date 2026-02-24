# Windows Installation - Install-Agent-Universal

## Problem gelöst ✅

Die ursprünglichen Befehle funktionierten nicht auf Windows:

**❌ Falsch (Linux/Mac):**
```bash
curl -fsSL https://raw.githubusercontent.com/.../install-agent-universal.sh | bash
```

**Fehler:**
1. `bash` wird nicht erkannt (nicht verfügbar in PowerShell)
2. `curl -fsSL` funktioniert nicht (PowerShell's `curl` ist Alias für `Invoke-WebRequest`)

## ✅ Windows-Lösung

### Option 1: PowerShell-Script direkt (Empfohlen)

**Download und Ausführung in einem Befehl:**
```powershell
# PowerShell 5.1+ (Windows 10/11)
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/your-repo/activi/main/.agent/scripts/install-agent-universal.ps1" -OutFile "$env:TEMP\install-agent-universal.ps1"; & "$env:TEMP\install-agent-universal.ps1" github

# PowerShell 7+ (PowerShell Core)
irm https://raw.githubusercontent.com/your-repo/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**Oder lokal ausführen (wenn bereits heruntergeladen):**
```powershell
.\install-agent-universal.ps1 github
.\install-agent-universal.ps1 github openclaw-repo
```

### Option 2: Batch-Datei (Einfachste Methode)

**Download und Ausführung:**
```cmd
powershell -Command "Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/your-repo/activi/main/.agent/scripts/install-agent-universal.bat' -OutFile '%TEMP%\install-agent-universal.bat' && %TEMP%\install-agent-universal.bat github"
```

**Oder lokal ausführen:**
```cmd
install-agent-universal.bat github
install-agent-universal.bat github openclaw-repo
```

## Vergleich: Linux/Mac vs Windows

| Linux/Mac | Windows PowerShell | Windows Batch |
|-----------|-------------------|---------------|
| `curl -fsSL URL \| bash` | `irm URL \| iex` | `powershell -Command "irm URL \| iex"` |
| `bash install.sh github` | `.\install-agent-universal.ps1 github` | `install-agent-universal.bat github` |

## Ein-Zeilen-Installation

### PowerShell (Empfohlen)
```powershell
irm https://raw.githubusercontent.com/your-repo/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

### Batch (CMD)
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/your-repo/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github"
```

## Verfügbare Befehle

### Skill installieren
```powershell
# Standard-Quelle (openclaw-repo)
.\install-agent-universal.ps1 github

# Spezifische Quelle
.\install-agent-universal.ps1 github openclaw-repo
.\install-agent-universal.ps1 notion openclaw-skills-archive
```

### Mit Batch-Datei
```cmd
install-agent-universal.bat github
install-agent-universal.bat github openclaw-repo
```

## Voraussetzungen

- **PowerShell 5.1 oder höher** (standardmäßig auf Windows 10/11)
- **Internet-Verbindung** (zum Herunterladen von Skills)

## Ausführungsrichtlinie

Das Script verwendet automatisch `-ExecutionPolicy Bypass`, sollte aber trotzdem funktionieren. Falls Probleme auftreten:

```powershell
# Temporär für diese Session
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process

# Oder dauerhaft (nur für aktuellen User)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Troubleshooting

### "PowerShell kann nicht gefunden werden"
- Stellen Sie sicher, dass PowerShell installiert ist
- Verwenden Sie den vollständigen Pfad: `C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe`

### "Ausführungsrichtlinie verhindert Ausführung"
- Verwenden Sie die Batch-Datei `install-agent-universal.bat` (umgeht automatisch die Richtlinie)
- Oder ändern Sie die ExecutionPolicy (siehe oben)

### "Invoke-WebRequest: Der Remoteserver hat einen Fehler zurückgegeben"
- Prüfen Sie Ihre Internet-Verbindung
- Prüfen Sie ob die URL korrekt ist
- Versuchen Sie es mit `-UseBasicParsing` Parameter

## Beispiel-Workflow

```powershell
# 1. Script herunterladen (falls nicht vorhanden)
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/your-repo/activi/main/.agent/scripts/install-agent-universal.ps1" -OutFile ".\install-agent-universal.ps1"

# 2. Skill installieren
.\install-agent-universal.ps1 github

# 3. Erfolg prüfen
Get-ChildItem .\.agent\skills\github\
```

## GitHub Raw URL Format

Wenn Sie das Script von GitHub herunterladen möchten, verwenden Sie diese URL-Struktur:

```
https://raw.githubusercontent.com/[USERNAME]/[REPO]/[BRANCH]/.agent/scripts/install-agent-universal.ps1
```

**Beispiel:**
```
https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1
```
