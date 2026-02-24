# Optimierungs-Report: OpenClaw Skills & Activi Agent-Swarm

**Datum:** 24. Februar 2026  
**Projekt:** activi  
**Pfade:** `/Users/dsselmanovic/activi/`, `/Users/dsselmanovic/activi-dev-repos/activi-agents/`

---

## 1. OpenClaw Skills-Analyse

### 1.1 CLI-Status

| Tool | Status | Version |
|------|--------|---------|
| **openclaw** | ❌ Nicht installiert | - |
| **clawhub** | ✅ Installiert | 0.7.0 (`/opt/homebrew/bin/clawhub`) |

**Folge:** `openclaw skills list`, `openclaw skills list --eligible`, `openclaw skills check` sind nicht ausführbar.

### 1.2 Alternativen (ohne OpenClaw CLI)

| Aktion | Alternative |
|-------|--------------|
| Skills auflisten | `npx tsx .agent/scripts/skill-manager.ts list` |
| Skill installieren | `npx tsx .agent/scripts/skill-manager.ts install <name> openclaw-repo` |
| ClawHub-Suche | `clawhub search "query"` |
| ClawHub install | `clawhub install <slug>` |
| ClawHub list | `clawhub list` (liest `.clawhub/lock.json`) |

### 1.3 Skills-Status im Projekt

**Lokale Skills (`.agent/skills/`):** 5
- admin-dashboard
- github
- notion
- skill-installer
- slack

**Verfügbare Quellen:**
- openclaw-repo: ~52 Skills (1password, github, notion, slack, …)
- openclaw-skills-archive: ~1000+ Skills
- clawhub: Keine listUrl → Skills nicht über skill-manager abrufbar
- openclawskills-org: Keine listUrl → Skills nicht abrufbar

### 1.4 Gefundene Skills-Probleme

| Problem | Schwere | Beschreibung |
|---------|---------|--------------|
| OpenClaw CLI fehlt | Mittel | Kein `openclaw skills list --eligible` oder `check` möglich |
| ClawHub listUrl fehlt | Mittel | skill-manager kann ClawHub nicht auflisten (nutzt `clawhub list` separat) |
| openclawskills-org | Niedrig | web-directory ohne API – manueller Download nötig |
| skills/ leer | Niedrig | Projekt-Root `skills/` ist leer, nur `.agent/skills/` genutzt |

### 1.5 Ungenutzte Features (laut OpenClaw Docs)

- **Gating:** `metadata.openclaw.requires` (bins, env, config) – nicht geprüft ohne CLI
- **Config Overrides:** `~/.openclaw/openclaw.json` – nicht relevant ohne OpenClaw
- **Skills Watcher:** Auto-Refresh bei SKILL.md-Änderungen – nicht verfügbar
- **ClawHub sync/update:** `clawhub sync --all`, `clawhub update --all` – möglich, aber nicht integriert

### 1.6 ClawHub-Integration

- ClawHub installiert Skills in `./skills` (oder OpenClaw workspace)
- Activi nutzt `.agent/skills/` – ClawHub-Installation müsste mit `--dir .agent/skills` oder Symlink erfolgen
- `.clawhub/lock.json` existiert nicht im Projekt → `clawhub list` zeigt "No installed skills"

---

## 2. Activi Agent-Swarm Optimierung

### 2.1 Bestehende Architektur

**4-Agent-Swarm:** Researcher → Analyst → Planner → Executor

| Agent | Rolle | Implementierung |
|-------|-------|-----------------|
| ResearcherAgent | Recherche | `src/agents/researcher.ts` |
| AnalystAgent | Analyse | `src/agents/analyst.ts` |
| PlannerAgent | Planung | `src/agents/planner.ts` |
| ExecutorAgent | Ausführung | `src/agents/executor.ts` |

**Coordinator:** Intent-basierte Routing-Logik in `coordinator.ts`

### 2.2 Standard-Workflow (bereits implementiert)

```
full_pipeline: Researcher → Analyst → Planner → Executor (sequentiell)
research_and_analyze: Researcher + Analyst (parallel)
analyze_and_plan: Analyst → Planner (sequentiell)
```

