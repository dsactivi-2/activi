'use client'

import { Webhook, Shield, Code, AlertTriangle, CheckCircle, ArrowLeft } from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'
import { CodeBlock } from '@/components/CodeBlock'
import Link from 'next/link'

export default function WebhooksPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Webhook className="w-8 h-8 text-purple-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Webhooks
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Gateway HTTP Webhook Endpoint für externe Trigger
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  <strong>Hinweis:</strong> Diese Dokumentation ist eine rebrandete Version der OpenClaw Webhooks-Dokumentation. 
                  Alle OpenClaw-Referenzen wurden zu Activi umbenannt.
                </p>
              </div>
            </div>

            {/* Enable */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Aktivierung
              </h2>
              <CodeBlock 
                code={JSON.stringify({
                  hooks: {
                    enabled: true,
                    token: "shared-secret",
                    path: "/hooks",
                    allowedAgentIds: ["hooks", "main"]
                  }
                }, null, 2)}
                language="json"
              />
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.token</code> ist erforderlich wenn <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.enabled=true</code></p>
                <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.path</code> default ist <code>/hooks</code></p>
                <p>• Optional: <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">allowedAgentIds</code> beschränkt explizites <code>agentId</code> Routing auf diese Allowlist</p>
              </div>
            </section>

            {/* Auth */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Authentifizierung
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Jede Request muss den Hook-Token enthalten. Bevorzuge Headers:
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">Authorization: Bearer &lt;token&gt;</code> (empfohlen)</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">x-activi-token: &lt;token&gt;</code></li>
                <li>• Query-String Tokens werden abgelehnt (<code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">?token=...</code> gibt <code>400</code> zurück)</li>
              </ul>
            </section>

            {/* Endpoints */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Code className="w-5 h-5" />
                Endpoints
              </h2>
              
              {/* POST /hooks/wake */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  <code className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded">POST /hooks/wake</code>
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg mb-3">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Payload:</h4>
                  <CodeBlock 
                    code={JSON.stringify({
                      text: "System line",
                      mode: "now"
                    }, null, 2)}
                    language="json"
                  />
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">text</code> <strong>erforderlich</strong> (string): Beschreibung des Events (z.B. "New email received")</li>
                  <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">mode</code> optional (<code>now</code> | <code>next-heartbeat</code>): Ob sofortiger Heartbeat (default <code>now</code>) oder warten auf nächsten periodischen Check</li>
                </ul>
                <div className="mt-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    <strong>Effekt:</strong> Enqueued ein System-Event für die <strong>main</strong> Session. 
                    Wenn <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">mode=now</code>, triggert einen sofortigen Heartbeat.
                  </p>
                </div>
              </div>

              {/* POST /hooks/agent */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  <code className="bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded">POST /hooks/agent</code>
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg mb-3">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Payload:</h4>
                  <CodeBlock 
                    code={JSON.stringify({
                      message: "Run this",
                      name: "Email",
                      agentId: "hooks",
                      sessionKey: "hook:email:msg-123",
                      wakeMode: "now",
                      deliver: true,
                      channel: "last",
                      to: "+15551234567",
                      model: "openai/gpt-5.2-mini",
                      thinking: "low",
                      timeoutSeconds: 120
                    }, null, 2)}
                    language="json"
                  />
                </div>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">message</code> <strong>erforderlich</strong> (string): Prompt oder Nachricht für den Agenten</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">name</code> optional (string): Human-readable Name für den Hook (z.B. "GitHub")</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">agentId</code> optional (string): Route diesen Hook zu einem spezifischen Agenten</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">sessionKey</code> optional (string): Key zur Identifikation der Agent-Session</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">wakeMode</code> optional (<code>now</code> | <code>next-heartbeat</code>): Default <code>now</code></p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">deliver</code> optional (boolean): Wenn <code>true</code>, wird Response an Messaging-Channel gesendet. Default <code>true</code></p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">channel</code> optional (string): Messaging-Channel für Delivery</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">to</code> optional (string): Recipient-Identifier für den Channel</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">model</code> optional (string): Model-Override</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">thinking</code> optional (string): Thinking-Level-Override</p>
                  <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">timeoutSeconds</code> optional (number): Maximale Dauer für Agent-Run in Sekunden</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    <strong>Effekt:</strong> Führt einen <strong>isolated</strong> Agent-Turn aus (eigene Session-Key). 
                    Postet immer ein Summary in die <strong>main</strong> Session. 
                    Wenn <code className="bg-blue-100 dark:bg-blue-800 px-2 py-1 rounded">wakeMode=now</code>, triggert einen sofortigen Heartbeat.
                  </p>
                </div>
              </div>
            </section>

            {/* Session Key Policy */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Session Key Policy (Breaking Change)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">/hooks/agent</code> Payload <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">sessionKey</code> Overrides sind standardmäßig deaktiviert.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Empfohlene Config:
                  </h3>
                  <CodeBlock 
                    code={JSON.stringify({
                      hooks: {
                        enabled: true,
                        token: "${ACTIVI_HOOKS_TOKEN}",
                        defaultSessionKey: "hook:ingress",
                        allowRequestSessionKey: false,
                        allowedSessionKeyPrefixes: ["hook:"]
                      }
                    }, null, 2)}
                    language="json"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Kompatibilitäts-Config (Legacy-Verhalten):
                  </h3>
                  <CodeBlock 
                    code={JSON.stringify({
                      hooks: {
                        enabled: true,
                        token: "${ACTIVI_HOOKS_TOKEN}",
                        allowRequestSessionKey: true,
                        allowedSessionKeyPrefixes: ["hook:"]
                      }
                    }, null, 2)}
                    language="json"
                  />
                </div>
              </div>
            </section>

            {/* Mapped Hooks */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <code>POST /hooks/&lt;name&gt;</code> (Mapped)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Custom Hook-Namen werden via <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.mappings</code> aufgelöst. 
                Ein Mapping kann beliebige Payloads in <code>wake</code> oder <code>agent</code> Actions umwandeln, 
                mit optionalen Templates oder Code-Transforms.
              </p>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.presets: ["gmail"]</code> aktiviert das eingebaute Gmail-Mapping</p>
                <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.mappings</code> erlaubt Definition von <code>match</code>, <code>action</code>, und Templates in Config</p>
                <p>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.transformsDir</code> + <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">transform.module</code> lädt ein JS/TS Modul für Custom-Logik</p>
                <p>• Verwende <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">match.source</code> für generischen Ingest-Endpoint (Payload-driven Routing)</p>
              </div>
            </section>

            {/* Responses */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Responses
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">200</code> für <code>/hooks/wake</code></li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">202</code> für <code>/hooks/agent</code> (async run started)</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">401</code> bei Auth-Failure</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">429</code> nach wiederholten Auth-Failures vom selben Client (prüfe <code>Retry-After</code>)</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">400</code> bei invalidem Payload</li>
                <li>• <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">413</code> bei oversized Payloads</li>
              </ul>
            </section>

            {/* Examples */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Beispiele
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    POST /hooks/wake
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>curl -X POST http://127.0.0.1:18789/hooks/wake \</div>
                    <div className="ml-4">-H 'Authorization: Bearer SECRET' \</div>
                    <div className="ml-4">-H 'Content-Type: application/json' \</div>
                    <div className="ml-4">{'-d \'{"text":"New email received","mode":"now"}\''}</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    POST /hooks/agent
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>curl -X POST http://127.0.0.1:18789/hooks/agent \</div>
                    <div className="ml-4">-H 'x-activi-token: SECRET' \</div>
                    <div className="ml-4">-H 'Content-Type: application/json' \</div>
                    <div className="ml-4">{'-d \'{"message":"Summarize inbox","name":"Email","wakeMode":"next-heartbeat"}\''}</div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Mit Model-Override
                  </h3>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                    <div>curl -X POST http://127.0.0.1:18789/hooks/agent \</div>
                    <div className="ml-4">-H 'x-activi-token: SECRET' \</div>
                    <div className="ml-4">-H 'Content-Type: application/json' \</div>
                    <div className="ml-4">{'-d \'{"message":"Summarize inbox","name":"Email","model":"openai/gpt-5.2-mini"}\''}</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Security */}
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Sicherheit
              </h2>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• Halte Hook-Endpoints hinter Loopback, Tailnet, oder vertrauenswürdigem Reverse-Proxy</li>
                <li>• Verwende einen dedizierten Hook-Token; verwende keine Gateway Auth-Tokens wieder</li>
                <li>• Wiederholte Auth-Failures sind rate-limited pro Client-Adresse um Brute-Force-Versuche zu verlangsamen</li>
                <li>• Wenn du Multi-Agent-Routing verwendest, setze <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.allowedAgentIds</code> um explizite <code>agentId</code> Auswahl zu beschränken</li>
                <li>• Halte <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.allowRequestSessionKey=false</code> außer du benötigst Caller-selected Sessions</li>
                <li>• Wenn du Request <code>sessionKey</code> aktivierst, beschränke <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">hooks.allowedSessionKeyPrefixes</code> (z.B. <code>["hook:"]</code>)</li>
                <li>• Vermeide sensible Raw-Payloads in Webhook-Logs</li>
                <li>• Hook-Payloads werden als untrusted behandelt und standardmäßig mit Safety-Boundaries gewrappt</li>
              </ul>
            </section>

            {/* Rebranding Info */}
            <section className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                ⚠️ Rebranding-Hinweis
              </h2>
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                Diese Dokumentation wurde von der originalen OpenClaw Webhooks-Dokumentation rebrandet. 
                Alle Referenzen wurden angepasst:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800 dark:text-yellow-300 mt-2">
                <li><strong>OpenClaw</strong> → <strong>Activi</strong></li>
                <li><strong>openclaw</strong> → <strong>activi</strong></li>
                <li><strong>x-openclaw-token</strong> → <strong>x-activi-token</strong></li>
                <li><strong>OPENCLAW_HOOKS_TOKEN</strong> → <strong>ACTIVI_HOOKS_TOKEN</strong></li>
                <li><strong>~/.openclaw/</strong> → <strong>~/.activi/</strong></li>
              </ul>
              <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-3">
                Original-Dokumentation: <a href="https://docs.openclaw.ai/automation/webhook" className="underline">docs.openclaw.ai/automation/webhook</a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
