import { NextResponse } from 'next/server'
import { getAuthToken, verifyToken } from '@/lib/auth/jwt'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const token = await getAuthToken()
  if (!token) {
    return NextResponse.json({ error: 'Nicht authentifiziert' }, { status: 401 })
  }

  const payload = await verifyToken(token)
  if (!payload) {
    return NextResponse.json({ error: 'Ungültiger Token' }, { status: 401 })
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: { id: true, email: true, role: true },
  })

  if (!user) {
    return NextResponse.json({ error: 'Benutzer nicht gefunden' }, { status: 404 })
  }

  return NextResponse.json({ user })
}
