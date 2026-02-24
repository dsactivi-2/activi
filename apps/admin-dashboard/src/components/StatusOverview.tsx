'use client'

import { Activity, Users, Server, AlertCircle } from 'lucide-react'

interface StatusOverviewProps {
  metrics: {
    cpu: number
    memory: number
    activeUsers: number
    errorRate: number
  }
}

export default function StatusOverview({ metrics }: StatusOverviewProps) {
  const getAccentColor = (value: number, threshold: number) => {
    if (value >= threshold) return { text: 'text-[#ef4444]', bg: 'bg-[#ef4444]/10', border: 'border-[#ef4444]/20' }
    if (value >= threshold * 0.7) return { text: 'text-[#eab308]', bg: 'bg-[#eab308]/10', border: 'border-[#eab308]/20' }
    return { text: 'text-[#22c55e]', bg: 'bg-[#22c55e]/10', border: 'border-[#22c55e]/20' }
  }

  const statusCards = [
    {
      title: 'CPU Auslastung',
      value: `${metrics.cpu.toFixed(1)}%`,
      icon: Activity,
      colors: getAccentColor(metrics.cpu, 80),
    },
    {
      title: 'Speicher',
      value: `${metrics.memory.toFixed(1)}%`,
      icon: Server,
      colors: getAccentColor(metrics.memory, 85),
    },
    {
      title: 'Aktive Benutzer',
      value: metrics.activeUsers.toString(),
      icon: Users,
      colors: { text: 'text-[#f97316]', bg: 'bg-[#f97316]/10', border: 'border-[#f97316]/20' },
    },
    {
      title: 'Fehlerrate',
      value: `${metrics.errorRate.toFixed(2)}%`,
      icon: AlertCircle,
      colors: getAccentColor(metrics.errorRate, 5),
    },
  ]

  return (
    <div data-testid="status-overview" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statusCards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.title}
            data-testid={`status-card-${card.title.toLowerCase().replace(/\s+/g, '-')}`}
            className={`rounded-lg p-5 border ${card.colors.bg} ${card.colors.border}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#71717a]">{card.title}</p>
                <p data-testid={`status-value-${card.title.toLowerCase().replace(/\s+/g, '-')}`} className={`text-2xl font-bold mt-2 ${card.colors.text}`}>{card.value}</p>
              </div>
              <div className={`rounded-lg p-2.5 ${card.colors.bg}`}>
                <Icon className={`w-5 h-5 ${card.colors.text}`} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
