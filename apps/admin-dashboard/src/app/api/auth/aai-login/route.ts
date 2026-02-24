import { NextRequest, NextResponse } from 'next/server'
import { signToken } from '@/lib/auth/jwt'
import { config } from '@/lib/config'
import { verify } from 'otplib'
import { z } from 'zod'

const aaiLoginSchema = z.object({
  pin: z.string().min(4).max(20),
  totpCode: z.string().length(6).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { pin, totpCode } = aaiLoginSchema.parse(body)

    if (pin !== config.aaiPin) {
      return NextResponse.json(
        { error: 'Ungültiger PIN' },
        { status: 401 }
      )
    }

    if (config.aaiTotpSecret) {
      if (!totpCode) {
        return NextResponse.json(
          { error: 'OATH-Code erforderlich' },
          { status: 400 }
        )
      }
      const result = await verify({
        secret: config.aaiTotpSecret,
        token: totpCode,
      })
      if (!result.valid) {
        return NextResponse.json(
          { error: 'Ungültiger OATH-Code' },
          { status: 401 }
        )
      }
    }

    const token = await signToken({
      userId: 'aai',
      role: 'AAI',
    })

    const response = NextResponse.json({
      user: { id: 'aai', role: 'AAI' },
    })

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    })
    response.cookies.set('activi-mode', 'aai', {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    })

    return response
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Ungültige Eingabe' }, { status: 400 })
    }
    console.error('AAI login error:', error)
    return NextResponse.json(
      { error: 'Interner Serverfehler' },
      { status: 500 }
    )
  }
}
