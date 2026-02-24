# OpenClaw Skills - Direkte URLs zum Prüfen

## 🔍 Haupt-Quellen

### 1. OpenClaw Skills Directory (Empfohlen)
**URL:** https://openclawskills.org  
**Skills:** 6,315 Skills  
**Features:** Suche, Filter, Kategorien, Dependencies, Risk-Labels  
**Direkter Link:** https://openclawskills.org/skills

**Kategorien:**
- Personal Productivity: https://openclawskills.org/skills?category=productivity
- Developer Tools: https://openclawskills.org/skills?category=dev
- Data Processing: https://openclawskills.org/skills?category=data
- Web & Research: https://openclawskills.org/skills?category=web
- Content & Marketing: https://openclawskills.org/skills?category=content

---

### 2. GitHub Repository (Archiv)
**URL:** https://github.com/openclaw/skills  
**Skills-Verzeichnis:** https://github.com/openclaw/skills/tree/main/skills  
**Raw-API:** https://api.github.com/repos/openclaw/skills/contents/skills

**Beispiel-Skill-URL:**
- Skill-Verzeichnis: https://github.com/openclaw/skills/tree/main/skills/[skill-name]
- SKILL.md direkt: https://raw.githubusercontent.com/openclaw/skills/main/skills/[skill-name]/SKILL.md

---

### 3. ClawHub (Offizielles Registry)
**URL:** https://clawhub.com  
**Skills:** 5,700+ Skills  
**CLI-Tool:** `npm i -g clawhub`

---

## 📋 Wie prüfen?

### Option 1: OpenClaw Skills Directory
1. Gehe zu: https://openclawskills.org/skills
2. Suche nach Skill-Namen oder Kategorie
3. Klicke auf Skill → siehst Dependencies, Risk-Level, Source-Link
4. Folge Source-Link zu GitHub/ClawHub

### Option 2: GitHub direkt
1. Gehe zu: https://github.com/openclaw/skills/tree/main/skills
2. Durchsuche Skill-Verzeichnisse
3. Öffne Skill-Ordner → prüfe SKILL.md
4. Prüfe Inhalt, Dependencies, Risk-Level

### Option 3: ClawHub CLI
```bash
npm i -g clawhub
clawhub search "skill name"
clawhub info <skill-name>  # Zeigt Details ohne Installation
```

---

## ⚠️ Wichtige Hinweise

1. **Nicht alle Skills sind sicher** - prüfe Risk-Labels
2. **Dependencies prüfen** - manche brauchen API-Keys
3. **Format kompatibel** - OpenClaw Skills nutzen auch SKILL.md Format
4. **Nicht automatisch installieren** - erst prüfen, dann kopieren

---

## 🔗 Nützliche Links

- **OpenClaw Docs:** https://docs.openclaw.ai
- **ClawHub Docs:** https://docs.openclaw.ai/tools/clawhub
- **Skills CLI Docs:** https://docs.openclaw.ai/cli/skills
- **GitHub Issues:** https://github.com/openclaw/skills/issues

---

**Letzte Aktualisierung:** 24. Februar 2026
