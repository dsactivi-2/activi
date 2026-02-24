'use client'

import { useEffect } from 'react'
import { usePrivateMode } from '@/hooks/usePrivateMode'

/**
 * Im Privatmodus (aaip.activi.io):
 * - sessionStorage wird beim Schließen des Tabs geleert (beforeunload/pagehide)
 * - Kein Persist in localStorage für App-Daten
 */
export function PrivateModeGuard({ children }: { children: React.ReactNode }) {
  const isPrivate = usePrivateMode()

  useEffect(() => {
    if (!isPrivate || typeof window === 'undefined') return

    const clearSession = () => {
      try {
        sessionStorage.clear()
      } catch {
        // ignore
      }
    }

    window.addEventListener('beforeunload', clearSession)
    window.addEventListener('pagehide', clearSession)
    return () => {
      window.removeEventListener('beforeunload', clearSession)
      window.removeEventListener('pagehide', clearSession)
    }
  }, [isPrivate])

  return <>{children}</>
}
