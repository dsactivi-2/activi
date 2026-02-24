# Gateway Protocol

**Last updated:** 2026-02-24

---

## Connection Handshake

### Client → Gateway

**First frame (required):**
```json
{
  "type": "connect",
  "params": {
    "deviceId": "client-uuid",
    "role": "client", // or "node"
    "auth": {
      "token": "gateway-token" // if ACTIVI_GATEWAY_TOKEN set
    },
    "challenge": "nonce-to-sign",
    // For nodes:
    "caps": ["canvas", "camera", "screen"],
    "commands": ["canvas.*", "camera.*", "screen.record"]
  }
}
```

### Gateway → Client

**Response:**
```json
{
  "type": "res",
  "id": "connect-id",
  "ok": true,
  "payload": {
    "hello": "ok",
    "presence": { /* current presence state */ },
    "health": { /* gateway health */ }
  }
}
```

**Or error:**
```json
{
  "type": "res",
  "id": "connect-id",
  "ok": false,
  "error": {
    "code": "AUTH_FAILED",
    "message": "Invalid token"
  }
}
```

---

## Request/Response Pattern

### Request Format

```json
{
  "type": "req",
  "id": "request-uuid",
  "method": "agent",
  "params": {
    "message": "Your task",
    "idempotencyKey": "unique-key-for-retry"
  }
}
```

### Response Format

**Success:**
```json
{
  "type": "res",
  "id": "request-uuid",
  "ok": true,
  "payload": {
    "runId": "agent-run-uuid",
    "status": "accepted"
  }
}
```

**Error:**
```json
{
  "type": "res",
  "id": "request-uuid",
  "ok": false,
  "error": {
    "code": "METHOD_NOT_FOUND",
    "message": "Unknown method"
  }
}
```

---

## Event Pattern

### Event Format

```json
{
  "type": "event",
  "event": "agent",
  "payload": {
    "runId": "agent-run-uuid",
    "status": "streaming",
    "content": "..."
  },
  "seq": 123,
  "stateVersion": 5
}
```

### Event Types

- `presence` - Presence updates
- `tick` - Heartbeat/periodic updates
- `agent` - Agent run updates
- `chat` - Chat messages
- `health` - Health status updates
- `heartbeat` - Keep-alive
- `cron` - Scheduled task events
- `shutdown` - Gateway shutdown notification

---

## Methods

### Client Methods

- `health` - Get gateway health
- `status` - Get gateway status
- `send` - Send message to channel
- `agent` - Start agent run
- `system-presence` - Update system presence

### Node Methods

- `canvas.*` - Canvas operations
- `camera.*` - Camera operations
- `screen.record` - Screen recording
- `location.get` - Get device location
- `system.run` - Run system command (macOS only, if allowed)
- `system.notify` - Send notification (macOS only)

---

## Idempotency

**Side-effecting methods** (`send`, `agent`) benötigen `idempotencyKey`:

```json
{
  "type": "req",
  "id": "req-123",
  "method": "send",
  "params": {
    "to": "channel:telegram",
    "message": "Hello",
    "idempotencyKey": "send-abc-123"
  }
}
```

Der Server dedupliziert Requests mit demselben `idempotencyKey` innerhalb eines kurzen Zeitfensters.

---

## Security

### Authentication

- **Token-based:** `ACTIVI_GATEWAY_TOKEN` environment variable
- **Device-based:** Device-Identity + Pairing für Nodes
- **Challenge-response:** Nonce-Signierung bei Connect

### Pairing

- Neue Devices benötigen Approval
- Lokale Connects können auto-approved werden
- Remote Connects benötigen explizite Approval

---

## Error Handling

### Error Codes

- `AUTH_FAILED` - Authentication failed
- `METHOD_NOT_FOUND` - Unknown method
- `INVALID_PARAMS` - Invalid parameters
- `RATE_LIMITED` - Rate limit exceeded
- `INTERNAL_ERROR` - Server error

### Error Response

```json
{
  "type": "res",
  "id": "request-id",
  "ok": false,
  "error": {
    "code": "INVALID_PARAMS",
    "message": "Missing required parameter: message"
  }
}
```

---

## Streaming

### Agent Runs

Agent-Runs können Streaming-Responses haben:

```json
{
  "type": "event",
  "event": "agent",
  "payload": {
    "runId": "run-123",
    "status": "streaming",
    "content": "Partial content...",
    "chunk": true
  }
}
```

**Final response:**
```json
{
  "type": "res",
  "id": "request-id",
  "ok": true,
  "payload": {
    "runId": "run-123",
    "status": "completed",
    "summary": "Task completed successfully"
  }
}
```

---

## State Management

Events enthalten optional `stateVersion` für State-Synchronisation:

```json
{
  "type": "event",
  "event": "presence",
  "payload": { /* presence state */ },
  "stateVersion": 42
}
```

Clients können State-Versionen tracken um Gaps zu erkennen.

---

**Letzte Aktualisierung:** 24. Februar 2026  
**Basiert auf:** OpenClaw Gateway Protocol (angepasst für Activi)
