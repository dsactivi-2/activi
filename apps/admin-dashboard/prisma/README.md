# Datenbank-Setup

## Voraussetzungen

- PostgreSQL 14+
- Node.js 18+

## Setup

```bash
# 1. .env erstellen
cp .env.example .env
# DATABASE_URL in .env anpassen

# 2. Migration ausführen
npm run db:migrate

# 3. Seed-Daten laden (Entwicklung)
npm run db:seed
```

## Scripts

| Befehl | Beschreibung |
|--------|--------------|
| `npm run db:generate` | Prisma Client generieren |
| `npm run db:migrate` | Migration erstellen & anwenden (dev) |
| `npm run db:migrate:deploy` | Migration anwenden (prod) |
| `npm run db:push` | Schema direkt pushen (ohne Migration) |
| `npm run db:seed` | Seed-Daten laden |
| `npm run db:studio` | Prisma Studio öffnen |
| `npm run db:reset` | DB zurücksetzen + Seed |

## Seed-Logins (Entwicklung)

| Email | Passwort | Rolle |
|-------|----------|-------|
| admin@activi.local | admin123 | ADMIN |
| viewer@activi.local | viewer123 | VIEWER |
