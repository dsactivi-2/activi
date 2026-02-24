#!/usr/bin/env tsx
/**
 * Skill Manager - Installiert Skills aus verschiedenen Quellen
 * Verwendung: tsx skill-manager.ts install <skill-name> [source]
 *            tsx skill-manager.ts list [source]
 *            tsx skill-manager.ts search <query>
 */

import { readFileSync, existsSync, mkdirSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join, dirname } from 'path'
import { execSync } from 'child_process'

const PROJECT_ROOT = join(__dirname, '../..')
const SKILLS_DIR = join(PROJECT_ROOT, '.agent/skills')
const SOURCES_FILE = join(PROJECT_ROOT, '.agent/skills-sources.json')
const BACKUP_DIR = join(PROJECT_ROOT, '.agent/skills-backup')

interface SkillSource {
  name: string
  baseUrl: string
  listUrl?: string
  apiUrl?: string
  type: 'github-directory' | 'clawhub' | 'web-directory'
  enabled: boolean
}

interface SourcesConfig {
  sources: Record<string, SkillSource>
  local: {
    directory: string
    backupDirectory: string
  }
  install: {
    autoBackup: boolean
    overwriteExisting: boolean
    validateFormat: boolean
  }
}

// Farben für Console
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
}

function log(level: 'info' | 'success' | 'warn' | 'error', message: string) {
  const prefix = {
    info: `${colors.blue}[INFO]${colors.reset}`,
    success: `${colors.green}[SUCCESS]${colors.reset}`,
    warn: `${colors.yellow}[WARN]${colors.reset}`,
    error: `${colors.red}[ERROR]${colors.reset}`,
  }[level]
  console.log(`${prefix} ${message}`)
}

function loadSources(): SourcesConfig {
  if (!existsSync(SOURCES_FILE)) {
    throw new Error(`Sources-Datei nicht gefunden: ${SOURCES_FILE}`)
  }
  return JSON.parse(readFileSync(SOURCES_FILE, 'utf-8'))
}

async function fetchJson(url: string): Promise<any> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${url}`)
  }
  return response.json()
}

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${url}`)
  }
  return response.text()
}

function backupSkill(skillName: string): void {
  const skillPath = join(SKILLS_DIR, skillName)
  if (!existsSync(skillPath)) return

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)
  const backupPath = join(BACKUP_DIR, `${timestamp}_${skillName}`)

  mkdirSync(BACKUP_DIR, { recursive: true })
  execSync(`cp -r "${skillPath}" "${backupPath}"`, { stdio: 'inherit' })
  log('success', `Backup erstellt: ${backupPath}`)
}

async function downloadSkillFromGitHub(
  source: SkillSource,
  skillName: string
): Promise<boolean> {
  const skillUrl = `${source.baseUrl}/${skillName}/SKILL.md`
  log('info', `Lade Skill von: ${skillUrl}`)

  try {
    const content = await fetchText(skillUrl)

    // Erstelle Skill-Verzeichnis
    const skillDir = join(SKILLS_DIR, skillName)
    mkdirSync(skillDir, { recursive: true })

    // Speichere SKILL.md
    writeFileSync(join(skillDir, 'SKILL.md'), content, 'utf-8')

    // Validiere Format
    if (content.includes('---')) {
      log('success', 'Format validiert: YAML Frontmatter gefunden')
    } else {
      log('warn', 'Kein YAML Frontmatter gefunden')
    }

    log('success', `Skill installiert: ${skillDir}/SKILL.md`)
    return true
  } catch (error: any) {
    log('error', `Download fehlgeschlagen: ${error.message}`)
    return false
  }
}

async function listSkillsFromSource(sourceKey: string, source: SkillSource): Promise<string[]> {
  if (!source.listUrl) return []

  try {
    const items = await fetchJson(source.listUrl)
    return items
      .filter((item: any) => item.type === 'dir')
      .map((item: any) => item.name)
  } catch (error: any) {
    log('warn', `Konnte Skills nicht laden: ${error.message}`)
    return []
  }
}

