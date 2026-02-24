'use client'

import { useEffect, useState } from 'react'
import StatusOverview from '@/components/StatusOverview'
import MetricsGrid from '@/components/MetricsGrid'
import SystemStatus from '@/components/SystemStatus'
import ActivityLog from '@/components/ActivityLog'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'

interface SystemMetrics {
  cpu: number
  memory: number
  disk: number
  network: number
  activeUsers: number
  requestsPerMinute: number
  errorRate: number
  uptime: number
}

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpu: 0,
    memory: 0,
    disk: 0,
    network: 0,
    activeUsers: 0,
    requestsPerMinute: 0,
    errorRate: 0,
    uptime: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('/api/status')
        const data = await response.json()
        setMetrics(data)
      } catch (error) {
        console.error('Fehler beim Laden der Metriken:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMetrics()
    const interval = setInterval(fetchMetrics, 30000)

    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div data-testid="loading-state" className="flex items-center justify-center min-h-screen bg-[#0a0a0a]">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#2a2a2a] border-t-[#f97316] rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-sm text-[#52525b]">Lade Dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div data-testid="admin-dashboard" className="min-h-screen bg-[#0a0a0a]">
        <Header data-testid="dashboard-header" />

        <main data-testid="dashboard-main" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <StatusOverview metrics={metrics} />
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MetricsGrid metrics={metrics} />
            <SystemStatus metrics={metrics} />
          </div>
          <div className="mt-6">
            <ActivityLog />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
