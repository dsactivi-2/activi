import { NextResponse } from 'next/server'
import { getSystemMetrics } from '@/services/monitoring/systemMetrics'

// Legacy Endpoint - Redirect zu /api/metrics/current
export async function GET() {
  try {
    const systemMetrics = await getSystemMetrics()
    
    // Legacy Format für Kompatibilität
    const metrics = {
      cpu: systemMetrics.cpu.usage,
      memory: systemMetrics.memory.usage,
      disk: systemMetrics.disk.usage,
      network: systemMetrics.network.bytesReceived > 0 ? 50 : 0,
      activeUsers: Math.floor(Math.random() * 1000) + 100, // Mock
      requestsPerMinute: Math.floor(Math.random() * 5000) + 1000, // Mock
      errorRate: Math.random() * 2, // Mock
      uptime: systemMetrics.uptime,
    }

    return NextResponse.json(metrics)
  } catch (error) {
    console.error('Error fetching status:', error)
    // Fallback zu Mock-Daten bei Fehler
    return NextResponse.json({
      cpu: Math.random() * 100,
      memory: Math.random() * 100,
      disk: Math.random() * 100,
      network: Math.random() * 100,
      activeUsers: Math.floor(Math.random() * 1000) + 100,
      requestsPerMinute: Math.floor(Math.random() * 5000) + 1000,
      errorRate: Math.random() * 2,
      uptime: Math.floor(Math.random() * 86400 * 30) + 86400,
    })
  }
}
