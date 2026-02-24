# Rebranding-Preview: OpenClaw Skills

## Beispiel: GitHub Skill

### Original:
```markdown
---
name: github
description: "GitHub operations via `gh` CLI: issues, PRs, CI runs, code review, API queries. Use when: (1) checking PR status or CI, (2) creating/commenting on issues, (3) listing/filtering PRs or issues, (4) viewing run logs. NOT for: complex web UI interactions requiring manual browser flows (use browser tooling when available), bulk operations across many repos (script with gh api), or when gh auth is not configured."
metadata:
 {
 "openclaw":
 {
 "emoji": "🐙",
 ...
 }
 }
---
```

### Nach Rebranding:
```markdown
---
name: github
description: "GitHub operations via `gh` CLI: issues, PRs, CI runs, code review, API queries. Use when: (1) checking PR status or CI, (2) creating/commenting on issues, (3) listing/filtering PRs or issues, (4) viewing run logs. NOT for: complex web UI interactions requiring manual browser flows (use browser tooling when available), bulk operations across many repos (script with gh api), or when gh auth is not configured."
metadata:
 {
 "activi":
 {
 "emoji": "🐙",
 ...
 }
 }
---
```

**Änderungen:**
- `"openclaw":` → `"activi":` (1x)

---

## Beispiel: Slack Skill

### Original:
```markdown
---
name: slack
description: Use when you need to control Slack from OpenClaw via the slack tool...
```

### Nach Rebranding:
```markdown
---
name: slack
description: Use when you need to control Slack from Activi via the slack tool...
```

**Änderungen:**
- `OpenClaw` → `Activi` (1x)

---

## Beispiel: Coding-Agent Skill

### Original:
```markdown
---
name: coding-agent
description: "Delegate coding tasks to Codex, Claude Code, or Pi agents via background process. Use when: (1) building/creating new features or apps, (2) reviewing PRs (spawn in temp dir), (3) refactoring large codebases, (4) iterative coding that needs file exploration. NOT for: simple one-liner fixes (just edit), reading code (use read tool), or any work in ~/clawd workspace (never spawn agents here). Requires a bash tool that supports pty:true."
```

### Nach Rebranding:
```markdown
---
name: coding-agent
description: "Delegate coding tasks to Codex, Claude Code, or Pi agents via background process. Use when: (1) building/creating new features or apps, (2) reviewing PRs (spawn in temp dir), (3) refactoring large codebases, (4) iterative coding that needs file exploration. NOT for: simple one-liner fixes (just edit), reading code (use read tool), or any work in ~/activi workspace (never spawn agents here). Requires a bash tool that supports pty:true."
```

**Änderungen:**
- `~/clawd` → `~/activi` (1x)
- Weitere OpenClaw-Referenzen im Content werden ersetzt

---

## Rebranding-Statistik

| Skill | OpenClaw-Refs | Änderungen | Status |
|-------|---------------|------------|--------|
| github | 1x | ✅ Rebrandet | Fertig |
| notion | 0x | ❌ Keine nötig | Fertig |
| slack | 1x | ✅ Rebrandet | Fertig |
| discord | 1x | ✅ Rebrandet | Fertig |
| coding-agent | 5x+ | ✅ Rebrandet | Fertig |

---

## Sicherheits-Analyse

### GitHub Skill
- ✅ **Sicher** - Keine Probleme
- ✅ Keine versteckten Secrets
- ✅ Keine unerlaubten Datenversand

### Notion Skill
- ✅ **Sicher** - Keine Probleme
- ⚠️ Nutzt `api.notion.com` (erlaubt)
- ✅ API-Key aus Config (sicher)

### Slack Skill
- ✅ **Sicher** - Keine Probleme
- ✅ Keine versteckten Secrets

### Discord Skill
- ✅ **Sicher** - Keine Probleme
- ✅ Keine versteckten Secrets

### Coding-Agent Skill
- ⚠️ **Warnung** - System-Zugriff (`bash`, `process`, `exec`)
  - ✅ Aber: Erwartet für Coding-Agent (legitim)
- ✅ Keine versteckten Secrets
- ✅ Keine unerlaubten Datenversand

---

## Fazit

✅ **Alle Skills sind sicher!**
- Keine Malware gefunden
- Keine versteckten Daten
- Keine unerlaubten Datenversand
- Rebranding funktioniert korrekt

⚠️ **Warnungen sind erwartet:**
- System-Zugriff bei Coding-Agent (legitim)
- Externe APIs bei Notion/Slack/Discord (legitim)

---

**Letzte Aktualisierung:** 24. Februar 2026
