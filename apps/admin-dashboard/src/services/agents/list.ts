import { readdirSync, statSync, existsSync } from 'fs'
import { join } from 'path'

interface Agent {
  id: string
  name: string
  status: 'online' | 'offline'
  role?: 'coordinator' | 'team'
  teamId?: string
}

/**
 * Gibt alle verfügbaren Agenten zurück
 * TODO: Aus Agent-Registry oder Datenbank laden
 */
export async function getAvailableAgents(): Promise<Agent[]> {
  // Beispiel-Implementierung
  // In Produktion: Aus Agent-Registry, Datenbank oder Config laden
  
  // Prüfe Agent-Verzeichnisse
  const agentsDir = join(process.cwd(), '.agent', 'agents')
  
  if (!existsSync(agentsDir)) {
    return []
  }

  const agentDirs = readdirSync(agentsDir).filter(name => {
    const agentPath = join(agentsDir, name)
    return statSync(agentPath).isDirectory()
  })

  return agentDirs.map(agentId => {
    // Bestimme Rolle basierend auf Agent-ID
    const role = agentId.toLowerCase().includes('coordinator') || agentId.toLowerCase().includes('coord')
      ? 'coordinator' as const
      : 'team' as const
    
    return {
      id: agentId,
      name: agentId, // TODO: Aus Agent-Config laden
      status: 'online' as const, // TODO: Echten Status prüfen
      role,
      teamId: 'default', // TODO: Aus Agent-Config laden
    }
  })
}

/**
 * Alias für getAvailableAgents (für Kompatibilität)
 */
export async function getAgents(): Promise<Agent[]> {
  return getAvailableAgents()
}
