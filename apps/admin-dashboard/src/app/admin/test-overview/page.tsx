'use client'

import { useState } from 'react'
import { CheckCircle, XCircle, Clock, BookOpen, Code, Shield, Mail, Webhook, Settings, AlertCircle, Play, ExternalLink } from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { Header } from '@/components/Header'
import Link from 'next/link'

interface TestItem {
  id: string
  title: string
  description: string
  url: string
  category: 'docs' | 'features' | 'api' | 'components'
  status: 'ready' | 'pending' | 'needs-review'
  icon: any
  color: string
}

export default function TestOverviewPage() {
  const [filter, setFilter] = useState<'all' | 'docs' | 'features' | 'api' | 'components'>('all')

  const testItems: TestItem[] = [
    // Dokumentation
    {
      id: 'webhooks',
      title: 'Webhooks Dokumentation',
      description: 'Gateway HTTP Webhook Endpoint für externe Trigger',
      url: '/admin/webhooks',
      category: 'docs',
      status: 'ready',
      icon: Webhook,
      color: 'purple'
    },
    {
      id: 'gmail-pubsub',
      title: 'Gmail Pub/Sub',
      description: 'Gmail Watch → Pub/Sub Push → Activi Webhook',
      url: '/admin/gmail-pubsub',
      category: 'docs',
      status: 'ready',
      icon: Mail,
      color: 'red'
    },
    {
      id: 'cron-jobs',
      title: 'Cron Jobs',
      description: 'Scheduled Jobs, Schedules, Delivery',
      url: '/admin/cron-jobs',
      category: 'docs',
      status: 'ready',
      icon: Clock,
      color: 'orange'
    },
    {
      id: 'troubleshooting',
      title: 'Automation Troubleshooting',
      description: 'Troubleshooting für Cron & Heartbeat',
      url: '/admin/automation-troubleshooting',
      category: 'docs',
      status: 'ready',
      icon: AlertCircle,
      color: 'red'
    },
    {
      id: 'clawhub',
      title: 'Activi Hub Docs',
      description: 'Skill-Management und Hub-Funktionen',
      url: '/admin/clawhub-docs',
      category: 'docs',
      status: 'ready',
      icon: BookOpen,
      color: 'indigo'
    },
    {
      id: 'skills-check',
      title: 'Skills Check',
      description: 'Erklärung des activi skills check Befehls',
      url: '/admin/skills-check',
      category: 'docs',
      status: 'ready',
      icon: CheckCircle,
      color: 'green'
    },
    
    // Features
    {
      id: 'features',
      title: 'Features & Updates',
      description: 'Feature-Management, Funktions-Bibliothek und Feedback',
      url: '/admin/features',
      category: 'features',
      status: 'ready',
      icon: BookOpen,
      color: 'purple'
    },
    {
      id: 'skill-library',
      title: 'Skill-Bibliothek',
      description: 'Skills installieren, Rebranding-Preview, Agent-Auswahl',
      url: '/',
      category: 'features',
      status: 'ready',
      icon: BookOpen,
      color: 'blue'
    },
    
    // Components
    {
      id: 'header',
      title: 'Header Navigation',
      description: 'Dropdown-Menu, Mobile-Menu, User-Menu',
      url: '/',
      category: 'components',
      status: 'ready',
      icon: Settings,
      color: 'gray'
    },
    {
      id: 'code-block',
      title: 'CodeBlock Component',
      description: 'Copy-to-Clipboard, Language-Badge',
      url: '/admin/webhooks',
      category: 'components',
      status: 'ready',
      icon: Code,
      color: 'green'
    },
    
    // API
    {
      id: 'api-skills',
      title: 'Skills API',
      description: '/api/skills/library, /api/skills/install, /api/skills/preview-rebranding',
      url: '/api/skills/library',
      category: 'api',
      status: 'ready',
      icon: Code,
      color: 'blue'
    },
    {
      id: 'api-auto-check',
      title: 'Auto-Check API',
      description: '/api/skills/auto-check - Status und Abbrechen',
      url: '/api/skills/auto-check',
      category: 'api',
      status: 'ready',
      icon: Clock,
      color: 'green'
    }
  ]

  const filteredItems = filter === 'all' 
    ? testItems 
    : testItems.filter(item => item.category === filter)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return (
          <span className="flex items-center gap-1 px-2 py-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full">
            <CheckCircle className="w-3 h-3" />
            Bereit
          </span>
        )
      case 'pending':
        return (
          <span className="flex items-center gap-1 px-2 py-1 text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded-full">
            <Clock className="w-3 h-3" />
            Ausstehend
          </span>
        )
      case 'needs-review':
        return (
          <span className="flex items-center gap-1 px-2 py-1 text-xs bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded-full">
            <AlertCircle className="w-3 h-3" />
            Prüfung nötig
          </span>
        )
    }
  }

  const categoryLabels = {
    all: 'Alle',
    docs: 'Dokumentation',
    features: 'Features',
    api: 'API',
    components: 'Komponenten'
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Play className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Test-Übersicht
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Alle Features, Komponenten und APIs zum Testen
                  </p>
                </div>
              </div>
            </div>

            {/* Filter */}
            <div className="mb-6 flex flex-wrap gap-2">
              {(['all', 'docs', 'features', 'api', 'components'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {categoryLabels[cat]} ({cat === 'all' ? testItems.length : filteredItems.length})
                </button>
              ))}
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-10 h-10 bg-${item.color}-100 dark:bg-${item.color}-900/30 rounded-lg flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 text-${item.color}-600 dark:text-${item.color}-400`} />
                      </div>
                      {getStatusBadge(item.status)}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2">
                      <Link
                        href={item.url}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                      >
                        <Play className="w-4 h-4" />
                        Testen
                      </Link>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        title="In neuem Tab öffnen"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {item.url}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Summary */}
            <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Zusammenfassung
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {testItems.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Gesamt
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {testItems.filter(i => i.status === 'ready').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Bereit
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {testItems.filter(i => i.status === 'pending').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Ausstehend
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">
                    {testItems.filter(i => i.status === 'needs-review').length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Prüfung nötig
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
