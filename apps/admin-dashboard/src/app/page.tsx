'use client'

import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'

const CHAT_URL = 'http://127.0.0.1:6969/chat?session=main'

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div data-testid="admin-dashboard" className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <Header data-testid="dashboard-header" />
        <main data-testid="dashboard-main" className="flex-1 flex flex-col min-h-0">
          <iframe
            src={CHAT_URL}
            title="Chat"
            className="w-full flex-1 min-h-[calc(100vh-4rem)] border-0"
          />
        </main>
      </div>
    </ProtectedRoute>
  )
}
