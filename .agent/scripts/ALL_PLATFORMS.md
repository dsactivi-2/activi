# Installation für alle Plattformen

## ✅ Verfügbare Scripts

| Plattform | Script | Download-Befehl |
|-----------|--------|----------------|
| **Windows PowerShell** | `install-agent-universal.ps1` | `irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 \| iex; install-agent-universal github` |
| **Windows CMD** | `install-agent-universal.bat` | Lokal ausführen |
| **macOS/Linux Bash** | `install-agent-universal.sh` | `curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh \| bash -s github` |

## 🚀 Schnellstart

### Windows (PowerShell)
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

### macOS/Linux (Bash)
```bash
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github
```

## 📚 Dokumentation

- **Windows:** `INSTALL_WINDOWS.md`, `PUSH_WINDOWS.md`
- **macOS:** `INSTALL_BASH.md`, `PUSH_MAC.md`
- **Allgemein:** `QUICK_START.md`

## 🔗 GitHub Repository

**Basis-URL:**
```
https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/
```

**Script-URLs:**
- PowerShell: `install-agent-universal.ps1`
- Bash: `install-agent-universal.sh`
- Backup (PowerShell): `backup.ps1`
- Backup (Bash): `backup.sh`

## ✅ Status

- [x] PowerShell-Script erstellt und gepusht
- [x] Bash-Script erstellt und gepusht
- [x] Batch-Wrapper erstellt
- [x] Dokumentation für alle Plattformen
- [x] URLs korrigiert (dsactivi-2)

## 🧪 Testen

**Windows:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**macOS/Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.sh | bash -s github
```

Beide sollten jetzt funktionieren! ✅
