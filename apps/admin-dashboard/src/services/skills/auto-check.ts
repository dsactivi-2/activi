/**
 * Automatischer Skills-Check nach Installation
 * 
 * Führt automatisch `activi skills check` aus:
 * - Für Teams: 10 Minuten nach letzter Skill-Installation
 * - Für Coordinator: 20 Minuten nach letzter Skill-Installation
 */

import { execSync } from 'child_process'
import { join } from 'path'

interface CheckSchedule {
  teamId: string
  agentId: string
  role: 'team' | 'coordinator'
  lastSkillInstallTime: number
  checkScheduled: boolean
}

const scheduledChecks = new Map<string, CheckSchedule>()

const CHECK_DELAYS = {
  team: 10 * 60 * 1000, // 10 Minuten
  coordinator: 20 * 60 * 1000, // 20 Minuten
}

/**
 * Plant automatischen Skills-Check nach Installation
 */
export function scheduleAutoCheck(
  teamId: string,
  agentId: string,
  role: 'team' | 'coordinator'
): void {
  const key = `${teamId}:${agentId}`
  const delay = CHECK_DELAYS[role]
  
  // Lösche existierenden Timer falls vorhanden
  const existing = scheduledChecks.get(key)
  if (existing?.checkScheduled) {
    clearTimeout(existing.checkScheduled as any)
  }
  
  // Erstelle neuen Schedule
  const schedule: CheckSchedule = {
    teamId,
    agentId,
    role,
    lastSkillInstallTime: Date.now(),
    checkScheduled: false,
  }
  
  // Plane Check
  const timerId = setTimeout(() => {
    runSkillsCheck(teamId, agentId, role)
    scheduledChecks.delete(key)
  }, delay) as unknown as number
  
  schedule.checkScheduled = timerId as any
  scheduledChecks.set(key, schedule)
  
  console.log(`[AUTO-CHECK] Geplant für ${role} ${agentId} in ${delay / 1000 / 60} Minuten`)
}

/**
 * Führt Skills-Check aus
 */
async function runSkillsCheck(
  teamId: string,
  agentId: string,
  role: 'team' | 'coordinator'
): Promise<void> {
  try {
    console.log(`[AUTO-CHECK] Führe Skills-Check aus für ${role} ${agentId} (Team: ${teamId})...`)
    
    // Führe activi skills check aus
    // Fallback: Falls activi CLI nicht verfügbar, nutze alternativen Check
    const projectRoot = join(process.cwd(), '../..')
    
    let output: string
    try {
      output = execSync('activi skills check', {
        cwd: projectRoot,
        encoding: 'utf-8',
        timeout: 60000, // 60 Sekunden Timeout
      })
    } catch (cliError: any) {
      // Fallback: Nutze internen Check-Mechanismus
      console.log(`[AUTO-CHECK] activi CLI nicht verfügbar, nutze internen Check...`)
      output = await runInternalSkillsCheck(projectRoot, agentId)
    }
    
    console.log(`[AUTO-CHECK] Skills-Check abgeschlossen für ${role} ${agentId}`)
    console.log(`[AUTO-CHECK] Output:\n${output}`)
    
    // Optional: Speichere Ergebnis in DB oder sende Notification
    await saveCheckResult(teamId, agentId, role, output)
    
  } catch (error: any) {
    console.error(`[AUTO-CHECK] Fehler beim Skills-Check für ${role} ${agentId}:`, error.message)
    
    // Optional: Fehler-Logging
    await saveCheckError(teamId, agentId, role, error.message)
  }
}

/**
 * Interner Skills-Check (Fallback wenn CLI nicht verfügbar)
 */
async function runInternalSkillsCheck(projectRoot: string, agentId: string): Promise<string> {
  const { readdirSync, existsSync } = await import('fs')
  const { join } = await import('path')
  
  const skillsDir = join(projectRoot, '.agent', 'agents', agentId, 'skills')
  const results: string[] = []
  
  if (!existsSync(skillsDir)) {
    return 'Keine Skills-Verzeichnis gefunden'
  }
  
  const skills = readdirSync(skillsDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)
  
  results.push(`Gefundene Skills für ${agentId}: ${skills.length}`)
  
  for (const skill of skills) {
    const skillPath = join(skillsDir, skill, 'SKILL.md')
    if (existsSync(skillPath)) {
      results.push(`✅ ${skill} - SKILL.md vorhanden`)
    } else {
      results.push(`❌ ${skill} - SKILL.md fehlt`)
    }
  }
  
  return results.join('\n')
}

/**
 * Speichere Check-Ergebnis (optional)
 */
async function saveCheckResult(
  teamId: string,
  agentId: string,
  role: 'team' | 'coordinator',
  output: string
): Promise<void> {
  // TODO: Speichere in DB oder sende Notification
  // Beispiel: await db.skillsCheckResults.create({ teamId, agentId, role, output, timestamp: new Date() })
}

/**
 * Speichere Check-Fehler (optional)
 */
async function saveCheckError(
  teamId: string,
  agentId: string,
  role: 'team' | 'coordinator',
  error: string
): Promise<void> {
  // TODO: Speichere Fehler in DB oder sende Alert
  // Beispiel: await db.skillsCheckErrors.create({ teamId, agentId, role, error, timestamp: new Date() })
}

/**
 * Abbreche geplanten Check (z.B. bei manuellem Check)
 */
export function cancelScheduledCheck(teamId: string, agentId: string): void {
  const key = `${teamId}:${agentId}`
  const schedule = scheduledChecks.get(key)
  
  if (schedule?.checkScheduled) {
    clearTimeout(schedule.checkScheduled as any)
    scheduledChecks.delete(key)
    console.log(`[AUTO-CHECK] Abgebrochen für ${agentId}`)
  }
}

/**
 * Hole Status aller geplanten Checks
 */
export function getScheduledChecksStatus(): Array<{
  teamId: string
  agentId: string
  role: 'team' | 'coordinator'
  scheduledAt: Date
  remainingMinutes: number
}> {
  const now = Date.now()
  return Array.from(scheduledChecks.values()).map(schedule => ({
    teamId: schedule.teamId,
    agentId: schedule.agentId,
    role: schedule.role,
    scheduledAt: new Date(schedule.lastSkillInstallTime + CHECK_DELAYS[schedule.role]),
    remainingMinutes: Math.max(0, Math.floor((schedule.lastSkillInstallTime + CHECK_DELAYS[schedule.role] - now) / 1000 / 60)),
  }))
}
