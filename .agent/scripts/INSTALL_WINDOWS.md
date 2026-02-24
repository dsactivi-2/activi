# Windows Installation - Einfacher Befehl

## ✅ Funktioniert auf Windows

### PowerShell (Empfohlen)

**Ein-Zeilen-Befehl:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**Erklärung:**
- `irm` = `Invoke-RestMethod` (PowerShell-Alias)
- `iex` = `Invoke-Expression` (PowerShell-Alias)
- Lädt Script von GitHub und führt es direkt aus

### Batch/CMD

**Ein-Zeilen-Befehl:**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github"
```

## Vergleich: Was funktioniert NICHT vs. was funktioniert

### ❌ Funktioniert NICHT auf Windows:

```bash
# Linux/Mac - funktioniert NICHT auf Windows
curl -fsSL https://raw.githubusercontent.com/.../install-agent-universal.sh | bash
```

**Fehler:**
1. `bash` wird nicht erkannt
2. `curl -fsSL` funktioniert nicht (PowerShell's curl ist Alias für Invoke-WebRequest)

### ✅ Funktioniert auf Windows:

```powershell
# PowerShell - funktioniert!
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

## Vollständige Befehle

### Skill installieren (GitHub)

**PowerShell:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**CMD/Batch:**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github"
```

### Mit spezifischer Quelle

**PowerShell:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github openclaw-repo
```

## Alternative: Script herunterladen und dann ausführen

### Schritt 1: Script herunterladen

**PowerShell:**
```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1" -OutFile "$env:TEMP\install-agent-universal.ps1"
```

**CMD:**
```cmd
powershell -Command "Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1' -OutFile '%TEMP%\install-agent-universal.ps1'"
```

### Schritt 2: Script ausführen

**PowerShell:**
```powershell
& "$env:TEMP\install-agent-universal.ps1" github
```

**CMD:**
```cmd
powershell -ExecutionPolicy Bypass -File "%TEMP%\install-agent-universal.ps1" github
```

## Zusammenfassung

| Aktion | Linux/Mac | Windows PowerShell | Windows CMD |
|--------|-----------|-------------------|-------------|
| **Download & Ausführung** | `curl -fsSL URL \| bash` | `irm URL \| iex` | `powershell -Command "irm URL \| iex"` |
| **Lokal ausführen** | `bash script.sh` | `.\script.ps1` | `script.bat` |

## Wichtig

✅ **Verwenden Sie:** `irm` (Invoke-RestMethod) statt `curl`  
✅ **Verwenden Sie:** `iex` (Invoke-Expression) statt `bash`  
✅ **Verwenden Sie:** `.ps1` Scripts statt `.sh` Scripts auf Windows
