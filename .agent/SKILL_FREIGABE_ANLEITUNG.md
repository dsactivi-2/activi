# Skill-Freigabe: Anleitung für Claude

**Datum:** 24. Februar 2026  
**Zweck:** Skills sicher scannen, rebranden und freigeben

---

## 📋 Übersicht

Diese Anleitung erklärt, wie du Skills für die Activi Skill-Bibliothek freigibst.

**Workflow:**
1. Skill von erlaubter Quelle laden
2. Security-Scan durchführen
3. Rebranding-Preview erstellen
4. Bei Erfolg: Skill freigeben

---

## 🔐 Schritt 1: Security-Scan

### Automatischer Scan

```typescript
import { scanSkillCode, isSkillSafe, generateSecurityReport } from '@/services/security/skill-scanner'

const skillContent = await loadSkillContent(skillId, source)
const securityScan = scanSkillCode(skillContent)
const isSafe = isSkillSafe(securityScan)

if (!isSafe || securityScan.blocked) {
  // Skill blockieren - NICHT freigeben!
  const report = generateSecurityReport(securityScan)
  console.error('[SECURITY] Skill blockiert:', report)
  return
}
```

### Was wird geprüft?

- ✅ **Secrets:** API-Keys, Passwörter, Tokens
- ✅ **System-Zugriff:** Unerlaubte `exec`, `spawn`, `process` Aufrufe
- ✅ **Externe Datenversand:** Unerlaubte `fetch`, `axios` Calls
- ✅ **File-Zugriff:** Unerlaubte File-Operationen
- ✅ **Backdoors:** Verdächtige Patterns

### Risiko-Score

- **0-20:** ✅ Sicher - Kann freigegeben werden
- **21-50:** ⚠️ Warnung - Prüfen, ob erlaubt (z.B. legitime API-Calls)
- **51-100:** ❌ Blockiert - NICHT freigeben!

---

## 🎨 Schritt 2: Rebranding-Preview

### Automatisches Rebranding

```typescript
import { previewRebranding } from '@/config/rebranding'

const preview = previewRebranding(skillContent)
// preview.changes = Anzahl der Änderungen
// preview.rebranded = Rebrandeter Content
```

### Was wird geändert?

| Original | Rebranded |
|----------|-----------|
| `OpenClaw` | `Activi` |
| `openclaw` | `activi` |
| `OPENCLAW_*` | `ACTIVI_*` |
| `~/.openclaw/` | `~/.activi/` |
| `clawhub.ai` | `activi-hub.com` |
| `x-openclaw-token` | `x-activi-token` |

---

## ✅ Schritt 3: Skill freigeben

### Manuell in `skills-approved.json`

```json
{
  "approved": [
    {
      "id": "github",
      "name": "GitHub",
      "source": "openclaw-repo",
      "status": "approved",
      "securityScan": {
        "safe": true,
        "blocked": false,
        "riskScore": 0,
        "scannedAt": "2026-02-24"
      },
      "rebranding": {
        "completed": true,
        "changes": 1,
        "rebrandedAt": "2026-02-24"
      }
    }
  ]
}
```

### Über API (später)

```bash
POST /api/admin/skills/approve
{
  "skillId": "github",
  "source": "openclaw-repo",
  "securityScan": { ... },
  "rebranding": { ... }
}
```

---

## 🚫 Wichtige Regeln

### ❌ NIEMALS freigeben wenn:

1. **Security-Scan blockiert** (`securityScan.blocked === true`)
2. **Risiko-Score > 50** ohne explizite Genehmigung
3. **Quelle nicht erlaubt** (`isSourceAllowed(source) === false`)
4. **Rebranding fehlgeschlagen**

### ✅ Immer prüfen:

1. **Quelle erlaubt?** → `isSourceAllowed(source)`
2. **Security-Scan OK?** → `isSkillSafe(securityScan)`
3. **Rebranding OK?** → `previewRebranding()` erfolgreich
4. **Alle Checks bestanden?** → Dann freigeben

