'use client'

import { CheckCircle, XCircle, Clock, Database, Globe } from 'lucide-react'

interface SystemStatusProps {
  metrics: {
    uptime: number
    disk: number
    network: number
  }
}

export default function SystemStatus({ metrics }: SystemStatusProps) {
  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${days}d ${hours}h ${minutes}m`
  }

  const services = [
    { name: 'API Server', status: 'online', responseTime: '12ms' },
    { name: 'Datenbank', status: 'online', responseTime: '5ms' },
    { name: 'Cache', status: 'online', responseTime: '2ms' },
    { name: 'Message Queue', status: 'online', responseTime: '8ms' },
  ]

  const getStatusIcon = (status: string) => {
    return status === 'online' ? (
      <CheckCircle className="w-4 h-4 text-[#22c55e]" />
    ) : (
      <XCircle className="w-4 h-4 text-[#ef4444]" />
    )
  }

  return (
    <div data-testid="system-status" className="rounded-lg border border-[#2a2a2a] bg-[#141414] p-5">
      <h2 className="text-sm font-medium text-[#71717a] mb-4">
        System-Status
      </h2>

      <div className="space-y-2">
        <div data-testid="info-uptime" className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-lg">
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-[#52525b]" />
            <span className="text-sm text-[#71717a]">Uptime</span>
          </div>
          <span className="text-sm font-medium text-[#e4e4e7]">{formatUptime(metrics.uptime)}</span>
        </div>

        <div data-testid="info-disk" className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-lg">
          <div className="flex items-center gap-3">
            <Database className="w-4 h-4 text-[#52525b]" />
            <span className="text-sm text-[#71717a]">Disk Auslastung</span>
          </div>
          <span className="text-sm font-medium text-[#e4e4e7]">{metrics.disk.toFixed(1)}%</span>
        </div>

        <div data-testid="info-network" className="flex items-center justify-between p-3 bg-[#0a0a0a] rounded-lg">
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-[#52525b]" />
            <span className="text-sm text-[#71717a]">Netzwerk</span>
          </div>
          <span className="text-sm font-medium text-[#e4e4e7]">{metrics.network.toFixed(1)}%</span>
        </div>

        <div className="mt-4 pt-4 border-t border-[#2a2a2a]">
          <h3 className="text-xs font-medium text-[#52525b] uppercase tracking-wider mb-3">
            Services
          </h3>
          <div className="space-y-1">
            {services.map((service) => (
              <div
                key={service.name}
                data-testid={`service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="flex items-center justify-between p-2.5 hover:bg-[#0a0a0a] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  {getStatusIcon(service.status)}
                  <span className="text-sm text-[#e4e4e7]">{service.name}</span>
                </div>
                <span className="text-xs text-[#52525b]">{service.responseTime}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
