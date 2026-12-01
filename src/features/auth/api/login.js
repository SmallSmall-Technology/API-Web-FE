import { api, ApiError } from '@/lib/api.js'
import { saveSession } from '@/lib/session.js'
import { AUTH_BYPASS, startDevSession } from './devBypass.js'
import { resendOtp } from './verifyOtp.js'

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

  const res =await api.post('/api/v1/enterprise/login', { email, password }, { auth: false })
  const data = res?.data

  if (data?.token) {
    const { id, email: userEmail, company_name: companyName, token, token_expiry: tokenExpiry } = data
    const session = { token, tokenExpiry, user: { id: String(id), email: userEmail, companyName } }
    saveSession(session)
    return { status: 'signed-in', session }
  }

  // The backend answers "Email does not exist or Email not confirmed" for both cases.
  // reset-otp tells them apart: it fails with "Invalid Email" when there is no account.
  if (/not confirmed/i.test(res?.message ?? '')) {
    if (!data?.otp_reset) {
      try {
        await resendOtp({ email })
      } catch (error) {
        if (/invalid email/i.test(error.message)) {
          throw new ApiError(200, 'No account found with this email address.', res)
        }
        throw error
      }
    }
    return { status: 'unverified', email }
  }

  // TODO: the backend reports other failures with success: true too, so a missing token
  // means the login failed. Drop this once it sends success: false.
  throw new ApiError(200, res?.message || 'Sign in failed. Please try again.', res)
}