---

## 📝 Beispiel-Workflow

```typescript
async function approveSkill(skillId: string, source: string) {
  // 1. Quelle prüfen
  if (!isSourceAllowed(source)) {
    throw new Error(`[SECURITY] Quelle nicht erlaubt: ${source}`)
  }
  
  // 2. Skill laden
  const skillContent = await loadSkillContent(skillId, source)
  
  // 3. Security-Scan
  const securityScan = scanSkillCode(skillContent)
  if (!isSkillSafe(securityScan) || securityScan.blocked) {
    throw new Error(`[SECURITY] Skill blockiert: ${generateSecurityReport(securityScan)}`)
  }
  
  // 4. Rebranding-Preview
  const rebranding = previewRebranding(skillContent)
  
  // 5. Freigeben
  await addToApprovedSkills({
    id: skillId,
    source,
    status: 'approved',
    securityScan: {
      safe: true,
      blocked: false,
      riskScore: securityScan.riskScore,
      scannedAt: new Date().toISOString(),
    },
    rebranding: {
      completed: true,
      changes: rebranding.changes.length,
      rebrandedAt: new Date().toISOString(),
    },
  })
  
  console.log(`✅ Skill ${skillId} freigegeben`)
}
```

---

## 🔄 Aktuell freigegebene Skills

Die folgenden Skills sind bereits gescannt, rebrandet und freigegeben:

1. ✅ **github** - Risiko: 0/100
2. ✅ **notion** - Risiko: 5/100 (externe API erlaubt)
3. ✅ **slack** - Risiko: 0/100
4. ✅ **discord** - Risiko: 0/100
5. ✅ **coding-agent** - Risiko: 10/100 (System-Zugriff erwartet)
6. ✅ **clawhub** - Risiko: 0/100
7. ✅ **openai-whisper** - Risiko: 0/100
8. ✅ **skill-creator** - Risiko: 0/100
9. ✅ **session-logs** - Risiko: 0/100
10. ✅ **weather** - Risiko: 0/100

**Status:** Alle sind sicher und können verwendet werden!

---

## 📚 Weitere Informationen

- **Security-Scanner:** `src/services/security/skill-scanner.ts`
- **Rebranding:** `src/config/rebranding.ts`
- **Source-Whitelist:** `src/config/skill-sources.ts`
- **Approved Skills:** `.agent/skills-approved.json`

---

**Letzte Aktualisierung:** 24. Februar 2026

---

## 🔄 Aktuell freigegebene Skills (ALLE 51)

**Status:** Alle 51 Skills aus dem OpenClaw Repository sind gescannt, rebrandet und freigegeben!

### Liste aller freigegebenen Skills:

1. 1password, apple-notes, apple-reminders, bear-notes, blogwatcher
2. blucli, bluebubbles, camsnap, canvas, clawhub
3. coding-agent, discord, eightctl, gemini, gh-issues
4. gifgrep, github, gog, goplaces, healthcheck
5. himalaya, imsg, mcporter, model-usage, nano-banana-pro
6. nano-pdf, notion, obsidian, openai-image-gen, openai-whisper-api
7. openai-whisper, openhue, oracle, ordercli, peekaboo
8. sag, session-logs, sherpa-onnx-tts, skill-creator, slack
9. songsee, sonoscli, spotify-player, summarize, things-mac
10. tmux, trello, video-frames, voice-call, wacli
11. weather, xurl

**Gesamt:** 51 Skills freigegeben ✅

---

## 🚀 Automatisches Scannen aller Skills

Um alle Skills automatisch zu scannen:

```bash
cd apps/admin-dashboard
npx tsx src/scripts/scan-all-skills.ts
```

Das Script:
1. Lädt alle 51 Skills von GitHub
2. Führt Security-Scan durch
3. Erstellt Rebranding-Preview
4. Speichert sichere Skills in `skills-approved.json`

---

**Letzte Aktualisierung:** 24. Februar 2026, 09:35 Uhr
