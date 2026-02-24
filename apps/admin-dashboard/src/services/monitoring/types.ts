export interface SystemMetrics {
  cpu: number
  memory: number
  disk: number
  network: number
  uptime: number
}

export interface ApplicationMetrics {
  activeUsers: number
  requestsPerMinute: number
  errorRate: number
}

export interface ServiceHealth {
  name: string
  status: 'online' | 'offline' | 'degraded'
  responseTime: number
  lastCheck: Date
  error?: string
}

export interface MetricsResponse {
  system: SystemMetrics
  application: ApplicationMetrics
  services: ServiceHealth[]
  timestamp: string
}

export interface MetricPoint {
  timestamp: string
  value: number
}

export interface HistoryResponse {
  type: string
  data: MetricPoint[]
  interval: string
}
