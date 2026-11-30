import { clearSession } from '@/lib/session.js'

/**
 * Sign the partner developer out.
 *
 * There is no logout endpoint, so this only forgets the token on this device.
 * The token stays valid on the server until it expires.
 */
export async function logout() {
  clearSession()
}
