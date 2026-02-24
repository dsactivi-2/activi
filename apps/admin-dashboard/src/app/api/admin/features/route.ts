import { NextResponse } from 'next/server'

interface Feature {
  id: string
  title: string
  description: string
  status: 'new' | 'updated' | 'stable'
  date: string
  category: string
}

export async function GET() {
  // Beispiel-Features (später aus DB)
  const features: Feature[] = [
    {
      id: 'rebranding-system',
      title: 'Skill Rebranding & Sicherheitsprüfung',
      description: 'Automatisches Rebranding von externen Skills (OpenClaw → Activi) mit Security-Scan und Freigabe-Workflow',
      status: 'new',
      date: '2026-02-24',
      category: 'Skills',
    },
    {
      id: 'backup-system',
      title: 'Backup-System mit Rollback',
      description: 'Automatisches Backup-System das die letzten 10 Backups behält und Rollback-Funktion bietet',
      status: 'new',
      date: '2026-02-24',
      category: 'Infrastructure',
    },
    {
      id: 'skill-library',
      title: 'Skill-Bibliothek im WebChat',
      description: 'UI für Skill-Installation mit Agent-Auswahl und Rebranding-Preview',
      status: 'updated',
      date: '2026-02-23',
      category: 'UI',
    },
    {
      id: 'gateway-architecture',
      title: 'Gateway Architecture',
      description: 'Dokumentation und Implementierung der Activi Gateway Architecture',
      status: 'stable',
      date: '2026-02-22',
      category: 'Architecture',
    },
  ]

  return NextResponse.json({ features })
}
