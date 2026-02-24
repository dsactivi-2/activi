'use client'

import { useState, useEffect } from 'react'
import { BookOpen, Download, Search, X, CheckCircle } from 'lucide-react'
import { RebrandingPreview } from './RebrandingPreview'

interface Skill {
  id: string
  name: string
  description: string
  category?: string
  installed?: boolean
  source?: string
}

interface Agent {
  id: string
  name: string
  status: 'online' | 'offline'
}

export function SkillLibrary() {
  const [isOpen, setIsOpen] = useState(false)
  const [skills, setSkills] = useState<Skill[]>([])
  const [filteredSkills, setFilteredSkills] = useState<Skill[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const [showRebrandingPreview, setShowRebrandingPreview] = useState(false)
  const [rebrandingApproved, setRebrandingApproved] = useState(false)
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(false)
  const [installing, setInstalling] = useState<string | null>(null)

  // Lade Skills beim Öffnen
  useEffect(() => {
    if (isOpen) {
      loadSkills()
      loadAgents()
    }
  }, [isOpen])

  // Filter Skills bei Suche
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredSkills(skills)
    } else {
      const query = searchQuery.toLowerCase()
      setFilteredSkills(
        skills.filter(
          skill =>
            skill.name.toLowerCase().includes(query) ||
            skill.description.toLowerCase().includes(query) ||
            skill.category?.toLowerCase().includes(query)
        )
      )
    }
  }, [searchQuery, skills])

  async function loadSkills() {
    setLoading(true)
    try {
      const response = await fetch('/api/skills/library')
      const data = await response.json()
      setSkills(data.skills || [])
    } catch (error) {
      console.error('Fehler beim Laden der Skills:', error)
    } finally {
      setLoading(false)
    }
  }

  async function loadAgents() {
    try {
      const response = await fetch('/api/agents/list')
      const data = await response.json()
      setAgents(data.agents || [])
    } catch (error) {
      console.error('Fehler beim Laden der Agenten:', error)
    }
  }

  async function handleInstall(skill: Skill) {
    setSelectedSkill(skill)
    setShowRebrandingPreview(true)
    setRebrandingApproved(false)
  }

  function handleRebrandingApproval(approved: boolean) {
    if (approved) {
      setRebrandingApproved(true)
      setShowRebrandingPreview(false)
      // Weiter zur Agent-Auswahl
    } else {
      // Abgelehnt - zurück zur Skill-Liste
      setSelectedSkill(null)
      setShowRebrandingPreview(false)
      setRebrandingApproved(false)
    }
  }

  async function confirmInstall(agentId: string) {
    if (!selectedSkill) return

    setInstalling(selectedSkill.id)
    try {
      const response = await fetch('/api/skills/install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skillId: selectedSkill.id,
          agentId: agentId,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Update Skill-Status
        setSkills(prev =>
          prev.map(s =>
            s.id === selectedSkill.id ? { ...s, installed: true } : s
          )
        )
        setSelectedSkill(null)
      } else {
        alert(`Fehler: ${data.error || 'Installation fehlgeschlagen'}`)
      }
    } catch (error) {
      console.error('Installationsfehler:', error)
      alert('Installation fehlgeschlagen')
    } finally {
      setInstalling(null)
    }
  }

  return (
    <>
      {/* Button zum Öffnen */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
      >
        <BookOpen className="w-4 h-4" />
        Skill-Bibliothek
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Skill-Bibliothek
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Installiere Skills für deine Agenten
                </p>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false)
                  setSelectedSkill(null)
                  setSearchQuery('')
                }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden flex flex-col">
              {/* Suche */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Skills durchsuchen..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Skills-Liste */}
              <div className="flex-1 overflow-y-auto p-4">
                {loading ? (
                  <div className="text-center py-12 text-gray-500">
                    Lade Skills...
                  </div>
                ) : filteredSkills.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    {searchQuery
                      ? 'Keine Skills gefunden'
                      : 'Keine Skills verfügbar'}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredSkills.map(skill => (
                      <div
                        key={skill.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {skill.name}
                          </h3>
                          {skill.installed && (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                          {skill.description}
                        </p>
                        {skill.category && (
                          <span className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded mb-3">
                            {skill.category}
                          </span>
                        )}
                        <button
                          onClick={() => handleInstall(skill)}
                          disabled={skill.installed || installing === skill.id}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          {skill.installed
                            ? 'Installiert'
                            : installing === skill.id
                            ? 'Installiere...'
                            : 'Installieren'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rebranding Preview Modal */}
      {selectedSkill && showRebrandingPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Rebranding & Sicherheitsprüfung
              </h3>
              <button
                onClick={() => {
                  setShowRebrandingPreview(false)
                  setSelectedSkill(null)
                }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <RebrandingPreview
              skillId={selectedSkill.id}
              source={selectedSkill.source || 'local'}
              onApprove={handleRebrandingApproval}
            />
          </div>
        </div>
      )}

      {/* Agent-Auswahl Modal */}
      {selectedSkill && rebrandingApproved && !showRebrandingPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              Agent auswählen
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Wähle einen Agenten für die Installation von "{selectedSkill.name}"
            </p>

            <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
              {agents.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  Keine Agenten verfügbar
                </p>
              ) : (
                agents.map(agent => (
                  <button
                    key={agent.id}
                    onClick={() => confirmInstall(agent.id)}
                    disabled={installing === selectedSkill.id}
                    className="w-full flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          agent.status === 'online'
                            ? 'bg-green-500'
                            : 'bg-gray-400'
                        }`}
                      />
                      <span className="font-medium text-gray-900 dark:text-white">
                        {agent.name}
                      </span>
                    </div>
                    {installing === selectedSkill.id && (
                      <div className="text-sm text-gray-500">Installiere...</div>
                    )}
                  </button>
                ))
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedSkill(null)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Abbrechen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
