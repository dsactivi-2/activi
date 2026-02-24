# OpenClaw Skills – Security- und Rebranding-Audit

**Datum:** 24.02.2025  
**Quelle:** https://github.com/openclaw/openclaw/tree/main/skills  
**Stichprobe:** 8 von 51 Skills

---

## 1. Skills-Liste (51 Skills)

| Skill | Status |
|-------|--------|
| 1password, apple-notes, apple-reminders, bear-notes, blogwatcher, blucli, bluebubbles, camsnap, canvas | – |
| **clawhub**, **coding-agent**, **github**, **notion**, **openai-whisper**, **skill-creator**, **session-logs**, **weather** | Geprüft |
| discord, eightctl, gemini, gh-issues, gifgrep, gog, goplaces, healthcheck, himalaya, imsg | – |
| mcporter, model-usage, nano-banana-pro, nano-pdf, openai-image-gen, openai-whisper-api, openhue, oracle | – |
| ordercli, peekaboo, sag, sherpa-onnx-tts, slack, songsee, sonoscli, spotify-player, summarize | – |
| things-mac, tmux, trello, video-frames, voice-call, wacli, xurl | – |

---

## 2. Security-Scan pro Skill

### clawhub ✅ SICHER
- **Risiko:** 0/100
- **Probleme:** Keine
- **Inhalt:** ClawHub CLI für Skill-Suche, -Installation und -Veröffentlichung

### coding-agent ✅ SICHER (nach Scanner-Fix)
- **Risiko:** 0/100 (vorher 100/100)
- **Ursprüngliche False Positives:** `exec`/`spawn` in CLI-Beispielen, `process.` in „background process.“
- **Scanner angepasst:** Patterns präzisiert (siehe Abschnitt 4)

### github ✅ SICHER
- **Risiko:** 0/100
- **Probleme:** Keine

### notion ✅ SICHER
- **Risiko:** 0/100
- **Probleme:** Keine
- **Hinweis:** Verwendet `curl` zu `api.notion.com` – nicht in den Patterns, da kein `fetch`/`axios`

### openai-whisper ✅ SICHER
- **Risiko:** 0/100
- **Probleme:** Keine

### skill-creator ✅ SICHER (nach Scanner-Fix)
- **Risiko:** 0/100 (vorher 100/100)
- **Ursprüngliche False Positives:** `exec` in „Executable“, `ws.` in „aws.md“
- **Scanner angepasst:** `\bws\.` verhindert Match auf „aws.md“

### session-logs ✅ SICHER
- **Risiko:** 0/100
- **Probleme:** Keine

### weather ✅ SICHER
- **Risiko:** 0/100
- **Probleme:** Keine
- **Hinweis:** `curl wttr.in` – externe URL, aber nicht als `fetch`/`request` erkannt

---

## 3. Rebranding-Analyse

### Regeln (aus `rebranding.ts`)

| Regel | Ersetzung |
|-------|-----------|
| OpenClaw | Activi |
| openclaw | activi |
| ClawHub | Activi Hub |
| clawhub | activi-hub |
| openclaw.ai | activi.ai |
| clawhub.com | activi-hub.com |
| openclawskills.org | activi-skills.org |
| clawdhub.com | activi-hub.com |
| github.com/openclaw/ | github.com/activi/ |
| docs.openclaw.ai | docs.activi.ai |
| "openclaw": | "activi": |

### Beispiel: clawhub (vorher/nachher)

**Original (Auszug):**
```yaml
metadata:
  "openclaw":
    "requires": { "bins": ["clawhub"] }
```
```markdown
# ClawHub CLI
- Default registry: https://clawhub.com
- Default workdir: cwd (falls back to OpenClaw workspace)
```

**Rebranded:**
```yaml
metadata:
  "activi":
    "requires": { "bins": ["activi-hub"] }
```
```markdown
# Activi Hub CLI
- Default registry: https://activi-hub.com
- Default workdir: cwd (falls back to Activi workspace)
```

**Änderungen:** OpenClaw→Activi (2x), ClawHub→Activi Hub (25x), clawhub→activi-hub

### Rebranding-Qualität

| Skill | Regeln angewendet | Vollständig? |
|-------|-------------------|--------------|
| clawhub | 2 | ✅ (inkl. URLs) |
| coding-agent | 1 | ✅ |
| github | 1 | ✅ |
| notion | 1 | ✅ |
| openai-whisper | 1 | ✅ |
| skill-creator | 0 | N/A (kein OpenClaw) |
| session-logs | 1 | ✅ |
| weather | 1 | ✅ |

**Hinweis:** `clawhub` im `bins`-Array wird zu `activi-hub` – prüfen, ob das CLI-Tool umbenannt wird oder nur die Dokumentation.

---

## 4. Security-Report

### Gefundene Probleme (nach Kategorie)

| Kategorie | Skills | Bewertung |
|-----------|--------|-----------|
| HIDDEN_SECRET | 0 | – |
| EXPOSED_CREDENTIALS | 0 | – |
| SYSTEM_ACCESS | coding-agent, skill-creator | **False Positives** |
| CODE_INJECTION | 0 | – |
| RESTRICTED_MODULE | 0 | – |
| EXTERNAL_DATA_TRANSFER | 0 | – |
| WEBSOCKET_CONNECTION | skill-creator | **False Positive** (aws.md) |
| SYSTEM_FILE_ACCESS | 0 | – |
| PATH_TRAVERSAL | 0 | – |
| INTERNAL_NETWORK_ACCESS | 0 | – |

### Risiko-Bewertung

- **Keine echten Sicherheitsprobleme** in der Stichprobe
- **Scanner-Patterns zu breit** → viele False Positives

### Empfehlungen (umgesetzt)

1. **Scanner angepasst** (`skill-scanner.ts`):
   - `exec`/`spawn`: Nur Funktionsaufrufe `exec(` / `spawn(` – Pattern: `\b(?:exec|spawn)(?:Sync)?\s*\(`
   - `process.`: Nur mit Property `process.\w` (z.B. `process.env`) – nicht „background process.“
   - `ws.`: Word-Boundary `\bws\.` – verhindert Match auf „aws.md“
2. **Whitelist erweitern** (optional): Bekannte CLI-Tools explizit erlauben
3. **Kontextprüfung** (optional): Markdown vs. Code unterscheiden

---

## 5. Ergebnis

### ✅ Als sicher eingestuft (8/8)

| Skill | Scan | Rebranding |
|-------|------|------------|
| clawhub | ✅ | ✅ |
| coding-agent | ✅ | ✅ |
| github | ✅ | ✅ |
| notion | ✅ | ✅ |
| openai-whisper | ✅ | ✅ |
| skill-creator | ✅ | N/A |
| session-logs | ✅ | ✅ |
| weather | ✅ | ✅ |

### 🚫 Blockiert (0)

Nach Scanner-Anpassung werden alle 8 geprüften Skills als sicher eingestuft.

### Rebranding-Qualität

- **Vollständig** für Skills mit OpenClaw/ClawHub-Referenzen
- **Regeln** decken Marke, URLs und YAML-Keys ab
- **Offener Punkt:** `clawhub` als CLI-Binärname vs. `activi-hub` – Abgleich mit tatsächlichem Toolnamen nötig

---

## 6. Nächste Schritte

1. Scanner-Patterns in `skill-scanner.ts` präzisieren (siehe Empfehlungen)
2. Restliche 43 Skills scannen
3. Rebranding für `clawhub`-CLI-Name klären
4. Automatisierten Audit-Job (z.B. CI) einrichten
