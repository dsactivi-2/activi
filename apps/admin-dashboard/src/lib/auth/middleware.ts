import { NextRequest, NextResponse } from 'next/server'
import { getAuthToken, verifyToken } from './jwt'

export type AuthContext = {
  userId: string
  role: 'ADMIN' | 'VIEWER'
}

export async function requireAuth(
  request?: NextRequest
): Promise<AuthContext | NextResponse> {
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

  return {
    userId: payload.userId,
    role: payload.role as 'ADMIN' | 'VIEWER',
  }
}

export async function requireAdmin(
  request?: NextRequest
): Promise<AuthContext | NextResponse> {
  const auth = await requireAuth(request)
  
  if (auth instanceof NextResponse) {
    return auth
  }

  if (auth.role !== 'ADMIN') {
    return NextResponse.json(
      { error: 'Keine Berechtigung' },
      { status: 403 }
    )
  }

  return auth
}
