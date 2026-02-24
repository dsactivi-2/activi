# OpenClaw Memory-System - Vollständige Referenz

## Erinnerung

Der OpenClaw-Speicher ist einfach Markdown im Agenten-Arbeitsbereich. Die Dateien sind die Quelle der Wahrheit; das Modell "erinnert sich" sich nur an das, was auf die Festplatte geschrieben wird.

Speichersuchwerkzeuge werden vom aktiven Speicher-Plugin (default:memory-core) bereitgestellt. Deaktivieren Sie Speicher-Plugins mit `plugins.slots.memory = "none"`

## Speicherdateien (Markdown)

Das Standard-Arbeitsbereichslayout verwendet zwei Speicherebenen:

- `memory/YYYY-MM-DD.md` - Tägliches Protokoll (nur für Aps). Lesen Sie heute + gestern zu Beginn der Sitzung.
- `MEMORY.md` (optional) - Kuratiertes Langzeitgedächtnis. Nur in der privaten Hauptsitzung laden (niemals in Gruppenkontexten).

Diese Dateien befinden sich unter dem Arbeitsbereich (`agents.defaults.workspace`, default:`~/.openclaw/workspace`). Das vollständige Layout finden Sie unter Agenten-Arbeitsbereich.

## Speicherwerkzeuge

OpenClaw stellt zwei agentenorientierte Tools für diese Markdown-Dateien dar:

- `memory_search`— semantischer Rückruf über indizierte Snippets.
- `memory_get`— gezieltes Lesen eines bestimmten Markdown-Datei-/Linienbereichs.

`memory_get` now degrades gracefully when a file doesn't exist (for example, today's daily log before the first write). Both the builtin manager and the QMD backend return `{ text: "", path }` instead of throwing ENOENT, so agents can handle "nothing recorded yet" and continue their workflow without wrapping the tool call in try/catch logic.

## Wann man Speicher schreiben soll

- Entscheidungen, Präferenzen und dauerhafte Fakten gehen an `MEMORY.md`.
- Tagesnotizen und laufender Kontext gehen zu `memory/YYYY-MM-DD.md`.
- Wenn jemand sagt: "Erinnern Sie sich daran", schreiben Sie es auf (behalten Sie es nicht im RAM).

Dieser Bereich entwickelt sich noch weiter. Es hilft, das Modell daran zu erinnern, Erinnerungen zu speichern; es wird wissen, was zu tun ist.

Wenn Sie möchten, dass etwas klebt, bitten Sie den Bot, es in den Speicher zu schreiben.

## Automatische Speicherspülung (Ping vor der Verdichtung)

When a session is close to auto-compaction, OpenClaw triggers a silent, agentic turn that reminds the model to write durable memory before the context is compacted. The default prompts explicitly say the model may reply, but usually NO_REPLY is the correct response so the user never sees this turn.

This is controlled by `agents.defaults.compaction.memoryFlush`:

```json
{
  "agents": {
    "defaults": {
      "compaction": {
        "reserveTokensFloor": 20000,
        "memoryFlush": {
          "enabled": true,
          "softThresholdTokens": 4000,
          "systemPrompt": "Session nearing compaction. Store durable memories now.",
          "prompt": "Write any lasting notes to memory/YYYY-MM-DD.md; reply with NO_REPLY if nothing to store."
        }
      }
    }
  }
}
```

Details:
- Soft-Schwellenwert: flusht ausgelöst, wenn die Sitzungstokenschätzung `contextWindow - reserveTokensFloor - softThresholdTokens`.
- Silent by default: prompts include NO_REPLY so nothing is delivered.
- Zwei Aufforderungen: eine Benutzeraufforderung plus eine Systemaufforderung fügen die Erinnerung hinzu.
- Eine Spülung pro Verdichtungszyklus (verfolgt in sessions.json).
- Workspace must be writable: if the session runs sandboxed with `workspaceAccess: "ro"` or `"none"`, the flush is skipped.

Den vollständigen Lebenszyklus der Verdichtung finden Sie unter Sitzungsverwaltung + Komprimierung.

## Vektorspeichersuche

OpenClaw can build a small vector index over `MEMORY.md` and `memory/*.md` so semantic queries can find related notes even when wording differs.

