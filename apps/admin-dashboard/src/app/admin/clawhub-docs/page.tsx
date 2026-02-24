'use client'

import { useState } from 'react'
import { BookOpen, Search, Download, Upload, RefreshCw, Shield, CheckCircle } from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'

export default function ClawHubDocsPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null)

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="p-6">
          <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Activi Hub
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Öffentliche Skill-Registry für Activi
              </p>
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              <strong>Hinweis:</strong> Diese Dokumentation ist eine rebrandete Version der ClawHub-Dokumentation. 
              Alle OpenClaw/ClawHub-Referenzen wurden zu Activi/Activi Hub umbenannt.
            </p>
          </div>
        </div>

        {/* Was ist Activi Hub */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Was ist Activi Hub?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Activi Hub ist die <strong>öffentliche Skill-Registry für Activi</strong>. 
            Es ist ein kostenloser Service: Alle Skills sind öffentlich, offen und für jeden sichtbar, 
            um sie zu teilen und wiederzuverwenden. Ein Skill ist einfach ein Ordner mit einer 
            <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">SKILL.md</code> Datei 
            (plus unterstützende Textdateien). Du kannst Skills in der Web-App durchsuchen oder 
            die CLI verwenden, um Skills zu suchen, zu installieren, zu aktualisieren und zu veröffentlichen.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Website: <a href="https://activi-hub.com" className="text-blue-600 hover:underline">activi-hub.com</a>
          </p>
        </section>

        {/* Features */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Was Activi Hub bietet
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Search className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Öffentliches Durchsuchen</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Skills und deren SKILL.md-Inhalt durchsuchen
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Search className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Semantische Suche</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Powered by Embeddings (Vector Search), nicht nur Keywords
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="w-5 h-5 text-green-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Versionierung</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Mit Semver, Changelogs und Tags (inkl. latest)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Download className="w-5 h-5 text-purple-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Downloads</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Als ZIP pro Version
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-yellow-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Stars & Kommentare</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Für Community-Feedback
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-red-600 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Moderation</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Hooks für Approvals und Audits
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Quick Start
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                1. CLI installieren
              </h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                <div>npm i -g activi-hub</div>
                <div className="text-gray-500 mt-2"># oder</div>
                <div>pnpm add -g activi-hub</div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                2. Nach Skills suchen
              </h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                activi-hub search "calendar"
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                3. Skill installieren
              </h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                activi-hub install &lt;skill-slug&gt;
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                4. Neue Activi-Session starten
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Der neue Skill wird automatisch geladen
              </p>
            </div>
          </div>
        </section>

        {/* CLI Commands */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            CLI-Befehle
          </h2>
          <div className="space-y-6">
            {/* Auth */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Authentifizierung
              </h3>
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded space-y-1 font-mono text-sm">
                <div>activi-hub login</div>
                <div>activi-hub login --token &lt;token&gt;</div>
                <div>activi-hub logout</div>
                <div>activi-hub whoami</div>
              </div>
            </div>

            {/* Search */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Search className="w-4 h-4" />
                Suche
              </h3>
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded space-y-1 font-mono text-sm">
                <div>activi-hub search "query"</div>
                <div>activi-hub search "postgres backups" --limit 10</div>
              </div>
            </div>

            {/* Install */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Installieren
              </h3>
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded space-y-1 font-mono text-sm">
                <div>activi-hub install &lt;slug&gt;</div>
                <div>activi-hub install my-skill-pack --version 1.0.0</div>
                <div>activi-hub install my-skill-pack --force</div>
              </div>
            </div>

            {/* Update */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Aktualisieren
              </h3>
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded space-y-1 font-mono text-sm">
                <div>activi-hub update &lt;slug&gt;</div>
                <div>activi-hub update --all</div>
                <div>activi-hub update my-skill --version 2.0.0</div>
              </div>
            </div>

            {/* Publish */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                <Upload className="w-4 h-4" />
                Veröffentlichen
              </h3>
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded space-y-1 font-mono text-sm">
                <div>activi-hub publish ./my-skill --slug my-skill --name "My Skill" --version 1.0.0</div>
                <div>activi-hub sync --all</div>
                <div>activi-hub sync --dry-run</div>
              </div>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Sicherheit & Moderation
          </h2>
          <div className="space-y-3 text-gray-600 dark:text-gray-400">
            <p>
              Activi Hub ist standardmäßig offen. Jeder kann Skills hochladen, aber ein GitHub-Account 
              muss mindestens eine Woche alt sein, um zu veröffentlichen. Dies hilft, Missbrauch zu 
              verlangsamen, ohne legitime Beiträge zu blockieren.
            </p>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Reporting & Moderation:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Jeder angemeldete Benutzer kann einen Skill melden</li>
                <li>Meldegrund ist erforderlich und wird aufgezeichnet</li>
                <li>Jeder Benutzer kann bis zu 20 aktive Meldungen gleichzeitig haben</li>
                <li>Skills mit mehr als 3 eindeutigen Meldungen werden standardmäßig automatisch ausgeblendet</li>
                <li>Moderatoren können ausgeblendete Skills anzeigen, einblenden, löschen oder Benutzer sperren</li>
                <li>Missbrauch der Meldefunktion kann zu Account-Sperren führen</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Integration */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Integration in Activi
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Standardmäßig installiert die CLI Skills in <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">./skills</code> 
            unter deinem aktuellen Arbeitsverzeichnis. Wenn ein Activi-Workspace konfiguriert ist, 
            fällt <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activi-hub</code> auf diesen Workspace zurück, 
            es sei denn, du überschreibst <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">--workdir</code> 
            (oder <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">ACTIVI_HUB_WORKDIR</code>). 
            Activi lädt Workspace-Skills aus <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">&lt;workspace&gt;/skills</code> 
            und wird sie in der <strong>nächsten</strong> Session aufgreifen.
          </p>
        </section>

        {/* Common Workflows */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Häufige Workflows für Agenten
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Nach Skills suchen
              </h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                activi-hub search "postgres backups"
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Neue Skills herunterladen
              </h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                activi-hub install my-skill-pack
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Installierte Skills aktualisieren
              </h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                activi-hub update --all
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Eigene Skills sichern (publish oder sync)
              </h3>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-2">
                activi-hub publish ./my-skill --slug my-skill --name "My Skill" --version 1.0.0 --tags latest
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Oder viele Skills auf einmal scannen und sichern:
              </p>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                activi-hub sync --all
              </div>
            </div>
          </div>
        </section>

        {/* Rebranding Info */}
        <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
            ⚠️ Rebranding-Hinweis
          </h2>
          <p className="text-sm text-yellow-800 dark:text-yellow-300">
            Diese Dokumentation wurde von der originalen ClawHub-Dokumentation rebrandet. 
            Alle Referenzen wurden angepasst:
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800 dark:text-yellow-300 mt-2">
            <li><strong>ClawHub</strong> → <strong>Activi Hub</strong></li>
            <li><strong>OpenClaw</strong> → <strong>Activi</strong></li>
            <li><strong>clawhub</strong> → <strong>activi-hub</strong></li>
            <li><strong>CLAWHUB_*</strong> → <strong>ACTIVI_HUB_*</strong></li>
            <li><strong>clawhub.ai</strong> → <strong>activi-hub.com</strong></li>
          </ul>
          <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-3">
            Original-Dokumentation: <a href="https://docs.openclaw.ai/tools/clawhub" className="underline">docs.openclaw.ai/tools/clawhub</a>
          </p>
        </section>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
