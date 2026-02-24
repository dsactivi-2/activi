# Quick Start - Windows Scripts

## ✅ Status: Bereit zum Testen!

Das Repo wurde bereits erfolgreich gepusht. Die Windows-Scripts sind jetzt verfügbar.

## 🚀 Windows-Befehl (funktioniert jetzt!)

**PowerShell:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**CMD:**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github"
```

## 📋 Verfügbare Scripts

| Script | URL | Beschreibung |
|--------|-----|--------------|
| Skill-Installer | `install-agent-universal.ps1` | Installiert Skills von GitHub |
| Backup-Script | `backup.ps1` | Erstellt Backups der Konfiguration |

## 🔍 Verifizierung

**Teste ob Script erreichbar ist:**
```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1" -Method Head
```

Sollte `200 OK` zurückgeben.

## 📚 Weitere Dokumentation

- `PUSH_WINDOWS.md` - Push-Anweisungen für Windows
- `PUSH_MAC.md` - Push-Anweisungen für macOS
- `INSTALL_WINDOWS.md` - Windows Installation Guide
- `README_WINDOWS_INSTALL.md` - Detaillierte Windows-Anleitung
