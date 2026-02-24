# Activi Agent-Swarm: Workflow-Templates

**Projekt:** activi-agents  
**Standard-Workflow:** Researcher → Analyst → Planner → Executor

---

## 1. Standard-Workflow (Full Pipeline)

```
User-Anfrage
    │
    ▼
┌─────────────┐
│ Researcher  │  Informationen sammeln, recherchieren, Fakten prüfen
└──────┬──────┘
       │ context: Research-Ergebnisse
       ▼
┌─────────────┐
│  Analyst    │  Daten analysieren, Muster erkennen, Bewertungen
└──────┬──────┘
       │ context: Analyse-Ergebnisse
       ▼
┌─────────────┐
│  Planner    │  Strategien, Aktionspläne, Priorisierung
└──────┬──────┘
       │ context: Plan
       ▼
┌─────────────┐
│  Executor   │  Plan umsetzen, ausführen
└──────┬──────┘
       │
       ▼
  Ergebnis an User
```

**Intent:** `full_pipeline`  
**Trigger:** "pipeline", "volle pipeline", "recherchieren + analysieren + planen", "end-to-end"

---

## 2. Teil-Workflows

### 2.1 Research + Analyse (parallel)

```
User-Anfrage
    │
    ├──────────────────┬──────────────────┐
    ▼                  ▼                  │
Researcher          Analyst              │
    │                  │                  │
    └──────────────────┴──────────────────┘
                       │
                       ▼
              Kombinierte Ergebnisse
```

**Intent:** `research_and_analyze`  
**Trigger:** "recherchieren und analysieren", "research and analyze"

### 2.2 Analyse + Plan (sequentiell)

```
User-Anfrage
    │
    ▼
Analyst  →  context  →  Planner
```

**Intent:** `analyze_and_plan`  
**Trigger:** "analysieren und planen", "analyze and plan"

### 2.3 Einzel-Agent

| Intent | Agent | Trigger |
|--------|-------|---------|
| research_only | Researcher | "recherchieren", "research" |
| analysis_only | Analyst | "analysieren", "analyse" |
| plan_only | Planner | "planen", "plan" |
| execute_only | Executor | "ausführen", "execute" |

---

## 3. Übergaberegeln

### 3.1 Context-Format

Jeder Agent erhält:
```json
{
  "id": "uuid",
  "from": "coordinator",
  "query": "Aufgabe",
  "context": "Output des Vorgänger-Agenten (falls vorhanden)",
  "lang": "de",
  "timestamp": 1234567890
}
```

### 3.2 Handover-Regeln

| Von | An | Regel |
|-----|-----|-------|
| Researcher | Analyst | Strukturierte Stichpunkte, Quellenangaben |
| Analyst | Planner | Pro/Contra, Empfehlungen, Risiken |
| Planner | Executor | Nummerierter Aktionsplan, Meilensteine |
| Executor | User | Ergebnis, Fortschritt, Probleme |

### 3.3 Fehlerbehandlung

- Agent-Fehler → Retry 1x (500ms Pause)
- Nach Retry-Fehler → Fallback: Original-User-Message als Context für nächsten Agent
- Coordinator fasst alle Ergebnisse zusammen (inkl. Fehler-Meldungen)

---

## 4. Sprach-Konfiguration

| Quelle | Antwort-Sprache |
|--------|-----------------|
| User schreibt Deutsch | Deutsch |
| User schreibt Englisch | Englisch |
| User schreibt Bosnisch | Bosnisch |
| URL-Prefix /de/ | Deutsch |
| URL-Prefix /en/ | Englisch |
| URL-Prefix /bs/ | Bosnisch |
| Default | Deutsch |

**Implementierung:** `lang` wird an jeden Agent via `SwarmTask.lang` übergeben.

---

## 5. Workflow-Template (YAML)

```yaml
name: full_pipeline
description: Standard 4-Agent Pipeline
agents:
  - id: researcher
    role: Researcher
    next: analyst
  - id: analyst
    role: Analyst
    next: planner
  - id: planner
    role: Planner
    next: executor
  - id: executor
    role: Executor
    next: null
flow: sequential
intents:
  - full_pipeline
  - pipeline
  - end-to-end
```

---

## 6. Implementierungs-Referenz

**Datei:** `activi-agents/src/coordinator.ts`  
**Funktion:** `routeIntent()`  
**Zeilen:** 381-490 (full_pipeline), 415-429 (research_and_analyze), 431-450 (analyze_and_plan)
