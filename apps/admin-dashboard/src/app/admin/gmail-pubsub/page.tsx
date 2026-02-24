'use client'

import { useState } from 'react'
import { Mail, Cloud, Settings, AlertCircle, CheckCircle, Terminal } from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'

export default function GmailPubSubPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-8 h-8 text-red-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Gmail Pub/Sub
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Gmail Watch → Pub/Sub Push → Activi Webhook
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Hinweis:</strong> Diese Dokumentation ist eine rebrandete Version der OpenClaw Gmail Pub/Sub-Dokumentation. 
                  Alle OpenClaw-Referenzen wurden zu Activi umbenannt.
                </p>
              </div>
            </div>

            {/* Goal */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Ziel
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Gmail Watch → Pub/Sub Push → <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">gog gmail watch serve</code> → Activi Webhook
              </p>
            </section>

            {/* Prereqs */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Voraussetzungen
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">gcloud</code> installiert und eingeloggt</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">gog</code> (gogcli) installiert und autorisiert für Gmail-Account</li>
                <li>• Activi Hooks enabled (siehe <a href="/admin/webhooks" className="text-blue-600 hover:underline">Webhooks</a>)</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">tailscale</code> eingeloggt (unterstütztes Setup verwendet Tailscale Funnel für öffentlichen HTTPS-Endpoint)</li>
              </ul>
            </section>

            {/* Config */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Konfiguration
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Beispiel Hook-Config (Gmail Preset aktivieren):
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                    <pre>{JSON.stringify({
                      hooks: {
                        enabled: true,
                        token: "ACTIVI_HOOK_TOKEN",
                        path: "/hooks",
                        presets: ["gmail"]
                      }
                    }, null, 2)}</pre>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Mit Delivery zu Chat-Surface:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                    <pre>{JSON.stringify({
                      hooks: {
                        enabled: true,
                        token: "ACTIVI_HOOK_TOKEN",
                        presets: ["gmail"],
                        mappings: [{
                          match: { path: "gmail" },
                          action: "agent",
                          wakeMode: "now",
                          name: "Gmail",
                          sessionKey: "hook:gmail:{{messages[0].id}}",
                          messageTemplate: "New email from {{messages[0].from}}\nSubject: {{messages[0].subject}}\n{{messages[0].snippet}}\n{{messages[0].body}}",
                          model: "openai/gpt-5.2-mini",
                          deliver: true,
                          channel: "last"
                        }]
                      }
                    }, null, 2)}</pre>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Gmail-spezifische Model & Thinking Defaults:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                    <pre>{JSON.stringify({
                      hooks: {
                        gmail: {
                          model: "openrouter/meta-llama/llama-3.3-70b-instruct:free",
                          thinking: "off"
                        }
                      }
                    }, null, 2)}</pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Wizard */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5" />
                Wizard (Empfohlen)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Verwende den Activi Helper um alles zusammen zu verbinden (installiert Dependencies auf macOS via brew):
              </p>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                <div>activi webhooks gmail setup \</div>
                <div className="ml-4">--account activi@gmail.com</div>
              </div>
              <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p><strong>Defaults:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Verwendet Tailscale Funnel für öffentlichen Push-Endpoint</li>
                  <li>Schreibt <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.gmail</code> Config für <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">activi webhooks gmail run</code></li>
                  <li>Aktiviert Gmail Hook Preset (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.presets: ["gmail"]</code>)</li>
                </ul>
              </div>
            </section>

            {/* One-time Setup */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                One-Time Setup
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    1. GCP Project auswählen
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Das GCP Project <strong>das den OAuth Client besitzt</strong> verwendet von <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">gog</code>
                  </p>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>gcloud auth login</div>
                    <div>gcloud config set project &lt;project-id&gt;</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    2. APIs aktivieren
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>gcloud services enable gmail.googleapis.com pubsub.googleapis.com</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    3. Topic erstellen
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>gcloud pubsub topics create gog-gmail-watch</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    4. Gmail Push erlauben zu publishen
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>gcloud pubsub topics add-iam-policy-binding gog-gmail-watch \</div>
                    <div className="ml-4">--member=serviceAccount:gmail-api-push@system.gserviceaccount.com \</div>
                    <div className="ml-4">--role=roles/pubsub.publisher</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Start Watch */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Watch starten
              </h2>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                <div>gog gmail watch start \</div>
                <div className="ml-4">--account activi@gmail.com \</div>
                <div className="ml-4">--label INBOX \</div>
                <div className="ml-4">--topic projects/&lt;project-id&gt;/topics/gog-gmail-watch</div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Speichere die <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">history_id</code> aus der Ausgabe (für Debugging).
              </p>
            </section>

            {/* Run Push Handler */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Push Handler ausführen
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Lokales Beispiel (Shared Token Auth):
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>gog gmail watch serve \</div>
                    <div className="ml-4">--account activi@gmail.com \</div>
                    <div className="ml-4">--bind 127.0.0.1 \</div>
                    <div className="ml-4">--port 8788 \</div>
                    <div className="ml-4">--path /gmail-pubsub \</div>
                    <div className="ml-4">--token &lt;shared&gt; \</div>
                    <div className="ml-4">--hook-url http://127.0.0.1:18789/hooks/gmail \</div>
                    <div className="ml-4">--hook-token ACTIVI_HOOK_TOKEN \</div>
                    <div className="ml-4">--include-body \</div>
                    <div className="ml-4">--max-bytes 20000</div>
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    <strong>Empfohlen:</strong> <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">activi webhooks gmail run</code> 
                    wrappt den gleichen Flow und erneuert den Watch automatisch.
                  </p>
                </div>
              </div>
            </section>

            {/* Gateway Auto-Start */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Gateway Auto-Start (Empfohlen)
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• Wenn <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.enabled=true</code> und <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.gmail.account</code> gesetzt ist, startet Gateway <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">gog gmail watch serve</code> beim Boot und erneuert den Watch automatisch</li>
                <li>• Setze <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">ACTIVI_SKIP_GMAIL_WATCHER=1</code> um auszusteigen (nützlich wenn du den Daemon selbst ausführst)</li>
                <li>• Führe den manuellen Daemon nicht gleichzeitig aus, sonst bekommst du <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">listen tcp 127.0.0.1:8788: bind: address already in use</code></li>
              </ul>
            </section>

            {/* Manual Daemon */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Manueller Daemon
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Startet <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">gog gmail watch serve</code> + Auto-Renew:
              </p>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                activi webhooks gmail run
              </div>
            </section>

            {/* Test */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Test
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Nachricht an watched Inbox senden:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>gog gmail send \</div>
                    <div className="ml-4">--account activi@gmail.com \</div>
                    <div className="ml-4">--to activi@gmail.com \</div>
                    <div className="ml-4">--subject "watch test" \</div>
                    <div className="ml-4">--body "ping"</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Watch-Status und History prüfen:
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>gog gmail watch status --account activi@gmail.com</div>
                    <div>gog gmail history --account activi@gmail.com --since &lt;historyId&gt;</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Troubleshooting */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Troubleshooting
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">Invalid topicName</code>: Project-Mismatch (Topic nicht im OAuth Client Project)</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">User not authorized</code>: Fehlende <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">roles/pubsub.publisher</code> auf dem Topic</li>
                <li>• Leere Messages: Gmail Push liefert nur <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">historyId</code>; fetche via <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">gog gmail history</code></li>
              </ul>
            </section>

            {/* Cleanup */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Cleanup
              </h2>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm space-y-1">
                <div>gog gmail watch stop --account activi@gmail.com</div>
                <div>gcloud pubsub subscriptions delete gog-gmail-watch-push</div>
                <div>gcloud pubsub topics delete gog-gmail-watch</div>
              </div>
            </section>

            {/* Rebranding Info */}
            <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                ⚠️ Rebranding-Hinweis
              </h2>
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                Diese Dokumentation wurde von der originalen OpenClaw Gmail Pub/Sub-Dokumentation rebrandet. 
                Alle Referenzen wurden angepasst:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800 dark:text-yellow-300 mt-2">
                <li><strong>OpenClaw</strong> → <strong>Activi</strong></li>
                <li><strong>openclaw</strong> → <strong>activi</strong></li>
                <li><strong>OPENCLAW_HOOK_TOKEN</strong> → <strong>ACTIVI_HOOK_TOKEN</strong></li>
                <li><strong>OPENCLAW_SKIP_GMAIL_WATCHER</strong> → <strong>ACTIVI_SKIP_GMAIL_WATCHER</strong></li>
                <li><strong>~/.openclaw/</strong> → <strong>~/.activi/</strong></li>
              </ul>
              <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-3">
                Original-Dokumentation: <a href="https://docs.openclaw.ai/automation/gmail-pubsub" className="underline">docs.openclaw.ai/automation/gmail-pubsub</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
