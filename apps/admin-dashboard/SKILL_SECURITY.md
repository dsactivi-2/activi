# 🔒 Skill-Sicherheit: Strikte Quellen-Whitelist

## ⚠️ KRITISCH: Nur erlaubte Quellen!

**Diese Regel ist ABSOLUT VERBINDLICH und wird überall durchgesetzt!**

---

## Sicherheits-Regeln

### ✅ ERLAUBT:
- **NUR** Quellen aus `src/config/skill-sources.ts`
- **NUR** aktivierte Quellen (`enabled: true`)
- **NUR** lokale Skills (wenn `local` erlaubt)

### ❌ BLOCKIERT:
- **ALLE** anderen Quellen
- **ALLE** nicht-whitelisted URLs
- **ALLE** direkten GitHub-Links (außer erlaubt)
- **ALLE** externe APIs (außer erlaubt)

---

## Implementierung

### 1. Whitelist-Konfiguration

**Datei:** `src/config/skill-sources.ts`

```typescript
export const ALLOWED_SKILL_SOURCES: AllowedSource[] = [
  {
    id: 'local',
    name: 'Lokale Skills',
    type: 'local',
    enabled: true, // NUR wenn erlaubt!
  },
  // Alle anderen Quellen sind DEAKTIVIERT!
]
```

### 2. Validierung überall

**Jede Funktion prüft die Whitelist:**

```typescript
// ❌ FALSCH (wird blockiert):
const source = 'openclaw-repo' // Nicht in Whitelist
if (!isSourceAllowed(source)) {
  throw new Error('[SECURITY] Quelle nicht erlaubt')
}

// ✅ RICHTIG:
const source = 'local' // In Whitelist
if (!isSourceAllowed(source)) {
  throw new Error('[SECURITY] Quelle nicht erlaubt')
}
```

### 3. URL-Validierung

**Alle URLs werden geprüft:**

```typescript
const url = 'https://raw.githubusercontent.com/...'
if (!isUrlFromAllowedSource(url)) {
  throw new Error('[SECURITY] URL nicht erlaubt')
}
```

---

## Wo wird validiert?

### ✅ Backend Services:
- `src/services/skills/library.ts` - Lädt Skills
- `src/services/skills/installer.ts` - Installiert Skills
- `src/app/api/skills/library/route.ts` - API Endpoint
- `src/app/api/skills/install/route.ts` - Install API

### ✅ Konfiguration:
- `src/config/skill-sources.ts` - Whitelist-Definition
- `src/middleware/skill-security.ts` - Middleware-Checks

### ✅ Start-Validierung:
- `src/app/layout.tsx` - Validiert beim App-Start

---

## Quellen aktivieren/deaktivieren

### Quellen aktivieren:

1. Öffne `src/config/skill-sources.ts`
2. Setze `enabled: true` für gewünschte Quelle
3. **WICHTIG:** Nur Quellen aktivieren, die du erlaubst!

### Quellen deaktivieren:

1. Setze `enabled: false` in `skill-sources.ts`
2. Oder entferne Eintrag komplett

### Neue Quelle hinzufügen:

```typescript
{
  id: 'meine-quelle',
  name: 'Meine Quelle',
  baseUrl: 'https://example.com/skills',
  type: 'github-directory',
  enabled: true, // NUR wenn erlaubt!
}
```

---

## Sicherheits-Logs

Alle Sicherheits-Verletzungen werden geloggt:

```
[SECURITY] Blockierte Quelle: openclaw-repo
[SECURITY] Blockierte URL: https://...
[SECURITY] Quelle nicht erlaubt: ...
```

**Prüfe Logs regelmäßig!**

---

## Testen

### Test: Erlaubte Quelle
```typescript
const source = 'local'
isSourceAllowed(source) // true
```

### Test: Blockierte Quelle
```typescript
const source = 'openclaw-repo' // Nicht in Whitelist
isSourceAllowed(source) // false → Fehler!
```

### Test: URL-Validierung
```typescript
const url = 'https://raw.githubusercontent.com/openclaw/...'
isUrlFromAllowedSource(url) // false → Blockiert!
```

---

## ⚠️ WICHTIGE HINWEISE

1. **NIE** Quellen direkt im Code hardcoden
2. **IMMER** `isSourceAllowed()` verwenden
3. **IMMER** `isUrlFromAllowedSource()` für URLs
4. **NIE** Fallbacks zu anderen Quellen
5. **IMMER** Logs prüfen bei Fehlern

---

## Standard-Konfiguration

**Aktuell aktiviert:**
- ✅ `local` - Nur lokale Skills

**Aktuell deaktiviert:**
- ❌ `openclaw-repo` - GitHub Repository
- ❌ `openclaw-skills-archive` - Skills Archive
- ❌ `clawhub` - ClawHub Registry
- ❌ Alle anderen Quellen

**Um Quellen zu aktivieren:**
1. Öffne `src/config/skill-sources.ts`
2. Setze `enabled: true`
3. **NUR wenn du es erlaubst!**

---

**Letzte Aktualisierung:** 24. Februar 2026  
**Sicherheits-Level:** 🔒 MAXIMUM
