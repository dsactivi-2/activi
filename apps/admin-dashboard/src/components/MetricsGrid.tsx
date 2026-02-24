'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

interface MetricsGridProps {
  metrics: {
    cpu: number
    memory: number
    disk: number
    network: number
    requestsPerMinute: number
  }
}

const tooltipStyle = {
  backgroundColor: '#141414',
  border: '1px solid #2a2a2a',
  borderRadius: '0.5rem',
  fontSize: '0.75rem',
  color: '#e4e4e7',
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
  const cpuData = Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    cpu: Math.random() * 100,
  }))

  const requestData = Array.from({ length: 60 }, (_, i) => ({
    time: i,
    requests: Math.floor(Math.random() * 1000) + 500,
  }))

  return (
    <div data-testid="metrics-grid" className="rounded-lg border border-[#2a2a2a] bg-[#141414] p-5">
      <h2 className="text-sm font-medium text-[#71717a] mb-4">
        System-Metriken
      </h2>

      <div className="space-y-6">
        <div data-testid="cpu-chart">
          <h3 className="text-xs font-medium text-[#52525b] uppercase tracking-wider mb-2">
            CPU Auslastung (24h)
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={cpuData}>
              <defs>
                <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1c" />
              <XAxis dataKey="time" stroke="#52525b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#52525b" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="cpu" stroke="#f97316" fill="url(#cpuGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div data-testid="requests-chart">
          <h3 className="text-xs font-medium text-[#52525b] uppercase tracking-wider mb-2">
            Requests pro Minute
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={requestData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c1c1c" />
              <XAxis dataKey="time" stroke="#52525b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#52525b" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="requests" stroke="#22c55e" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
