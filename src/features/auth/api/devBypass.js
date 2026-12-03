import { saveSession } from '@/lib/session.js'

/**
 * TEMPORARY switch to skip the auth endpoints while verify-otp is down.
 * On only when VITE_AUTH_BYPASS=true at build time: in .env locally, or in the host's
 * environment variables (e.g. Render staging). NEVER set it for production.
 * Remove this file and its two call sites (login.js, verifyOtp.js) once the backend is back.
 */
export const AUTH_BYPASS = import.meta.env.VITE_AUTH_BYPASS === 'true'

/** Store a fake session so the dashboard opens without calling the API. */
export function startDevSession(email = 'dev@example.com') {
  console.warn('[auth] VITE_AUTH_BYPASS is on: signed in with a fake session, no API call made.')
  const session = {
    token: 'dev-bypass-token',
    tokenExpiry: null,
    user: { id: 'dev', email, companyName: 'Dev Company' },
  }
  saveSession(session)
  return session
}
