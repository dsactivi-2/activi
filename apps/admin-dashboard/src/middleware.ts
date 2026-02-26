import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getAuthToken, verifyToken } from './lib/auth/jwt'
import { isAaiHost, isAaipHost, DOWNLOAD_AI_AAIP } from './config/domains'

function getHost(request: NextRequest): string {
  return request.headers.get('host')?.split(':')[0] ?? request.nextUrl.hostname
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const host = getHost(request)
  const isAai = isAaiHost(host)
  const isAaip = isAaipHost(host)

  // aaip.activi.io: Privatmodus – keine Auth, Header für Download-Pfad
  if (isAaip) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-activi-private-mode', '1')
    requestHeaders.set('x-activi-download-path', DOWNLOAD_AI_AAIP)
    return NextResponse.next({
      request: { headers: requestHeaders },
    })
  }

  // Public routes (inkl. aai Login)
  const publicRoutes = ['/login', '/login-aai', '/api/auth/login', '/api/auth/aai-login']
  if (publicRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.next()
  }

  // Protected API routes
  if (pathname.startsWith('/api/')) {
    const token = await getAuthToken()

    if (!token) {
      return NextResponse.json(
        { error: 'Nicht authentifiziert' },
        { status: 401 }
      )
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { error: 'Ungültiger Token' },
        { status: 401 }
      )
    }

    // Admin-only routes (aai reicht nicht)
    if (pathname.startsWith('/api/admin/') && payload.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Keine Berechtigung' },
        { status: 403 }
      )
    }

    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-user-id', payload.userId)
    requestHeaders.set('x-user-role', payload.role)
    if (isAai) requestHeaders.set('x-activi-mode', 'aai')

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }

  // Protected pages (inkl. Admin)
  if (pathname.startsWith('/dashboard') || pathname === '/' || pathname.startsWith('/admin')) {
    const token = await getAuthToken()

    if (!token) {
      const loginPath = isAai ? '/login-aai' : '/login'
      return NextResponse.redirect(new URL(loginPath, request.url))
    }

    const payload = await verifyToken(token)
    if (!payload) {
      const loginPath = isAai ? '/login-aai' : '/login'
      return NextResponse.redirect(new URL(loginPath, request.url))
    }
  }

  const res = NextResponse.next()
  if (isAai) res.headers.set('x-activi-mode', 'aai')
  return res
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
