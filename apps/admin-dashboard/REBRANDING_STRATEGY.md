# Rebranding-Strategie für Skills

## 🎯 Ziel

Alle Skills von externen Quellen werden automatisch rebrandet, sodass:
- ✅ Keine OpenClaw-Referenzen sichtbar sind
- ✅ Alle Marken werden zu "Activi"
- ✅ URLs werden angepasst
- ✅ User sehen nur "Activi Skills"

---

## 📋 Rebranding-Regeln

### 1. Markennamen

| Original | Rebranded | Beschreibung |
|----------|-----------|--------------|
| `OpenClaw` | `Activi` | Hauptmarke |
| `openclaw` | `activi` | Kleinbuchstaben |
| `ClawHub` | `Activi Hub` | Registry-Name |
| `clawhub` | `activi-hub` | Registry (klein) |

### 2. URLs

| Original | Rebranded |
|----------|-----------|
| `openclaw.ai` | `activi.ai` |
| `clawhub.com` | `activi-hub.com` |
| `clawdhub.com` | `activi-hub.com` |
| `openclawskills.org` | `activi-skills.org` |
| `docs.openclaw.ai` | `docs.activi.ai` |
| `github.com/openclaw/` | `github.com/activi/` |

### 3. YAML Frontmatter

- Keys: `"openclaw":` → `"activi":`
- Values: Werden ebenfalls rebrandet

---

## 🔄 Beispiel

### Vorher (Original):
```markdown
---
name: github
description: Use GitHub CLI for repository management. OpenClaw skill.
---

# GitHub Skill

This skill uses the GitHub CLI (gh) to interact with repositories.
Visit https://openclaw.ai for more information.

See also: https://docs.openclaw.ai/skills
```

### Nachher (Rebranded):
```markdown
---
name: github
description: Use GitHub CLI for repository management. Activi skill.
---

# GitHub Skill

This skill uses the GitHub CLI (gh) to interact with repositories.
Visit https://activi.ai for more information.

See also: https://docs.activi.ai/skills
```

---

## 🛠️ Implementierung

### Konfiguration

**Datei:** `src/config/rebranding.ts`

- Zentrale Rebranding-Regeln
- Funktionen: `rebrandContent()`, `previewRebranding()`
- Änderungen werden gezählt und geloggt

### Verwendung

1. **Beim Laden:** Skills werden automatisch rebrandet
2. **Bei Installation:** Content wird rebrandet gespeichert
3. **Preview:** Admin kann Preview sehen vor Veröffentlichung

### Preview-System

**API:** `POST /api/skills/preview-rebranding`

- Zeigt Original vs Rebranded
- Listet alle Änderungen
- **WICHTIG:** Nur für Preview, keine Installation!

---

## ✅ Genehmigungs-Workflow

1. **Admin lädt Skill** → Preview wird generiert
2. **Admin prüft Preview** → Sieht alle Änderungen
3. **Admin genehmigt** → Skill wird veröffentlicht
4. **Admin lehnt ab** → Skill wird NICHT veröffentlicht

**WICHTIG:** Skills werden NUR veröffentlicht nach expliziter Genehmigung!

---

## 📊 Änderungs-Tracking

Jede Rebranding-Regel zählt ihre Treffer:

```json
{
  "changes": [
    { "rule": "OpenClaw → Activi", "matches": 5 },
    { "rule": "openclaw.ai → activi.ai", "matches": 2 }
  ]
}
```

---

## ⚙️ Anpassung

### Regel hinzufügen:

```typescript
{
  search: /NeueReferenz/gi,
  replace: 'NeueErsetzung',
  description: 'Neue Referenz → Neue Ersetzung',
}
```

### Regel deaktivieren:

Kommentiere Regel in `REBRANDING_RULES` aus.

---

## 🔒 Sicherheit

- ✅ Rebranding passiert NUR bei erlaubten Quellen
- ✅ Preview zeigt alle Änderungen transparent
- ✅ Genehmigung erforderlich vor Veröffentlichung
- ✅ Original wird nicht überschrieben (nur Kopie)

---

**Letzte Aktualisierung:** 24. Februar 2026
