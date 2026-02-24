# Update auf bereits installierter App (Cloudflare)

So führst du ein Update durch, wenn die App **bereits auf einem Cloudflare-Setup** läuft.

---

## A) Cloudflare Pages (mit Git)

Die App wird bei jedem Push aus dem Repo gebaut und deployed.

**Update ausführen:**

1. Lokal Code aktualisieren und pushen:
   ```bash
   cd /pfad/zu/activi
   git pull
   # ggf. Änderungen machen
   git add .
   git commit -m "Update"
   git push
   ```
2. In **Cloudflare Dashboard** → **Workers & Pages** → dein Projekt:
   - Beim verbundenen Git-Repo startet der **Build automatisch** nach dem Push.
   - Unter **Deployments** siehst du den neuen Build und ob er erfolgreich war.

**Build-Einstellungen prüfen (falls nötig):**

- **Build command:** `npm run build` (oder `cd apps/admin-dashboard && npm run build` bei Monorepo)
- **Build output directory:** `.next` (bzw. was dein Next-Setup für Pages vorschreibt)
- **Root directory:** `apps/admin-dashboard`, wenn das Repo-Root `activi` ist
- **Environment variables:** `DATABASE_URL`, `JWT_SECRET` etc. unter **Settings** → **Environment variables** setzen

---

## B) Cloudflare Pages mit Wrangler (ohne Git / manuell)

Du deployest per CLI mit `wrangler pages deploy`.

**Update ausführen:**

```bash
cd /pfad/zu/activi/apps/admin-dashboard

git pull
npm install
npm run build

# Deploy zu Cloudflare Pages (Projekt-Name anpassen)
npx wrangler pages deploy .next --project-name=DEIN-PROJEKT-NAME
```

Projekt-Name steht im Dashboard unter **Workers & Pages** → dein Projekt.

Falls du **statischen Output** (z. B. `out`) nutzt:

```bash
npm run build
npx wrangler pages deploy out --project-name=DEIN-PROJEKT-NAME
```

---

## C) Eigener Server hinter Cloudflare (VPS / VM)

Die Domain zeigt per DNS auf Cloudflare, die App läuft auf deinem eigenen Server (Node/PM2).

**Update per SSH:**

```bash
ssh user@dein-server

cd /pfad/zur/app   # z. B. /var/www/activi-admin oder ~/activi/apps/admin-dashboard

git pull
npm install
npm run db:generate
npm run db:migrate:deploy   # bei neuen DB-Migrationen
npm run build

# App neu starten (Beispiel mit PM2)
pm2 restart activi-admin
# oder systemd:
# sudo systemctl restart activi-admin
```

**Mit Update-Script (falls vorhanden):**

```bash
ssh user@dein-server
cd /pfad/zur/app
./scripts/update.sh
pm2 restart activi-admin
```

---

## Kurz-Checkliste

| Wo läuft die App? | Update-Schritte |
|-------------------|------------------|
| **Cloudflare Pages (Git)** | `git push` → Build startet automatisch im Dashboard |
| **Cloudflare Pages (Wrangler)** | `git pull` → `npm install` → `npm run build` → `wrangler pages deploy ...` |
| **Eigener Server (PM2/systemd)** | SSH → `git pull` → `npm install` → `db:migrate:deploy` → `npm run build` → Dienst neu starten |

---

## Nach dem Update

- **Env:** Neue Variablen (z. B. `AAI_PIN`, `AAI_TOTP_SECRET`) im Dashboard bzw. auf dem Server in `.env` eintragen.
- **DB:** Bei neuen Prisma-Migrationen auf dem Server oder in der Build-Umgebung `npm run db:migrate:deploy` ausführen (oder in Cloudflare über eine gesicherte DB-URL, falls euer Setup das vorsieht).

Wenn du schreibst, ob du **Pages (Git)**, **Pages (Wrangler)** oder **eigenen Server** nutzt, kann die Anleitung darauf noch genauer angepasst werden.
