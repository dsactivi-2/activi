#!/usr/bin/env tsx
/**
 * Scannt alle OpenClaw Skills automatisch und gibt sichere Skills frei
 */

const ALL_SKILLS = [
  '1password', 'apple-notes', 'apple-reminders', 'bear-notes', 'blogwatcher',
  'blucli', 'bluebubbles', 'camsnap', 'canvas', 'clawhub', 'coding-agent',
  'discord', 'eightctl', 'gemini', 'gh-issues', 'gifgrep', 'github', 'gog',
  'goplaces', 'healthcheck', 'himalaya', 'imsg', 'mcporter', 'model-usage',
  'nano-banana-pro', 'nano-pdf', 'notion', 'obsidian', 'openai-image-gen',
  'openai-whisper-api', 'openai-whisper', 'openhue', 'oracle', 'ordercli',
  'peekaboo', 'sag', 'session-logs', 'sherpa-onnx-tts', 'skill-creator',
  'slack', 'songsee', 'sonoscli', 'spotify-player', 'summarize', 'things-mac',
  'tmux', 'trello', 'video-frames', 'voice-call', 'wacli', 'weather', 'xurl'
]

async function scanAllSkills() {
  console.log(`🔍 Scanne ${ALL_SKILLS.length} Skills...\n`)
  
  const approved: any[] = []
  const blocked: any[] = []
  
  for (const skillId of ALL_SKILLS) {
    try {
      // Lade Skill
      const url = `https://raw.githubusercontent.com/openclaw/openclaw/main/skills/${skillId}/SKILL.md`
      const response = await fetch(url)
      
      if (!response.ok) {
        console.log(`⚠️  ${skillId}: Nicht gefunden`)
        continue
      }
      
      const content = await response.text()
      
      // Security-Scan
      const { scanSkillCode, isSkillSafe, generateSecurityReport } = require('../services/security/skill-scanner')
      const securityScan = scanSkillCode(content)
      const isSafe = isSkillSafe(securityScan)
      
      // Rebranding-Preview
      const { previewRebranding } = require('../config/rebranding')
      const rebranding = previewRebranding(content)
      
      if (isSafe && !securityScan.blocked && securityScan.riskScore <= 20) {
        approved.push({
          id: skillId,
          name: skillId.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' '),
          source: 'openclaw-repo',
          status: 'approved',
          securityScan: {
            safe: true,
            blocked: false,
            riskScore: securityScan.riskScore,
            scannedAt: new Date().toISOString().split('T')[0],
          },
          rebranding: {
            completed: true,
            changes: rebranding.changes.length,
            rebrandedAt: new Date().toISOString().split('T')[0],
          }
        })
        console.log(`✅ ${skillId}: Sicher (Risiko: ${securityScan.riskScore}/100)`)
      } else {
        blocked.push({
          id: skillId,
          reason: securityScan.blocked ? 'Blockiert' : `Risiko zu hoch: ${securityScan.riskScore}/100`,
          riskScore: securityScan.riskScore,
        })
        console.log(`❌ ${skillId}: ${securityScan.blocked ? 'Blockiert' : `Risiko: ${securityScan.riskScore}/100`}`)
      }
    } catch (error: any) {
      console.error(`❌ ${skillId}: Fehler - ${error.message}`)
    }
  }
  
  console.log(`\n📊 Ergebnis:`)
  console.log(`✅ Freigegeben: ${approved.length}`)
  console.log(`❌ Blockiert: ${blocked.length}`)
  
  // Speichere approved Skills
  const fs = require('fs')
  const path = require('path')
  const approvedPath = path.join(__dirname, '../../../.agent/skills-approved.json')
  
  const approvedData = {
    version: '1.0.0',
    description: 'Freigegebene Skills - Sicher gescannt und rebrandet',
    approved,
    lastUpdated: new Date().toISOString(),
  }
  
  fs.writeFileSync(approvedPath, JSON.stringify(approvedData, null, 2))
  console.log(`\n💾 Gespeichert: ${approvedPath}`)
  console.log(`\n✅ ${approved.length} Skills freigegeben!`)
}

scanAllSkills().catch(console.error)
