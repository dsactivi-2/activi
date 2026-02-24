# Design-Anweisungen - Activi Admin Dashboard

## Übersicht

Dieses Dokument beschreibt die Design-Richtlinien und Anweisungen für das Activi Admin Dashboard.

## Design-System

### Farbpalette

#### Primärfarben
- **Primary 50**: `#f0f9ff` - Sehr helles Blau (Hintergründe)
- **Primary 100**: `#e0f2fe` - Helles Blau (Hover-States)
- **Primary 500**: `#0ea5e9` - Sky Blue (Primäre Aktionen, Links)
- **Primary 600**: `#0284c7` - Dunkleres Blau (Hover-States)
- **Primary 700**: `#0369a1` - Sehr dunkles Blau (Aktive States)

#### Status-Farben
- **Grün** (`text-green-600`, `bg-green-50`): Erfolg, Online-Status, niedrige Werte
- **Gelb** (`text-yellow-600`, `bg-yellow-50`): Warnung, mittlere Werte
- **Rot** (`text-red-600`, `bg-red-50`): Fehler, kritische Werte, hohe Auslastung
- **Blau** (`text-blue-600`, `bg-blue-50`): Information, neutrale Metriken

#### Graustufen (Light Mode)
- **Gray 50**: `#f9fafb` - Sehr heller Hintergrund
- **Gray 100**: `#f3f4f6` - Helle Hintergründe
- **Gray 200**: `#e5e7eb` - Borders, Dividers
- **Gray 300**: `#d1d5db` - Deaktivierte Elemente
- **Gray 400**: `#9ca3af` - Placeholder-Text
- **Gray 500**: `#6b7280` - Sekundärer Text
- **Gray 700**: `#374151` - Primärer Text
- **Gray 900**: `#111827` - Überschriften

#### Graustufen (Dark Mode)
- **Gray 700**: `#374151` - Hintergründe
- **Gray 800**: `#1f2937` - Cards, Container
- **Gray 900**: `#111827` - Haupt-Hintergrund

### Typografie

#### Schriftgrößen
- **2xl** (`text-2xl`): Haupt-Überschriften (24px)
- **xl** (`text-xl`): Sektion-Überschriften (20px)
- **sm** (`text-sm`): Sekundärer Text, Labels (14px)
- **xs** (`text-xs`): Meta-Informationen, Timestamps (12px)

#### Schriftgewichte
- **Bold** (`font-bold`): Überschriften, wichtige Werte
- **Semibold** (`font-semibold`): Unterüberschriften
- **Medium** (`font-medium`): Labels, Navigation
- **Normal** (`font-normal`): Standard-Text

### Spacing & Layout

#### Container
- **Max Width**: `max-w-7xl` (1280px) für Haupt-Container
- **Padding**: 
  - Mobile: `px-4` (16px)
  - Tablet: `px-6` (24px)
  - Desktop: `px-8` (32px)

#### Grid-System
- **Status Cards**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- **Content Grid**: `grid-cols-1 lg:grid-cols-2`
- **Gap**: `gap-4` (16px) für Cards, `gap-6` (24px) für größere Bereiche

#### Abstände
- **Klein**: `gap-2` (8px) - Elemente innerhalb einer Gruppe
- **Mittel**: `gap-4` (16px) - Cards, Standard-Abstände
- **Groß**: `gap-6` (24px) - Sektionen
- **Sehr groß**: `gap-8` (32px) - Haupt-Bereiche

### Komponenten-Spezifikationen

#### Status Cards (StatusOverview)

**Layout:**
- Rounded Corners: `rounded-lg`
- Padding: `p-6` (24px)
- Shadow: `shadow-sm`
- Border: `border border-gray-200 dark:border-gray-700`

**Farbcodierung:**
- **Grün**: Werte unter 70% des Schwellwerts
- **Gelb**: Werte zwischen 70-100% des Schwellwerts
- **Rot**: Werte über dem Schwellwert

**Schwellwerte:**
- CPU: 80%
- Memory: 85%
- Error Rate: 5%

**Struktur:**
```
┌─────────────────────────┐
│ Title (sm, medium)      │
│ Value (2xl, bold)       │
│              [Icon]      │
└─────────────────────────┘
```

#### Metrics Grid

**Charts:**
- Höhe: 200px (`h-200`)
- Responsive Container: `ResponsiveContainer`
- Grid-Linien: `strokeDasharray="3 3"`
- Tooltip: Standard Recharts Tooltip

**Farben:**
- CPU Chart: Sky Blue (`#0ea5e9`) mit 30% Opacity für Fill
- Requests Chart: Grün (`#10b981`) mit 2px Stroke

**Spacing:**
- Zwischen Charts: `space-y-6` (24px)
- Chart-Titel: `mb-2` (8px)

#### System Status Panel

