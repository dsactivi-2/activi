'use client'

import { useState } from 'react'
import { CheckCircle, AlertCircle, Package, Settings } from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'

export default function SkillsCheckPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Skills Check
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Prüft ob alle Skill-Anforderungen installiert sind
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Hinweis:</strong> Diese Dokumentation erklärt den <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">activi skills check</code> Befehl 
                  (rebrandet von OpenClaw).
                </p>
              </div>
            </div>

            {/* Was macht skills check? */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Was macht <code>activi skills check</code>?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Der Befehl <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activi skills check</code> prüft:
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>✅ <strong>Ob alle Skills verfügbar sind</strong> - Prüft ob alle referenzierten Skills installiert sind</li>
                <li>✅ <strong>Ob alle Anforderungen erfüllt sind</strong> - Prüft Dependencies, Tools, APIs, etc.</li>
                <li>✅ <strong>Ob Skills einsatzbereit sind</strong> - Validiert Konfiguration und Verfügbarkeit</li>
                <li>✅ <strong>Welche Skills fehlen</strong> - Zeigt fehlende Skills und deren Anforderungen</li>
              </ul>
            </section>

            {/* Verwendung */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Verwendung
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Basis-Check:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    activi skills check
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Prüft alle Skills im aktuellen Projekt/Workspace
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Mit Eligible-Filter:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    activi skills check --eligible
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Zeigt nur Skills die wirklich einsatzbereit sind
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Skills auflisten:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    activi skills list
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Zeigt alle verfügbaren vs. fehlende Skills
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Nur Eligible Skills:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    activi skills list --eligible
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Zeigt nur Skills die wirklich einsatzbereit sind
                  </p>
                </div>
              </div>
            </section>

            {/* Was wird geprüft? */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Was wird geprüft?
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    1. Skill-Verfügbarkeit
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Ist der Skill installiert? (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">SKILL.md</code> vorhanden?)</li>
                    <li>• Ist der Skill im richtigen Verzeichnis? (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">.agent/skills/</code> oder <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">skills/</code>)</li>
                    <li>• Ist der Skill korrekt formatiert? (YAML Frontmatter vorhanden?)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    2. Dependencies & Anforderungen
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• <strong>Tools:</strong> Sind benötigte CLI-Tools installiert? (z.B. <code>gcloud</code>, <code>gog</code>, <code>curl</code>)</li>
                    <li>• <strong>APIs:</strong> Sind API-Keys konfiguriert? (z.B. GitHub Token, Notion Token)</li>
                    <li>• <strong>Services:</strong> Sind Services verfügbar? (z.B. Redis, PostgreSQL, Gateway)</li>
                    <li>• <strong>Config:</strong> Ist die Konfiguration vollständig? (z.B. <code>hooks.enabled</code>, <code>cron.enabled</code>)</li>
                    <li>• <strong>Permissions:</strong> Hat der Skill die nötigen Berechtigungen?</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    3. Eligibility (Einsatzbereitschaft)
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Sind alle Anforderungen erfüllt?</li>
                    <li>• Ist der Skill konfiguriert und einsatzbereit?</li>
                    <li>• Gibt es keine Blocking-Issues?</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Beispiel-Output */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Beispiel-Output
              </h2>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                <div>$ activi skills check</div>
                <div className="text-gray-500 mt-2">Checking skills in /Users/dsselmanovic/activi...</div>
                <div className="mt-2">
                  <div className="text-green-400">✅ github - Ready</div>
                  <div className="text-green-400">✅ notion - Ready</div>
                  <div className="text-yellow-400">⚠️  slack - Missing: SLACK_BOT_TOKEN</div>
                  <div className="text-red-400">❌ gmail - Missing: gog CLI, hooks.enabled</div>
                </div>
                <div className="text-gray-500 mt-2">Summary: 2 ready, 1 warning, 1 error</div>
              </div>
            </section>

            {/* Workflow-Empfehlung */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Konkrete Empfehlung
              </h2>
              <div className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-sm text-blue-800 dark:text-blue-300 mb-3">
                    <strong>Workflow:</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800 dark:text-blue-300">
                    <li>Starte mit <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">activi skills check</code> in deinem wichtigsten Projekt</li>
                    <li>Behebe alle fehlenden Skill-Anforderungen</li>
                    <li>Definiere anschließend in Activi einen festen Standard-Workflow für deinen 4-Agent-Swarm</li>
                    <li>Inkludiere kurze Rollen-Prompts für jeden Agenten</li>
                  </ol>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Schritt-für-Schritt:
                  </h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <div>
                      <strong>1. Skills prüfen:</strong>
                      <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs mt-1">
                        activi skills check
                      </div>
                    </div>
                    <div>
                      <strong>2. Fehlende Anforderungen beheben:</strong>
                      <ul className="list-disc list-inside space-y-1 ml-4 mt-1">
                        <li>Tools installieren (z.B. <code>brew install gcloud</code>)</li>
                        <li>API-Keys konfigurieren (z.B. <code>export GITHUB_TOKEN=...</code>)</li>
                        <li>Services starten (z.B. Redis, Gateway)</li>
                        <li>Config anpassen (z.B. <code>hooks.enabled: true</code>)</li>
                      </ul>
                    </div>
                    <div>
                      <strong>3. Erneut prüfen:</strong>
                      <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs mt-1">
                        activi skills check --eligible
                      </div>
                    </div>
                    <div>
                      <strong>4. Standard-Workflow definieren:</strong>
                      <ul className="list-disc list-inside space-y-1 ml-4 mt-1">
                        <li>Rollen für 4-Agent-Swarm festlegen</li>
                        <li>Kurze Rollen-Prompts erstellen</li>
                        <li>Workflow in Activi konfigurieren</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Häufige Probleme */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                Häufige Probleme
              </h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Skill nicht gefunden
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Lösung:</strong> Installiere den Skill mit <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activi-hub install &lt;skill-name&gt;</code> 
                    oder <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">./.agent/scripts/install-skill.sh &lt;skill-name&gt;</code>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Tool fehlt (z.B. gcloud, gog)
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Lösung:</strong> Installiere das Tool (z.B. <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">brew install google-cloud-sdk</code>) 
                    und stelle sicher, dass es im PATH ist
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    API-Key fehlt
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Lösung:</strong> Setze die Environment-Variable oder füge sie zur Config hinzu 
                    (z.B. <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">export GITHUB_TOKEN=...</code>)
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Service nicht verfügbar (Redis, Gateway)
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Lösung:</strong> Starte den Service (z.B. <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">redis-server</code> 
                    oder <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activi gateway</code>)
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Config nicht vollständig
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Lösung:</strong> Prüfe die Config-Datei (z.B. <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">.agent/config.json</code>) 
                    und setze fehlende Werte (z.B. <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.enabled: true</code>)
                  </p>
                </div>
              </div>
            </section>

            {/* Rebranding Info */}
            <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                ⚠️ Rebranding-Hinweis
              </h2>
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                Diese Dokumentation erklärt den <code className="bg-yellow-100 dark:bg-yellow-800 px-2 py-1 rounded">activi skills check</code> Befehl 
                (rebrandet von OpenClaw). Alle Referenzen wurden angepasst:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800 dark:text-yellow-300 mt-2">
                <li><strong>openclaw skills check</strong> → <strong>activi skills check</strong></li>
                <li><strong>openclaw skills list</strong> → <strong>activi skills list</strong></li>
                <li><strong>openclaw</strong> → <strong>activi</strong></li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
