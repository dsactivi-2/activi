'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (res.ok) {
        router.push('/')
        router.refresh()
      } else {
        setError(data.error || 'Login fehlgeschlagen')
      }
    } catch (err) {
      setError('Netzwerkfehler. Bitte versuchen Sie es erneut.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div data-testid="login_container" className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="max-w-md w-full space-y-8 p-8 bg-[#141414] rounded-lg border border-[#2a2a2a]">
        <div>
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-[#f97316] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
          </div>
          <h2 data-testid="login_title" className="text-xl font-bold text-center text-[#e4e4e7]">
            Activi Admin
          </h2>
          <p className="mt-2 text-center text-sm text-[#71717a]">
            Melden Sie sich an, um fortzufahren
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#71717a] mb-1">
              Email
            </label>
            <input
              data-testid="login_emailInput"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2.5 border border-[#2a2a2a] rounded-lg bg-[#0a0a0a] text-[#e4e4e7] placeholder:text-[#52525b] focus:outline-none focus:border-[#f97316] transition-colors"
              placeholder="admin@activi.local"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#71717a] mb-1">
              Passwort
            </label>
            <input
              data-testid="login_passwordInput"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2.5 border border-[#2a2a2a] rounded-lg bg-[#0a0a0a] text-[#e4e4e7] placeholder:text-[#52525b] focus:outline-none focus:border-[#f97316] transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div data-testid="login_errorMessage" className="p-3 text-sm text-[#ef4444] bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-lg">
              {error}
            </div>
          )}

          <button
            data-testid="login_submitButton"
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-[#f97316] text-white rounded-lg font-medium hover:bg-[#fb923c] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Lädt...' : 'Anmelden'}
          </button>
        </form>

        <div className="text-xs text-center text-[#52525b] space-y-0.5">
          <p>Test-Accounts:</p>
          <p>Admin: admin@activi.local / admin123</p>
          <p>Viewer: viewer@activi.local / viewer123</p>
        </div>
      </div>
    </div>
  )
}
