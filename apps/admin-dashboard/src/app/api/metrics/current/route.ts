import { NextResponse } from 'next/server'
import { getSystemMetrics } from '@/services/monitoring/systemMetrics'
import { checkServiceHealth } from '@/services/monitoring/serviceHealth'
import { MetricsResponse } from '@/services/monitoring/types'

// Mock Application Metrics (später durch echte Tracking-Implementierung ersetzen)
function getApplicationMetrics() {
  return {
    activeUsers: Math.floor(Math.random() * 1000) + 100,
    requestsPerMinute: Math.floor(Math.random() * 5000) + 1000,
    errorRate: Math.random() * 2,
  }
}

export async function GET() {
  try {
    const [systemMetrics, services] = await Promise.all([
      getSystemMetrics(),
      checkServiceHealth(),
    ])

    const applicationMetrics = getApplicationMetrics()

    const response: MetricsResponse = {
      system: {
        cpu: systemMetrics.cpu.usage,
        memory: systemMetrics.memory.usage,
        disk: systemMetrics.disk.usage,
        network: systemMetrics.network.bytesReceived > 0 ? 50 : 0, // Placeholder
        uptime: systemMetrics.uptime,
      },
      application: applicationMetrics,
      services: services,
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching metrics:', error)
    return NextResponse.json(
      { error: 'Fehler beim Laden der Metriken' },
      { status: 500 }
    )
  }
}
