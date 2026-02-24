# Rebranding & Freigabe - Anleitung

**Wo findest du das Rebranding und kannst es freigeben?**

---

## 📍 Zugriff auf Rebranding & Freigabe

### 1. **Admin Dashboard öffnen**
- Öffne das Admin Dashboard in deinem Browser
- Logge dich ein (falls erforderlich)

### 2. **Skill-Bibliothek öffnen**
- Klicke auf den Button **"Skill-Bibliothek"** im Header
- Die Skill-Bibliothek öffnet sich als Modal

### 3. **Skill auswählen**
- Durchsuche die verfügbaren Skills
- Klicke auf **"Installieren"** bei dem Skill, den du freigeben möchtest

### 4. **Rebranding-Preview wird angezeigt**
- **Automatisch** öffnet sich das **Rebranding & Sicherheitsprüfung** Modal
- Hier siehst du:
  - ✅ **Security Scan Ergebnis** (Sicher, Warnung, oder Blockiert)
  - 📝 **Gefundene Änderungen** (z.B. "OpenClaw → Activi (5x)")
  - 📄 **Original vs Rebranded** (Side-by-Side Vergleich)

### 5. **Rebranding prüfen**
- Prüfe die Änderungen im Vergleich (Original links, Rebranded rechts)
- Prüfe das Security Scan Ergebnis
- Lies die Warnungen (falls vorhanden)

### 6. **Freigabe**
- **Genehmigen & Veröffentlichen** → Skill wird freigegeben und zur Installation weitergeleitet
- **Ablehnen** → Skill wird nicht freigegeben, zurück zur Liste

---

## 🔒 Sicherheitsprüfung

**Wichtig:** Skills werden automatisch geprüft auf:

- 🚫 **Blockiert bei:**
  - Versteckte Secrets/Passwörter
  - System-Zugriff ohne Berechtigung
  - Datenversand an externe URLs (außer erlaubte Domains)
  - Zugriff auf interne Netzwerke
  - Backdoors/Malware

- ⚠️ **Warnung bei:**
  - Verdächtige Patterns (niedriges Risiko)
  - Ungewöhnliche Code-Strukturen

- ✅ **Sicher:**
  - Keine Sicherheitsprobleme gefunden

**Blockierte Skills können NICHT freigegeben werden!**

---

## 📋 Workflow

```
1. Skill-Bibliothek öffnen
   ↓
2. Skill auswählen → "Installieren" klicken
   ↓
3. Rebranding-Preview wird automatisch angezeigt
   ↓
4. Security Scan prüfen
   ↓
5. Rebranding-Änderungen prüfen
   ↓
6. Genehmigen oder Ablehnen
   ↓
7. Bei Genehmigung → Agent-Auswahl
   ↓
8. Skill wird installiert
```

---

## 🎯 Was wird rebrandet?

- `OpenClaw` → `Activi`
- `openclaw` → `activi`
- `ClawHub` → `Activi Hub`
- `openclaw.ai` → `activi.ai`
- `github.com/openclaw/` → `github.com/activi/`
- Und weitere Marken-Referenzen

**Alle Änderungen werden im Preview angezeigt!**

---

## ⚙️ Technische Details

### API-Endpunkt
```
POST /api/skills/preview-rebranding
Body: { skillId: string, source: string }
```

### Komponenten
- `SkillLibrary.tsx` - Hauptkomponente
- `RebrandingPreview.tsx` - Preview-Komponente
- `rebranding.ts` - Rebranding-Logik
- `skill-scanner.ts` - Security-Scanner

---

## ❓ Häufige Fragen

**Q: Kann ich ein Rebranding manuell anpassen?**  
A: Ja, bearbeite die Regeln in `src/config/rebranding.ts`

**Q: Was passiert bei Ablehnung?**  
A: Skill wird nicht freigegeben, zurück zur Skill-Liste

**Q: Kann ich ein bereits freigegebenes Skill erneut prüfen?**  
A: Ja, klicke erneut auf "Installieren" für das Preview

**Q: Werden blockierte Skills gespeichert?**  
A: Nein, blockierte Skills werden nicht installiert

---

**Letzte Aktualisierung:** 24. Februar 2026
