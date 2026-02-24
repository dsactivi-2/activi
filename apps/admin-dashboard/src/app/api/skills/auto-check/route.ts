import { NextResponse } from 'next/server'
import { getScheduledChecksStatus, cancelScheduledCheck } from '@/services/skills/auto-check'

/**
 * GET /api/skills/auto-check
 * Zeigt Status aller geplanten automatischen Skills-Checks
 */
export async function GET() {
  try {
    const status = getScheduledChecksStatus()
    return NextResponse.json({ checks: status })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Fehler beim Abrufen des Status' },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/skills/auto-check
 * Bricht geplanten Check ab
 */
export async function DELETE(request: Request) {
  try {
    const body = await request.json()
    const { teamId, agentId } = body

    if (!teamId || !agentId) {
      return NextResponse.json(
        { error: 'teamId und agentId sind erforderlich' },
        { status: 400 }
      )
    }

    cancelScheduledCheck(teamId, agentId)
    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Fehler beim Abbrechen' },
      { status: 500 }
    )
  }
}
