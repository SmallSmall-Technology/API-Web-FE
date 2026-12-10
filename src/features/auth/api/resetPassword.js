import { api, ApiError } from '@/lib/api.js'

/** Set a new password using the code emailed by `forgotPassword`. */
export async function resetPassword({ email, code, password, confirmPassword }) {
  // The backend expects the code as a number, e.g. { "otp": 123456 }.
  const res = await api.post(
    '/api/v1/enterprise/reset-password',
    { email, otp: Number(code), password, password_confirmation: confirmPassword },
    { auth: false },
  )

  // TODO: a wrong or expired code may come back as success: true (as on verify-otp).
  // Matching the message is fragile; drop this once the backend sends success: false.
  if (/invalid|expired|not exist|error/i.test(res?.message ?? '')) {
    throw new ApiError(200, res.message, res)
  }

  return { email }
}
