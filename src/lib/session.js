const STORAGE_KEY = 'smallsmall.session'

/**
 * Signed-in partner session, kept in localStorage so it survives a reload.
 * Shape: { token, tokenExpiry: 'YYYY-MM-DD', user: { id, email, companyName } }
 */

function isExpired(session) {
  if (!session?.tokenExpiry) return false
  // The API gives a date only; treat the token as valid through the end of that day.
  return new Date(`${session.tokenExpiry}T23:59:59`) < new Date()
}

export function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!session?.token || isExpired(session)) return null
    return session
  } catch {
    return null
  }
}

export function getToken() {
  return getSession()?.token ?? null
}

export function saveSession(session) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    // Storage blocked (e.g. private mode): the user stays signed in until reload.
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing to clear.
  }
}
