import { NextResponse } from 'next/server'

interface Function {
  id: number
  name: string
  description: string
  category: string
  status: 'active' | 'beta' | 'deprecated'
}

export async function GET() {
  // Beispiel-Funktionen (später aus DB)
  const functions: Function[] = [
    {
      id: 1,
      name: 'Skill Rebranding',
      description: 'Automatisches Rebranding von OpenClaw zu Activi',
      category: 'Skills',
      status: 'active',
    },
    {
      id: 2,
      name: 'Security Scanner',
      description: 'Scannt Skills auf Malware und Sicherheitsprobleme',
      category: 'Security',
      status: 'active',
    },
    {
      id: 3,
      name: 'Backup erstellen',
      description: 'Erstellt automatische Backups vor wichtigen Operationen',
      category: 'Infrastructure',
      status: 'active',
    },
    {
      id: 4,
      name: 'Rollback durchführen',
      description: 'Stellt ein Backup wieder her',
      category: 'Infrastructure',
      status: 'active',
    },
    {
      id: 5,
      name: 'Skill Installation',
      description: 'Installiert Skills für spezifische Agenten',
      category: 'Skills',
      status: 'active',
    },
    {
      id: 6,
      name: 'Gateway WebSocket',
      description: 'WebSocket-Verbindung zum Gateway',
      category: 'Gateway',
      status: 'beta',
    },
    {
      id: 7,
      name: 'Agent Pairing',
      description: 'Pairing-System für neue Agenten',
      category: 'Gateway',
      status: 'beta',
    },
    {
      id: 8,
      name: 'Skill Freigabe',
      description: 'Admin-Freigabe für Skills nach Rebranding',
      category: 'Skills',
      status: 'active',
    },
    {
      id: 9,
      name: 'Source Whitelisting',
      description: 'Strikte Whitelist für erlaubte Skill-Quellen',
      category: 'Security',
      status: 'active',
    },
    {
      id: 10,
      name: 'Feature Feedback',
      description: 'Feedback-System für Features und Funktionen',
      category: 'UI',
      status: 'active',
    },
  ]

  return NextResponse.json({ functions })
}
