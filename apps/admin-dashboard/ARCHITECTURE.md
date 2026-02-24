# 🏗️ Architektur-Dokumentation: Activi Admin Dashboard

## Übersicht

Dieses Dokument beschreibt die aktuelle und geplante Architektur des Admin Dashboards.

---

## 📐 Aktuelle Architektur (MVP)

### Komponenten-Struktur

```
apps/admin-dashboard/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root Layout
│   │   ├── page.tsx             # Haupt-Dashboard
│   │   ├── globals.css          # Global Styles
│   │   └── api/
│   │       └── status/
│   │           └── route.ts     # Mock API Endpoint
│   │
│   └── components/
│       ├── StatusOverview.tsx   # Status Cards
│       ├── MetricsGrid.tsx      # Charts
│       ├── SystemStatus.tsx     # System Info
│       └── ActivityLog.tsx      # Log Viewer
│
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

### Datenfluss (Aktuell)

```
┌─────────────────┐
│  Dashboard Page │
│  (page.tsx)     │
└────────┬────────┘
         │
         │ useState + useEffect
         │ Polling (30s)
         │
         ▼
┌─────────────────┐
│  /api/status    │
│  (Mock Data)    │
└─────────────────┘
```

**Limitationen:**
- ❌ Statische Mock-Daten
- ❌ Keine Persistenz
- ❌ Polling statt Echtzeit
- ❌ Keine Authentifizierung

---

## 🎯 Ziel-Architektur

### High-Level Architektur

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend Layer                            │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Pages      │  │  Components   │  │   Hooks      │      │
│  │              │  │               │  │              │      │
│  │  - Dashboard │  │  - Status    │  │  - useMetrics│      │
│  │  - Login     │  │  - Charts    │  │  - useAuth   │      │
│  │  - Settings  │  │  - Logs      │  │  - useWebSocket│    │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP / WebSocket
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Layer                                 │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Auth API    │  │ Metrics API  │  │   Logs API   │      │
│  │              │  │              │  │              │      │
│  │  POST /login │  │ GET /metrics │  │ GET /logs    │      │
│  │  POST /logout│  │ GET /history │  │ WS /logs     │      │
│  │  GET /me     │  │ GET /export  │  │ GET /search  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐                         │
│  │  Alerts API  │  │  Config API  │                         │
│  │              │  │              │                         │
│  │  GET /alerts │  │ GET /config  │                         │
│  │  POST /rules │  │ PUT /config  │                         │
│  └──────────────┘  └──────────────┘                         │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Services   │    │  Databases   │    │   Cache      │
│              │    │              │    │              │
│  Monitoring  │    │  PostgreSQL  │    │   Redis      │
│  Logging     │    │  TimescaleDB │    │              │
│  Alerts      │    │              │    │  - Sessions  │
│              │    │  - Users     │    │  - Cache     │
│              │    │  - Config    │    │  - Pub/Sub   │
│              │    │  - Metriken   │    │              │
└──────────────┘    └──────────────┘    └──────────────┘
```

### Detaillierte Komponenten-Architektur

#### Frontend-Struktur (Ziel)

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── settings/
│   │   │   └── page.tsx
│   │   └── alerts/
│   │       └── page.tsx
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── route.ts
│   │   │   └── logout/
│   │   │       └── route.ts
│   │   ├── metrics/
│   │   │   ├── current/
│   │   │   │   └── route.ts
│   │   │   ├── history/
│   │   │   │   └── route.ts
│   │   │   └── export/
│   │   │       └── route.ts
│   │   └── logs/
│   │       ├── route.ts
│   │       └── stream/
│   │           └── route.ts
│   │
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── dashboard/
│   │   ├── StatusOverview.tsx
│   │   ├── MetricsGrid.tsx
│   │   ├── SystemStatus.tsx
│   │   └── ActivityLog.tsx
│   │
│   ├── charts/
│   │   ├── LineChart.tsx
│   │   ├── AreaChart.tsx
│   │   └── Heatmap.tsx
│   │
│   ├── forms/
│   │   ├── LoginForm.tsx
│   │   └── AlertRuleForm.tsx
│   │
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Card.tsx
│       └── Modal.tsx
│
├── hooks/
│   ├── useAuth.ts
│   ├── useMetrics.ts
│   ├── useWebSocket.ts
│   ├── useLogs.ts
│   └── useAlerts.ts
│
├── lib/
│   ├── api/
│   │   ├── client.ts
│   │   └── endpoints.ts
│   ├── auth/
│   │   └── jwt.ts
│   ├── utils/
│   │   └── format.ts
│   └── types/
│       ├── metrics.ts
│       ├── logs.ts
│       └── auth.ts
│
└── stores/
    ├── authStore.ts
    ├── metricsStore.ts
    └── logsStore.ts
```

### Backend-Struktur (Ziel)

```
backend/
├── src/
│   ├── api/
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── metrics.ts
│   │   │   ├── logs.ts
│   │   │   └── alerts.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── rateLimit.ts
│   │   │   └── errorHandler.ts
│   │   │
│   │   └── server.ts
│   │
│   ├── services/
│   │   ├── monitoring/
│   │   │   ├── systemMetrics.ts
│   │   │   ├── serviceHealth.ts
│   │   │   └── metricsCollector.ts
│   │   │
│   │   ├── logging/
│   │   │   ├── logCollector.ts
│   │   │   └── logStreamer.ts
│   │   │
│   │   ├── alerts/
│   │   │   ├── alertEngine.ts
│   │   │   └── notificationService.ts
│   │   │
│   │   └── auth/
│   │       ├── jwtService.ts
│   │       └── userService.ts
│   │
│   ├── database/
│   │   ├── migrations/
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Metric.ts
│   │   │   └── Log.ts
│   │   │
│   │   └── client.ts
│   │
│   ├── websocket/
│   │   ├── server.ts
│   │   └── handlers/
│   │       ├── metricsHandler.ts
│   │       └── logsHandler.ts
│   │
│   └── config/
│       ├── database.ts
│       ├── redis.ts
│       └── env.ts
│
├── prisma/
│   └── schema.prisma
│
└── package.json
```

### Datenbank-Schema (Ziel)

```sql
-- Users & Authentication
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL, -- 'admin', 'viewer'
  created_at TIMESTAMP DEFAULT NOW()
);

