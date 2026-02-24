import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'
import { execSync } from 'child_process'
import { getPublicSkillsConfig, loadAndRebrandSkill } from './library'
import { isSourceAllowed, getAllowedSource, isUrlFromAllowedSource } from '@/config/skill-sources'
import { scanSkillCode, isSkillSafe, generateSecurityReport } from '@/services/security/skill-scanner'
import { scheduleAutoCheck } from './auto-check'

interface InstallResult {
  success: boolean
  skillName?: string
  agentName?: string
  error?: string
}

/**
 * Installiert einen Skill für einen Agenten
 * Lädt Skill von Quelle, rebrandet ihn und speichert ihn für den Agenten
 */
export async function installSkillForAgent(
  skillId: string,
  agentId: string
): Promise<InstallResult> {
  try {
    // 0. Erstelle Backup vor Installation
    try {
      const backupScript = join(process.cwd(), '.agent', 'scripts', 'backup.sh')
      if (existsSync(backupScript)) {
        console.log('[INFO] Erstelle Backup vor Skill-Installation...')
        execSync(`bash "${backupScript}" create`, { stdio: 'inherit' })
      }
    } catch (error) {
      console.warn('[WARN] Backup fehlgeschlagen, fahre trotzdem fort...', error)
    }

    // 1. Prüfe ob Skill freigegeben ist
    const publicSkills = await getPublicSkillsConfig()
    const skillConfig = publicSkills.find(s => s.id === skillId)

    if (!skillConfig) {
      return {
        success: false,
        error: 'Skill ist nicht öffentlich freigegeben',
      }
    }

    // KRITISCHER SICHERHEITS-CHECK
    if (!isSourceAllowed(skillConfig.source)) {
      console.error(`[SECURITY] Blockierte Quelle für Skill ${skillId}: ${skillConfig.source}`)
      return {
        success: false,
        error: '[SECURITY] Quelle nicht erlaubt',
      }
    }

    // 2. Lade und rebrande Skill
    const skill = await loadAndRebrandSkill(skillId, skillConfig.source)
    if (!skill) {
      return {
        success: false,
        error: 'Skill konnte nicht geladen werden',
      }
    }

    // 3. Speichere Skill für Agenten
    // TODO: Agent-Verzeichnis-Struktur definieren
    const agentSkillsDir = join(
      process.cwd(),
      '.agent',
      'agents',
      agentId,
      'skills'
    )

    mkdirSync(agentSkillsDir, { recursive: true })

    const skillDir = join(agentSkillsDir, skillId)
    mkdirSync(skillDir, { recursive: true })

    // Lade vollständigen Skill-Inhalt (rebrandet)
    const skillContent = await getRebrandedSkillContent(skillId, skillConfig.source)
    
    // KRITISCHER SICHERHEITS-CHECK vor Installation
    const securityScan = scanSkillCode(skillContent)
    const isSafe = isSkillSafe(securityScan)
    
    if (!isSafe || securityScan.blocked) {
      const report = generateSecurityReport(securityScan)
      console.error(`[SECURITY] Installation blockiert für Skill ${skillId}:`)
      console.error(report)
      
      return {
        success: false,
        error: '[SECURITY] Skill wurde blockiert - Sicherheitsprobleme erkannt',
      }
    }
    
    writeFileSync(join(skillDir, 'SKILL.md'), skillContent, 'utf-8')

    // 4. Agent-Name ermitteln (TODO: Aus Agent-Service)
    const agentName = await getAgentName(agentId)

    // 5. Automatischen Skills-Check planen (10 Min für Teams, 20 Min für Coordinator)
    try {
      const { getAgents } = await import('@/services/agents/list')
      const agents = await getAgents()
      const agent = agents.find(a => a.id === agentId)
      
      const role = agent?.role || (agentId.toLowerCase().includes('coordinator') || agentId.toLowerCase().includes('coord') ? 'coordinator' : 'team')
      const teamId = agent?.teamId || 'default'
      
      scheduleAutoCheck(teamId, agentId, role)
      console.log(`[AUTO-CHECK] Geplant für ${role} ${agentId} (Team: ${teamId})`)
    } catch (error) {
      console.warn('[AUTO-CHECK] Konnte Auto-Check nicht planen:', error)
    }

    return {
      success: true,
      skillName: skill.name,
      agentName: agentName || agentId,
    }
  } catch (error: any) {
    console.error('Installationsfehler:', error)
    return {
      success: false,
      error: error.message || 'Installation fehlgeschlagen',
    }
  }
}

