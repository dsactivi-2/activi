# Push-Anweisungen für macOS

## ✅ Vorbereitung abgeschlossen

- [x] Git-Repo initialisiert
- [x] Dateien committed
- [x] Branch zu `main` umbenannt
- [x] Remote `dsactivi-2/activi` hinzugefügt

## 🚀 Push-Befehl für macOS

### Terminal (Bash/Zsh)

```bash
cd /Users/dsselmanovic/activi
git push -u origin main
```

### Mit expliziter Authentifizierung

```bash
cd /Users/dsselmanovic/activi
git push -u origin main
# Bei Credential-Prompt:
# Username: dsactivi-2
# Password: [Personal Access Token]
```

## ⚠️ WICHTIG: Repo muss existieren

**Das Repo `dsactivi-2/activi` muss auf GitHub existieren!**

### Repo erstellen (falls nicht vorhanden):

**Option 1: GitHub Web Interface**
1. Gehe zu https://github.com/new
2. Repository-Name: `activi`
3. Owner: `dsactivi-2`
4. **WICHTIG:** Lass es **LEER** (kein README, keine .gitignore)
5. Klicke "Create repository"

**Option 2: GitHub CLI (falls installiert)**
```bash
gh repo create dsactivi-2/activi --public --empty
```

## 🔐 Authentifizierung

### Option 1: Personal Access Token (Empfohlen)

1. Erstelle Token: https://github.com/settings/tokens
2. Scopes: `repo` (vollständiger Zugriff)
3. Token kopieren
4. Bei Git-Prompt:
   - Username: `dsactivi-2`
   - Password: **Token einfügen** (nicht Passwort!)

### Option 2: macOS Keychain (Automatisch)

Git auf macOS speichert Credentials automatisch im Keychain:
- Bei erstem Push wird nach Credentials gefragt
- Token wird im Keychain gespeichert
- Bei nächsten Pushes automatisch verwendet

**Keychain anzeigen:**
```bash
# Zeige gespeicherte GitHub-Credentials
security find-internet-password -s github.com
```

### Option 3: SSH (Empfohlen für häufige Nutzung)

```bash
# SSH-Key generieren (falls nicht vorhanden)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Key zu GitHub hinzufügen
cat ~/.ssh/id_ed25519.pub
# Kopiere Output und füge hinzu: https://github.com/settings/keys

# Remote auf SSH ändern
git remote set-url origin git@github.com:dsactivi-2/activi.git
git push -u origin main
```

### Option 4: GitHub CLI (gh)

```bash
# Installiere GitHub CLI (falls nicht vorhanden)
brew install gh

# Login
gh auth login

# Push (automatisch authentifiziert)
git push -u origin main
```

## ✅ Nach erfolgreichem Push

Die Windows-Befehle sollten dann funktionieren:

**PowerShell (auf Windows):**
```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

**macOS/Linux (Bash):**
```bash
curl -fsSL https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent.sh | bash
```

## 🔍 Verifizierung

Nach dem Push, teste die URL:

```bash
# Prüfe ob Script erreichbar ist
curl -I https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1

# Sollte zurückgeben:
# HTTP/2 200
# content-type: text/plain; charset=utf-8
```

**Oder mit jq (falls installiert):**
```bash
curl -s https://api.github.com/repos/dsactivi-2/activi/contents/.agent/scripts/install-agent-universal.ps1 | jq '.name'
# Sollte zurückgeben: "install-agent-universal.ps1"
```

## 📋 Checkliste

- [ ] Git installiert? (`git --version`)
- [ ] Repo `dsactivi-2/activi` auf GitHub erstellt?
- [ ] Authentifizierung konfiguriert (Token, SSH oder gh)?
- [ ] `git push -u origin main` erfolgreich?
- [ ] URL-Test zeigt `200 OK`?

## 🆘 Troubleshooting

### "Repository not found"
```bash
# Prüfe Remote-URL
git remote -v
# Sollte zeigen: origin https://github.com/dsactivi-2/activi.git

# Falls falsch, korrigieren:
git remote set-url origin https://github.com/dsactivi-2/activi.git
```

### "Authentication failed"
- Token statt Passwort verwenden
- Token-Berechtigungen prüfen (`repo` Scope)
- Keychain löschen und neu eingeben:
  ```bash
  git credential-osxkeychain erase
  host=github.com
  protocol=https
  # [Enter zweimal drücken]
  ```

### "Permission denied"
- Prüfe ob du Zugriff auf `dsactivi-2/activi` hast
- Prüfe ob du Mitglied der Organisation bist
- Prüfe SSH-Key-Berechtigungen (falls SSH verwendet)

### "Branch 'main' does not exist"
```bash
# Prüfe aktuelle Branches
git branch

# Falls 'master' statt 'main':
git branch -M main
git push -u origin main
```

### "Updates were rejected"
```bash
# Falls Remote andere Commits hat:
git pull origin main --rebase
git push -u origin main
```

## 🛠️ Nützliche Git-Befehle für macOS

```bash
# Status prüfen
git status

# Commits anzeigen
git log --oneline -5

# Remote-URL ändern
git remote set-url origin https://github.com/dsactivi-2/activi.git

# Alle Remotes anzeigen
git remote -v

# Branch umbenennen
git branch -M main

# Force Push (VORSICHT - nur wenn nötig!)
git push -u origin main --force
```

## 📦 Git installieren (falls nicht vorhanden)

```bash
# Mit Homebrew
brew install git

# Oder Xcode Command Line Tools
xcode-select --install
```
