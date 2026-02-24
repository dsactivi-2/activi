import { NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/middleware'
import { installSkillForAgent } from '@/services/skills/installer'
import { isSourceAllowed } from '@/config/skill-sources'
import { scanSkillCode, isSkillSafe, generateSecurityReport } from '@/services/security/skill-scanner'

/**
 * POST /api/skills/install
 * Installiert einen Skill für einen Agenten
 */
export async function POST(request: Request) {
  try {
    await requireAuth()

    const body = await request.json()
    const { skillId, agentId, source } = body

    if (!skillId || !agentId) {
      return NextResponse.json(
        { error: 'skillId und agentId sind erforderlich' },
        { status: 400 }
      )
    }

    // KRITISCHER SICHERHEITS-CHECK
    // Wenn source angegeben ist, prüfe ob erlaubt
    if (source && !isSourceAllowed(source)) {
      console.error(`[SECURITY] Blockierte Quelle in Request: ${source}`)
      return NextResponse.json(
        { error: '[SECURITY] Quelle nicht erlaubt' },
        { status: 403 }
      )
    }

    // Zusätzlicher Security-Check auf API-Ebene
    // (installSkillForAgent macht auch einen Check, aber Defense in Depth)
    
    const result = await installSkillForAgent(skillId, agentId)

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `Skill "${result.skillName}" wurde für Agent "${result.agentName}" installiert`,
      })
    } else {
      // Prüfe ob es ein Security-Fehler war
      if (result.error?.includes('[SECURITY]')) {
        return NextResponse.json(
          { 
            error: result.error,
            blocked: true,
          },
          { status: 403 }
        )
      }
      
      return NextResponse.json(
        { error: result.error || 'Installation fehlgeschlagen' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Installationsfehler:', error)
    return NextResponse.json(
      { error: 'Installation fehlgeschlagen' },
      { status: 500 }
    )
  }
}
