'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginAaiPage() {
  const [pin, setPin] = useState('')
  const [totpCode, setTotpCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/aai-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, totpCode: totpCode || undefined }),
      })

      const data = await res.json()

      if (res.ok) {
        router.push('/')
        router.refresh()
      } else {
        setError(data.error || 'Anmeldung fehlgeschlagen')
      }
    } catch {
      setError('Netzwerkfehler. Bitte erneut versuchen.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="max-w-md w-full space-y-8 p-8 bg-[#141414] rounded-lg border border-[#2a2a2a]">
        <div>
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-[#f97316] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
          </div>
          <h2 className="text-xl font-bold text-center text-[#e4e4e7]">
            Activi Interface (aai)
          </h2>
          <p className="mt-2 text-center text-sm text-[#71717a]">
            PIN + OATH-Code eingeben
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#71717a] mb-1">
              PIN
            </label>
            <input
              type="text"
              value={pin}
              onChange={(e) => setPin(e.target.value.toUpperCase())}
              required
              maxLength={20}
              autoComplete="off"
              className="w-full px-3 py-2.5 border border-[#2a2a2a] rounded-lg bg-[#0a0a0a] text-[#e4e4e7] placeholder:text-[#52525b] focus:outline-none focus:border-[#f97316] transition-colors"
              placeholder="PIN"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#71717a] mb-1">
              OATH-Code (6 Ziffern, optional wenn nicht konfiguriert)
            </label>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              autoComplete="one-time-code"
              className="w-full px-3 py-2.5 border border-[#2a2a2a] rounded-lg bg-[#0a0a0a] text-[#e4e4e7] placeholder:text-[#52525b] focus:outline-none focus:border-[#f97316] transition-colors"
              placeholder="000000"
            />
          </div>

          {error && (
            <div className="p-3 text-sm text-[#ef4444] bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-[#f97316] text-white rounded-lg font-medium hover:bg-[#fb923c] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Lädt...' : 'Anmelden'}
          </button>
        </form>
      </div>
    </div>
  )
}