async function installSkill(skillName: string, sourceKey?: string): Promise<void> {
  const config = loadSources()
  const sourceKeyToUse = sourceKey || 'openclaw-repo'
  const source = config.sources[sourceKeyToUse]

  if (!source) {
    throw new Error(`Quelle nicht gefunden: ${sourceKeyToUse}`)
  }

  if (!source.enabled) {
    throw new Error(`Quelle ist deaktiviert: ${sourceKeyToUse}`)
  }

  // Prüfe ob Skill bereits existiert
  const skillPath = join(SKILLS_DIR, skillName)
  if (existsSync(skillPath)) {
    if (config.install.overwriteExisting) {
      if (config.install.autoBackup) {
        backupSkill(skillName)
      }
      execSync(`rm -rf "${skillPath}"`, { stdio: 'inherit' })
    } else {
      throw new Error(`Skill existiert bereits: ${skillPath}`)
    }
  }

  // Lade Skill basierend auf Source-Typ
  let success = false
  switch (source.type) {
    case 'github-directory':
      success = await downloadSkillFromGitHub(source, skillName)
      break
    case 'clawhub':
      log('warn', 'ClawHub Download noch nicht implementiert')
      log('info', `Nutze: clawhub install ${skillName}`)
      break
    default:
      throw new Error(`Unbekannter Source-Typ: ${source.type}`)
  }

  if (!success) {
    throw new Error('Installation fehlgeschlagen')
  }
}

async function listSkills(sourceKey?: string): Promise<void> {
  const config = loadSources()

  // Lokale Skills
  if (existsSync(SKILLS_DIR)) {
    const localSkills = readdirSync(SKILLS_DIR)
      .filter(name => {
        const skillPath = join(SKILLS_DIR, name)
        return statSync(skillPath).isDirectory() &&
               existsSync(join(skillPath, 'SKILL.md'))
      })
      .sort()

    console.log(`\n📁 Lokale Skills (${localSkills.length}):`)
    localSkills.forEach(skill => console.log(`  - ${skill}`))
  }

  // Skills aus Quellen
  console.log('\n=== Skills aus Quellen ===\n')

  const sourcesToShow = sourceKey
    ? [[sourceKey, config.sources[sourceKey]]].filter(([_, s]) => s)
    : Object.entries(config.sources).filter(([_, s]) => s.enabled)

  for (const [key, source] of sourcesToShow) {
    console.log(`🔗 ${source.name} (${key})`)
    const skills = await listSkillsFromSource(key, source)
    if (skills.length > 0) {
      skills.slice(0, 10).forEach(skill => console.log(`  - ${skill}`))
      if (skills.length > 10) {
        console.log(`  ... (${skills.length - 10} weitere)`)
      }
    } else {
      console.log('  (Keine Skills gefunden)')
    }
    console.log('')
  }
}

async function searchSkills(query: string): Promise<void> {
  const config = loadSources()
  const results: Array<{ source: string; skill: string }> = []

  console.log(`\n🔍 Suche nach: "${query}"\n`)

  for (const [key, source] of Object.entries(config.sources)) {
    if (!source.enabled) continue

    const skills = await listSkillsFromSource(key, source)
    const matching = skills.filter(skill =>
      skill.toLowerCase().includes(query.toLowerCase())
    )

    matching.forEach(skill => {
      results.push({ source: key, skill })
    })
  }

  if (results.length === 0) {
    log('warn', 'Keine Skills gefunden')
    return
  }

  console.log(`Gefunden: ${results.length} Skills\n`)
  results.forEach(({ source, skill }) => {
    console.log(`  - ${skill} (${source})`)
  })
}

// CLI
const command = process.argv[2]

async function main() {
  try {
    switch (command) {
      case 'install':
        const skillName = process.argv[3]
        const sourceKey = process.argv[4]
        if (!skillName) {
          console.error('Usage: skill-manager.ts install <skill-name> [source]')
          process.exit(1)
        }
        await installSkill(skillName, sourceKey)
        break

      case 'list':
        await listSkills(process.argv[3])
        break

      case 'search':
        const query = process.argv[3]
        if (!query) {
          console.error('Usage: skill-manager.ts search <query>')
          process.exit(1)
        }
        await searchSkills(query)
        break

      default:
        console.log('Usage:')
        console.log('  install <skill-name> [source]  - Installiere Skill')
        console.log('  list [source]                 - Zeige verfügbare Skills')
        console.log('  search <query>                - Suche Skills')
        process.exit(1)
    }
  } catch (error: any) {
    log('error', error.message)
    process.exit(1)
  }
}

main()
