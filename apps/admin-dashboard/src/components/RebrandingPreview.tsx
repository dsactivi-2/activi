'use client'

import { useState } from 'react'
import { Eye, CheckCircle, XCircle, Loader, Shield, AlertTriangle } from 'lucide-react'

interface RebrandingPreviewProps {
  skillId: string
  source: string
  onApprove?: (approved: boolean) => void
}

export function RebrandingPreview({ skillId, source, onApprove }: RebrandingPreviewProps) {
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<{
    original: string
    rebranded: string
    changes: Array<{ rule: string; matches: number }>
    securityScan?: {
      safe: boolean
      blocked: boolean
      riskScore: number
      issues: Array<{ level: string; type: string; description: string; line?: number; code?: string }>
      report: string
    }
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function loadPreview() {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/skills/preview-rebranding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skillId, source }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Fehler beim Laden des Previews')
      }

      setPreview(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleApprove() {
    if (onApprove) {
      onApprove(true)
    }
  }

  function handleReject() {
    if (onApprove) {
      onApprove(false)
    }
  }

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Rebranding Preview
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Skill: {skillId} | Quelle: {source}
          </p>
        </div>
        <button
          onClick={loadPreview}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
        >
          {loading ? (
            <Loader className="w-4 h-4 animate-spin" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
          Preview laden
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-800 dark:text-red-300">{error}</p>
        </div>
      )}

      {preview && (
        <>
          {/* Security-Scan Ergebnis */}
          {preview.securityScan && (
            <div className={`mb-4 p-3 border rounded-lg ${
              preview.securityScan.blocked
                ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                : preview.securityScan.safe
                ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <Shield className={`w-5 h-5 ${
                  preview.securityScan.blocked
                    ? 'text-red-600 dark:text-red-400'
                    : preview.securityScan.safe
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-yellow-600 dark:text-yellow-400'
                }`} />
                <h4 className={`font-medium ${
                  preview.securityScan.blocked
                    ? 'text-red-900 dark:text-red-300'
                    : preview.securityScan.safe
                    ? 'text-green-900 dark:text-green-300'
                    : 'text-yellow-900 dark:text-yellow-300'
                }`}>
                  Security Scan: {
                    preview.securityScan.blocked
                      ? '🚫 BLOCKIERT'
                      : preview.securityScan.safe
                      ? '✅ Sicher'
                      : '⚠️ Warnung'
                  }
                </h4>
              </div>
              
              {preview.securityScan.blocked ? (
                <div className="mt-2">
                  <p className="text-sm text-red-800 dark:text-red-300 font-semibold mb-2">
                    Skill wurde blockiert! Installation nicht möglich.
                  </p>
                  <pre className="text-xs bg-red-100 dark:bg-red-900/30 p-2 rounded overflow-auto max-h-48">
                    {preview.securityScan.report}
                  </pre>
                </div>
              ) : preview.securityScan.issues.length > 0 ? (
                <div className="mt-2">
                  <p className="text-sm text-yellow-800 dark:text-yellow-300 mb-2">
                    Risiko-Score: {preview.securityScan.riskScore}/100
                  </p>
                  <ul className="space-y-1 text-sm">
                    {preview.securityScan.issues.map((issue, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5" />
                        <span className="text-yellow-800 dark:text-yellow-300">
                          [{issue.level.toUpperCase()}] {issue.description}
                          {issue.line && ` (Zeile ${issue.line})`}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-green-800 dark:text-green-300">
                  Keine Sicherheitsprobleme gefunden
                </p>
              )}
            </div>
          )}

          {/* Änderungen-Übersicht */}
          <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
              Gefundene Änderungen:
            </h4>
            <ul className="space-y-1">
              {preview.changes.length === 0 ? (
                <li className="text-sm text-gray-600 dark:text-gray-400">
                  Keine Änderungen gefunden
                </li>
              ) : (
                preview.changes.map((change, idx) => (
                  <li key={idx} className="text-sm text-blue-800 dark:text-blue-300">
                    • {change.rule} ({change.matches}x)
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Original vs Rebranded */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Original:
              </h4>
              <pre className="p-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-xs overflow-auto max-h-64">
                {preview.original}
              </pre>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                Rebranded:
              </h4>
              <pre className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-xs overflow-auto max-h-64">
                {preview.rebranded}
              </pre>
            </div>
          </div>

          {/* Genehmigung */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleApprove}
              disabled={preview.securityScan?.blocked === true}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              Genehmigen & Veröffentlichen
            </button>
            <button
              onClick={handleReject}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Ablehnen
            </button>
          </div>
          
          {preview.securityScan?.blocked && (
            <p className="text-sm text-red-600 dark:text-red-400 mt-2">
              ⚠️ Skill wurde blockiert - Installation nicht möglich!
            </p>
          )}
        </>
      )}
    </div>
  )
}
