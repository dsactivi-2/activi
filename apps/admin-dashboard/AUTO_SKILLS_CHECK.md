# Automatischer Skills-Check nach Installation

**Erstellt:** 24. Februar 2026

---

## Übersicht

Automatisches System das nach jeder Skill-Installation einen Skills-Check durchführt:

- **Für Teams:** 10 Minuten nach letzter Skill-Installation
- **Für Coordinator:** 20 Minuten nach letzter Skill-Installation

---

## Funktionsweise

### 1. **Nach Skill-Installation**

Wenn ein Skill installiert wird:

```typescript
installSkillForAgent(skillId, agentId)
  → scheduleAutoCheck(teamId, agentId, role)
```

### 2. **Timer-basiert**

- **Team-Agenten:** Check nach 10 Minuten
- **Coordinator:** Check nach 20 Minuten

### 3. **Debouncing**

Wenn innerhalb des Zeitraums ein weiterer Skill installiert wird, wird der Timer zurückgesetzt.

---

## Verwendung

### Automatisch

Das System läuft automatisch nach jeder Skill-Installation. Keine manuelle Aktion nötig.

### Status abrufen

```bash
GET /api/skills/auto-check
```

**Response:**
```json
{
  "checks": [
    {
      "teamId": "default",
      "agentId": "researcher",
      "role": "team",
      "scheduledAt": "2026-02-24T08:00:00Z",
      "remainingMinutes": 8
    }
  ]
}
```

### Check abbrechen

```bash
DELETE /api/skills/auto-check
Body: { "teamId": "default", "agentId": "researcher" }
```

---

## Konfiguration

### Delays

```typescript
const CHECK_DELAYS = {
  team: 10 * 60 * 1000,        // 10 Minuten
  coordinator: 20 * 60 * 1000, // 20 Minuten
}
```

### Agent-Rolle erkennen

1. Aus Agent-Service laden (falls verfügbar)
2. Fallback: Pattern-Matching auf Agent-ID
   - `coordinator` oder `coord` → Coordinator
   - Sonst → Team

---

## Skills-Check Ausführung

### 1. CLI (bevorzugt)

```bash
activi skills check
```

### 2. Interner Fallback

Falls CLI nicht verfügbar, wird ein interner Check durchgeführt:
- Prüft ob Skills-Verzeichnis existiert
- Prüft ob `SKILL.md` Dateien vorhanden sind
- Listet gefundene Skills auf

---

## Logging

Alle Checks werden geloggt:

```
[AUTO-CHECK] Geplant für team researcher in 10 Minuten
[AUTO-CHECK] Führe Skills-Check aus für team researcher (Team: default)...
[AUTO-CHECK] Skills-Check abgeschlossen für team researcher
```

---

## Integration

### Installer

`installSkillForAgent()` plant automatisch einen Check nach erfolgreicher Installation.

### API

- `GET /api/skills/auto-check` - Status abrufen
- `DELETE /api/skills/auto-check` - Check abbrechen

---

## Erweiterungen (TODO)

- [ ] Ergebnisse in Datenbank speichern
- [ ] Notifications bei fehlenden Anforderungen
- [ ] Webhook-Integration für externe Systeme
- [ ] Dashboard-Integration für Status-Anzeige

---

**Letzte Aktualisierung:** 24. Februar 2026
