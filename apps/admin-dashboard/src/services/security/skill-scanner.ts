/**
 * Skill Security Scanner
 * 
 * ⚠️ KRITISCH: Prüft Skills auf Sicherheitsrisiken!
 * Blockiert Skills mit verdächtigem Code.
 */

export interface SecurityIssue {
  level: 'critical' | 'high' | 'medium' | 'low'
  type: string
  description: string
  line?: number
  code?: string
}

export interface SecurityScanResult {
  safe: boolean
  blocked: boolean
  issues: SecurityIssue[]
  riskScore: number // 0-100
}

/**
 * Verdächtige Patterns für Code-Analyse
 */
const SUSPICIOUS_PATTERNS = [
  // 1. VERSTECKTE DATEN / SECRETS
  {
    pattern: /(?:password|secret|token|key|api[_-]?key|auth[_-]?token)\s*[:=]\s*["']([^"']{10,})["']/gi,
    level: 'critical' as const,
    type: 'HIDDEN_SECRET',
    description: 'Verdächtige Secrets/Passwörter im Code gefunden',
  },
  {
    pattern: /(?:AWS_ACCESS_KEY|AWS_SECRET|GITHUB_TOKEN|OPENAI_API_KEY)\s*[:=]/gi,
    level: 'critical' as const,
    type: 'EXPOSED_CREDENTIALS',
    description: 'API-Keys oder Credentials im Code',
  },
  
  // 2. ZUGRIFF AUF AGENT-SYSTEME OHNE BERECHTIGUNG
  // process\. nur mit Property/Method (process.env), nicht "background process."
  // exec/spawn nur als Funktionsaufruf exec( spawn( - nicht "codex exec" oder "respawn"
  {
    pattern: /(?:system\.|process\.\w|child_process)/gi,
    level: 'critical' as const,
    type: 'SYSTEM_ACCESS',
    description: 'Versuch auf System-Zugriff ohne Berechtigung',
  },
  {
    pattern: /\b(?:exec|spawn)(?:Sync)?\s*\(/gi,
    level: 'critical' as const,
    type: 'SYSTEM_ACCESS',
    description: 'exec/spawn Funktionsaufruf (child_process)',
  },
  {
    pattern: /(?:eval|Function|setTimeout|setInterval)\s*\(/gi,
    level: 'critical' as const,
    type: 'CODE_INJECTION',
    description: 'Verdächtige Code-Ausführung (eval, Function)',
  },
  {
    pattern: /(?:require|import)\s*\(?\s*["'](?:fs|child_process|os|system)/gi,
    level: 'high' as const,
    type: 'RESTRICTED_MODULE',
    description: 'Import von restriktierten Modulen (fs, child_process, os)',
  },
  
  // 3. DATENVERSAND AN EXTERNE SERVER
  {
    pattern: /(?:fetch|axios|http\.|https\.|request)\s*\([^)]*["'](https?:\/\/[^"']+)["']/gi,
    level: 'high' as const,
    type: 'EXTERNAL_DATA_TRANSFER',
    description: 'Datenversand an externe URLs',
    checkUrl: true, // Zusätzliche URL-Prüfung
  },
  {
    pattern: /(?:post|put|patch)\s*\([^)]*["'](https?:\/\/[^"']+)["']/gi,
    level: 'high' as const,
    type: 'EXTERNAL_POST',
    description: 'POST/PUT Request an externe Server',
    checkUrl: true,
  },
  {
    pattern: /(?:websocket|\bws\.|socket\.io)/gi,
    level: 'high' as const,
    type: 'WEBSOCKET_CONNECTION',
    description: 'WebSocket-Verbindungen zu externen Servern',
  },
  
  // 4. DATEI-ZUGRIFF AUF SYSTEM-DATEIEN
  {
    pattern: /(?:readFile|writeFile|readdir|mkdir|rmdir)\s*\([^)]*["'](\/etc\/|\/var\/|\/usr\/|\.\.\/\.\.\/)/gi,
    level: 'critical' as const,
    type: 'SYSTEM_FILE_ACCESS',
    description: 'Zugriff auf System-Verzeichnisse',
  },
  {
    pattern: /(?:\.\.\/){2,}/g,
    level: 'high' as const,
    type: 'PATH_TRAVERSAL',
    description: 'Path Traversal Versuch (../../)',
  },
  
  // 5. NETZWERK-ZUGRIFF AUF INTERNE SYSTEME
  {
    pattern: /(?:localhost|127\.0\.0\.1|192\.168\.|10\.|172\.(?:1[6-9]|2[0-9]|3[01])\.)/gi,
    level: 'high' as const,
    type: 'INTERNAL_NETWORK_ACCESS',
    description: 'Zugriff auf interne Netzwerke',
  },
  
  // 6. VERSTECKTE FUNKTIONEN / BACKDOORS
  {
    pattern: /(?:atob|btoa|Buffer\.from|base64)/gi,
    level: 'medium' as const,
    type: 'ENCODING',
    description: 'Verdächtige Encoding-Funktionen (könnte versteckte Daten sein)',
  },
  {
    pattern: /(?:setInterval|setTimeout)\s*\([^,]+,\s*\d{1,3}\)/gi,
    level: 'medium' as const,
    type: 'TIMED_EXECUTION',
    description: 'Zeitgesteuerte Ausführung (könnte Backdoor sein)',
  },
]

/**
 * Erlaubte URLs (Whitelist)
 * Nur diese URLs dürfen kontaktiert werden
 */
const ALLOWED_URLS: string[] = [
  // Beispiel: Erlaubte APIs
  // 'https://api.activi.ai',
  // 'https://docs.activi.ai',
]

/**
 * Erlaubte Domains
 */
const ALLOWED_DOMAINS = [
  'activi.ai',
  'activi-hub.com',
  'activi-skills.org',
  // Weitere erlaubte Domains hier hinzufügen
]

/**
 * Scannt Skill-Code auf Sicherheitsrisiken
 */
export function scanSkillCode(content: string): SecurityScanResult {
  const issues: SecurityIssue[] = []
  let riskScore = 0

  const lines = content.split('\n')

  for (const pattern of SUSPICIOUS_PATTERNS) {
    const matches = content.matchAll(pattern.pattern)
    
    for (const match of matches) {
      const lineNumber = getLineNumber(content, match.index || 0)
      const lineContent = lines[lineNumber - 1]?.trim() || ''
      
      // Zusätzliche Prüfungen
      if (pattern.checkUrl && match[1]) {
        const url = match[1]
        if (!isUrlAllowed(url)) {
          issues.push({
            level: pattern.level,
            type: pattern.type,
            description: `${pattern.description}: ${url}`,
            line: lineNumber,
            code: lineContent,
          })
          riskScore += getRiskScore(pattern.level)
        }
      } else {
        issues.push({
          level: pattern.level,
          type: pattern.type,
          description: pattern.description,
          line: lineNumber,
          code: lineContent,
        })
        riskScore += getRiskScore(pattern.level)
      }
    }
  }

  // Prüfe auf verdächtige Kombinationen
  const criticalIssues = issues.filter(i => i.level === 'critical')
  const highIssues = issues.filter(i => i.level === 'high')

  // Blockierung bei kritischen Problemen
  const blocked = criticalIssues.length > 0 || highIssues.length > 2 || riskScore >= 50

  return {
    safe: issues.length === 0,
    blocked,
    issues,
    riskScore: Math.min(riskScore, 100),
  }
}

/**
 * Prüft ob URL erlaubt ist
 */
function isUrlAllowed(url: string): boolean {
  try {
    const urlObj = new URL(url)
    const domain = urlObj.hostname

    // Prüfe Whitelist
    for (const allowedDomain of ALLOWED_DOMAINS) {
      if (domain === allowedDomain || domain.endsWith('.' + allowedDomain)) {
        return true
      }
    }

    // Prüfe erlaubte URLs
    for (const allowedUrl of ALLOWED_URLS) {
      if (url.startsWith(allowedUrl)) {
        return true
      }
    }

    return false
  } catch {
    return false
  }
}

/**
 * Ermittelt Zeilennummer für Index
 */
function getLineNumber(content: string, index: number): number {
  return content.substring(0, index).split('\n').length
}

/**
 * Risiko-Score basierend auf Level
 */
function getRiskScore(level: SecurityIssue['level']): number {
  switch (level) {
    case 'critical':
      return 30
    case 'high':
      return 15
    case 'medium':
      return 5
    case 'low':
      return 1
  }
}

/**
 * Prüft ob Skill sicher ist und installiert werden darf
 */
export function isSkillSafe(scanResult: SecurityScanResult): boolean {
  if (scanResult.blocked) {
    return false
  }

  // Zusätzliche Checks
  const criticalIssues = scanResult.issues.filter(i => i.level === 'critical')
  if (criticalIssues.length > 0) {
    return false
  }

  return true
}

/**
 * Generiert Sicherheits-Report
 */
export function generateSecurityReport(scanResult: SecurityScanResult): string {
  if (scanResult.safe) {
    return '✅ Skill ist sicher - keine Probleme gefunden'
  }

  const report: string[] = []
  
  report.push(`⚠️ Sicherheitsprobleme gefunden:`)
  report.push(`Risiko-Score: ${scanResult.riskScore}/100`)
  report.push(`Status: ${scanResult.blocked ? '🚫 BLOCKIERT' : '⚠️ Warnung'}`)
  report.push('')
  
  const byLevel = {
    critical: scanResult.issues.filter(i => i.level === 'critical'),
    high: scanResult.issues.filter(i => i.level === 'high'),
    medium: scanResult.issues.filter(i => i.level === 'medium'),
    low: scanResult.issues.filter(i => i.level === 'low'),
  }

  if (byLevel.critical.length > 0) {
    report.push('🔴 KRITISCH:')
    byLevel.critical.forEach(issue => {
      report.push(`  - ${issue.description}`)
      if (issue.line) {
        report.push(`    Zeile ${issue.line}: ${issue.code}`)
      }
    })
    report.push('')
  }

  if (byLevel.high.length > 0) {
    report.push('🟠 HOCH:')
    byLevel.high.forEach(issue => {
      report.push(`  - ${issue.description}`)
      if (issue.line) {
        report.push(`    Zeile ${issue.line}: ${issue.code}`)
      }
    })
    report.push('')
  }

  if (byLevel.medium.length > 0) {
    report.push('🟡 MITTEL:')
    byLevel.medium.forEach(issue => {
      report.push(`  - ${issue.description}`)
    })
  }

  return report.join('\n')
}