-- Metrics (Time-Series)
CREATE TABLE metrics (
  id UUID PRIMARY KEY,
  metric_type VARCHAR(50) NOT NULL, -- 'cpu', 'memory', 'disk', etc.
  value DECIMAL(10,2) NOT NULL,
  timestamp TIMESTAMP NOT NULL,
  metadata JSONB
);

CREATE INDEX idx_metrics_timestamp ON metrics(timestamp);
CREATE INDEX idx_metrics_type ON metrics(metric_type);

-- Logs
CREATE TABLE logs (
  id UUID PRIMARY KEY,
  level VARCHAR(20) NOT NULL, -- 'info', 'warning', 'error', 'success'
  message TEXT NOT NULL,
  source VARCHAR(100),
  metadata JSONB,
  timestamp TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_logs_timestamp ON logs(timestamp);
CREATE INDEX idx_logs_level ON logs(level);

-- Alert Rules
CREATE TABLE alert_rules (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  metric_type VARCHAR(50) NOT NULL,
  threshold DECIMAL(10,2) NOT NULL,
  condition VARCHAR(20) NOT NULL, -- 'gt', 'lt', 'eq'
  enabled BOOLEAN DEFAULT TRUE,
  notification_channels JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Alert History
CREATE TABLE alerts (
  id UUID PRIMARY KEY,
  rule_id UUID REFERENCES alert_rules(id),
  metric_value DECIMAL(10,2),
  triggered_at TIMESTAMP DEFAULT NOW(),
  resolved_at TIMESTAMP,
  status VARCHAR(20) -- 'active', 'resolved'
);
```

### Datenfluss (Ziel)

#### Metriken-Sammlung

```
┌──────────────┐
│   System     │
│  (OS/Process)│
└──────┬───────┘
       │
       │ Collect (every 10s)
       ▼
┌──────────────┐
│  Metrics     │
│  Collector   │
└──────┬───────┘
       │
       ├─────────────────┐
       │                 │
       ▼                 ▼
┌──────────────┐  ┌──────────────┐
│  PostgreSQL  │  │   Redis      │
│  (History)   │  │  (Cache)     │
└──────────────┘  └──────────────┘
       │
       │ Publish Event
       ▼
┌──────────────┐
│   Redis      │
│  Pub/Sub     │
└──────┬───────┘
       │
       │ Subscribe
       ▼
┌──────────────┐
│  WebSocket   │
│   Server     │
└──────┬───────┘
       │
       │ Push to Client
       ▼
┌──────────────┐
│   Frontend   │
│  Dashboard   │
└──────────────┘
```

#### Authentifizierung

```
┌──────────────┐
│   Frontend   │
│  Login Form  │
└──────┬───────┘
       │
       │ POST /api/auth/login
       │ { email, password }
       ▼
┌──────────────┐
│  Auth API    │
└──────┬───────┘
       │
       │ Verify Credentials
       ▼
┌──────────────┐
│  PostgreSQL  │
│  (Users)     │
└──────┬───────┘
       │
       │ Generate JWT
       ▼
┌──────────────┐
│  JWT Service │
└──────┬───────┘
       │
       │ Return Token
       ▼
┌──────────────┐
│   Frontend   │
│  Store Token │
└──────────────┘
```

### Sicherheits-Architektur

```
┌─────────────────────────────────────────┐
│         Frontend (Browser)              │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │  JWT Token (httpOnly Cookie)      │ │
│  └───────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  │ HTTPS Only
                  ▼
┌─────────────────────────────────────────┐
│         API Gateway                      │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │  Rate Limiting                    │ │
│  │  CORS                             │ │
│  │  Request Validation               │ │
│  └───────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  │ JWT Verification
                  ▼
┌─────────────────────────────────────────┐
│         API Routes                       │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │  Auth Middleware                  │ │
│  │  Role-Based Access Control        │ │
│  └───────────────────────────────────┘ │
└─────────────────┬───────────────────────┘
                  │
                  │ Authorized Requests
                  ▼
┌─────────────────────────────────────────┐
│         Services                         │
│                                         │
│  - Monitoring                            │
│  - Logging                               │
│  - Alerts                                │
└─────────────────────────────────────────┘
```

---

## 🔄 Migration-Plan: Aktuell → Ziel

### Schritt 1: Backend-Services
1. Monitoring-Service entwickeln
2. Metriken-Collector implementieren
3. Datenbank-Schema erstellen
4. API-Routes erweitern

### Schritt 2: Authentifizierung
1. User-Model erstellen
2. Login-Endpoint implementieren
3. JWT-Middleware hinzufügen
4. Protected Routes schützen

### Schritt 3: Echtzeit-Updates
1. WebSocket-Server einrichten
2. Redis Pub/Sub integrieren
3. Frontend WebSocket-Client
4. Polling durch WebSocket ersetzen

### Schritt 4: Erweiterte Features
1. Alert-System implementieren
2. Filter & Suche hinzufügen
3. Export-Funktionen
4. Custom Dashboards

---

**Letzte Aktualisierung:** 24. Februar 2026
