import { NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/middleware'
import { getPublicSkills } from '@/services/skills/library'
import { getAllowedSources } from '@/config/skill-sources'

/**
 * GET /api/skills/library
 * Gibt alle öffentlich freigegebenen Skills zurück
 * 
 * ⚠️ SICHERHEIT: Nur Skills von erlaubten Quellen!
 */
export async function GET() {
  try {
    // Optional: Auth-Check für Admin-Bereich
    // await requireAuth()

    // Prüfe ob erlaubte Quellen konfiguriert sind
    const allowedSources = getAllowedSources()
    if (allowedSources.length === 0) {
      console.error('[SECURITY] Keine erlaubten Skill-Quellen konfiguriert!')
      return NextResponse.json(
        { error: '[SECURITY] Keine erlaubten Quellen konfiguriert' },
        { status: 500 }
      )
    }

    const skills = await getPublicSkills()

    return NextResponse.json({
      skills: skills.map(skill => ({
        id: skill.id,
        name: skill.name,
        description: skill.description,
        category: skill.category,
        source: skill.source, // Wird für Rebranding-Preview benötigt
        installed: false, // Wird client-seitig geprüft
      })),
    })
  } catch (error) {
    console.error('Fehler beim Laden der Skills:', error)
    return NextResponse.json(
      { error: 'Fehler beim Laden der Skills' },
      { status: 500 }
    )
  }
}
