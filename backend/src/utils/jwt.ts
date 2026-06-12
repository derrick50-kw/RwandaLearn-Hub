import jwt from 'jsonwebtoken'

interface TokenPayload {
  id: string
  email: string
  role: string
}

export const generateToken = (payload: TokenPayload): string => {
  return (jwt as any).sign(payload, process.env.JWT_SECRET || 'secret', {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  })
}

export const verifyToken = (token: string): TokenPayload => {
  return (jwt as any).verify(token, process.env.JWT_SECRET || 'secret') as TokenPayload
}

export const generateId = (): string => {
  return `RWA-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
