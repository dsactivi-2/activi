# Activi Admin Dashboard – Update

**Stand:** Februar 2026

## Projekt auf neuesten Stand bringen

### 1. Code aktualisieren

```bash
cd /pfad/zu/activi
git pull
```

(Falls nur `apps/admin-dashboard` ein eigenes Repo ist: in diesem Ordner `git pull` ausführen.)

### 2. Abhängigkeiten aktualisieren

```bash
cd apps/admin-dashboard
npm install
```

Installiert laut `package.json` und `package-lock.json` die passenden Versionen (inkl. neuer/geänderter Pakete).

### 3. Prisma (falls Schema geändert)

```bash
npm run db:generate
```

Bei neuen Migrationen:

- **Entwicklung:** `npm run db:migrate`
- **Produktion:** `npm run db:migrate:deploy`

### 4. Build & Neustart

**Entwicklung:**

```bash
npm run dev
```

**Produktion (z. B. eigener Server):**

```bash
npm run build
npm run start
```

(Vercel/andere Plattformen bauen beim Deploy automatisch.)

### 5. Env prüfen

Nach einem Update ggf. `.env` und `.env.example` vergleichen und neue Variablen ergänzen (z. B. `AAI_PIN`, `AAI_TOTP_SECRET`).

---

## Optional: Pakete auf neueste Versionen

```bash
npm update
npm run build
```

Größeres Upgrade (Major-Versionen prüfen):

```bash
npm outdated
# dann gezielt: npm install paket@latest
```

---

## Checkliste Update

- [ ] `git pull`
- [ ] `npm install`
- [ ] `npm run db:generate` (bei Prisma-Änderungen)
- [ ] `npm run db:migrate` oder `db:migrate:deploy` (bei neuen Migrationen)
- [ ] `.env` / neue Env-Variablen prüfen
- [ ] `npm run build` (Produktion)
- [ ] App/Server neustarten
