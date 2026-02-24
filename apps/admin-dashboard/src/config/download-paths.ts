/**
 * Download-Pfade für Modus-spezifische Speicherung.
 * aaip (Privatmodus): Alle Downloads/URL-Extraktionen → download-ai/aaip
 */

import { DOWNLOAD_AI_AAIP, DOWNLOAD_AI_BASE } from './domains'

export const DOWNLOAD_AI_AAIP_PATH = DOWNLOAD_AI_AAIP
export const DOWNLOAD_AI_BASE_PATH = DOWNLOAD_AI_BASE

/** Header-Name für Request: Privatmodus aktiv (1 = aaip) */
export const HEADER_PRIVATE_MODE = 'x-activi-private-mode'
/** Header-Name: Ordner für Downloads/Extraktionen (z. B. "download-ai/aaip") */
export const HEADER_DOWNLOAD_PATH = 'x-activi-download-path'

/**
 * Ermittelt den Download-Ordner aus Request-Headern (Server).
 * Bei aaip: "download-ai/aaip", sonst "download-ai"
 */
export function getDownloadPathFromHeaders(headers: Headers): string {
  return headers.get(HEADER_DOWNLOAD_PATH) ?? DOWNLOAD_AI_BASE
}
