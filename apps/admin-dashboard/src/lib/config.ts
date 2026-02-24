// Environment-Variablen-Validierung

function getEnvVar(name: string, defaultValue?: string): string {
  const value = process.env[name] || defaultValue
  if (!value) {
    throw new Error(`Environment variable ${name} is required`)
  }
  return value
}

function getOptionalEnvVar(name: string, defaultValue: string): string {
  return process.env[name] || defaultValue
}

export const config = {
  // Database
  databaseUrl: getEnvVar('DATABASE_URL', 'postgresql://user:password@localhost:5432/activi_admin'),

  // JWT
  jwtSecret: getEnvVar('JWT_SECRET', 'your-super-secret-jwt-key-min-32-chars-change-in-production'),
  jwtExpiresIn: getOptionalEnvVar('JWT_EXPIRES_IN', '7d'),

  // Redis
  redisUrl: getOptionalEnvVar('REDIS_URL', 'redis://localhost:6379'),

  // Node Environment
  nodeEnv: getOptionalEnvVar('NODE_ENV', 'development'),
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV === 'development',

  // API
  apiUrl: getOptionalEnvVar('API_URL', 'http://localhost:3000'),

  // aai.activi.io: PIN + OATH (TOTP)
  aaiPin: getOptionalEnvVar('AAI_PIN', 'DAL4710'),
  aaiTotpSecret: getOptionalEnvVar('AAI_TOTP_SECRET', ''),
} as const

// Validierung beim Import
if (config.jwtSecret.length < 32 && config.isProduction) {
  throw new Error('JWT_SECRET must be at least 32 characters in production')
}
