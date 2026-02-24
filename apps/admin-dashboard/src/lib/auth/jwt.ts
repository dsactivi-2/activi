import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { config } from '@/lib/config'

const encodedKey = new TextEncoder().encode(config.jwtSecret)

export async function signToken(payload: { userId: string; role: string }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(config.jwtExpiresIn)
    .sign(encodedKey)
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, encodedKey)
    return payload as { userId: string; role: string }
  } catch {
    return null
  }
}

export async function getAuthToken() {
  const cookieStore = await cookies()
  return cookieStore.get('auth-token')?.value
}
