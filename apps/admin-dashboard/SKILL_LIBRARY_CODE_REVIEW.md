# Code-Review: Skill-Bibliothek-Implementierung

**Datum:** 24.02.2025  
**Projekt:** admin-dashboard  
**Scope:** Skill-Bibliothek, Rebranding, Security, APIs

---

## Executive Summary

| Kategorie | Bewertung | Status |
|-----------|-----------|--------|
| **Sicherheit** | 7/10 | Verbesserungswürdig |
| **Code-Qualität** | 5/10 | Kritische Build-Fehler |
| **Funktionalität** | 6/10 | Teilweise unvollständig |
| **Rebranding** | 8/10 | Gut implementiert |

**Build-Status:** ❌ **FEHLGESCHLAGEN** – Projekt kompiliert nicht

---

## 1. Kritische Probleme

### 1.1 Build-Blocker: Fehlende Exports (library.ts)

**Datei:** `src/services/skills/library.ts`  
**Problem:** `getPublicSkillsConfig` und `loadAndRebrandSkill` werden von `installer.ts` importiert, sind aber **nicht exportiert**.

```
Attempted import error: 'getPublicSkillsConfig' is not exported from './library'
Attempted import error: 'loadAndRebrandSkill' is not exported from './library'
```

**Fix:** Beide Funktionen in `library.ts` exportieren:
```typescript
export async function getPublicSkillsConfig(): Promise<...>
export async function loadAndRebrandSkill(...): Promise<...>
```

---

### 1.2 requireAuth() – Falscher Aufruf

**Dateien:** Alle API-Routes (install, preview-rebranding, security-scan, agents/list)  
**Problem:** `requireAuth()` wird ohne Parameter aufgerufen, erwartet aber `request: NextRequest`.

```typescript
// Aktuell (falsch):
await requireAuth()

// Erwartet:
export async function requireAuth(request: NextRequest): Promise<...>
```

**Betroffene Dateien:**
- `src/app/api/agents/list/route.ts` – GET hat kein Request-Argument
- `src/app/api/skills/install/route.ts`
- `src/app/api/skills/preview-rebranding/route.ts`
- `src/app/api/skills/security-scan/route.ts`

**Fix:** Route-Handler anpassen und Request übergeben:
```typescript
// agents/list/route.ts
export async function GET(request: NextRequest) {
  const auth = await requireAuth(request)
  if (auth instanceof NextResponse) return auth
  // ...
}
```

---

### 1.3 Path-Traversal-Risiko: skillId nicht validiert

**Dateien:** installer.ts, preview-rebranding/route.ts, security-scan/route.ts, library.ts  
**Problem:** `skillId` aus User-Input wird direkt in Pfade eingebaut:

```typescript
const skillPath = join(process.cwd(), '.agent/skills', skillId, 'SKILL.md')
```

Ein Angreifer könnte `skillId: "../../../etc/passwd"` senden (bei manipuliertem Client).

**Fix:** Whitelist-Validierung vor Pfadnutzung:
```typescript
function isValidSkillId(id: string): boolean {
  return /^[a-zA-Z0-9_-]+$/.test(id) && !id.includes('..') && id.length < 100
}
if (!isValidSkillId(skillId)) {
  return NextResponse.json({ error: 'Ungültige skillId' }, { status: 400 })
}
```

---

### 1.4 security-scan: User-Content ohne Größenlimit

**Datei:** `src/app/api/skills/security-scan/route.ts`  
**Problem:** Option 1 erlaubt beliebig großen `content` im Request-Body → DoS-Risiko.

**Fix:** Max. Content-Größe prüfen (z.B. 500KB):
```typescript
if (content && content.length > 500_000) {
  return NextResponse.json({ error: 'Content zu groß' }, { status: 413 })
}
```

---

## 2. Hohe Priorität

### 2.1 RebrandingPreview nicht integriert

**Problem:** `RebrandingPreview.tsx` existiert, wird aber **nirgends** in `SkillLibrary.tsx` verwendet. User können vor der Installation keinen Preview sehen.

**Fix:** RebrandingPreview in den Install-Flow einbinden (z.B. vor Agent-Auswahl oder als Tab).

---

### 2.2 skill-security Middleware nicht eingebunden

**Datei:** `src/middleware.ts`  
**Problem:** `skillSecurityMiddleware` aus `skill-security.ts` wird **nicht** in der Haupt-Middleware aufgerufen. Die Skill-spezifischen Checks laufen nicht.

**Fix:** In `middleware.ts` für `/api/skills/*` die `skillSecurityMiddleware` aufrufen, oder die Logik dort integrieren.

---

### 2.3 library/route.ts: Auth auskommentiert

**Datei:** `src/app/api/skills/library/route.ts`  
**Problem:** `requireAuth()` ist auskommentiert – die Skill-Liste ist ohne Login abrufbar.

```typescript
// await requireAuth()
```

**Bewertung:** Kann gewollt sein (öffentliche Skill-Liste). Wenn nicht: Auth aktivieren.

---

### 2.4 install/route: source aus Body ignoriert

**Problem:** `source` wird aus dem Body gelesen und validiert, aber **nicht** an `installSkillForAgent` übergeben. Die Installation nutzt ausschließlich die Config (`getPublicSkillsConfig`). Ein Client könnte `source` mitschicken – wird geprüft, aber nicht genutzt. Inkonsistenz.

---

### 2.5 agents/list.ts: Imports am Dateiende

**Datei:** `src/services/agents/list.ts`  
**Problem:** Imports stehen am Ende der Datei (Zeilen 35–36), Verstoß gegen Best Practices.

```typescript
import { readdirSync, statSync, existsSync } from 'fs'
import { join } from 'path'
```

**Fix:** Imports an den Dateianfang verschieben.

