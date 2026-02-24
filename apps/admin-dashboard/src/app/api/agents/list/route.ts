import { NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/middleware'
import { getAvailableAgents } from '@/services/agents/list'

/**
 * GET /api/agents/list
 * Gibt alle verfügbaren Agenten zurück
 */
export async function GET() {
  try {
    await requireAuth()

    const agents = await getAvailableAgents()

    return NextResponse.json({
      agents: agents.map(agent => ({
        id: agent.id,
        name: agent.name,
        status: agent.status,
      })),
    })
  } catch (error) {
    console.error('Fehler beim Laden der Agenten:', error)
    return NextResponse.json(
      { error: 'Fehler beim Laden der Agenten' },
      { status: 500 }
    )
  }
}
