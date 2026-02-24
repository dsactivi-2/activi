# Push-Anweisungen für GitHub

## ✅ Vorbereitung abgeschlossen

- [x] Git-Repo initialisiert
- [x] Dateien committed
- [x] Branch zu `main` umbenannt
- [x] Remote `dsactivi-2/activi` hinzugefügt

## 🚀 Push-Befehl

**WICHTIG:** Das Repo `dsactivi-2/activi` muss auf GitHub existieren!

### Schritt 1: Prüfe ob Repo existiert

```bash
curl -s https://api.github.com/repos/dsactivi-2/activi | jq '.name'
```

Falls `null` zurückkommt, erstelle das Repo zuerst auf GitHub:
1. Gehe zu https://github.com/new
2. Repository-Name: `activi`
3. Owner: `dsactivi-2`
4. **WICHTIG:** Lass es **LEER** (kein README, keine .gitignore)
5. Klicke "Create repository"

### Schritt 2: Push durchführen

```bash
cd /Users/dsselmanovic/activi
git push -u origin main
```

Falls Authentifizierung erforderlich ist:
- Personal Access Token verwenden (nicht Passwort)
- Token mit `repo` Berechtigung erstellen: https://github.com/settings/tokens

## ✅ Nach erfolgreichem Push

Der Windows-Befehl sollte dann funktionieren:

```powershell
irm https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1 | iex; install-agent-universal github
```

## 🔍 Verifizierung

Nach dem Push, teste die URL:

```bash
curl -I https://raw.githubusercontent.com/dsactivi-2/activi/main/.agent/scripts/install-agent-universal.ps1
```

Sollte `200 OK` zurückgeben, nicht `404 Not Found`.
