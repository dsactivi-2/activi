import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyPassword } from '@/lib/auth/password'
import { signToken } from '@/lib/auth/jwt'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = loginSchema.parse(body)

    // Timing-Attack-Schutz: Immer Password-Hash prüfen
    const user = await prisma.user.findUnique({ where: { email } })
    
    // Dummy-Hash für Timing-Schutz (wenn User nicht existiert)
    const dummyHash = '$2a$10$dummy.hash.for.timing.attack.protection.xyz'
    const hashToCheck = user?.passwordHash || dummyHash
    
    const isValid = await verifyPassword(password, hashToCheck)
    
    if (!user || !isValid) {
      // Generische Fehlermeldung (verrät nicht ob User existiert)
      return NextResponse.json(
        { error: 'Ungültige Anmeldedaten' },
        { status: 401 }
      )
    }
    if (!isValid) {
      return NextResponse.json(
        { error: 'Ungültige Anmeldedaten' },
        { status: 401 }
      )
    }

    const token = await signToken({
      userId: user.id,
      role: user.role,
    })

    const response = NextResponse.json({
      user: { id: user.id, email: user.email, role: user.role },
    })

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 Tage
    })

    return response
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Ungültige Eingabe' }, { status: 400 })
    }
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Interner Serverfehler' },
      { status: 500 }
    )
  }
}
