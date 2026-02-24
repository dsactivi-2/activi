'use client'

import { useMemo } from 'react'

const AAIP_HOST = 'aaip.activi.io'

/**
 * Erkennt Privatmodus (aaip.activi.io).
 * Im Privatmodus: nur sessionStorage, beim Schließen des Tabs wird alles gelöscht;
 * Downloads/URL-Extraktionen → download-ai/aaip
 */
export function usePrivateMode(): boolean {
  return useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.location.hostname === AAIP_HOST
  }, [])
}

export const PRIVATE_MODE_DOWNLOAD_PATH = 'download-ai/aaip'
