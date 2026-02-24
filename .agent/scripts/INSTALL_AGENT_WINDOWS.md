# Windows Agent Installation - Einfacher Befehl

## ✅ Funktioniert auf Windows

### PowerShell (Empfohlen)

**Ein-Zeilen-Befehl:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.ps1 | iex; install-agent install --team-id default-team --gateway ws://127.0.0.1:18789
```

**Erklärung:**
- `irm` = `Invoke-RestMethod` (PowerShell-Alias)
- `iex` = `Invoke-Expression` (PowerShell-Alias)
- Lädt Script von GitHub und führt es direkt aus

### Batch/CMD

**Ein-Zeilen-Befehl:**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.ps1 | iex; install-agent install --team-id default-team --gateway ws://127.0.0.1:18789"
```

## Vergleich: Was funktioniert NICHT vs. was funktioniert

### ❌ Funktioniert NICHT auf Windows:

```bash
# Linux/Mac - funktioniert NICHT auf Windows
curl -fsSL https://raw.githubusercontent.com/.../install-agent.sh | bash
```

**Fehler:**
1. `bash` wird nicht erkannt
2. `curl -fsSL` funktioniert nicht (PowerShell's curl ist Alias für Invoke-WebRequest)

### ✅ Funktioniert auf Windows:

```powershell
# PowerShell - funktioniert!
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.ps1 | iex; install-agent install
```

## Verfügbare Befehle

### Agent installieren
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.ps1 | iex; install-agent install --team-id mein-team --gateway wss://gateway.example.com --token TOKEN
```

### Status anzeigen
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.ps1 | iex; install-agent status
```

### Agent starten
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.ps1 | iex; install-agent start
```

### Agent stoppen
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.ps1 | iex; install-agent stop
```

## Zusammenfassung

| Aktion | Linux/Mac | Windows PowerShell | Windows CMD |
|--------|-----------|-------------------|-------------|
| **Download & Ausführung** | `curl -fsSL URL \| bash` | `irm URL \| iex` | `powershell -Command "irm URL \| iex"` |
| **Lokal ausführen** | `bash install-agent.sh install` | `.\install-agent.ps1 install` | `install-agent.bat install` |

## Wichtig

✅ **Verwenden Sie:** `irm` (Invoke-RestMethod) statt `curl`  
✅ **Verwenden Sie:** `iex` (Invoke-Expression) statt `bash`  
✅ **Verwenden Sie:** `.ps1` Scripts statt `.sh` Scripts auf Windows  
✅ **Korrekte URL:** `dsactivi-2/activi` (nicht `dsselmanovic/activi`)