**Service-Status:**
- Icon-Größe: `w-5 h-5` (20px)
- Online: Grünes CheckCircle Icon
- Offline: Rotes XCircle Icon
- Response Time: `text-xs text-gray-500`

**Info-Cards:**
- Hintergrund: `bg-gray-50 dark:bg-gray-700/50`
- Padding: `p-3` (12px)
- Rounded: `rounded-lg`
- Hover: `hover:bg-gray-50 dark:hover:bg-gray-700/50`

#### Activity Log

**Log-Einträge:**
- Border: `border border-gray-100 dark:border-gray-700`
- Padding: `p-3` (12px)
- Hover: `hover:bg-gray-50 dark:hover:bg-gray-700/50`
- Max Height: `max-h-96` (384px) mit Scroll

**Icons:**
- Größe: `w-4 h-4` (16px)
- Info: Blau
- Success: Grün
- Warning: Gelb
- Error: Rot

**Timestamp:**
- Format: `HH:mm:ss` (de-DE Locale)
- Größe: `text-xs`
- Farbe: `text-gray-400 dark:text-gray-500`

### Dark Mode

**Implementierung:**
- Automatische Erkennung via `prefers-color-scheme`
- Alle Komponenten unterstützen Dark Mode
- Konsistente Farbpalette für beide Modi

**Hintergründe:**
- Main: `bg-gray-50 dark:bg-gray-900`
- Cards: `bg-white dark:bg-gray-800`
- Hover: `bg-gray-50 dark:bg-gray-700/50`

**Text:**
- Primary: `text-gray-900 dark:text-white`
- Secondary: `text-gray-500 dark:text-gray-400`
- Muted: `text-gray-400 dark:text-gray-500`

### Icons

**Bibliothek:** Lucide React

**Verwendete Icons:**
- `Activity` - CPU/Metriken
- `Server` - Server-Status
- `Users` - Benutzer
- `AlertCircle` - Warnungen/Fehler
- `CheckCircle` - Erfolg/Online
- `XCircle` - Fehler/Offline
- `Clock` - Zeit/Uptime
- `Database` - Datenbank
- `Globe` - Netzwerk
- `Info` - Information
- `AlertTriangle` - Warnung

**Icon-Größen:**
- Klein: `w-4 h-4` (16px) - Inline mit Text
- Mittel: `w-5 h-5` (20px) - Cards, Buttons
- Groß: `w-8 h-8` (32px) - Status Cards

### Responsive Design

**Breakpoints (Tailwind):**
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

**Mobile First:**
- Standard: Mobile-Layout
- `md:`: Tablet-Anpassungen
- `lg:`: Desktop-Layout

**Grid-Anpassungen:**
- Status Cards: 1 Spalte → 2 Spalten → 4 Spalten
- Content: 1 Spalte → 2 Spalten

### Animationen & Transitions

**Hover-Effekte:**
- Cards: Subtile Hintergrund-Änderung
- Buttons: Farb-Intensität erhöhen
- Links: Unterstreichung (falls implementiert)

**Loading States:**
- Zentrierter Text: "Lade Dashboard..."
- Spinner (falls implementiert): Primärfarbe

### Accessibility

**Kontraste:**
- Text auf Hintergrund: Mindestens 4.5:1 (WCAG AA)
- Große Texte: Mindestens 3:1

**Keyboard Navigation:**
- Alle interaktiven Elemente fokussierbar
- Sichtbarer Focus-Ring

**Screen Reader:**
- Semantische HTML-Elemente
- ARIA-Labels wo nötig
- Alt-Texte für Icons (falls als Bilder)

## Implementierungs-Beispiele

### Status Card mit Farbcodierung

```tsx
const getStatusColor = (value: number, threshold: number) => {
  if (value >= threshold) return 'text-red-600 bg-red-50 dark:bg-red-900/20'
  if (value >= threshold * 0.7) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
  return 'text-green-600 bg-green-50 dark:bg-green-900/20'
}
```

### Responsive Grid

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Cards */}
</div>
```

### Dark Mode Support

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  {/* Content */}
</div>
```

## Best Practices

1. **Konsistenz**: Verwende immer die definierten Farben und Spacing-Werte
2. **Dark Mode**: Stelle sicher, dass alle Komponenten Dark Mode unterstützen
3. **Responsive**: Mobile-First Ansatz, dann Tablet, dann Desktop
4. **Performance**: Verwende `ResponsiveContainer` für Charts, nicht feste Größen
5. **Accessibility**: Semantisches HTML, ausreichende Kontraste
6. **Icons**: Konsistente Größen und Farben verwenden

## Erweiterungen

Bei neuen Komponenten:
1. Folgen Sie dem bestehenden Design-System
2. Verwenden Sie Tailwind-Klassen statt Custom CSS
3. Implementieren Sie Dark Mode von Anfang an
4. Testen Sie auf verschiedenen Bildschirmgrößen
5. Dokumentieren Sie neue Patterns hier
