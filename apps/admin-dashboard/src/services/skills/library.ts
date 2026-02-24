import { readFileSync, readdirSync, statSync, existsSync } from 'fs'
import { join } from 'path'
import { 
  isSourceAllowed, 
  getAllowedSource, 
  getAllowedSources,
  isUrlFromAllowedSource 
} from '@/config/skill-sources'

interface PublicSkill {
  id: string
  name: string
  description: string
  category?: string
  source?: string
}

/**
 * Lädt alle öffentlich freigegebenen Skills
 * Skills werden aus verschiedenen Quellen geladen und rebrandet
 */
export async function getPublicSkills(): Promise<PublicSkill[]> {
  const skills: PublicSkill[] = []

  // 1. Lokale freigegebene Skills (aus Config)
  const publicSkillsConfig = await getPublicSkillsConfig()
  
  for (const skillConfig of publicSkillsConfig) {
    try {
      const skill = await loadAndRebrandSkill(skillConfig.id, skillConfig.source)
      if (skill) {
        skills.push({
          id: skill.id,
          name: skill.name,
          description: skill.description,
          category: skill.category,
          source: skillConfig.source,
        })
      }
    } catch (error) {
      console.error(`Fehler beim Laden von Skill ${skillConfig.id}:`, error)
    }
  }

  return skills
}

/**
 * Lädt einen Skill von einer Quelle und rebrandet ihn
 * Entfernt OpenClaw-Referenzen und macht ihn zu "Activi Skill"
 * 
 * ⚠️ SICHERHEIT: Nur erlaubte Quellen!
 */
export async function loadAndRebrandSkill(
  skillId: string,
  source: string
): Promise<PublicSkill | null> {
  // KRITISCHER SICHERHEITS-CHECK
  if (!isSourceAllowed(source)) {
    throw new Error(`[SECURITY] Quelle nicht erlaubt: ${source}`)
  }
  
  const allowedSource = getAllowedSource(source)
  let skillContent: string | null = null

  // Lade Skill von ERLAUBTER Quelle
  switch (allowedSource.type) {
    case 'github-directory':
      if (!allowedSource.baseUrl) {
        throw new Error(`[SECURITY] Base-URL fehlt für Quelle: ${source}`)
      }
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
      skillContent = await loadLocalSkill(skillId)
      break
    default:
      throw new Error(`[SECURITY] Unbekannter Source-Typ: ${allowedSource.type}`)
  }

  if (!skillContent) {
    return null
  }

  // Parse YAML Frontmatter
  const frontmatter = parseFrontmatter(skillContent)

  return {
    id: skillId,
    name: frontmatter.name || skillId,
    description: frontmatter.description || '',
    category: frontmatter.category,
  }
}

function parseFrontmatter(content: string): any {
  const frontmatter: any = {}
  
  if (!content.startsWith('---')) {
    return frontmatter
  }

  const lines = content.split('\n')
  let i = 1
  
  while (i < lines.length && lines[i] !== '---') {
    const line = lines[i].trim()
    if (line.includes(':')) {
      const [key, ...valueParts] = line.split(':')
      const value = valueParts.join(':').trim().replace(/^["']|["']$/g, '')
      frontmatter[key.trim()] = value
    }
    i++
  }

  return frontmatter
}

async function fetchSkillFromGitHub(
  repo: string,
  path: string
): Promise<string | null> {
  try {
    const url = `https://raw.githubusercontent.com/${repo}/main/${path}`
    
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

async function loadLocalSkill(skillId: string): Promise<string | null> {
  try {
    const skillPath = join(process.cwd(), '.agent/skills', skillId, 'SKILL.md')
    
    if (!existsSync(skillPath)) {
      return null
    }
    
    return readFileSync(skillPath, 'utf-8')
  } catch (error) {
    console.error(`Fehler beim Laden von lokalem Skill ${skillId}:`, error)
    return null
  }
}

/**
 * Lädt Konfiguration der öffentlich freigegebenen Skills
 * Lädt approved Skills aus skills-approved.json
 * 
 * ⚠️ SICHERHEIT: Nur Skills von erlaubten Quellen!
 */
export async function getPublicSkillsConfig(): Promise<
  Array<{ id: string; source: string }>
> {
  // Lade freigegebene Skills aus approved.json
  const approvedSkills = await loadApprovedSkills()
  
  // Lokale Skills
  const localSkills = [
    { id: 'admin-dashboard', source: 'local' },
    { id: 'backup-system', source: 'local' },
    { id: 'skill-installer', source: 'local' },
  ]
  
  // Kombiniere approved Skills + lokale Skills
  const config = [
    ...approvedSkills.map(skill => ({ id: skill.id, source: skill.source })),
    ...localSkills,
  ]
  
  // VALIDIERUNG: Prüfe alle Quellen
  const validatedConfig = config.filter(item => {
    if (!isSourceAllowed(item.source)) {
      console.error(`[SECURITY] Blockierte Quelle in Config: ${item.source} für Skill ${item.id}`)
      return false
    }
    return true
  })
  
  return validatedConfig
}

/**
 * Lädt freigegebene Skills aus skills-approved.json
 */
async function loadApprovedSkills(): Promise<
  Array<{ id: string; source: string; status: string }>
> {
  try {
    const approvedPath = join(process.cwd(), '../..', '.agent', 'skills-approved.json')
    
    if (!existsSync(approvedPath)) {
      console.warn('[WARN] skills-approved.json nicht gefunden')
      return []
    }
    
    const content = readFileSync(approvedPath, 'utf-8')
    const data = JSON.parse(content)
    
    // Nur approved Skills zurückgeben
    return (data.approved || []).filter((skill: any) => skill.status === 'approved')
  } catch (error) {
    console.error('[ERROR] Fehler beim Laden von approved Skills:', error)
    return []
  }
}
