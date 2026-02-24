import type { Metadata } from 'next'
import './globals.css'
import { validateSkillSourcesConfig } from '@/config/skill-sources'
import { PrivateModeGuard } from '@/components/PrivateModeGuard'

export const metadata: Metadata = {
  title: 'Activi Admin Dashboard',
  description: 'System-Status und Metriken',
}

// SICHERHEITS-CHECK beim Start
if (typeof window === 'undefined') {
  try {
    validateSkillSourcesConfig()
  } catch (error) {
    console.error('[SECURITY] Fehler bei Skill-Quellen-Validierung:', error)
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-[#0a0a0a] text-[#e4e4e7] antialiased">
        <PrivateModeGuard>{children}</PrivateModeGuard>
      </body>
    </html>
  )
}
