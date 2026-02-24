import { NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/middleware'
import { previewRebranding } from '@/config/rebranding'
import { isSourceAllowed, getAllowedSource } from '@/config/skill-sources'
import { scanSkillCode, generateSecurityReport, isSkillSafe } from '@/services/security/skill-scanner'

/**
 * POST /api/skills/preview-rebranding
 * 
 * Zeigt Preview des Rebrandings für einen Skill
 * 
 * ⚠️ WICHTIG: Nur für Vorschau! Skill wird NICHT installiert!
 */
export async function POST(request: Request) {
  try {
    await requireAuth()

    const body = await request.json()
    const { skillId, source } = body

    if (!skillId || !source) {
      return NextResponse.json(
        { error: 'skillId und source sind erforderlich' },
        { status: 400 }
      )
    }

    // SICHERHEITS-CHECK
    if (!isSourceAllowed(source)) {
      return NextResponse.json(
        { error: '[SECURITY] Quelle nicht erlaubt' },
        { status: 403 }
      )
    }

    // Lade Skill-Inhalt
    const skillContent = await loadSkillContent(skillId, source)
    if (!skillContent) {
      return NextResponse.json(
        { error: 'Skill konnte nicht geladen werden' },
        { status: 404 }
      )
    }

    // KRITISCHER SICHERHEITS-CHECK
    const securityScan = scanSkillCode(skillContent)
    const securityReport = generateSecurityReport(securityScan)
    const isSafe = isSkillSafe(securityScan)

    // BLOCKIERE bei Sicherheitsproblemen
    if (!isSafe || securityScan.blocked) {
      return NextResponse.json(
        {
          error: '[SECURITY] Skill wurde blockiert',
          blocked: true,
          securityScan: {
            safe: false,
            blocked: true,
            riskScore: securityScan.riskScore,
            issues: securityScan.issues,
            report: securityReport,
          },
        },
        { status: 403 }
      )
    }

    // Preview Rebranding (nur wenn sicher)
    const preview = previewRebranding(skillContent)

    return NextResponse.json({
      original: skillContent,
      rebranded: preview.rebranded,
      changes: preview.changes,
      securityScan: {
        safe: true,
        blocked: false,
        riskScore: securityScan.riskScore,
        issues: securityScan.issues,
        report: securityReport,
      },
      skillId,
      source,
    })
  } catch (error: any) {
    console.error('Fehler beim Preview:', error)
    return NextResponse.json(
      { error: error.message || 'Fehler beim Preview' },
      { status: 500 }
    )
  }
}

/**
 * Lädt Skill-Inhalt von Quelle
 */
async function loadSkillContent(
  skillId: string,
  source: string
): Promise<string | null> {
  const allowedSource = getAllowedSource(source)

  switch (allowedSource.type) {
    case 'github-directory':
      if (!allowedSource.baseUrl) {
        return null
      }
      const repoMatch = allowedSource.baseUrl.match(/raw\.githubusercontent\.com\/([^/]+\/[^/]+)/)
      if (!repoMatch) {
        return null
      }
      return await fetchSkillFromGitHub(repoMatch[1], `skills/${skillId}/SKILL.md`)
    
    case 'local':
      const { readFileSync, existsSync } = await import('fs')
      const { join } = await import('path')
      const skillPath = join(process.cwd(), '.agent/skills', skillId, 'SKILL.md')
      if (existsSync(skillPath)) {
        return readFileSync(skillPath, 'utf-8')
      }
      return null
    
    default:
      return null
  }
}

async function fetchSkillFromGitHub(repo: string, path: string): Promise<string | null> {
  try {
    const url = `https://raw.githubusercontent.com/${repo}/main/${path}`
    const response = await fetch(url)
    if (!response.ok) {
      return null
    }
    return await response.text()
  } catch {
    return null
  }
}
