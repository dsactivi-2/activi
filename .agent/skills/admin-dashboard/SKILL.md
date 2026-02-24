# Admin Dashboard Skill

## Beschreibung
Spezialisiertes Wissen für das Activi Admin Dashboard. Enthält Patterns, Best Practices und Anweisungen für die Implementierung von Dashboard-Komponenten.

## Verwendung
Verwende diesen Skill wenn:
- Admin-Dashboard-Features implementiert werden
- Dashboard-Komponenten erstellt werden
- Best Practices für Dashboard-Entwicklung benötigt werden
- Metriken-Visualisierung implementiert wird

## Anweisungen

### Technologie-Stack
- **Frontend:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS mit Dark Mode Support
- **Charts:** Recharts für Datenvisualisierung
- **Icons:** Lucide React
- **State:** React Hooks (useState, useEffect)

### Komponenten-Struktur
```
src/components/
├── StatusOverview.tsx    # Status-Cards (CPU, Memory, Users, Error Rate)
├── MetricsGrid.tsx       # Charts (AreaChart, LineChart)
├── SystemStatus.tsx      # System-Info (Uptime, Disk, Services)
├── ActivityLog.tsx       # Log-Viewer
└── Header.tsx            # Header mit User-Info & Logout
```

### Design-Patterns

#### Status-Cards
- Verwende Farbcodierung basierend auf Schwellwerten:
  - **Grün:** Wert < 70% des Schwellwerts
  - **Gelb:** Wert zwischen 70-100% des Schwellwerts
  - **Rot:** Wert > Schwellwert
- Schwellwerte: CPU (80%), Memory (85%), Error Rate (5%)
- Layout: Grid mit `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`

#### Charts
- Verwende `ResponsiveContainer` von Recharts
- Höhe: 200px für alle Charts
- Farben: Sky Blue (#0ea5e9) für CPU, Grün (#10b981) für Requests
- Grid-Linien: `strokeDasharray="3 3"`

#### Dark Mode
- Immer Dark Mode Support implementieren
- Verwende `dark:` Prefix für Dark Mode Styles
- Teste beide Modi

### Code-Beispiele

#### Status-Card erstellen
```typescript
const getStatusColor = (value: number, threshold: number) => {
  if (value >= threshold) return 'text-red-600 bg-red-50 dark:bg-red-900/20'
  if (value >= threshold * 0.7) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
  return 'text-green-600 bg-green-50 dark:bg-green-900/20'
}

<div className={`${getStatusColor(cpu, 80)} rounded-lg p-6 shadow-sm`}>
  <p className="text-sm font-medium opacity-70">CPU Auslastung</p>
  <p className="text-2xl font-bold mt-2">{cpu.toFixed(1)}%</p>
</div>
```

#### Chart erstellen
```typescript
<ResponsiveContainer width="100%" height={200}>
  <AreaChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="time" />
    <YAxis />
    <Tooltip />
    <Area type="monotone" dataKey="cpu" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
  </AreaChart>
</ResponsiveContainer>
```

### Best Practices

1. **TypeScript:** Immer Interfaces für Props definieren
2. **Error-Handling:** Try-Catch in API-Calls
3. **Loading-States:** Immer Loading-State anzeigen
4. **Responsive:** Mobile-First Ansatz
5. **Accessibility:** Semantisches HTML, ARIA-Labels wo nötig
6. **Performance:** useMemo für teure Berechnungen
7. **Code-Organisation:** Eine Komponente pro Datei

### API-Integration

#### Metriken abrufen
```typescript
const response = await fetch('/api/metrics/current')
const data = await response.json()
// data.system: { cpu, memory, disk, network, uptime }
// data.application: { activeUsers, requestsPerMinute, errorRate }
// data.services: ServiceHealth[]
```

#### Auto-Refresh
```typescript
useEffect(() => {
  const fetchMetrics = async () => {
    const response = await fetch('/api/metrics/current')
    const data = await response.json()
    setMetrics(data)
  }
  
  fetchMetrics()
  const interval = setInterval(fetchMetrics, 30000) // 30 Sekunden
  
  return () => clearInterval(interval)
}, [])
```

### Authentifizierung

- Alle Dashboard-Routes sind geschützt via `ProtectedRoute`
- Auth-State über `useAuth()` Hook
- JWT-Token in HTTP-Only Cookie

## Beispiele

### Beispiel 1: Neue Status-Card hinzufügen
```
Task: "Füge eine Status-Card für Disk-Auslastung hinzu"

Schritte:
1. Status-Card in StatusOverview.tsx hinzufügen
2. Schwellwert: 85%
3. Icon: Database (von lucide-react)
4. Farbcodierung verwenden
```

### Beispiel 2: Neuen Chart erstellen
```
Task: "Erstelle Memory-Auslastung Chart für letzten 24h"

Schritte:
1. API-Endpoint für History-Daten erstellen
2. Chart-Komponente in MetricsGrid.tsx hinzufügen
3. AreaChart verwenden
4. ResponsiveContainer verwenden
```

### Beispiel 3: Dark Mode verbessern
```
Task: "Verbessere Dark Mode für Status-Cards"

Schritte:
1. Prüfe alle dark: Klassen
2. Kontraste verbessern
3. Hover-States für Dark Mode anpassen
```

## Referenzen

- **Design-System:** Siehe `DESIGN.md`
- **Architektur:** Siehe `ARCHITECTURE.md`
- **API-Dokumentation:** Siehe `README.md`

## Wichtige Dateien

- `src/app/page.tsx` - Haupt-Dashboard
- `src/components/StatusOverview.tsx` - Status-Cards
- `src/components/MetricsGrid.tsx` - Charts
- `src/app/api/metrics/current/route.ts` - Metriken-API
- `src/services/monitoring/systemMetrics.ts` - System-Metriken

---

**Letzte Aktualisierung:** 24. Februar 2026
