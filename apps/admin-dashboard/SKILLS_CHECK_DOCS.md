# Skills Check Dokumentation

**Erklärung des `activi skills check` Befehls**

**URL:** `http://localhost:3000/admin/skills-check`

---

## Übersicht

Diese Seite erklärt, was der `activi skills check` Befehl macht und wie er verwendet wird.

---

## Was macht `activi skills check`?

Der Befehl prüft:

1. ✅ **Ob alle Skills verfügbar sind** - Prüft ob alle referenzierten Skills installiert sind
2. ✅ **Ob alle Anforderungen erfüllt sind** - Prüft Dependencies, Tools, APIs, etc.
3. ✅ **Ob Skills einsatzbereit sind** - Validiert Konfiguration und Verfügbarkeit
4. ✅ **Welche Skills fehlen** - Zeigt fehlende Skills und deren Anforderungen

---

## Verwendung

```bash
# Basis-Check
activi skills check

# Mit Eligible-Filter (nur einsatzbereite Skills)
activi skills check --eligible

# Skills auflisten
activi skills list

# Nur Eligible Skills
activi skills list --eligible
```

---

## Was wird geprüft?

### 1. Skill-Verfügbarkeit
- Ist der Skill installiert? (`SKILL.md` vorhanden?)
- Ist der Skill im richtigen Verzeichnis?
- Ist der Skill korrekt formatiert?

### 2. Dependencies & Anforderungen
- **Tools:** CLI-Tools installiert? (z.B. `gcloud`, `gog`, `curl`)
- **APIs:** API-Keys konfiguriert? (z.B. GitHub Token, Notion Token)
- **Services:** Services verfügbar? (z.B. Redis, PostgreSQL, Gateway)
- **Config:** Konfiguration vollständig? (z.B. `hooks.enabled`, `cron.enabled`)
- **Permissions:** Nötige Berechtigungen vorhanden?

### 3. Eligibility (Einsatzbereitschaft)
- Sind alle Anforderungen erfüllt?
- Ist der Skill konfiguriert und einsatzbereit?
- Gibt es keine Blocking-Issues?

---

## Konkrete Empfehlung

**Workflow:**

1. Starte mit `activi skills check` in deinem wichtigsten Projekt
2. Behebe alle fehlenden Skill-Anforderungen
3. Definiere anschließend in Activi einen festen Standard-Workflow für deinen 4-Agent-Swarm
4. Inkludiere kurze Rollen-Prompts für jeden Agenten

---

## Original-Quelle

Basierend auf: OpenClaw Skills-Dokumentation

---

**Erstellt:** 24. Februar 2026
