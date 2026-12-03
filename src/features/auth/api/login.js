import { api, ApiError } from '@/lib/api.js'
import { saveSession } from '@/lib/session.js'
import { AUTH_BYPASS, startDevSession } from './devBypass.js'
import { resendOtp } from './verifyOtp.js'

/**
 * Messages the backend uses when the email hasn't been verified yet, e.g.
 * "Email does not exist or Email not confirmed", or an expired-OTP message when the
 * code from sign-up has run out. Wrong passwords ("Username/Password incorrect") don't match.
 */
const UNVERIFIED_MESSAGES = [/not confirmed/i, /not verified/i, /unverified/i, /\botp\b.*expired/i, /expired.*\botp\b/i]
const isUnverifiedMessage = (message = '') => UNVERIFIED_MESSAGES.some((pattern) => pattern.test(message))

/**
 * Sign in a partner developer. Login has no OTP step for verified accounts.
 *
 * Resolves to one of:
 * - `{ status: 'signed-in', session }`: token stored, go to the dashboard.
 * - `{ status: 'unverified', email }`: the email was never confirmed; a fresh OTP has been sent.
 */
export async function login({ email, password }) {
  // TEMPORARY: skip the endpoint during local development (see devBypass.js).
  if (AUTH_BYPASS) return { status: 'signed-in', session: startDevSession(email) }

  let res
  try {
    res = await api.post('/api/v1/enterprise/login', { email, password }, { auth: false })
  } catch (error) {
    // The "not verified" answer may come as a real error (success: false / 4xx); handle it below.
    if (!(error instanceof ApiError && isUnverifiedMessage(error.message))) throw error
    res = { message: error.message, data: error.data?.data }
  }
  const data = res?.data

  if (data?.token) {
    const { id, email: userEmail, company_name: companyName, token, token_expiry: tokenExpiry } = data
    const session = { token, tokenExpiry, user: { id: String(id), email: userEmail, companyName } }
    saveSession(session)
    return { status: 'signed-in', session }
  }

  // An unverified account gets a fresh OTP and goes to the verify screen.
  // The backend deliberately answers "Email does not exist or Email not confirmed" for both
  // cases, so nobody can check which emails have accounts. Asking reset-otp for a new code
  // works only for a real, unconfirmed account; if it fails, show the same generic message.
  if (isUnverifiedMessage(res?.message)) {
    if (!data?.otp_reset) {
      try {
        await resendOtp({ email })
      } catch {
        throw new ApiError(200, res.message, res)
      }
    }
    return { status: 'unverified', email }
  }

  // TODO: the backend reports other failures with success: true too, so a missing token
  // means the login failed. Drop this once it sends success: false.
  throw new ApiError(200, res?.message || 'Sign in failed. Please try again.', res)
}
