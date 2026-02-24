#!/usr/bin/env tsx
/**
 * Analysiert Skills von OpenClaw Repository
 * 
 * Führt Security-Scan und Rebranding-Preview durch
 */

import { readFileSync } from 'fs'
import { join } from 'path'

// Importiere Scanner und Rebranding
const { scanSkillCode, generateSecurityReport, isSkillSafe } = require('../src/services/security/skill-scanner')
const { previewRebranding } = require('../src/config/rebranding')

interface SkillAnalysis {
  skillId: string
  security: {
    safe: boolean
    blocked: boolean
    riskScore: number
    issues: any[]
    report: string
  }
  rebranding: {
    changes: Array<{ rule: string; matches: number }>
    rebranded: string
  }
  status: 'safe' | 'blocked' | 'warning'
}

async function analyzeSkill(skillId: string, content: string): Promise<SkillAnalysis> {
  // Security-Scan
  const securityScan = scanSkillCode(content)
  const securityReport = generateSecurityReport(securityScan)
  const isSafe = isSkillSafe(securityScan)

  // Rebranding-Preview
  const rebrandingPreview = previewRebranding(content)

  // Status bestimmen
  let status: 'safe' | 'blocked' | 'warning' = 'safe'
  if (securityScan.blocked) {
    status = 'blocked'
  } else if (securityScan.issues.length > 0) {
    status = 'warning'
  }

  return {
    skillId,
    security: {
      safe: isSafe,
      blocked: securityScan.blocked,
      riskScore: securityScan.riskScore,
      issues: securityScan.issues,
      report: securityReport,
    },
    rebranding: {
      changes: rebrandingPreview.changes,
      rebranded: rebrandingPreview.rebranded,
    },
    status,
  }
}

async function fetchSkillFromGitHub(skillId: string): Promise<string | null> {
  try {
    const url = `https://raw.githubusercontent.com/openclaw/openclaw/main/skills/${skillId}/SKILL.md`
    const response = await fetch(url)
    
    if (!response.ok) {
      return null
    }
    
    return await response.text()
  } catch (error) {
    console.error(`Fehler beim Laden von ${skillId}:`, error)
    return null
  }
}

async function main() {
  const skillIds = [
    'github',
    'notion',
    'slack',
    'discord',
    'coding-agent',
  ]

  console.log('🔍 Analysiere Skills von OpenClaw Repository...\n')

  const results: SkillAnalysis[] = []

  for (const skillId of skillIds) {
    console.log(`📦 Analysiere: ${skillId}`)
    
    const content = await fetchSkillFromGitHub(skillId)
    if (!content) {
      console.log(`  ❌ Konnte nicht geladen werden\n`)
      continue
    }

    const analysis = await analyzeSkill(skillId, content)
    results.push(analysis)

    // Zeige Status
    const statusIcon = analysis.status === 'safe' ? '✅' : analysis.status === 'blocked' ? '🚫' : '⚠️'
    console.log(`  ${statusIcon} Status: ${analysis.status.toUpperCase()}`)
    console.log(`  🔒 Risiko-Score: ${analysis.security.riskScore}/100`)
    console.log(`  🔄 Rebranding-Änderungen: ${analysis.rebranding.changes.length}`)
    console.log('')
  }

  // Zusammenfassung
  console.log('\n📊 Zusammenfassung:')
  console.log(`✅ Sicher: ${results.filter(r => r.status === 'safe').length}`)
  console.log(`⚠️ Warnung: ${results.filter(r => r.status === 'warning').length}`)
  console.log(`🚫 Blockiert: ${results.filter(r => r.status === 'blocked').length}`)

  // Detaillierte Reports
  console.log('\n📋 Detaillierte Reports:\n')
  
  for (const result of results) {
    console.log(`\n=== ${result.skillId.toUpperCase()} ===`)
    console.log(`Status: ${result.status.toUpperCase()}`)
    console.log(`Risiko-Score: ${result.security.riskScore}/100`)
    
    if (result.security.issues.length > 0) {
      console.log('\nSicherheitsprobleme:')
      result.security.issues.forEach(issue => {
        console.log(`  [${issue.level.toUpperCase()}] ${issue.description}`)
        if (issue.line) {
          console.log(`    Zeile ${issue.line}: ${issue.code}`)
        }
      })
    }
    
    if (result.rebranding.changes.length > 0) {
      console.log('\nRebranding-Änderungen:')
      result.rebranding.changes.forEach(change => {
        console.log(`  • ${change.rule} (${change.matches}x)`)
      })
    }
  }
}

main().catch(console.error)
