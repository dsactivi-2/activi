'use client'

import { useState } from 'react'
import { AlertCircle, Clock, Zap, Settings, Bug, CheckCircle } from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'

export default function AutomationTroubleshootingPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Bug className="w-8 h-8 text-red-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Automation Troubleshooting
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Scheduler & Delivery Issues (Cron + Heartbeat)
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Hinweis:</strong> Diese Dokumentation ist eine rebrandete Version der OpenClaw Automation Troubleshooting-Dokumentation. 
                  Alle OpenClaw-Referenzen wurden zu Activi umbenannt.
                </p>
              </div>
            </div>

            {/* Command Ladder */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Command Ladder
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Starte mit diesen Basis-Checks:
              </p>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                <div>activi status</div>
                <div>activi gateway status</div>
                <div>activi logs --follow</div>
                <div>activi doctor</div>
                <div>activi channels status --probe</div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-4 mb-2">
                Dann führe Automation-Checks aus:
              </p>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                <div>activi cron status</div>
                <div>activi cron list</div>
                <div>activi system heartbeat last</div>
              </div>
            </section>

            {/* Cron not firing */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                Cron fired nicht
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Diagnose-Commands
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                    <div>activi cron status</div>
                    <div>activi cron list</div>
                    <div>activi cron runs --id &lt;jobId&gt; --limit 20</div>
                    <div>activi logs --follow</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Gute Ausgabe sieht so aus:
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron status</code> meldet enabled und ein zukünftiges <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">nextWakeAtMs</code></li>
                    <li>• Job ist enabled und hat einen gültigen Schedule/Timezone</li>
                    <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron runs</code> zeigt <code>ok</code> oder expliziten Skip-Grund</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    Häufige Signaturen:
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron: scheduler disabled; jobs will not run automatically</code> 
                      → Cron disabled in Config/Env
                    </li>
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron: timer tick failed</code> 
                      → Scheduler Tick crashed; prüfe umgebenden Stack/Log-Context
                    </li>
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">reason: not-due</code> in Run-Output 
                      → Manual Run ohne <code>--force</code> aufgerufen und Job noch nicht fällig
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Cron fired but no delivery */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-600" />
                Cron fired aber keine Delivery
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Diagnose-Commands
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                    <div>activi cron runs --id &lt;jobId&gt; --limit 20</div>
                    <div>activi cron list</div>
                    <div>activi channels status --probe</div>
                    <div>activi logs --follow</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Gute Ausgabe sieht so aus:
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Run-Status ist <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">ok</code></li>
                    <li>• Delivery Mode/Target sind für Isolated Jobs gesetzt</li>
                    <li>• Channel Probe meldet Target-Channel verbunden</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    Häufige Signaturen:
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                      • Run erfolgreich aber Delivery Mode ist <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">none</code> 
                      → Keine externe Nachricht erwartet
                    </li>
                    <li>
                      • Delivery Target fehlt/ungültig (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">channel</code>/<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">to</code>) 
                      → Run kann intern erfolgreich sein aber Outbound überspringen
                    </li>
                    <li>
                      • Channel Auth-Fehler (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">unauthorized</code>, <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">missing_scope</code>, <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">Forbidden</code>) 
                      → Delivery blockiert durch Channel-Credentials/Berechtigungen
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Heartbeat suppressed or skipped */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Heartbeat unterdrückt oder übersprungen
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Diagnose-Commands
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                    <div>activi system heartbeat last</div>
                    <div>activi logs --follow</div>
                    <div>activi config get agents.defaults.heartbeat</div>
                    <div>activi channels status --probe</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Gute Ausgabe sieht so aus:
                  </h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Heartbeat enabled mit non-zero Intervall</li>
                    <li>• Letzter Heartbeat-Result ist <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">ran</code> (oder Skip-Grund ist verstanden)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    Häufige Signaturen:
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">heartbeat skipped</code> mit <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">reason=quiet-hours</code> 
                      → Außerhalb <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activeHours</code>
                    </li>
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">requests-in-flight</code> 
                      → Main Lane busy; Heartbeat verzögert
                    </li>
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">empty-heartbeat-file</code> 
                      → Intervall-Heartbeat übersprungen weil <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">HEARTBEAT.md</code> keinen aktionsfähigen Inhalt hat und kein getaggtes Cron-Event gequeued ist
                    </li>
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">alerts-disabled</code> 
                      → Visibility-Settings unterdrücken Outbound-Heartbeat-Nachrichten
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Timezone and activeHours gotchas */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Timezone & activeHours Gotchas
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Diagnose-Commands
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                    <div>activi config get agents.defaults.heartbeat.activeHours</div>
                    <div>activi config get agents.defaults.heartbeat.activeHours.timezone</div>
                    <div>activi config get agents.defaults.userTimezone || echo "agents.defaults.userTimezone not set"</div>
                    <div>activi cron list</div>
                    <div>activi logs --follow</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Quick Rules:
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                      • <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">Config path not found: agents.defaults.userTimezone</code> 
                      bedeutet der Key ist ungesetzt; Heartbeat fällt zurück auf Host-Timezone (oder <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activeHours.timezone</code> wenn gesetzt)
                    </li>
                    <li>
                      • Cron ohne <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">--tz</code> verwendet Gateway Host-Timezone
                    </li>
                    <li>
                      • Heartbeat <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activeHours</code> verwendet konfigurierte Timezone-Resolution (<code>user</code>, <code>local</code>, oder explizite IANA tz)
                    </li>
                    <li>
                      • ISO Timestamps ohne Timezone werden als UTC für Cron <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">at</code> Schedules behandelt
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600" />
                    Häufige Signaturen:
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>
                      • Jobs laufen zur falschen Wall-Clock-Zeit nach Host-Timezone-Änderungen
                    </li>
                    <li>
                      • Heartbeat immer übersprungen während deiner Tageszeit weil <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activeHours.timezone</code> falsch ist
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Related Links */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Verwandte Dokumentation
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <a href="/admin/cron-jobs" className="text-blue-600 hover:underline">Cron Jobs</a></li>
                <li>• <a href="#" className="text-blue-600 hover:underline">Gateway Heartbeat</a></li>
                <li>• <a href="#" className="text-blue-600 hover:underline">Cron vs Heartbeat</a></li>
                <li>• <a href="#" className="text-blue-600 hover:underline">Timezone Konzepte</a></li>
              </ul>
            </section>

            {/* Rebranding Info */}
            <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                ⚠️ Rebranding-Hinweis
              </h2>
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                Diese Dokumentation wurde von der originalen OpenClaw Automation Troubleshooting-Dokumentation rebrandet. 
                Alle Referenzen wurden angepasst:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800 dark:text-yellow-300 mt-2">
                <li><strong>OpenClaw</strong> → <strong>Activi</strong></li>
                <li><strong>openclaw</strong> → <strong>activi</strong></li>
                <li><strong>~/.openclaw/</strong> → <strong>~/.activi/</strong></li>
              </ul>
              <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-3">
                Original-Dokumentation: <a href="https://docs.openclaw.ai/automation/troubleshooting" className="underline">docs.openclaw.ai/automation/troubleshooting</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
