import { NextResponse } from 'next/server'
import { checkServiceHealth } from '@/services/monitoring/serviceHealth'

export async function GET() {
  try {
    const services = await checkServiceHealth()
    
    const allHealthy = services.every(s => s.status === 'online')
    const anyDegraded = services.some(s => s.status === 'degraded')
    
    const status = allHealthy ? 'healthy' : anyDegraded ? 'degraded' : 'unhealthy'

    return NextResponse.json({
      status,
      services,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Health check error:', error)
    return NextResponse.json(
      { status: 'unhealthy', error: 'Health check failed' },
      { status: 500 }
    )
  }
}
