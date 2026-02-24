/**
 * Rebranding-Konfiguration
 * 
 * Definiert wie Skills von externen Quellen rebrandet werden.
 * Alle OpenClaw-Referenzen werden durch Activi-Referenzen ersetzt.
 */

export interface RebrandingRule {
  // Was gesucht wird (Case-insensitive)
  search: string | RegExp
  // Womit es ersetzt wird
  replace: string
  // Beschreibung
  description: string
}

/**
 * Rebranding-Regeln
 * 
 * Diese Regeln werden auf Skill-Inhalte angewendet, um alle
 * OpenClaw-Referenzen durch Activi zu ersetzen.
 */
export const REBRANDING_RULES: RebrandingRule[] = [
  // Markennamen
  {
    search: /OpenClaw/gi,
    replace: 'Activi',
    description: 'OpenClaw → Activi (Markenname)',
  },
  {
    search: /openclaw/gi,
    replace: 'activi',
    description: 'openclaw → activi (Kleinbuchstaben)',
  },
  
  // ClawHub → Activi Hub
  {
    search: /ClawHub/gi,
    replace: 'Activi Hub',
    description: 'ClawHub → Activi Hub',
  },
  {
    search: /clawhub/gi,
    replace: 'activi-hub',
    description: 'clawhub → activi-hub',
  },
  
  // URLs
  {
    search: /openclaw\.ai/gi,
    replace: 'activi.ai',
    description: 'openclaw.ai → activi.ai',
  },
  {
    search: /clawhub\.com/gi,
    replace: 'activi-hub.com',
    description: 'clawhub.com → activi-hub.com',
  },
  {
    search: /openclawskills\.org/gi,
    replace: 'activi-skills.org',
    description: 'openclawskills.org → activi-skills.org',
  },
  {
    search: /clawdhub\.com/gi,
    replace: 'activi-hub.com',
    description: 'clawdhub.com → activi-hub.com',
  },
  
  // GitHub-Repos (optional - kann deaktiviert werden)
  {
    search: /github\.com\/openclaw\//gi,
    replace: 'github.com/activi/',
    description: 'GitHub Repos: openclaw → activi',
  },
  
  // Dokumentations-URLs
  {
    search: /docs\.openclaw\.ai/gi,
    replace: 'docs.activi.ai',
    description: 'docs.openclaw.ai → docs.activi.ai',
  },
  
  // YAML Frontmatter spezifisch
  {
    search: /"openclaw":/gi,
    replace: '"activi":',
    description: 'YAML Keys: openclaw → activi',
  },
]

/**
 * Rebrandet Skill-Inhalt
 * 
 * Wendet alle Rebranding-Regeln auf den Content an.
 */
export function rebrandContent(content: string): string {
  let rebranded = content

  for (const rule of REBRANDING_RULES) {
    if (rule.search instanceof RegExp) {
      rebranded = rebranded.replace(rule.search, rule.replace)
    } else {
      // Case-insensitive String-Ersetzung
      const regex = new RegExp(escapeRegex(rule.search), 'gi')
      rebranded = rebranded.replace(regex, rule.replace)
    }
  }

  return rebranded
}

/**
 * Rebrandet YAML Frontmatter spezifisch
 */
export function rebrandFrontmatter(frontmatter: Record<string, any>): Record<string, any> {
  const rebranded: Record<string, any> = {}

  for (const [key, value] of Object.entries(frontmatter)) {
    // Rebrande Key
    let rebrandedKey = key
    if (key.toLowerCase().includes('openclaw')) {
      rebrandedKey = key.replace(/openclaw/gi, 'activi')
    }

    // Rebrande Value (wenn String)
    let rebrandedValue = value
    if (typeof value === 'string') {
      rebrandedValue = rebrandContent(value)
    } else if (typeof value === 'object' && value !== null) {
      // Rekursiv für verschachtelte Objekte
      rebrandedValue = rebrandFrontmatter(value)
    }

    rebranded[rebrandedKey] = rebrandedValue
  }

  return rebranded
}

/**
 * Escaped Regex-Sonderzeichen
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Zeigt Preview des Rebrandings
 */
export function previewRebranding(originalContent: string): {
  rebranded: string
  changes: Array<{ rule: string; matches: number }>
} {
  const changes: Array<{ rule: string; matches: number }> = []
  let rebranded = originalContent

  for (const rule of REBRANDING_RULES) {
    const before = rebranded
    if (rule.search instanceof RegExp) {
      rebranded = rebranded.replace(rule.search, rule.replace)
    } else {
      const regex = new RegExp(escapeRegex(rule.search), 'gi')
      rebranded = rebranded.replace(regex, rule.replace)
    }
    
    // Zähle Änderungen
    const matches = (before.match(rule.search instanceof RegExp ? rule.search : new RegExp(escapeRegex(rule.search), 'gi')) || []).length
    if (matches > 0) {
      changes.push({
        rule: rule.description,
        matches,
      })
    }
  }

  return {
    rebranded,
    changes,
  }
}
