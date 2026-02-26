'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Play,
  BookOpen,
  FolderOpen,
  LogOut,
  User,
  Webhook,
  Mail,
  Clock,
  AlertCircle,
  CheckCircle,
  Library,
} from 'lucide-react'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { SkillLibrary } from '@/components/SkillLibrary'
import { useAuth } from '@/hooks/useAuth'

const mainNav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/test-overview', label: 'Test-Übersicht', icon: Play },
  { href: '/admin/features', label: 'Features', icon: BookOpen },
]

const docsNav = [
  { href: '/admin/clawhub-docs', label: 'Activi Hub', icon: FolderOpen },
  { href: '/admin/cron-jobs', label: 'Cron Jobs', icon: Clock },
  { href: '/admin/webhooks', label: 'Webhooks', icon: Webhook },
  { href: '/admin/gmail-pubsub', label: 'Gmail Pub/Sub', icon: Mail },
  { href: '/admin/automation-troubleshooting', label: 'Troubleshooting', icon: AlertCircle },
  { href: '/admin/skills-check', label: 'Skills Check', icon: CheckCircle },
]

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string
  label: string
  icon: React.ElementType
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
        active
          ? 'bg-[#f97316]/15 text-[#f97316]'
          : 'text-[#a1a1aa] hover:text-[#e4e4e7] hover:bg-[#1c1c1c]'
      }`}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </Link>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-[#0a0a0a] flex">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 border-r border-[#2a2a2a] bg-[#0a0a0a] flex flex-col">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-4 border-b border-[#2a2a2a] hover:bg-[#1c1c1c] transition-colors"
          >
            <div className="w-9 h-9 bg-[#f97316] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <div className="font-semibold text-[#e4e4e7]">Activi Admin</div>
              <div className="text-[0.65rem] text-[#52525b]">Dashboard</div>
            </div>
          </Link>

          <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
            {mainNav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                icon={item.icon}
                active={pathname === item.href}
              />
            ))}

            <div className="pt-4 [&_button]:flex [&_button]:items-center [&_button]:gap-3 [&_button]:w-full [&_button]:px-3 [&_button]:py-2.5 [&_button]:rounded-lg [&_button]:text-sm [&_button]:text-left [&_button]:bg-transparent [&_button]:text-[#a1a1aa] [&_button]:hover:text-[#e4e4e7] [&_button]:hover:bg-[#1c1c1c] [&_button]:border-0">
              <div className="flex items-center gap-2 px-3 py-2 text-[0.65rem] font-medium text-[#52525b] uppercase tracking-wider">
                <Library className="w-3.5 h-3.5" />
                Skill-Bibliothek
              </div>
              <SkillLibrary />
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-2 px-3 py-2 text-[0.65rem] font-medium text-[#52525b] uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                Dokumentation
              </div>
              <div className="space-y-0.5">
                {docsNav.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    icon={item.icon}
                    active={pathname === item.href}
                  />
                ))}
              </div>
            </div>
          </nav>

          {user && (
            <div className="p-3 border-t border-[#2a2a2a]">
              <div className="flex items-center gap-2 px-3 py-2 mb-1">
                <div className="w-8 h-8 bg-[#f97316]/20 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-[#f97316]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-[#e4e4e7] truncate">{user.email}</div>
                  <div className="text-[0.65rem] text-[#52525b]">{user.role}</div>
                </div>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#a1a1aa] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Abmelden
              </button>
            </div>
          )}
        </aside>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </ProtectedRoute>
  )
}
