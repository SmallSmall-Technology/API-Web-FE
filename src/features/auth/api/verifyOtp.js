import { api, ApiError } from '@/lib/api.js'
import { saveSession } from '@/lib/session.js'
import { AUTH_BYPASS, startDevSession } from './devBypass.js'

/**
 * Verify the one-time code emailed after sign-up.
 * Resolves to `{ signedIn }`: true if the response included a token (session saved),
 * false if the user still has to sign in.
 */
export async function verifyOtp({ email, code }) {
  // TEMPORARY: verify-otp is down, so accept any code during local development (see devBypass.js).
  if (AUTH_BYPASS) {
    startDevSession(email)
    return { signedIn: true }
  }

  // The backend checks the code against this email, e.g. { "email": "...", "otp": 867518 }.
  // TODO: `otp` is a number, so a code starting with 0 loses that digit (012345 -> 12345).
  // Confirm the backend compares codes as numbers, or switch to sending the string.
  const res = await api.post('/api/v1/enterprise/verify-otp', { email, otp: Number(code) }, { auth: false })

  // TODO: a wrong code comes back as success: true with message "Invalid OTP".
  // Matching the message is fragile; drop this once the backend sends success: false.
  if (/invalid|expired/i.test(res?.message ?? '')) {
    throw new ApiError(200, res.message, res)
  }

  // TODO: confirm the success response. If it carries a token, sign the user straight in.
  const data = res?.data
  if (data?.token) {
    saveSession({
      token: data.token,
      tokenExpiry: data.token_expiry,
      user: { id: String(data.id), email: data.email, companyName: data.company_name },
    })
    return { signedIn: true }
  }
  return { signedIn: false }
}

/** Send a new one-time code to the email (the old code stops working). */
export async function resendOtp({ email }) {
  const res = await api.post('/api/v1/enterprise/reset-otp', { email }, { auth: false })

  // TODO: an unknown email comes back as success: true with message "Invalid Email".
  // Matching the message is fragile; drop this once the backend sends success: false.
  if (/invalid|error|not exist/i.test(res?.message ?? '')) {
    throw new ApiError(200, res.message, res)
  }

  return { email }
}