---

## 3. Mittlere Priorität

### 3.1 isUrlFromAllowedSource: Lokale Quelle zu permissiv

**Datei:** `src/config/skill-sources.ts`  
**Problem:** Für `type: 'local'` gilt:
```typescript
if (url.startsWith('/') || !url.includes('://')) {
  return true
}
```
Jede relative URL oder jeder String ohne `://` wird erlaubt. Bei falscher Verwendung könnte das zu Lücken führen.

**Empfehlung:** Für `local` nur explizit erlaubte Pfade zulassen (z.B. `join(process.cwd(), '.agent/skills', ...)`).

---

### 3.2 Duplizierter Code: loadSkillContent

**Problem:** `loadSkillContent` und `fetchSkillFromGitHub` sind in drei Dateien nahezu identisch:
- `preview-rebranding/route.ts`
- `security-scan/route.ts`
- `library.ts` / `installer.ts`

**Fix:** Gemeinsame Utility z.B. in `src/services/skills/loader.ts` extrahieren.

---

### 3.3 library.ts: rebrandSkillContent ungenutzt

**Problem:** `rebrandSkillContent` wird in `loadAndRebrandSkill` definiert, aber der Skill-Inhalt wird **nicht** rebrandet – nur Frontmatter geparst. Die Funktion `rebrandSkillContent` wird in `loadAndRebrandSkill` nicht aufgerufen.

**Prüfung:** In `loadAndRebrandSkill` wird `parseFrontmatter` genutzt, aber kein `rebrandContent`/`rebrandSkillContent` auf den geladenen Inhalt angewendet. Der zurückgegebene Skill enthält nur Metadaten, keinen Content. Rebranding passiert erst in `installer.getRebrandedSkillContent`. Für die Library-Liste ist das OK, aber die Funktion `rebrandSkillContent` in library.ts ist tot.

---

### 3.4 Rebranding: Tippfehler "clawdhub"

**Datei:** `src/config/rebranding.ts`  
**Problem:** Regel für `clawdhub.com` (Zeile 65) – vermutlich Tippfehler für `clawhub.com`. Prüfen ob gewollt.

---

## 4. Niedrige Priorität

### 4.1 SkillLibrary: Kein Error-State im UI

**Problem:** Bei `loadSkills()` und `loadAgents()` wird nur `console.error` genutzt. Der User sieht bei Fehlern keine Meldung.

**Fix:** Error-State mit `useState` und Anzeige im UI.

---

### 4.2 SkillLibrary: installed-Status nur clientseitig

**Problem:** `installed: false` wird serverseitig immer gesetzt (library/route.ts). Der echte Installationsstatus wird nicht aus dem Dateisystem/DB geladen.

---

### 4.3 validateSkillInstallRequest ungenutzt

**Datei:** `src/middleware/skill-security.ts`  
**Problem:** `validateSkillInstallRequest` prüft `request.body`, das im Edge-Kontext ein Stream ist und nicht geparst werden kann. Die Funktion wird nirgends aufgerufen.

---

## 5. Sicherheits-Bewertung

| Aspekt | Status | Anmerkung |
|--------|--------|-----------|
| Whitelist skill-sources | ✅ | Korrekt umgesetzt |
| Security-Scanner | ✅ | Verdächtige Patterns abgedeckt |
| Blockierung bei Risiko | ✅ | `blocked` und `isSkillSafe` genutzt |
| Path-Traversal | ⚠️ | skillId nicht validiert |
| Auth auf APIs | ⚠️ | requireAuth-Signatur falsch |
| Source-Validierung | ✅ | isSourceAllowed in allen relevanten Stellen |
| DoS (Content-Größe) | ⚠️ | security-scan ohne Limit |

---

## 6. Rebranding-Bewertung

| Aspekt | Status |
|--------|--------|
| OpenClaw → Activi | ✅ |
| ClawHub → Activi Hub | ✅ |
| URLs (openclaw.ai, clawhub.com) | ✅ |
| GitHub-Repos | ✅ |
| previewRebranding | ✅ |
| Integration in UI | ❌ RebrandingPreview nicht eingebunden |

---

## 7. Code-Qualität

| Aspekt | Bewertung |
|--------|-----------|
| Type-Safety | Gut (Interfaces vorhanden) |
| Error-Handling | Teilweise (catch ohne strukturierte Fehlerbehandlung) |
| Konsistenz | Mittelmäßig (Duplikate, Import-Reihenfolge) |
| Best Practices | Verbesserungswürdig |
| AGENTS.md Regel 14 | ⚠️ Credentials nicht hardcoded – OK |
| AGENTS.md Regel 15 | ⚠️ try/catch vorhanden, aber teils generisch |

---

## 8. Empfohlene Reihenfolge der Fixes

1. **Sofort:** Exports in library.ts + requireAuth-Aufrufe → Build wiederherstellen
2. **Kurzfristig:** skillId-Validierung (Path-Traversal)
3. **Kurzfristig:** Content-Größenlimit in security-scan
4. **Mittelfristig:** RebrandingPreview in SkillLibrary integrieren
5. **Mittelfristig:** skill-security in Middleware einbinden
6. **Mittelfristig:** loadSkillContent zentralisieren
7. **Optional:** Error-States im UI, installed-Status serverseitig

---

## 9. Zusammenfassung

Die Skill-Bibliothek hat eine solide Grundlage (Whitelist, Security-Scanner, Rebranding), aber es gibt **kritische Build-Fehler** und **Sicherheitslücken** (Path-Traversal, fehlende Content-Limits). Die Integration von RebrandingPreview und der skill-security-Middleware fehlt.

**Priorität:** Zuerst Build reparieren, dann Sicherheit und Integration schrittweise verbessern.
