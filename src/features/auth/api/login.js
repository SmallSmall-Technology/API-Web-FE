import { api, ApiError } from '@/lib/api.js'
import { saveSession } from '@/lib/session.js'
import { AUTH_BYPASS, startDevSession } from './devBypass.js'
import { resendOtp } from './verifyOtp.js'

/**
 * Fallback for responses without a `code` (SMA-108 is rolling codes out): messages the backend
 * has used for an unverified email, e.g. "Email verification is required", the older
 * "Email does not exist or Email not confirmed", or an expired sign-up OTP.
 * TODO: delete once login sends `code: 'EMAIL_NOT_VERIFIED'`.
 */
const UNVERIFIED_MESSAGES = [
  /verification (is )?required/i,
  /not confirmed/i,
  /not verified/i,
  /unverified/i,
  /\botp\b.*expired/i,
  /expired.*\botp\b/i,
]

/**
 * Login error codes meaning "this email still needs verifying".
 * EMAIL_NOT_VERIFIED is the code agreed in SMA-108; dev currently sends
 * ACCOUNT_NOT_ACTIVE ("Account is not active. Please verify your email.").
 * TODO: drop the one the backend doesn't keep.
 */
const UNVERIFIED_CODES = ['EMAIL_NOT_VERIFIED', 'ACCOUNT_NOT_ACTIVE']

/**
 * True when a login response body means "this email still needs verifying".
 * A `code` is the source of truth: when present, the message is never read.
 */
function isUnverified(body) {
  if (body?.code) return UNVERIFIED_CODES.includes(body.code)
  return UNVERIFIED_MESSAGES.some((pattern) => pattern.test(body?.message ?? ''))
}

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
    // Wrong credentials (401 INVALID_CREDENTIALS), unknown emails and other failures
    // go straight to the form. Only "not verified" is handled below.
    if (!(error instanceof ApiError && isUnverified(error.data))) throw error
    res = error.data
  }
  const data = res?.data

  if (data?.token) {
    const { id, email: userEmail, company_name: companyName, token, token_expiry: tokenExpiry } = data
    const session = { token, tokenExpiry, user: { id: String(id), email: userEmail, companyName } }
    saveSession(session)
    return { status: 'signed-in', session }
  }

  // An unverified account goes to the verify screen with a fresh OTP. Once SMA-108 ships,
  // login emails the code itself (`otp_sent`); until then, ask reset-otp for one. If that
  // fails, show login's own message rather than reveal anything about the account.
  if (isUnverified(res)) {
    if (!data?.otp_sent && !data?.otp_reset) {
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
