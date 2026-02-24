'use client'

import { useState } from 'react'
import { Clock, Calendar, Zap, Settings, AlertCircle, BookOpen } from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'

export default function CronJobsPage() {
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
                <Clock className="w-8 h-8 text-blue-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Cron Jobs
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Gateway Scheduler für Activi
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Hinweis:</strong> Diese Dokumentation ist eine rebrandete Version der OpenClaw Cron Jobs-Dokumentation. 
                  Alle OpenClaw-Referenzen wurden zu Activi umbenannt.
                </p>
              </div>
            </div>

            {/* TL;DR */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                TL;DR
              </h2>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Cron läuft <strong>im Gateway</strong> (nicht im Model)</li>
                <li>• Jobs werden unter <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">~/.activi/cron/</code> gespeichert</li>
                <li>• Zwei Ausführungsstile: <strong>Main Session</strong> oder <strong>Isolated</strong></li>
                <li>• Wakeups sind First-Class: Job kann "wake now" vs "next heartbeat" anfordern</li>
                <li>• Webhook-Posting pro Job via <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">delivery.mode = "webhook"</code></li>
              </ul>
            </section>

            {/* Quick Start */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Quick Start
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    One-Shot Reminder erstellen
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>activi cron add \</div>
                    <div className="ml-4">--name "Reminder" \</div>
                    <div className="ml-4">--at "2026-02-01T16:00:00Z" \</div>
                    <div className="ml-4">--session main \</div>
                    <div className="ml-4">--system-event "Reminder: check the cron docs draft" \</div>
                    <div className="ml-4">--wake now \</div>
                    <div className="ml-4">--delete-after-run</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Recurring Isolated Job mit Delivery
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>activi cron add \</div>
                    <div className="ml-4">--name "Morning brief" \</div>
                    <div className="ml-4">--cron "0 7 * * *" \</div>
                    <div className="ml-4">--tz "America/Los_Angeles" \</div>
                    <div className="ml-4">--session isolated \</div>
                    <div className="ml-4">--message "Summarize overnight updates." \</div>
                    <div className="ml-4">--announce \</div>
                    <div className="ml-4">--channel slack \</div>
                    <div className="ml-4">--to "channel:C1234567890"</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Konzepte */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Konzepte
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Jobs
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Ein Cron-Job ist ein gespeicherter Eintrag mit:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
                    <li>einem <strong>Schedule</strong> (wann es laufen soll)</li>
                    <li>einem <strong>Payload</strong> (was es tun soll)</li>
                    <li>optionalem <strong>Delivery Mode</strong> (announce, webhook, oder none)</li>
                    <li>optionalem <strong>Agent Binding</strong> (agentId)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Schedules
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    Cron unterstützt drei Schedule-Arten:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
                    <li><code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">at</code>: One-Shot Timestamp (ISO 8601)</li>
                    <li><code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">every</code>: Fester Intervall (ms)</li>
                    <li><code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron</code>: 5-Feld Cron-Expression mit optionaler IANA Timezone</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Main vs Isolated Execution
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-1">Main Session Jobs</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Enqueue ein System-Event und wachen optional den Heartbeat-Runner auf. 
                        Verwenden <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">payload.kind = "systemEvent"</code>.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-1">Isolated Jobs</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Führen einen dedizierten Agent-Turn in Session <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron:&lt;jobId&gt;</code> aus.
                        Jeder Run startet eine <strong>frische Session-ID</strong> (keine vorherige Conversation).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Beginner-friendly overview */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Beginner-friendly Overview
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Denke an einen Cron-Job als: <strong>wann</strong> ausführen + <strong>was</strong> tun.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">1. Wähle einen Schedule</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
                    <li>One-Shot Reminder → <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">schedule.kind = "at"</code> (CLI: <code>--at</code>)</li>
                    <li>Wiederholender Job → <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">schedule.kind = "every"</code> oder <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">schedule.kind = "cron"</code></li>
                    <li>Wenn dein ISO-Timestamp keine Timezone hat, wird es als <strong>UTC</strong> behandelt</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">2. Wähle wo es läuft</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
                    <li><code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">sessionTarget: "main"</code> → läuft beim nächsten Heartbeat mit Main-Context</li>
                    <li><code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">sessionTarget: "isolated"</code> → läuft einen dedizierten Agent-Turn in <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron:&lt;jobId&gt;</code></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">3. Wähle den Payload</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
                    <li>Main Session → <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">payload.kind = "systemEvent"</code></li>
                    <li>Isolated Session → <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">payload.kind = "agentTurn"</code></li>
                  </ul>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    <strong>Optional:</strong> One-Shot Jobs (<code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">schedule.kind = "at"</code>) 
                    werden nach Erfolg standardmäßig gelöscht. Setze <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">deleteAfterRun: false</code> 
                    um sie zu behalten (sie werden nach Erfolg deaktiviert).
                  </p>
                </div>
              </div>
            </section>

            {/* Payload Shapes */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Payload Shapes (was läuft)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Zwei Payload-Arten werden unterstützt:
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">systemEvent</code>: Main-Session nur, geroutet durch Heartbeat-Prompt</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">agentTurn</code>: Isolated-Session nur, führt einen dedizierten Agent-Turn aus</li>
              </ul>
              <div className="mt-4 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Gemeinsame agentTurn Felder:</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">message</code>: Erforderlicher Text-Prompt</li>
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">model</code> / <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">thinking</code>: Optionale Overrides</li>
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">timeoutSeconds</code>: Optionaler Timeout-Override</li>
                </ul>
              </div>
            </section>

            {/* Model and Thinking Overrides */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Model & Thinking Overrides
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Isolated Jobs (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">agentTurn</code>) können Model und Thinking-Level überschreiben:
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">model</code>: Provider/Model-String (z.B. <code>anthropic/claude-sonnet-4-20250514</code>) oder Alias (z.B. <code>opus</code>)</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">thinking</code>: Thinking-Level (<code>off</code>, <code>minimal</code>, <code>low</code>, <code>medium</code>, <code>high</code>, <code>xhigh</code>; GPT-5.2 + Codex Models nur)</li>
              </ul>
              <div className="mt-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                <p className="text-sm text-yellow-800 dark:text-yellow-300">
                  <strong>Hinweis:</strong> Du kannst <code className="bg-yellow-100 dark:bg-yellow-800 px-2 py-1 rounded">model</code> auch auf Main-Session Jobs setzen, 
                  aber das ändert das geteilte Main-Session Model. Wir empfehlen Model-Overrides nur für Isolated Jobs, 
                  um unerwartete Context-Verschiebungen zu vermeiden.
                </p>
              </div>
            </section>

            {/* Delivery */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Delivery (Channel + Target)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Isolated Jobs können Output an einen Channel liefern via <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">delivery</code> Config:
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">delivery.mode</code>: <code>announce</code> (Channel-Delivery), <code>webhook</code> (HTTP POST), oder <code>none</code></li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">delivery.channel</code>: <code>whatsapp</code> / <code>telegram</code> / <code>discord</code> / <code>slack</code> / <code>signal</code> / <code>imessage</code> / <code>last</code></li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">delivery.to</code>: Channel-spezifisches Recipient-Target</li>
              </ul>
              <div className="mt-4 bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Telegram Delivery Targets (Topics / Forum Threads):</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Telegram unterstützt Forum-Topics via <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">message_thread_id</code>. 
                  Für Cron-Delivery kannst du das Topic/Thread im <code>to</code> Feld kodieren:
                </p>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">-1001234567890</code> (nur Chat-ID)</li>
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">-1001234567890:topic:123</code> (bevorzugt: expliziter Topic-Marker)</li>
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">-1001234567890:123</code> (Shorthand: numerisches Suffix)</li>
                </ul>
              </div>
            </section>

            {/* JSON Schema */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                JSON Schema für Tool Calls
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    cron.add - One-Shot Main Session Job
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                    <pre>{JSON.stringify({
                      name: "Reminder",
                      schedule: { kind: "at", at: "2026-02-01T16:00:00Z" },
                      sessionTarget: "main",
                      wakeMode: "now",
                      payload: { kind: "systemEvent", text: "Reminder text" },
                      deleteAfterRun: true
                    }, null, 2)}</pre>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    cron.add - Recurring Isolated Job mit Delivery
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                    <pre>{JSON.stringify({
                      name: "Morning brief",
                      schedule: { kind: "cron", expr: "0 7 * * *", tz: "America/Los_Angeles" },
                      sessionTarget: "isolated",
                      wakeMode: "next-heartbeat",
                      payload: {
                        kind: "agentTurn",
                        message: "Summarize overnight updates."
                      },
                      delivery: {
                        mode: "announce",
                        channel: "slack",
                        to: "channel:C1234567890",
                        bestEffort: true
                      }
                    }, null, 2)}</pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Storage */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Storage & History
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <strong>Job Store:</strong> <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">~/.activi/cron/jobs.json</code> (Gateway-managed JSON)</li>
                <li>• <strong>Run History:</strong> <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">~/.activi/cron/runs/&lt;jobId&gt;.jsonl</code> (JSONL, auto-pruned)</li>
                <li>• <strong>Isolated Cron Run Sessions:</strong> Werden geprüft von <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.sessionRetention</code> (default: 24h)</li>
              </ul>
            </section>

            {/* Configuration */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Konfiguration
              </h2>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                <pre>{JSON.stringify({
                  cron: {
                    enabled: true,
                    store: "~/.activi/cron/jobs.json",
                    maxConcurrentRuns: 1,
                    webhookToken: "replace-with-dedicated-webhook-token",
                    sessionRetention: "24h",
                    runLog: {
                      maxBytes: "2mb",
                      keepLines: 2000
                    }
                  }
                }, null, 2)}</pre>
              </div>
            </section>

            {/* CLI Examples */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                CLI Beispiele
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    One-Shot Reminder (UTC ISO, auto-delete)
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>activi cron add \</div>
                    <div className="ml-4">--name "Send reminder" \</div>
                    <div className="ml-4">--at "2026-01-12T18:00:00Z" \</div>
                    <div className="ml-4">--session main \</div>
                    <div className="ml-4">--system-event "Reminder: submit expense report." \</div>
                    <div className="ml-4">--wake now \</div>
                    <div className="ml-4">--delete-after-run</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Recurring Isolated Job (announce to WhatsApp)
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>activi cron add \</div>
                    <div className="ml-4">--name "Morning status" \</div>
                    <div className="ml-4">--cron "0 7 * * *" \</div>
                    <div className="ml-4">--tz "America/Los_Angeles" \</div>
                    <div className="ml-4">--session isolated \</div>
                    <div className="ml-4">--message "Summarize inbox + calendar for today." \</div>
                    <div className="ml-4">--announce \</div>
                    <div className="ml-4">--channel whatsapp \</div>
                    <div className="ml-4">--to "+15551234567"</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Isolated Job mit Model & Thinking Override
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>activi cron add \</div>
                    <div className="ml-4">--name "Deep analysis" \</div>
                    <div className="ml-4">--cron "0 6 * * 1" \</div>
                    <div className="ml-4">--tz "America/Los_Angeles" \</div>
                    <div className="ml-4">--session isolated \</div>
                    <div className="ml-4">--message "Weekly deep analysis of project progress." \</div>
                    <div className="ml-4">--model "opus" \</div>
                    <div className="ml-4">--thinking high \</div>
                    <div className="ml-4">--announce \</div>
                    <div className="ml-4">--channel whatsapp \</div>
                    <div className="ml-4">--to "+15551234567"</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Maintenance */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Maintenance
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Cron hat zwei eingebaute Maintenance-Pfade: Isolated Run-Session Retention und Run-Log Pruning.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Defaults:</h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.sessionRetention</code>: <code>24h</code> (setze <code>false</code> um Run-Session Pruning zu deaktivieren)</li>
                    <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.runLog.maxBytes</code>: <code>2_000_000</code> bytes</li>
                    <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.runLog.keepLines</code>: <code>2000</code></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Wie es funktioniert:</h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Isolated Runs erstellen Session-Einträge (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">...:cron:&lt;jobId&gt;:run:&lt;uuid&gt;</code>) und Transcript-Dateien</li>
                    <li>• Der Reaper entfernt abgelaufene Run-Session-Einträge älter als <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.sessionRetention</code></li>
                    <li>• Nach jedem Run-Append wird <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron/runs/&lt;jobId&gt;.jsonl</code> auf Größe geprüft</li>
                    <li>• Wenn Dateigröße <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">runLog.maxBytes</code> überschreitet, wird sie auf die neuesten <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">runLog.keepLines</code> Zeilen gekürzt</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Gateway API */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Gateway API Surface
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.list</code>, <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.status</code>, <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.add</code>, <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.update</code>, <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.remove</code></li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.run</code> (force oder due), <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.runs</code></li>
              </ul>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Für sofortige System-Events ohne Job, verwende <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activi system event</code>.
              </p>
            </section>

            {/* Troubleshooting */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Troubleshooting
              </h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    "Nothing runs"
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400 ml-4">
                    <li>Prüfe ob Cron enabled ist: <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">cron.enabled</code> und <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">ACTIVI_SKIP_CRON</code></li>
                    <li>Prüfe ob Gateway kontinuierlich läuft (Cron läuft im Gateway-Prozess)</li>
                    <li>Für <code>cron</code> Schedules: Bestätige Timezone vs Host-Timezone</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Recurring Job verzögert sich nach Fehlern
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Activi wendet exponentielles Retry-Backoff für Recurring Jobs nach aufeinanderfolgenden Fehlern an: 
                    30s, 1m, 5m, 15m, dann 60m zwischen Retries. Backoff wird automatisch nach dem nächsten erfolgreichen Run zurückgesetzt.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    Telegram liefert an falschen Ort
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Für Forum-Topics verwende <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">-100…:topic:&lt;id&gt;</code> 
                    damit es explizit und eindeutig ist.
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
                Diese Dokumentation wurde von der originalen OpenClaw Cron Jobs-Dokumentation rebrandet. 
                Alle Referenzen wurden angepasst:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800 dark:text-yellow-300 mt-2">
                <li><strong>OpenClaw</strong> → <strong>Activi</strong></li>
                <li><strong>openclaw</strong> → <strong>activi</strong></li>
                <li><strong>~/.openclaw/</strong> → <strong>~/.activi/</strong></li>
                <li><strong>OPENCLAW_SKIP_CRON</strong> → <strong>ACTIVI_SKIP_CRON</strong></li>
              </ul>
              <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-3">
                Original-Dokumentation: <a href="https://docs.openclaw.ai/automation/cron-jobs" className="underline">docs.openclaw.ai/automation/cron-jobs</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