Standardwerte:
- Standardmäßig aktiviert.
- Überwacht Speicherdateien auf Änderungen (debounced).
- Configure memory search under `agents.defaults.memorySearch` (not top-level memorySearch).
- Uses remote embeddings by default. If `memorySearch.provider` is not set, OpenClaw auto-selects:
  - `local` if a `memorySearch.local.modelPath` is configured and the file exists.
  - `openai` wenn ein OpenAI-Schlüssel aufgelöst werden kann.
  - `gemini` wenn ein Zwillingsschlüssel gelöst werden kann.
  - `voyage` Wenn ein Voyage-Schlüssel aufgelöst werden kann.
  - `mistral` wenn ein Mistral-Schlüssel aufgelöst werden kann.
  - Andernfalls bleibt die Speichersuche deaktiviert, bis sie konfiguriert ist.

Der lokale Modus verwendet `node-llama-cpp` und erfordert möglicherweise `pnpm approve-builds`.

Verwendet `sqlite-vec` (sofern verfügbar), um die Vektorsuche in SQLite zu beschleunigen.

Remote embeddings require an API key for the embedding provider. OpenClaw resolves keys from auth profiles, `models.providers.*.apiKey`, or environment variables. Codex OAuth only covers chat/completions and does not satisfy embeddings for memory search. For Gemini, use `GEMINI_API_KEY` or `models.providers.google.apiKey`. For Voyage, use `VOYAGE_API_KEY` or `models.providers.voyage.apiKey`. For Mistral, use `MISTRAL_API_KEY` or `models.providers.mistral.apiKey`. When using a custom OpenAI-compatible endpoint, set `memorySearch.remote.apiKey` (and optional `memorySearch.remote.headers`).

## QMD-Backend (experimentell)

Set `memory.backend = "qmd"` to swap the built-in SQLite indexer for QMD: a local-first search sidecar that combines BM25 + vectors + reranking. Markdown stays the source of truth; OpenClaw shells out to QMD for retrieval. Key points:

Vorrede:
- Standardmäßig deaktiviert. Opt in per-config (`memory.backend = "qmd"`
- Install the QMD CLI separately (`bun install -g https://github.com/tobi/qmd` or grab a release) and make sure the `qmd` binary is on the gateway's PATH.
- QMD needs an SQLite build that allows extensions (`brew install sqlite` on macOS).
- QMD runs fully locally via Bun + node-llama-cpp and auto-downloads GGUF models from HuggingFace on first use (no separate Ollama daemon required).
- The gateway runs QMD in a self-contained XDG home under `~/.openclaw/agents/<agentId>/qmd/` by setting `XDG_CONFIG_HOME` and `XDG_CACHE_HOME`.
- Betriebssystemunterstützung: macOS und Linux funktionieren sofort, sobald Bun + SQLite installiert sind. Windows wird am besten über WSL2 unterstützt.

Wie der Beiwagen fährt:
- The gateway writes a self-contained QMD home under `~/.openclaw/agents/<agentId>/qmd/` (config + cache + sqlite DB).
- Collections are created via `qmd collection add` from `memory.qmd.paths` (plus default workspace memory files), then `qmd update + qmd embed` run on boot and on a configurable interval (`memory.qmd.update.interval`, default 5 m).
- Das Gateway initialisiert jetzt den QMD-Manager beim Start, so dass regelmäßige Update-Timer bereits vor dem ersten `memory_search` aktiviert werden.
- Die Startaktualisierung wird jetzt standardmäßig im Hintergrund ausgeführt, so dass der Chat-Start nicht blockiert wird; setzen Sie `memory.qmd.update.waitForBootSync = true`, um das vorherige Blockierungsverhalten beizubehalten.
- Searches run via `memory.qmd.searchMode` (default `qmd search --json`; also supports `vsearch` and `query`). If the selected mode rejects flags on your QMD build, OpenClaw retries with `qmd query`. If QMD fails or the binary is missing, OpenClaw automatically falls back to the builtin SQLite manager so memory tools keep working.
- OpenClaw enthüllt heute keine QMD-Embed-Batch-Size-Tuning; das Batch-Verhalten wird von QMD selbst gesteuert.
- First search may be slow: QMD may download local GGUF models (reranker/query expansion) on the first `qmd query` run.
- OpenClaw sets `XDG_CONFIG_HOME`/`XDG_CACHE_HOME` automatically when it runs QMD.
- Wenn Sie Modelle manuell vorherunterladen (und denselben Index, den OpenClaw verwendet, aufwärmen möchten), führen Sie eine einmalige Abfrage mit den XDG-Dirs des Agenten durch.

OpenClaw's QMD state lives under your state dir (defaults to `~/.openclaw`). You can point qmd at the exact same index by exporting the same XDG vars OpenClaw uses:

```bash
# Pick the same state dir OpenClaw uses
STATE_DIR="${OPENCLAW_STATE_DIR:-$HOME/.openclaw}"

export XDG_CONFIG_HOME="$STATE_DIR/agents/main/qmd/xdg-config"
export XDG_CACHE_HOME="$STATE_DIR/agents/main/qmd/xdg-cache"

# (Optional) force an index refresh + embeddings
qmd update
qmd embed

# Warm up / trigger first-time model downloads
qmd query "test" -c memory-root --json >/dev/null 2>&1
```

Config surface (`memory.qmd.*`):
- `command` (Standard-qmd): Überschreiben Sie den ausführbaren Pfad.
- `searchMode` (default search): pick which QMD command backs `memory_search` (search, vsearch, query).
- `includeDefaultMemory` (default true): auto-index `MEMORY.md` + `memory/**/*.md`.
- `paths[]`: zusätzliche Verzeichnisse/Dateien hinzufügen (path, optionales pattern, optionaler stabiler name).
- `sessions`: Opt in Session JSONL Indexing (enabled, retentionDays, exportDir).
- `update`: steuert die Aktualisierungsrate und die Wartungsausführung: (interval, debounceMs, onBoot, waitForBootSync, embedInterval,commandTimeoutMs, updateTimeoutMs, embedTimeoutMs).
- `limits`: Clamp Recall Nutzlast (maxResults, maxSnippetChars,maxInjectedChars, timeoutMs).
- `scope`: same schema as `session.sendPolicy`. Default is DM-only (deny all, allow direct chats); loosen it to surface QMD hits in groups/channels.
  - `match.keyPrefix` matches the normalized session key (lowercased, with any leading `agent:<id>:` stripped). Example: `discord:channel:`.
  - `match.rawKeyPrefix` entspricht dem rohen Sitzungsschlüssel (in Großbuchstaben), einschließlich `agent:<id>:.` Beispiel: `agent:main:discord:`.
  - Legacy: `match.keyPrefix: "agent:..."` is still treated as a raw-key prefix, but prefer `rawKeyPrefix` for clarity.
- When scope denies a search, OpenClaw logs a warning with the derived channel/chatType so empty results are easier to debug.
- Snippets sourced outside the workspace show up as `qmd/<collection>/<relative-path>` in `memory_search` results; `memory_get` understands that prefix and reads from the configured QMD collection root.

When `memory.qmd.sessions.enabled = true`, OpenClaw exports sanitized session transcripts (User/Assistant turns) into a dedicated QMD collection under `~/.openclaw/agents/<id>/qmd/sessions/`, so `memory_search` can recall recent conversations without touching the builtin SQLite index.

`memory_search` snippets now include a `Source: <path#line>` footer when `memory.citations` is `auto`/`on`; set `memory.citations = "off"` to keep the path metadata internal (the agent still receives the path for `memory_get`, but the snippet text omits the footer and the system prompt warns the agent not to cite it).

Beispiel:
```json
{
  "memory": {
    "backend": "qmd",
    "citations": "auto",
    "qmd": {
      "includeDefaultMemory": true,
      "update": { "interval": "5m", "debounceMs": 15000 },
      "limits": { "maxResults": 6, "timeoutMs": 4000 },
      "scope": {
        "default": "deny",
        "rules": [
          { "action": "allow", "match": { "chatType": "direct" } },
          { "action": "deny", "match": { "keyPrefix": "discord:channel:" } },
          { "action": "deny", "match": { "rawKeyPrefix": "agent:main:discord:" } }
        ]
      },
      "paths": [
        { "name": "docs", "path": "~/notes", "pattern": "**/*.md" }
      ]
    }
  }
}
```

## Zitate & Fallback

- `memory.citations` Gilt unabhängig vom Backend (`auto`/`on`/`off`).
- When qmd runs, we tag `status().backend = "qmd"` so diagnostics show which engine served the results. If the QMD subprocess exits or JSON output can't be parsed, the search manager logs a warning and returns the builtin provider (existing Markdown embeddings) until QMD recovers.

## Zusätzliche Speicherpfade

Wenn Sie Markdown-Dateien außerhalb des Standard-Arbeitsbereichslayouts indizieren möchten, fügen Sie explizite Pfade hinzu:

```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "extraPaths": ["../team-docs", "/srv/shared-notes/overview.md"]
      }
    }
  }
}
```

Hinweise:
- Pfade können absolut oder arbeitsraumrelativ sein.
- Verzeichnisse werden rekursiv auf `.md`-Dateien gescannt.
- Nur Markdown-Dateien werden indiziert.
- Symlinks werden ignoriert (Dateien oder Verzeichnisse).

## Zwillinge-Einbettungen (nativ)

Stellen Sie den Anbieter auf `gemini`, um die Gemini-Einbettungs-API direkt zu verwenden:

```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "provider": "gemini",
        "model": "gemini-embedding-001",
        "remote": {
          "apiKey": "YOUR_GEMINI_API_KEY"
        }
      }
    }
  }
}
```

Hinweise:
- `remote.baseUrl` ist optional (standardmäßig die Gemini-API-Basis-URL).
- `remote.headers` ermöglicht es Ihnen, bei Bedarf zusätzliche Kopfzeilen hinzuzufügen.
- Standardmodell: `gemini-embedding-001`.

Wenn Sie einen benutzerdefinierten OpenAI-kompatiblen Endpunkt (OpenRouter, vLLM oder einen Proxy) verwenden möchten, können Sie die `remote` Konfiguration mit dem OpenAI-Anbieter verwenden:

```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "provider": "openai",
        "model": "text-embedding-3-small",
        "remote": {
          "baseUrl": "https://api.example.com/v1/",
          "apiKey": "YOUR_OPENAI_COMPAT_API_KEY",
          "headers": { "X-Custom-Header": "value" }
        }
      }
    }
  }
}
```

If you don't want to set an API key, use `memorySearch.provider = "local"` or set `memorySearch.fallback = "none"`.

Fallbacks:
- `memorySearch.fallback` can be `openai`, `gemini`, `voyage`, `mistral`, `local`, or `none`.
- Der Fallback-Anbieter wird nur verwendet, wenn der primäre Einbettungsanbieter fehlschlägt.

Batch-Indexierung (OpenAI + Gemini + Voyage):
- Standardmäßig deaktiviert. Setzen Sie `agents.defaults.memorySearch.remote.batch.enabled = true`, um die Indizierung mit großen Körpern (OpenAI, Gemini und Voyage) zu aktivieren.
- Default behavior waits for batch completion; tune `remote.batch.wait`, `remote.batch.pollIntervalMs`, and `remote.batch.timeoutMinutes` if needed.
- Legen Sie `remote.batch.concurrency`, um zu steuern, wie viele Batch-Jobs wir parallel übermitteln (Standard: 2).
- Batch mode applies when `memorySearch.provider = "openai"` or `"gemini"` and uses the corresponding API key.
- Gemini-Batching-Jobs verwenden den Batch-Endpunkt von asynchronen Einbettungen und erfordern die Verfügbarkeit der Gemini-Batche-API.

Warum OpenAI-Bath schnell + billig ist:
- Für große Auffüllungen ist OpenAI in der Regel die schnellste Option, die wir unterstützen, da wir viele Einbettungsanforderungen in einem einzigen Stapelauftrag einreichen und OpenAI sie asynchron verarbeiten lassen können.
- OpenAI bietet ermäßigte Preise für Batch-API-Workloads, so dass große Indexierungsläufe in der Regel günstiger sind als das synchrone Senden derselben Anfragen.

Einzelheiten finden Sie in den OpenAI Batch API-Dokumenten und Preisen:
- https://platform.openai.com/docs/api-reference/batch
- https://plattform.openai.com/pricing

Konfigurationsbeispiel:
```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "provider": "openai",
        "model": "text-embedding-3-small",
        "fallback": "openai",
        "remote": {
          "batch": { "enabled": true, "concurrency": 2 }
        },
        "sync": { "watch": true }
      }
    }
  }
}
```

Werkzeuge:
- `memory_search`— gibt Snippets mit Datei- + Zeilenbereichen zurück.
- `memory_get`— Speicherdateiinhalt nach Pfad lesen.

Lokaler Modus:
- Setzen Sie `agents.defaults.memorySearch.provider = "local"`
- Provide `agents.defaults.memorySearch.local.modelPath` (GGUF or `hf:` URI).
- Optional: set `agents.defaults.memorySearch.fallback = "none"` to avoid remote fallback.

## Wie die Speicherwerkzeuge funktionieren

- `memory_search` semantically searches Markdown chunks (~400 token target, 80-token overlap) from `MEMORY.md` + `memory/**/*.md`. It returns snippet text (capped ~700 chars), file path, line range, score, provider/model, and whether we fell back from local → remote embeddings. No full file payload is returned.
- `memory_get` reads a specific memory Markdown file (workspace-relative), optionally from a starting line and for N lines. Paths outside `MEMORY.md` / `memory/` are rejected.

Both tools are enabled only when `memorySearch.enabled` resolves true for the agent.

## Was wird indiziert (und wann)

- Dateityp: Nur Markdown (`MEMORY.md`, `memory/**/*.md`).
- Index storage: per-agent SQLite at `~/.openclaw/memory/<agentId>.sqlite` (configurable via `agents.defaults.memorySearch.store.path`, supports `{agentId}` token).
- Freshness: watcher on `MEMORY.md` + `memory/` marks the index dirty (debounce 1.5s). Sync is scheduled on session start, on search, or on an interval and runs asynchronously. Session transcripts use delta thresholds to trigger background sync.
- Reindex-Trigger: Der Index speichert den Einbettungsanbieter/-modell + Endpunkt-Fingerabdruck + Chunking-Params. Wenn sich eine dieser Änderungen ändert, setzt OpenClaw den gesamten Store automatisch zurück und indiziert sie neu.

## Hybridsuche (BM25 + Vektor)

Wenn aktiviert, kombiniert OpenClaw:
- Vektorähnlichkeit (semantische Übereinstimmung, Formulierung kann abweichen)
- BM25-Schlüsselwort-Relevanz (exakte Token wie IDs, env vars, Codesymbole)

Wenn die Volltextsuche auf Ihrer Plattform nicht verfügbar ist, greift OpenClaw auf die reine Vektorsuche zurück.

Warum Hybrid?

Die Vektorsuche ist großartig bei "das bedeutet dasselbe":
- "Mac Studio-Gateway-Host" im Vergleich zu "dem Computer, auf dem das Gateway läuft"
- "Datei-Updates abbauen" vs. "Indexierung bei jedem Schreiben vermeiden"

Aber es kann bei exakten, hohen Signalmarken schwach sein:
- Ausweise (`a828e60`, `b3b9895a`…)
- Codesymbole (`memorySearch.query.hybrid`)
- Fehlerzeichenfolgen ("sqlite-vec nicht verfügbar")

BM25 (Volltext) ist das Gegenteil: stark bei exakten Token, schwächer bei Paraphrasen. Die hybride Suche ist der pragmatische Mittelweg: Verwenden Sie beide Abrufsignale, um gute Ergebnisse sowohl für "natürliche Sprach"-Abfragen als auch für "Nadel in einem Heuhaufen"-Abfragen zu erhalten.

Wie wir Ergebnisse zusammenführen (das aktuelle Design):

Implementierungsskizze:
1. Rete einen Kandidatenpool von beiden Seiten ab:
   - Vector: top `maxResults * candidateMultiplier` by cosine similarity.
   - BM25: top `maxResults * candidateMultiplier` by FTS5 BM25 rank (lower is better).
2. Konvertieren Sie den BM25-Rang in einen 0..1-ish-Score:
   - `textScore = 1 / (1 + max(0, bm25Rank))`
3. Gewerkschaftskandidaten nach Chunk-ID und berechnen Sie eine gewichtete Punktzahl:
   - `finalScore = vectorWeight * vectorScore + textWeight * textScore`

Hinweise:
- `vectorWeight + textWeight` is normalized to 1.0 in config resolution, so weights behave as percentages.
- Wenn Einbettungen nicht verfügbar sind (oder der Anbieter einen Nullvektor zurückgibt), führen wir immer noch BM25 aus und geben Schlüsselwortübereinstimmungen zurück.
- Wenn FTS5 nicht erstellt werden kann, behalten wir die Vektor-Nur-Suche bei (kein harter Fehler).

Dies ist nicht "IR-Theorie perfekt", aber es ist einfach, schnell und neigt dazu, die Erinnerung/Präzision bei echten Noten zu verbessern. Wenn wir später schicker werden wollen, sind die üblichen nächsten Schritte die Reciprocal Rank Fusion (RRF) oder die Score-Normalisierung (min/max oder z-Score) vor dem Mischen.

## Post-Processing-Pipeline

Nach dem Zusammenführen von Vektor- und Keyword-Scores verfeinern zwei optionale Nachbearbeitungsstufen die Ergebnisliste, bevor sie den Agenten erreicht:

```
Vector + Keyword → Weighted Merge → Temporal Decay → Sort → MMR → Top-K Results
```

Beide Stufen sind standardmäßig ausgeschaltet und können unabhängig voneinander aktiviert werden.

### MMR-Reranking (Vielfalt)

Wenn die hybride Suche Ergebnisse zurückgibt, können mehrere Blöcke ähnliche oder sich überschneidende Inhalte enthalten. Wenn Sie beispielsweise nach "Home Network Setup" suchen, können Sie fünf fast identische Snippets aus verschiedenen täglichen Notizen zurückberen, die alle dieselbe Router-Konfiguration erwähnen.

MMR (Maximale Randrelevanz) klassiert die Ergebnisse neu, um die Relevanz mit der Vielfalt in Einklang zu bringen, um sicherzustellen, dass die Top-Ergebnisse verschiedene Aspekte der Abfrage abdecken, anstatt die gleichen Informationen zu wiederholen.

So funktioniert es:
- Die Ergebnisse werden nach ihrer ursprünglichen Relevanz (Vektor + BM25 gewichtete Punktzahl) bewertet.
- MMR wählt iterativ Ergebnisse aus, die Folgendes maximieren: `λ × relevance − (1−λ) × max_similarity_to_selected`.
- Die Ähnlichkeit zwischen den Ergebnissen wird mit der Jaccard-Textähnlichkeit auf tokenisierten Inhalten gemessen.
- Der `lambda` Parameter steuert den Kompromiss:
  - `lambda = 1.0` → reine Relevanz (keine Diversity-Strafe)
  - `lambda = 0.0` → maximale Vielfalt (ignoriert Relevanz)
  - Default: `0.7` (balanced, slight relevance bias)

Beispiel - Abfrage: "Heimnetzwerk-Einrichtung"

Angesichts dieser Speicherdateien:
- `memory/2026-02-10.md` → "Configured Omada router, set VLAN 10 for IoT devices"
- `memory/2026-02-08.md` → "Configured Omada router, moved IoT to VLAN 10"
- `memory/2026-02-05.md` → "Set up AdGuard DNS on 192.168.10.2"
- `memory/network.md` → "Router: Omada ER605, AdGuard: 192.168.10.2, VLAN 10: IoT"

Ohne MMR - Top 3 Ergebnisse:
1. `memory/2026-02-10.md` (score: 0.92) ← router + VLAN
2. `memory/2026-02-08.md` (score: 0.89) ← router + VLAN (near-duplicate!)
3. `memory/network.md` (score: 0.85) ← reference doc

Mit MMR (λ=0,7) — Top 3 Ergebnisse:
1. `memory/2026-02-10.md` (score: 0.92) ← router + VLAN
2. `memory/network.md` (score: 0.85) ← reference doc (diverse!)
3. `memory/2026-02-05.md` (score: 0.78) ← AdGuard DNS (diverse!)

Das Beinahe-Duplikat vom 8. Februar fällt aus, und der Agent erhält drei verschiedene Informationen.

When to enable: If you notice `memory_search` returning redundant or near-duplicate snippets, especially with daily notes that often repeat similar information across days.

### Zeitlicher Verfall (Rezitätsschub)

Agenten mit täglichen Notizen häufen im Laufe der Zeit Hunderte von datierten Dateien an. Ohne Verfall kann eine gut formulierte Notiz von vor sechs Monaten das gestrige Update zum gleichen Thema übertreffen.

Der zeitliche Zerfall wendet einen exponentiellen Multiplikator auf die Punktzahlen an, die auf dem Alter jedes Ergebnisses basieren, so dass die jüngsten Erinnerungen natürlich höher rangieren, während alte verblassen:

```
decayedScore = score × e^(-λ × ageInDays)
```

wobei `λ = ln(2) / halfLifeDays`.

Mit der Standardhalbwertszeit von 30 Tagen:
- Die heutigen Notizen: 100 % der ursprünglichen Punktzahl
- Vor 7 Tagen: ~84 %
- Vor 30 Tagen: 50%
- Vor 90 Tagen: 12,5 %
- Vor 180 Tagen: ~1,6%

Evergreen-Dateien werden nie verfallen:
- `MEMORY.md` (Stammspeicherdatei)
- Non-dated files in `memory/` (e.g., `memory/projects.md`, `memory/network.md`)

Diese enthalten dauerhafte Referenzinformationen, die immer normal eingestuft werden sollten.

Datierte tägliche Dateien (`memory/YYYY-MM-DD.md`) verwenden das aus dem Dateinamen extrahierte Datum. Andere Quellen (z. B. Sitzungsprotokolle) fallen auf die Dateiänderungszeit (mtime) zurück.

Beispiel – Frage: "Wie ist Rods Arbeitsplan?"

Angesichts dieser Speicherdateien (heute ist der 10. Februar):
- `memory/2025-09-15.md` → "Rod works Mon-Fri, standup at 10am, pairing at 2pm" (148 days old)
- `memory/2026-02-10.md` → "Rod has standup at 14:15, 1:1 with Zeb at 14:45" (today)
- `memory/2026-02-03.md` → "Rod started new team, standup moved to 14:15" (7 days old)

Ohne Verfall:
1. `memory/2025-09-15.md` (score: 0.91) ← best semantic match, but stale!
2. `memory/2026-02-10.md` (score: 0.82)
3. `memory/2026-02-03.md` (score: 0.80)

Mit Zerfall (`halfLife=30`):
1. `memory/2026-02-10.md` (score: 0.82 × 1.00 = 0.82) ← today, no decay
2. `memory/2026-02-03.md` (score: 0.80 × 0.85 = 0.68) ← 7 days, mild decay
3. `memory/2025-09-15.md` (score: 0.91 × 0.03 = 0.03) ← 148 days, nearly gone

Die abgestande September-Note fällt nach unten, obwohl sie die beste rohe semantische Übereinstimmung hat.

Wann zu aktivieren: Wenn Ihr Agent monatelange tägliche Notizen hat und Sie feststellen, dass alte, abgestaltete Informationen den aktuellen Kontext übertreffen. Eine Halbwertszeit von 30 Tagen funktioniert gut für tägliche notizintensive Workflows; erhöhen Sie sie (z. B. 90 Tage), wenn Sie häufig auf ältere Notizen verweisen.

Konfiguration:

Both features are configured under `memorySearch.query.hybrid`:

```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "query": {
          "hybrid": {
            "enabled": true,
            "vectorWeight": 0.7,
            "textWeight": 0.3,
            "candidateMultiplier": 4,
            "mmr": {
              "enabled": true,
              "lambda": 0.7
            },
            "temporalDecay": {
              "enabled": true,
              "halfLifeDays": 30
            }
          }
        }
      }
    }
  }
}
```

Sie können beide Funktionen unabhängig voneinander aktivieren:
- Nur MMR - nützlich, wenn Sie viele ähnliche Notizen haben, aber das Alter keine Rolle spielt.
- Nur zeitlicher Verfall - nützlich, wenn die Aktualität wichtig ist, aber Ihre Ergebnisse bereits vielfältig sind.
- Beides - empfohlen für Agenten mit großen, langjährigen täglichen Notizen.

## Cache einbetten

OpenClaw kann Chunk-Einbettungen in SQLite zwischenspeichern, so dass Neuindizierungen und häufige Aktualisierungen (insbesondere Sitzungstranskripte) nicht wieder unveränderten Text einbetten.

Konfiguration:
```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "cache": {
          "enabled": true,
          "maxEntries": 50000
        }
      }
    }
  }
}
```

## Sitzungsspeichersuche (experimentell)

You can optionally index session transcripts and surface them via `memory_search`. This is gated behind an experimental flag.

```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "experimental": { "sessionMemory": true },
        "sources": ["memory", "sessions"]
      }
    }
  }
}
```

Hinweise:
- Die Sitzungsindizierung ist opt-in (standardmäßig ausgeschaltet).
- Sitzungsaktualisierungen werden entwertet und asynchron indiziert, sobald sie die Delta-Schwellenwerte überschreiten (Best-Erfichung).
- `memory_search` blockiert nie bei der Indizierung; die Ergebnisse können etwas veraltet sein, bis die Hintergrundsynchronisation abgeschlossen ist.
- Results still include snippets only; `memory_get` remains limited to memory files.
- Die Sitzungsindizierung ist pro Agent isoliert (nur die Sitzungsprotokolle dieses Agenten sind indiziert).
- Sitzungsprotokolle live auf der Festplatte (`~/.openclaw/agents/<agentId>/sessions/*.jsonl`). Jeder Prozess/Benutzer mit Dateisystemzugriff kann sie lesen, also behandeln Sie den Festplattenzugriff als Vertrauensgrenze. Führen Sie für eine strengere Isolierung Agenten unter separaten Betriebssystembenutzern oder Hosts aus.

Delta-Schwellenwerte (Standardwerte angezeigt):
```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "sync": {
          "sessions": {
            "deltaBytes": 100000,
            "deltaMessages": 50
          }
        }
      }
    }
  }
}
```

## SQLite-Vektorbeschleunigung (sqlite-vec)

When the sqlite-vec extension is available, OpenClaw stores embeddings in a SQLite virtual table (`vec0`) and performs vector distance queries in the database. This keeps search fast without loading every embedding into JS.

Konfiguration (optional):
```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "store": {
          "vector": {
            "enabled": true,
            "extensionPath": "/path/to/sqlite-vec"
          }
        }
      }
    }
  }
}
```

Hinweise:
- `enabled` Standardmäßig ist `true`; wenn die Suche deaktiviert ist, fällt sie auf Kosinus-ähnliche Ähnlichkeit im Prozess über gespeicherte Einbettungen zurück.
- Wenn die sqlite-vec-Erweiterung fehlt oder nicht geladen werden kann, protokolliert OpenClaw den Fehler und fährt mit dem JS-Fallback (keine Vektortabelle) fort.
- `extensionPath` überschreibt den gebündelten sqlite-vec-Pfad (nutzhaft für benutzerdefinierte Builds oder nicht standardmäßige Installationsstandorte).

## Lokale Einbettung automatischer Download

Default local embedding model: `hf:ggml-org/embeddinggemma-300m-qat-q8_0-GGUF/embeddinggemma-300m-qat-Q8_0.gguf` (~0.6 GB).

When `memorySearch.provider = "local"`, node-llama-cpp resolves `modelPath`; if the GGUF is missing it auto-downloads to the cache (or `local.modelCacheDir` if set), then loads it. Downloads resume on retry.

Native Build-Anforderung: Führen `pnpm approve-builds`, wählen Sie `node-llama-cpp`, dann `pnpm rebuild node-llama-cpp`.

Fallback: if local setup fails and `memorySearch.fallback = "openai"`, we automatically switch to remote embeddings (`openai/text-embedding-3-small` unless overridden) and record the reason.

## Beispiel für benutzerdefinierte OpenAI-kompatible Endpunkte

```json
{
  "agents": {
    "defaults": {
      "memorySearch": {
        "provider": "openai",
        "model": "text-embedding-3-small",
        "remote": {
          "baseUrl": "https://api.example.com/v1/",
          "apiKey": "YOUR_REMOTE_API_KEY",
          "headers": {
            "X-Organization": "org-id",
            "X-Project": "project-id"
          }
        }
      }
    }
  }
}
```

Hinweise:
- `remote.*` takes precedence over `models.providers.openai.*`.
- `remote.headers` Zusammenführen mit OpenAI-Headern; Remote-Gewinne bei Schlüsselkonflikten. Überlassen Sie `remote.headers`, um die OpenAI-Standardeinstellungen zu verwenden.