### 2.3 Übergaberegeln (bereits implementiert)

- **Context-Weitergabe:** Jeder Agent erhält Output des Vorgängers als `context`
- **Fallback:** Bei Fehler wird Original-User-Message als Context genutzt
- **Retry:** 1x Retry bei Agent-Fehler (500ms Pause)

### 2.4 Sprach-Konfiguration

**Unterstützte Sprachen:** de, en, bs, zh, pt, tr  
**Erkennung:** URL-Prefix (`/de/`, `/bs/`), Query `?lang=`, Accept-Language  
**Standard:** Deutsch (de)

---

## 3. Konkrete Umsetzung

### 3.1 Skills-Check (durchgeführt)

```bash
npx tsx .agent/scripts/skill-manager.ts list
```

**Ergebnis:** 5 lokale Skills, openclaw-repo + archive verfügbar, clawhub/openclawskills-org ohne listUrl.

### 3.2 Agent-Swarm-Konfiguration

Siehe: `docs/AGENT-SWARM-WORKFLOW.md` und `docs/AGENT-SWARM-ROLES.md`

### 3.3 Workflow-Templates

Siehe: `docs/AGENT-SWARM-WORKFLOW.md`

---

## 4. Optimierungsvorschläge

### 4.1 OpenClaw Skills

| # | Vorschlag | Aufwand |
|---|-----------|---------|
| 1 | OpenClaw CLI installieren (`npm i -g openclaw` oder Homebrew) für `skills list --eligible`, `skills check` | Niedrig |
| 2 | ClawHub-Integration: `clawhub install` mit `--dir .agent/skills` oder `CLAWHUB_WORKDIR` setzen | Niedrig |
| 3 | skill-manager: ClawHub-List via `clawhub list` (falls `.clawhub/lock.json` existiert) einbinden | Mittel |
| 4 | Fehlende Skills aus openclaw-repo installieren (z.B. coding-agent, summarize) je nach Bedarf | Niedrig |
| 5 | Skills-Gating prüfen: Dependencies (bins, env) vor Nutzung validieren | Mittel |

### 4.2 Agent-Swarm

| # | Vorschlag | Aufwand |
|---|-----------|---------|
| 1 | Rollen-Prompts erweitern: Qualitätskriterien, Übergabeformat definieren | Niedrig |
| 2 | Strukturiertes Handover-Format (JSON/Markdown) zwischen Agenten | Mittel |
| 3 | Sprach-Regel pro Agent: Quelle-Sprache → Antwort-Sprache | Niedrig |
| 4 | Heartbeat/Health-Check für Swarm-Agenten (wie Team Activi Beta2) | Mittel |
| 5 | Agent-Skill-Matrix: Welcher Agent hat welche Tools/Skills | Mittel |

### 4.3 Dokumentation

| # | Vorschlag | Aufwand |
|---|-----------|---------|
| 1 | OPENCLAW_SKILLS_URLS.md: Tippfehler `clawdhub.com` → `clawhub.com` korrigieren | Niedrig |
| 2 | Install-Anleitung für OpenClaw + ClawHub in README | Niedrig |
| 3 | Workflow-Diagramm (Mermaid) für full_pipeline | Niedrig |

---

## 5. Nächste Schritte

1. **Sofort:** OPENCLAW_SKILLS_URLS.md prüfen (clawdhub vs clawhub)
2. **Kurzfristig:** OpenClaw CLI installieren, `openclaw skills check` im Projekt ausführen
3. **Mittelfristig:** ClawHub-Installation in `.agent/skills/` konfigurieren
4. **Optional:** Erweiterte Rollen-Prompts und Handover-Format in activi-agents integrieren

---

## 6. Referenzen

- OpenClaw Skills Docs: https://docs.openclaw.ai/cli/skills
- OpenClaw Skills System: https://docs.openclaw.ai/tools/skills
- ClawHub: https://docs.openclaw.ai/tools/clawhub
- Activi Interface: https://aai.activi.io/
