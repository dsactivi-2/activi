import { NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/middleware'
import { scanSkillCode, generateSecurityReport, isSkillSafe } from '@/services/security/skill-scanner'
import { isSourceAllowed, getAllowedSource } from '@/config/skill-sources'

/**
 * POST /api/skills/security-scan
 * 
 * Scannt Skill auf Sicherheitsrisiken
 * 
 * ⚠️ SICHERHEIT: Blockiert verdächtige Skills!
 */
export async function POST(request: Request) {
  try {
    await requireAuth()

    const body = await request.json()
    const { skillId, source, content } = body

    // Option 1: Content direkt übergeben
    let skillContent = content

    // Option 2: Skill von Quelle laden
    if (!skillContent && skillId && source) {
      if (!isSourceAllowed(source)) {
        return NextResponse.json(
          { error: '[SECURITY] Quelle nicht erlaubt' },
          { status: 403 }
        )
      }

      skillContent = await loadSkillContent(skillId, source)
      if (!skillContent) {
        return NextResponse.json(
          { error: 'Skill konnte nicht geladen werden' },
          { status: 404 }
        )
      }
    }

    if (!skillContent) {
      return NextResponse.json(
        { error: 'Kein Content zum Scannen' },
        { status: 400 }
      )
    }

    // Security Scan
    const scanResult = scanSkillCode(skillContent)
    const report = generateSecurityReport(scanResult)
    const safe = isSkillSafe(scanResult)

    // Log bei Problemen
    if (!safe) {
      console.error(`[SECURITY] Skill ${skillId || 'unknown'} hat Sicherheitsprobleme:`)
      console.error(report)
    }

    return NextResponse.json({
      safe,
      blocked: scanResult.blocked,
      riskScore: scanResult.riskScore,
      issues: scanResult.issues,
      report,
      skillId: skillId || 'unknown',
    })
  } catch (error: any) {
    console.error('Fehler beim Security-Scan:', error)
    return NextResponse.json(
      { error: error.message || 'Fehler beim Security-Scan' },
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
