#!/usr/bin/env npx tsx
/**
 * Skill-Audit: Security-Scan + Rebranding
 * Usage: npx tsx scripts/run-skill-audit.ts <skill-name>
 * Fetches SKILL.md from GitHub, runs scan + rebranding
 */

import { scanSkillCode, generateSecurityReport, isSkillSafe } from '../src/services/security/skill-scanner'
import { previewRebranding } from '../src/config/rebranding'

const GITHUB_RAW = 'https://raw.githubusercontent.com/openclaw/openclaw/main/skills'

async function fetchSkill(name: string): Promise<string> {
  const url = `${GITHUB_RAW}/${name}/SKILL.md`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
  let text = await res.text()
  // Strip mcp_web_fetch header if present
  if (text.startsWith('# Content from http')) {
    text = text.replace(/^# Content from [^\n]+\n\n/, '')
  }
  return text
}

async function main() {
  const skills = process.argv.slice(2)
  if (skills.length === 0) {
    skills.push('clawhub', 'coding-agent', 'github', 'notion', 'openai-whisper', 'skill-creator', 'session-logs', 'weather')
  }

  const report: string[] = []
  const safeList: string[] = []
  const blockedList: Array<{ name: string; reason: string }> = []

  for (const name of skills) {
    try {
      const content = await fetchSkill(name)
      const security = scanSkillCode(content)
      const rebranding = previewRebranding(content)
      const safe = isSkillSafe(security)

      report.push(`\n${'='.repeat(60)}`)
      report.push(`## ${name}`)
      report.push(`${'='.repeat(60)}`)
      report.push(`Security: ${safe ? '✅ SAFE' : '🚫 BLOCKED'} | Risk: ${security.riskScore}/100`)
      report.push(generateSecurityReport(security))
      report.push(`\nRebranding: ${rebranding.changes.length} Regel(n) angewendet`)
      rebranding.changes.forEach((c) => report.push(`  - ${c.rule}: ${c.matches}x`))
      if (security.issues.length > 0) {
        report.push('\nBetroffene Zeilen:')
        security.issues.slice(0, 5).forEach((i) => {
          report.push(`  L${i.line}: ${i.type} - ${i.description}`)
          if (i.code) report.push(`    Code: ${i.code.slice(0, 80)}...`)
        })
      }

      if (safe) safeList.push(name)
      else blockedList.push({ name, reason: security.issues.map((i) => i.type).join(', ') })
    } catch (e: any) {
      report.push(`\n## ${name}: ERROR - ${e.message}`)
      blockedList.push({ name, reason: `Fetch/Parse: ${e.message}` })
    }
  }

  report.push(`\n${'='.repeat(60)}`)
  report.push('## ZUSAMMENFASSUNG')
  report.push(`${'='.repeat(60)}`)
  report.push(`\n✅ SICHER (${safeList.length}): ${safeList.join(', ') || '-'}`)
  report.push(`\n🚫 BLOCKIERT (${blockedList.length}):`)
  blockedList.forEach((b) => report.push(`  - ${b.name}: ${b.reason}`))

  console.log(report.join('\n'))
}

main().catch(console.error)
