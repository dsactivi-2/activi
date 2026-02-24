/**
 * STRICTE WHITELIST für erlaubte Skill-Quellen
 * 
 * ⚠️ SICHERHEIT: NUR diese Quellen sind erlaubt!
 * Alle anderen Quellen werden BLOCKIERT.
 * 
 * Diese Liste darf NUR vom Admin geändert werden.
 */

export interface AllowedSource {
  id: string
  name: string
  baseUrl: string
  listUrl?: string
  type: 'github-directory' | 'local'
  enabled: boolean
  // Sicherheits-Hash zur Validierung
  securityHash?: string
}

/**
 * WHITELIST: Erlaubte Skill-Quellen
 * 
 * ⚠️ KRITISCH: Diese Liste ist die EINZIGE Quelle der Wahrheit.
 * Keine andere Quelle darf verwendet werden!
 */
export const ALLOWED_SKILL_SOURCES: AllowedSource[] = [
  // Beispiel: Nur lokale Skills erlaubt
  // Entferne/Commentiere aus, um Quellen zu deaktivieren
  
  {
    id: 'local',
    name: 'Lokale Skills',
    baseUrl: '', // Nicht verwendet für lokale Skills
    type: 'local',
    enabled: true,
  },
  
  // GitHub-Quellen NUR wenn explizit erlaubt:
  // {
  //   id: 'openclaw-repo',
  //   name: 'OpenClaw Repository',
  //   baseUrl: 'https://raw.githubusercontent.com/openclaw/openclaw/main/skills',
  //   listUrl: 'https://api.github.com/repos/openclaw/openclaw/contents/skills',
  //   type: 'github-directory',
  //   enabled: false, // DEAKTIVIERT - nur aktivieren wenn erlaubt
  // },
]

/**
 * Validiert ob eine Quelle erlaubt ist
 * 
 * ⚠️ SICHERHEIT: Diese Funktion wird überall verwendet!
 */
export function isSourceAllowed(sourceId: string): boolean {
  const source = ALLOWED_SKILL_SOURCES.find(s => s.id === sourceId)
  
  if (!source) {
    console.error(`[SECURITY] Blockierte Quelle: ${sourceId}`)
    return false
  }
  
  if (!source.enabled) {
    console.error(`[SECURITY] Deaktivierte Quelle: ${sourceId}`)
    return false
  }
  
  return true
}

/**
 * Gibt erlaubte Quelle zurück oder wirft Fehler
 * 
 * ⚠️ SICHERHEIT: Wirft Fehler bei nicht erlaubten Quellen!
 */
export function getAllowedSource(sourceId: string): AllowedSource {
  if (!isSourceAllowed(sourceId)) {
    throw new Error(`[SECURITY] Quelle nicht erlaubt: ${sourceId}`)
  }
  
  const source = ALLOWED_SKILL_SOURCES.find(s => s.id === sourceId)
  if (!source) {
    throw new Error(`[SECURITY] Quelle nicht gefunden: ${sourceId}`)
  }
  
  return source
}

/**
 * Gibt alle erlaubten Quellen zurück
 */
export function getAllowedSources(): AllowedSource[] {
  return ALLOWED_SKILL_SOURCES.filter(s => s.enabled)
}

/**
 * Validiert ob eine URL von einer erlaubten Quelle stammt
 * 
 * ⚠️ SICHERHEIT: Blockiert alle nicht-whitelisted URLs!
 */
export function isUrlFromAllowedSource(url: string): boolean {
  for (const source of ALLOWED_SKILL_SOURCES) {
    if (!source.enabled) continue
    
    if (source.type === 'github-directory' && source.baseUrl) {
      if (url.startsWith(source.baseUrl)) {
        return true
      }
    }
    
    if (source.type === 'local') {
      // Lokale URLs sind immer erlaubt wenn local enabled ist
      if (url.startsWith('/') || !url.includes('://')) {
        return true
      }
    }
  }
  
  console.error(`[SECURITY] Blockierte URL: ${url}`)
  return false
}

/**
 * SICHERHEITS-CHECK: Prüft ob alle Quellen konfiguriert sind
 * 
 * Diese Funktion sollte beim Start der App aufgerufen werden.
 */
export function validateSkillSourcesConfig(): void {
  if (ALLOWED_SKILL_SOURCES.length === 0) {
    console.warn('[SECURITY] Keine Skill-Quellen konfiguriert!')
  }
  
  const enabledSources = ALLOWED_SKILL_SOURCES.filter(s => s.enabled)
  if (enabledSources.length === 0) {
    console.warn('[SECURITY] Keine aktivierten Skill-Quellen!')
  }
  
  // Prüfe auf verdächtige Konfigurationen
  for (const source of ALLOWED_SKILL_SOURCES) {
    if (source.enabled && source.type === 'github-directory') {
      if (!source.baseUrl || !source.baseUrl.startsWith('https://')) {
        throw new Error(`[SECURITY] Ungültige Base-URL für Quelle: ${source.id}`)
      }
    }
  }
  
  console.log(`[SECURITY] Skill-Quellen validiert: ${enabledSources.length} aktiviert`)
}
