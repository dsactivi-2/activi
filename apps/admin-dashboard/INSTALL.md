# Activi Admin Dashboard – Installation

**Stand:** Februar 2026

## Voraussetzungen

- **Node.js** 18+ (empfohlen 20 LTS)
- **npm** 9+
- **PostgreSQL** (für DB)
- Optional: **Redis** (für Cache)

## Schritte

### 1. Repo klonen / in Projektordner wechseln

```bash
cd /pfad/zu/activi/apps/admin-dashboard
```

### 2. Abhängigkeiten installieren

```bash
npm install
```

### 3. Umgebungsvariablen

`.env` aus `.env.example` anlegen und anpassen:

```bash
cp .env.example .env
```

Mindestens setzen:

- `DATABASE_URL` – PostgreSQL-Connection-String (z. B. `postgresql://user:pass@localhost:5432/activi_admin`)
- `JWT_SECRET` – mind. 32 Zeichen (Produktion!)

Optional:

- `REDIS_URL` – z. B. `redis://localhost:6379`
- `AAI_PIN` – PIN für aai.activi.io (Standard: `DAL4710`)
- `AAI_TOTP_SECRET` – Base32-TOTP-Secret für OATH (optional)
- `NEXT_PUBLIC_AAI=1` / `NEXT_PUBLIC_AAIP=1` – lokale Subdomain-Simulation

### 4. Datenbank

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

(Produktion: `npm run db:migrate:deploy` statt `db:migrate`.)

### 5. Entwicklungsserver starten

```bash
npm run dev
```

App: **http://localhost:3000**

- Login: `/login` (Admin) oder `/login-aai` (PIN + OATH für aai)

### 6. Produktion (Build + Start)

```bash
npm run build
npm run start
```

---

## Kurzreferenz

| Befehl              | Beschreibung                    |
|---------------------|----------------------------------|
| `npm install`       | Dependencies installieren       |
| `npm run dev`       | Dev-Server (Port 3000)          |
| `npm run build`     | Production-Build                |
| `npm run start`     | Production-Server               |
| `npm run db:generate` | Prisma Client erzeugen        |
| `npm run db:migrate`  | DB-Migrationen (Dev)          |
| `npm run db:migrate:deploy` | DB-Migrationen (Prod)   |
| `npm run db:seed`   | Seed-Daten                      |
| `npm run db:studio` | Prisma Studio (DB-UI)           |
