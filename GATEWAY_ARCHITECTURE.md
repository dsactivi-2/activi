# Gateway Architecture

**Last updated:** 2026-02-24

---

## Overview

Ein einzelner lang-lebender Gateway verwaltet alle Messaging-Surfaces (WhatsApp via Baileys, Telegram via grammY, Slack, Discord, Signal, iMessage, WebChat).

Control-plane Clients (macOS app, CLI, web UI, Automations) verbinden sich über WebSocket zum Gateway auf dem konfigurierten Bind-Host (Standard: `127.0.0.1:18789`).

Nodes (macOS/iOS/Android/headless) verbinden sich ebenfalls über WebSocket, deklarieren aber `role: node` mit expliziten Caps/Commands.

**Ein Gateway pro Host** - es ist der einzige Ort, der eine WhatsApp-Session öffnet.

Der Canvas-Host wird vom Gateway HTTP-Server bereitgestellt unter:
- `/__activi__/canvas/` (agent-editierbares HTML/CSS/JS)
- `/__activi__/a2ui/` (A2UI host)

Nutzt denselben Port wie der Gateway (Standard: `18789`).

---

## Components and flows

### Gateway (daemon)

- Verwaltet Provider-Verbindungen
- Exponiert eine typisierte WS API (Requests, Responses, Server-Push Events)
- Validiert eingehende Frames gegen JSON Schema
- Emittiert Events wie `agent`, `chat`, `presence`, `health`, `heartbeat`, `cron`

### Clients (mac app / CLI / web admin)

- Eine WS-Verbindung pro Client
- Senden Requests (`health`, `status`, `send`, `agent`, `system-presence`)
- Abonnieren Events (`tick`, `agent`, `presence`, `shutdown`)

### Nodes (macOS / iOS / Android / headless)

- Verbinden sich zum selben WS-Server mit `role: node`
- Stellen eine Device-Identity in `connect` bereit
- Pairing ist device-basiert (`role: node`) und Approval lebt im Device Pairing Store
- Exponieren Commands wie `canvas.*`, `camera.*`, `screen.record`, `location.get`

**Protocol details:** Siehe [Gateway protocol](#gateway-protocol)

### WebChat

- Statische UI, die die Gateway WS API für Chat-History und Sends nutzt
- In Remote-Setups verbindet sie sich durch denselben SSH/Tailscale-Tunnel wie andere Clients

---

## Connection lifecycle (single client)

```
Gateway                    Client
   │                         │
   │  req:connect            │
   │<────────────────────────│
   │                         │
   │  res (ok)               │
   │  payload=hello-ok       │
   │  snapshot: presence + health
   │────────────────────────>│
   │                         │
   │  event:presence         │
   │────────────────────────>│
   │                         │
   │  event:tick             │
   │────────────────────────>│
   │                         │
   │              req:agent  │
   │<────────────────────────│
   │                         │
   │  res:agent              │
   │  ack {runId, status:"accepted"}
   │────────────────────────>│
   │                         │
   │  event:agent            │
   │  (streaming)            │
   │────────────────────────>│
   │                         │
   │  res:agent              │
   │  final {runId, status, summary}
   │────────────────────────>│
   │                         │
   │  or res error + close   │
   │────────────────────────>│
```

---

## Wire protocol (summary)

**Transport:** WebSocket, Text-Frames mit JSON-Payloads

**First frame:** Muss `connect` sein

**After handshake:**
- **Requests:** `{type:"req", id, method, params}` → `{type:"res", id, ok, payload|error}`
- **Events:** `{type:"event", event, payload, seq?, stateVersion?}`

**Security:**
- Wenn `ACTIVI_GATEWAY_TOKEN` (oder `--token`) gesetzt ist, muss `connect.params.auth.token` matchen oder der Socket schließt
- Idempotency-Keys sind erforderlich für side-effecting Methods (`send`, `agent`) für sicheres Retry; der Server hält einen kurz-lebigen Dedupe-Cache

**Nodes:** Müssen `role: "node"` plus `caps/commands/permissions` in `connect` enthalten

---

## Pairing + local trust

- Alle WS-Clients (Operators + Nodes) enthalten eine Device-Identity bei `connect`
- Neue Device-IDs benötigen Pairing-Approval; der Gateway gibt ein Device-Token für nachfolgende Connects aus
- Lokale Connects (Loopback oder die Gateway-Host's eigene Tailnet-Adresse) können auto-approved werden für smooth same-host UX
- Alle Connects müssen das `connect.challenge` Nonce signieren
- Non-lokale Connects benötigen weiterhin explizite Approval
- Gateway Auth (`gateway.auth.*`) gilt weiterhin für alle Verbindungen, lokal oder remote

**Details:** Siehe [Gateway protocol](#gateway-protocol), [Pairing](#pairing), [Security](#security)

---

## Protocol typing and codegen

- **TypeBox schemas** definieren das Protocol
- **JSON Schema** wird aus diesen Schemas generiert
- **Swift models** werden aus dem JSON Schema generiert

---

## Remote access

**Preferred:** Tailscale oder VPN

**Alternative:** SSH tunnel
```bash
ssh -N -L 18789:127.0.0.1:18789 user@host
```

Der gleiche Handshake + Auth-Token gelten über den Tunnel.

TLS + optionales Pinning kann für WS in Remote-Setups aktiviert werden.

---

## Operations snapshot

- **Start:** `activi gateway` (foreground, logs to stdout)
- **Health:** Health über WS (auch in `hello-ok` enthalten)
- **Supervision:** launchd/systemd für auto-restart

---

## Invariants

- **Genau ein Gateway** kontrolliert eine einzelne Baileys-Session pro Host
- **Handshake ist mandatory** - jeder non-JSON oder non-connect first frame ist ein hard close
- **Events werden nicht replayed** - Clients müssen bei Gaps refreshen

---

## Agent Runtime

**Powered by:** Pi agent runtime in RPC mode mit Tool-Streaming und Block-Streaming

---

## Activi-spezifische Anpassungen

### Unterschiede zu OpenClaw:

1. **Branding:**
   - Gateway heißt "Activi Gateway"
   - Canvas-Pfad: `/__activi__/canvas/` statt `/__openclaw__/canvas/`
   - Environment-Variablen: `ACTIVI_GATEWAY_TOKEN` statt `OPENCLAW_GATEWAY_TOKEN`

2. **Skills-System:**
   - Skills werden von erlaubten Quellen geladen (Whitelist)
   - Rebranding-Layer entfernt OpenClaw-Referenzen automatisch
   - Security-Scanner prüft alle Skills vor Installation

3. **Agent-Swarm:**
   - 4-Agent-System: Researcher, Analyst, Planner, Executor
   - Standard-Workflows definiert
   - Rollen-spezifische Prompts

---

## Implementation Status

### ✅ Implementiert:
- Gateway-Architektur-Konzept
- WebSocket-Server-Planung
- Client-Verbindungs-Logik
- Node-Support-Planung

### 🚧 In Arbeit:
- Gateway-Daemon-Implementierung
- WebSocket-Protocol-Implementierung
- Pairing-System
- Canvas-Host

### 📋 Geplant:
- Remote-Access (Tailscale/SSH)
- Protocol-Typing (TypeBox)
- Codegen für Swift-Models

---

**Letzte Aktualisierung:** 24. Februar 2026  
**Basiert auf:** OpenClaw Gateway Architecture (angepasst für Activi)
