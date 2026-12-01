import { saveSession } from '@/lib/session.js'

/**
 * TEMPORARY dev-only switch to skip the auth endpoints while verify-otp is down.
 * On with VITE_AUTH_BYPASS=true in .env, and only under `npm run dev`:
 * production builds always have import.meta.env.DEV === false, so this can't ship.
 * Remove this file and its two call sites (login.js, verifyOtp.js) once the backend is back.
 */
export const AUTH_BYPASS = import.meta.env.DEV && import.meta.env.VITE_AUTH_BYPASS === 'true'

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
