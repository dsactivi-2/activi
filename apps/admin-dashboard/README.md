# Activi Admin Dashboard

Admin-Status-Dashboard für das Activi-System.

## Features

- **Status-Übersicht**: CPU, Speicher, aktive Benutzer, Fehlerrate
- **System-Metriken**: Grafische Darstellung von CPU-Auslastung und Requests
- **System-Status**: Uptime, Disk-Auslastung, Netzwerk, Service-Status
- **Aktivitäts-Log**: Echtzeit-Logging von System-Ereignissen

## Installation

```bash
npm install
```

## Entwicklung

```bash
npm run dev
```

Öffne [http://localhost:3000](http://localhost:3000) im Browser.

## Build

```bash
npm run build
npm start
```

## API-Endpunkte

- `GET /api/status` - Gibt aktuelle System-Metriken zurück

## Technologie-Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Recharts (für Diagramme)
- Lucide React (Icons)
