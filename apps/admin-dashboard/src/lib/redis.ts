import Redis from 'ioredis'
import { config } from './config'

let redis: Redis | null = null
let redisAvailable = false

export function getRedisClient(): Redis | null {
  // Graceful Degradation: Redis ist optional
  if (!redis && config.redisUrl) {
    try {
      redis = new Redis(config.redisUrl, {
        retryStrategy: (times) => {
          const delay = Math.min(times * 50, 2000)
          return delay
        },
        maxRetriesPerRequest: 3,
        lazyConnect: true, // Nicht sofort verbinden
      })

      redis.on('error', (err) => {
        console.error('Redis error:', err)
        redisAvailable = false
      })

      redis.on('connect', () => {
        console.log('Redis connected')
        redisAvailable = true
      })

      redis.on('close', () => {
        redisAvailable = false
      })

      // Verbindung im Hintergrund versuchen
      redis.connect().catch(() => {
        console.warn('Redis connection failed, continuing without cache')
        redisAvailable = false
      })
    } catch (error) {
      console.warn('Redis initialization failed:', error)
      redisAvailable = false
      return null
    }
  }

  return redisAvailable ? redis : null
}

export function isRedisAvailable(): boolean {
  return redisAvailable && redis !== null
}

export async function closeRedis() {
  if (redis) {
    await redis.quit()
    redis = null
  }
}

// Pub/Sub Channels
export const REDIS_CHANNELS = {
  METRICS_SYSTEM: 'metrics:system',
  METRICS_APPLICATION: 'metrics:application',
  LOGS_STREAM: 'logs:stream',
  ALERTS_NOTIFICATIONS: 'alerts:notifications',
} as const
