'use client'

import { useState, useRef, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { LogOut, User, BookOpen, ChevronDown, Menu, X, Play } from 'lucide-react'
import { SkillLibrary } from '@/components/SkillLibrary'
import Link from 'next/link'

export function Header() {
  const { user, logout } = useAuth()
  const [docsOpen, setDocsOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDocsOpen(false)
      }
    }

    if (docsOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [docsOpen])

  const docsLinks = [
    { href: '/admin/clawhub-docs', label: 'Activi Hub' },
    { href: '/admin/cron-jobs', label: 'Cron Jobs' },
    { href: '/admin/webhooks', label: 'Webhooks' },
    { href: '/admin/gmail-pubsub', label: 'Gmail Pub/Sub' },
    { href: '/admin/automation-troubleshooting', label: 'Troubleshooting' },
    { href: '/admin/skills-check', label: 'Skills Check' },
  ]

  return (
    <header data-testid="header_container" className="sticky top-0 z-40 border-b border-[#2a2a2a] bg-[#0a0a0a]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" data-testid="header_logo" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-[#f97316] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#e4e4e7] tracking-tight">
                Activi Admin
              </h1>
              <p className="text-[0.6875rem] text-[#52525b] hidden sm:block">
                System-Status und Metriken
              </p>
            </div>
          </Link>

          {user && (
            <>
              <div className="hidden lg:flex items-center gap-2">
                <Link
                  href="/admin/test-overview"
                  data-testid="header_nav_tests"
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span className="hidden xl:inline">Tests</span>
                </Link>
                <Link
                  href="/admin/features"
                  data-testid="header_nav_features"
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="hidden xl:inline">Features</span>
                </Link>

                <div className="relative" ref={dropdownRef}>
                  <button
                    data-testid="header_docsDropdownButton"
                    onClick={() => setDocsOpen(!docsOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span className="hidden xl:inline">Docs</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${docsOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {docsOpen && (
                    <div data-testid="header_docsDropdown" className="absolute right-0 mt-2 w-56 bg-[#141414] rounded-lg border border-[#2a2a2a] py-1 shadow-xl">
                      {docsLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          data-testid={`header_doc_${link.label.toLowerCase().replace(/[\s/]+/g, '_')}`}
                          onClick={() => setDocsOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] transition-colors"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <SkillLibrary />

                <div className="flex items-center gap-2 pl-3 ml-1 border-l border-[#2a2a2a]">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-7 h-7 bg-[#f97316]/20 rounded-full flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-[#f97316]" />
                    </div>
                    <div className="hidden xl:block">
                      <div data-testid="header_userEmail" className="text-[#e4e4e7] text-xs font-medium">{user.email}</div>
                      <div className="text-[0.625rem] text-[#52525b]">{user.role}</div>
                    </div>
                  </div>
                  <button
                    data-testid="header_logoutButton"
                    onClick={logout}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden xl:inline">Abmelden</span>
                  </button>
                </div>
              </div>

              <button
                data-testid="header_mobileMenuButton"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </>
          )}
        </div>

        {mobileMenuOpen && user && (
          <div data-testid="header_mobileMenu" className="lg:hidden mt-3 pt-3 border-t border-[#2a2a2a]">
            <div className="space-y-1">
              <Link
                href="/admin/test-overview"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg"
              >
                <Play className="w-4 h-4" />
                Test-Übersicht
              </Link>
              <Link
                href="/admin/features"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg"
              >
                <BookOpen className="w-4 h-4" />
                Features
              </Link>

              <div className="px-3 py-2 text-xs font-medium text-[#52525b] uppercase tracking-wider">
                Dokumentation
              </div>
              {docsLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
                  {link.label}
                </Link>
              ))}

              <div className="pt-3 mt-2 border-t border-[#2a2a2a]">
                <div className="px-3 py-2 text-xs text-[#52525b]">{user.email}</div>
                <button
                  onClick={() => {
                    logout()
                    setMobileMenuOpen(false)
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#71717a] hover:text-[#e4e4e7] hover:bg-[#1c1c1c] rounded-lg"
                >
                  <LogOut className="w-4 h-4" />
                  Abmelden
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
