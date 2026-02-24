'use client'

import { useEffect, useState } from 'react'
import { AlertTriangle, Info, CheckCircle } from 'lucide-react'

interface LogEntry {
  id: string
  timestamp: Date
  level: 'info' | 'warning' | 'error' | 'success'
  message: string
  source: string
}

export default function ActivityLog() {
  const [logs, setLogs] = useState<LogEntry[]>([])

  useEffect(() => {
    const mockLogs: LogEntry[] = [
      { id: '1', timestamp: new Date(), level: 'info', message: 'System gestartet', source: 'System' },
      { id: '2', timestamp: new Date(Date.now() - 60000), level: 'success', message: 'Backup erfolgreich abgeschlossen', source: 'Backup Service' },
      { id: '3', timestamp: new Date(Date.now() - 120000), level: 'warning', message: 'Hohe CPU-Auslastung erkannt', source: 'Monitoring' },
      { id: '4', timestamp: new Date(Date.now() - 180000), level: 'info', message: 'Neuer Benutzer registriert', source: 'Auth Service' },
    ]
    setLogs(mockLogs)
  }, [])

  const getLogIcon = (level: string) => {
    switch (level) {
      case 'error':
        return <AlertTriangle className="w-3.5 h-3.5 text-[#ef4444]" />
      case 'warning':
        return <AlertTriangle className="w-3.5 h-3.5 text-[#eab308]" />
      case 'success':
        return <CheckCircle className="w-3.5 h-3.5 text-[#22c55e]" />
      default:
        return <Info className="w-3.5 h-3.5 text-[#3b82f6]" />
    }
  }

  const getLevelDot = (level: string) => {
    const colors: Record<string, string> = {
      error: 'bg-[#ef4444]',
      warning: 'bg-[#eab308]',
      success: 'bg-[#22c55e]',
      info: 'bg-[#3b82f6]',
    }
    return colors[level] || colors.info
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('de-DE', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  return (
    <div data-testid="activity-log" className="rounded-lg border border-[#2a2a2a] bg-[#141414] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-[#71717a]">Aktivitäts-Log</h2>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
          <span className="text-[0.6875rem] text-[#52525b]">Live</span>
        </div>
      </div>

      <div data-testid="log-container" className="space-y-1 max-h-96 overflow-y-auto">
        {logs.map((log) => (
          <div
            key={log.id}
            data-testid={`log-entry-${log.id}`}
            className="flex items-start gap-3 p-3 hover:bg-[#0a0a0a] rounded-lg border border-transparent hover:border-[#2a2a2a] transition-colors"
          >
            <div className="mt-0.5">{getLogIcon(log.level)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-medium text-[#71717a]">{log.source}</span>
                <span className="text-[0.6875rem] text-[#52525b]">{formatTime(log.timestamp)}</span>
              </div>
              <p className="text-sm text-[#e4e4e7]">{log.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
