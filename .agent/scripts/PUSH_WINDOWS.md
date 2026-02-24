# Push-Anweisungen für Windows

## ✅ Vorbereitung abgeschlossen

- [x] Git-Repo initialisiert
- [x] Dateien committed
- [x] Branch zu `main` umbenannt
- [x] Remote `dsactivi-2/activi` hinzugefügt

## 🚀 Push-Befehl für Windows

### PowerShell (Empfohlen)

```powershell
cd C:\path\to\activi
git push -u origin main
```

### CMD/Batch

```cmd
cd C:\path\to\activi
git push -u origin main
```

### Git Bash (falls installiert)

```bash
cd /c/path/to/activi
git push -u origin main
```

## ⚠️ WICHTIG: Repo muss existieren

**Das Repo `dsactivi-2/activi` muss auf GitHub existieren!**

### Repo erstellen (falls nicht vorhanden):

1. Gehe zu https://github.com/new
2. Repository-Name: `activi`
3. Owner: `dsactivi-2`
4. **WICHTIG:** Lass es **LEER** (kein README, keine .gitignore)
5. Klicke "Create repository"

## 🔐 Authentifizierung

Falls Git nach Credentials fragt:

### Option 1: Personal Access Token (Empfohlen)

1. Erstelle Token: https://github.com/settings/tokens
2. Scopes: `repo` (vollständiger Zugriff)
3. Token kopieren
4. Bei Git-Prompt:
   - Username: `dsactivi-2`
   - Password: **Token einfügen** (nicht Passwort!)

### Option 2: Git Credential Manager

Windows Git kommt mit Credential Manager:
- Bei erstem Push öffnet sich automatisch Browser
- Login mit GitHub-Account
- Token wird gespeichert

### Option 3: SSH (Fortgeschritten)

```powershell
# SSH-Key generieren (falls nicht vorhanden)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Key zu GitHub hinzufügen: https://github.com/settings/keys
# Remote auf SSH ändern:
git remote set-url origin git@github.com:dsactivi-2/activi.git
git push -u origin main
```

## ✅ Nach erfolgreichem Push

Der Windows-Befehl sollte dann funktionieren:

**PowerShell:**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**CMD:**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github"
```

## 🔍 Verifizierung

Nach dem Push, teste die URL:

**PowerShell:**
```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1" -Method Head
```

Sollte `200 OK` zurückgeben, nicht `404 Not Found`.

**CMD:**
```cmd
curl -I https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1
```

## 📋 Checkliste

- [ ] Git installiert? (`git --version`)
- [ ] Repo `dsactivi-2/activi` auf GitHub erstellt?
- [ ] Authentifizierung konfiguriert (Token oder SSH)?
- [ ] `git push -u origin main` erfolgreich?
- [ ] URL-Test zeigt `200 OK`?

## 🆘 Troubleshooting

### "Repository not found"
- Repo existiert nicht → Erstelle es auf GitHub
- Falscher Username → Prüfe `git remote -v`

### "Authentication failed"
- Token statt Passwort verwenden
- Token-Berechtigungen prüfen (`repo` Scope)

### "Permission denied"
- Prüfe ob du Zugriff auf `dsactivi-2/activi` hast
- Prüfe ob du Mitglied der Organisation bist

### "Branch 'main' does not exist"
- Prüfe Branch-Name: `git branch`
- Falls `master`: `git branch -M main`
