# Deploy (Vercel)

## Voraussetzungen

- Vercel-Account
- Repo auf GitHub/GitLab/Bitbucket (oder `vercel` CLI ohne Git)
- Produktion: `DATABASE_URL`, `JWT_SECRET` (min. 32 Zeichen), optional `AAI_PIN`, `AAI_TOTP_SECRET`, `REDIS_URL`

## Option A: Vercel Dashboard

1. [vercel.com](https://vercel.com) → **Add New** → **Project**
2. Repo verbinden, **Root Directory** auf `apps/admin-dashboard` setzen (falls Repo-Root = `activi`)
3. **Environment Variables** setzen (Production/Preview):
   - `DATABASE_URL`
   - `JWT_SECRET` (min. 32 Zeichen)
   - Optional: `AAI_PIN`, `AAI_TOTP_SECRET`, `REDIS_URL`
4. **Deploy** auslösen
5. **Domains:** Projekt → Settings → Domains → hinzufügen:
   - `aai.activi.io`
   - `aaip.activi.io`
   - (Hauptdomain nach Bedarf, z. B. `activi.io` oder Vercel-*.vercel.app)

DNS bei deinem Provider: CNAME für `aai` und `aaip` auf `cname.vercel-dns.com` (oder den in Vercel angezeigten Wert).

## Option B: Vercel CLI

```bash
cd apps/admin-dashboard
npx vercel login
npx vercel --prod
```

Bei Monorepo von Repo-Root aus:

```bash
cd /pfad/zu/activi
npx vercel --prod -d apps/admin-dashboard
```

In Vercel Dashboard danach **Root Directory** auf `apps/admin-dashboard` setzen und Domains wie oben hinzufügen.

## Nach dem Deploy

- **DB:** `npm run db:migrate:deploy` lokal mit Prod-`DATABASE_URL` oder in Vercel als Build-Step/Job, falls gewünscht
- **Subdomains:** aai.activi.io (PIN + OATH), aaip.activi.io (Privatmodus) nutzen dieselbe Deployment-URL; die App erkennt den Host per Middleware
