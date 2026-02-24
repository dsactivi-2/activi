# Subdomains activi.io

## aai.activi.io – Activi Interface

- **Auth:** PIN + OATH (TOTP)
- **PIN:** `DAL4710` (über `AAI_PIN` änderbar)
- **OATH:** Optional; wenn `AAI_TOTP_SECRET` gesetzt ist, wird ein 6-stelliger TOTP-Code verlangt
- **Login:** `/login-aai` (wird bei aai.activi.io ohne Auth angezeigt)

### Env

- `AAI_PIN` – PIN (Default: `DAL4710`)
- `AAI_TOTP_SECRET` – Base32-TOTP-Secret (optional; z. B. mit `otplib` `generateSecret()` erzeugen)

### Lokal testen

- Host in `/etc/hosts` oder via lokaler DNS auf die App zeigen lassen, **oder**
- `NEXT_PUBLIC_AAI=1` setzen → localhost wird wie aai.activi.io behandelt

---

## aaip.activi.io – Privatmodus

- **Kein Login:** Zugriff ohne Auth
- **Session:** Nur `sessionStorage`; beim Schließen des Tabs wird geleert
- **Downloads / URL-Extraktionen:** Zielordner `download-ai/aaip` (relativ zum App-Root)
- **Header:** `x-activi-private-mode: 1`, `x-activi-download-path: download-ai/aaip`

### Ordner

- `download-ai/` – Basis für alle Download-/Extraktions-Pfade
- `download-ai/aaip/` – Ablage für aaip (Privatmodus)

APIs, die Dateien speichern oder URL-Inhalte extrahieren, sollten bei gesetztem Header `x-activi-private-mode` den Pfad aus `x-activi-download-path` nutzen (z. B. `download-ai/aaip`).

### Lokal testen

- `NEXT_PUBLIC_AAIP=1` → localhost wird wie aaip.activi.io behandelt

---

## DNS / Hosting

Beide Subdomains müssen auf dieselbe App zeigen (gleicher Deployment):

- `aai.activi.io` → gleiche App
- `aaip.activi.io` → gleiche App

Die Middleware erkennt den Host und schaltet Modus (aai vs. aaip) und Auth entsprechend.
