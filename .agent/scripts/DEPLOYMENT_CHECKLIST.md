# Deployment Checklist - Windows Scripts

## ✅ Erledigt

- [x] PowerShell-Script für Skill-Installation erstellt (`install-agent-universal.ps1`)
- [x] Batch-Wrapper erstellt (`install-agent-universal.bat`)
- [x] Alle URLs von `dsselmanovic` auf `dsactivi-2` korrigiert
- [x] Dokumentation erstellt (`INSTALL_WINDOWS.md`, `README_WINDOWS_INSTALL.md`)

## 📋 Noch zu erledigen

### 1. Git-Repo initialisieren und pushen

```bash
cd /Users/dsselmanovic/activi
git init
git add .agent/scripts/
git commit -m "Add Windows PowerShell scripts for agent installation"
git remote add origin https://github.com/dsactivi-2/activi.git
git branch -M main
git push -u origin main
```

### 2. Prüfen ob Repo existiert

```bash
# Prüfe ob Repo existiert
curl -s https://api.github.com/repos/dsactivi-2/activi | jq '.name'

# Falls nicht existiert, erstelle es auf GitHub
```

### 3. Testen der Windows-Befehle

**PowerShell:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**CMD:**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github"
```

## 📁 Dateien die gepusht werden müssen

```
.agent/scripts/
├── install-agent-universal.ps1      ✅ Erstellt
├── install-agent-universal.bat       ✅ Erstellt
├── backup.ps1                        ✅ Erstellt
├── backup.bat                        ✅ Erstellt
├── INSTALL_WINDOWS.md                ✅ Erstellt (URLs korrigiert)
├── README_WINDOWS_INSTALL.md         ✅ Erstellt (URLs korrigiert)
├── INSTALL_AGENT_WINDOWS.md          ✅ Erstellt
└── README_WINDOWS.md                 ✅ Erstellt
```

## 🔗 Korrekte URLs

**Basis-URL:**
```
https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/
```

**Script-URLs:**
- Skill-Installer: `https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1`
- Backup-Script: `https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/backup.ps1`

## ⚠️ Wichtig

1. **Git-Repo muss existieren:** `dsactivi-2/activi` auf GitHub
2. **Branch:** `main` (nicht `master`)
3. **Pfad:** `.agent/scripts/` muss im Repo existieren
4. **Dateien:** Alle `.ps1`, `.bat` und `.md` Dateien müssen committed sein

## 🚀 Nächste Schritte

1. Git-Repo initialisieren (falls noch nicht geschehen)
2. Alle Dateien committen
3. Nach `dsactivi-2/activi` pushen
4. Windows-Befehle testen
5. Dokumentation aktualisieren falls nötig
