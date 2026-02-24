/**
 * Subdomain- und Modus-Konfiguration für activi.io
 *
 * - aai.activi.io: Activi Interface (PIN + OATH/TOTP)
 * - aaip.activi.io: Privatmodus (sessionStorage, kein Persist; Downloads → download-ai/aaip)
 */

export const SUBDOMAINS = {
  AAI: 'aai.activi.io',
  AAIP: 'aaip.activi.io',
} as const

/** PIN für aai.activi.io (Standard: DAL4710) */
export const AAI_PIN_DEFAULT = 'DAL4710'

/**
 * Download-Ordner für Privatmodus (aaip).
 * Alle Downloads/URL-Extraktionen landen unter download-ai/aaip
 */
export const DOWNLOAD_AI_BASE = 'download-ai'
export const DOWNLOAD_AI_AAIP = `${DOWNLOAD_AI_BASE}/aaip`

export function isAaiHost(host: string): boolean {
  return host === SUBDOMAINS.AAI || host === 'localhost' && process.env.NEXT_PUBLIC_AAI === '1'
}

export function isAaipHost(host: string): boolean {
  return host === SUBDOMAINS.AAIP || host === 'localhost' && process.env.NEXT_PUBLIC_AAIP === '1'
}

export function getPrivateModeDownloadPath(host: string): string {
  return isAaipHost(host) ? DOWNLOAD_AI_AAIP : DOWNLOAD_AI_BASE
}