/**
 * Lädt vollständigen rebrandeten Skill-Inhalt
 */
async function getRebrandedSkillContent(
  skillId: string,
  source: string
): Promise<string> {
  let skillContent: string | null = null

  // KRITISCHER SICHERHEITS-CHECK
  if (!isSourceAllowed(source)) {
    throw new Error(`[SECURITY] Quelle nicht erlaubt: ${source}`)
  }
  
  const allowedSource = getAllowedSource(source)

  // Lade Skill von ERLAUBTER Quelle
  switch (allowedSource.type) {
    case 'github-directory':
      if (!allowedSource.baseUrl) {
        throw new Error(`[SECURITY] Base-URL fehlt für Quelle: ${source}`)
      }
      // Extrahiere Repo aus baseUrl
      const repoMatch = allowedSource.baseUrl.match(/raw\.githubusercontent\.com\/([^/]+\/[^/]+)/)
      if (!repoMatch) {
        throw new Error(`[SECURITY] Ungültige GitHub-URL: ${allowedSource.baseUrl}`)
      }
      skillContent = await fetchSkillFromGitHub(
        repoMatch[1],
        `skills/${skillId}/SKILL.md`
      )
      break
    case 'local':
      const { readFileSync, existsSync } = await import('fs')
      const { join } = await import('path')
      const skillPath = join(process.cwd(), '.agent/skills', skillId, 'SKILL.md')
      if (existsSync(skillPath)) {
        skillContent = readFileSync(skillPath, 'utf-8')
      } else {
        throw new Error(`Skill nicht gefunden: ${skillId}`)
      }
      break
    default:
      throw new Error(`[SECURITY] Unbekannter Source-Typ: ${allowedSource.type}`)
  }

  if (!skillContent) {
    throw new Error(`Skill konnte nicht geladen werden: ${skillId}`)
  }

  // Rebrand: Entferne OpenClaw-Referenzen
  const rebranded = rebrandSkillContent(skillContent)

  return rebranded
}

/**
 * Lädt Skill von GitHub
 */
async function fetchSkillFromGitHub(
  repo: string,
  path: string
): Promise<string | null> {
  try {
    const url = `https://raw.githubusercontent.com/${repo}/main/${path}`
    
    // KRITISCHER SICHERHEITS-CHECK
    if (!isUrlFromAllowedSource(url)) {
      console.error(`[SECURITY] Blockierte GitHub-URL: ${url}`)
      throw new Error(`[SECURITY] URL nicht von erlaubter Quelle: ${url}`)
    }
    
    const response = await fetch(url)
    
    if (!response.ok) {
      return null
    }
    
    return await response.text()
  } catch (error) {
    console.error(`Fehler beim Laden von GitHub (${repo}/${path}):`, error)
    return null
  }
}

/**
 * Rebrandet Skill-Inhalt: Entfernt OpenClaw-Referenzen
 * 
 * Nutzt zentrale Rebranding-Konfiguration
 */
function rebrandSkillContent(content: string): string {
  // Importiere Rebranding-Funktion
  const { rebrandContent } = require('@/config/rebranding')
  return rebrandContent(content)
}

/**
 * Ermittelt Agent-Namen
 */
async function getAgentName(agentId: string): Promise<string | null> {
  // TODO: Aus Agent-Service laden
  return agentId
}

