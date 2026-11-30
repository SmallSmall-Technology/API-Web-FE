import { api, ApiError } from '@/lib/api.js'
import { saveSession } from '@/lib/session.js'

/**
 * Verify the one-time code emailed after sign-up.
 * Resolves to `{ signedIn }`: true if the response included a token (session saved),
 * false if the user still has to sign in.
 */
export async function verifyOtp({ code }) {
  // The backend expects the code as a number, e.g. { "otp": 1234 }.
  const res = await api.post('/api/v1/enterprise/verify-otp', { otp: Number(code) }, { auth: false })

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

/**
 * Send a new one-time code to the email.
 *
 * TODO: there is no resend endpoint yet. This stub only pretends a code was sent.
 */
export async function resendOtp({ email }) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return { email }
}
