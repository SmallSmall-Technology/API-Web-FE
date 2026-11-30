import { api, ApiError } from '@/lib/api.js'
import { saveSession } from '@/lib/session.js'

/** Sign in a partner developer and store the session. Login has no OTP step. */
export async function login({ email, password }) {
  const res = await api.post('/api/v1/enterprise/login', { email, password }, { auth: false })

  // TODO: the backend reports failures (e.g. "Email does not exist") with success: true,
  // so a missing token is the only sure sign the login failed. Drop this once it sends success: false.
  if (!res?.data?.token) {
    throw new ApiError(200, res?.message || 'Sign in failed. Please try again.', res)
  }

  const { id, email: userEmail, company_name: companyName, token, token_expiry: tokenExpiry } = res.data
  const session = { token, tokenExpiry, user: { id: String(id), email: userEmail, companyName } }
  saveSession(session)
  return session
}
