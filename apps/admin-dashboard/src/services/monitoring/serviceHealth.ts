import { ServiceHealth } from './types'
import { getRedisClient } from '@/lib/redis'
import { prisma } from '@/lib/prisma'

export async function checkServiceHealth(): Promise<ServiceHealth[]> {
  const [api, database, cache] = await Promise.all([
    checkApiHealth(),
    checkDatabaseHealth(),
    checkCacheHealth(),
  ])

  return [api, database, cache]
}

async function checkApiHealth(): Promise<ServiceHealth> {
  const start = Date.now()
  try {
    // Health-Check für die eigene API
    const response = await fetch('http://localhost:3000/api/health', {
      signal: AbortSignal.timeout(5000),
    }).catch(() => null)
    
    const responseTime = Date.now() - start
    return {
      name: 'api',
      status: response?.ok ? 'online' : 'degraded',
      responseTime,
      lastCheck: new Date(),
      error: response?.ok ? undefined : 'Health check failed',
    }
  } catch (error: any) {
    return {
      name: 'api',
      status: 'offline',
      responseTime: Date.now() - start,
      lastCheck: new Date(),
      error: error.message || 'Unknown error',
    }
  }
}

async function checkDatabaseHealth(): Promise<ServiceHealth> {
  const start = Date.now()
  try {
    await prisma.$queryRaw`SELECT 1`
    return {
      name: 'database',
      status: 'online',
      responseTime: Date.now() - start,
      lastCheck: new Date(),
    }
  } catch (error: any) {
    return {
      name: 'database',
      status: 'offline',
      responseTime: Date.now() - start,
      lastCheck: new Date(),
      error: error.message || 'Database connection failed',
    }
  }
}

async function checkCacheHealth(): Promise<ServiceHealth> {
  const start = Date.now()
  try {
    const redis = getRedisClient()
    if (!redis) {
      return {
        name: 'cache',
        status: 'offline',
        responseTime: Date.now() - start,
        lastCheck: new Date(),
        error: 'Redis not available',
      }
    }
    await redis.ping()
    return {
      name: 'cache',
      status: 'online',
      responseTime: Date.now() - start,
      lastCheck: new Date(),
    }
  } catch (error: any) {
    return {
      name: 'cache',
      status: 'offline',
      responseTime: Date.now() - start,
      lastCheck: new Date(),
      error: error.message || 'Redis connection failed',
    }
  }
}
