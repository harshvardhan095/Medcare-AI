import { verifyToken } from './auth'

export function verifyAuthToken(token: string | null): boolean {
  if (!token) return false
  return verifyToken(token) !== null
}

export function getAuthTokenFromRequest(request: Request): string | null {
  const authHeader = request.headers.get('Authorization')
  if (!authHeader) return null
  
  const token = authHeader.replace('Bearer ', '')
  return token
}
