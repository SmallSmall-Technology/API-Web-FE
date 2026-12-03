import { api, ApiError } from '@/lib/api.js'

/** Start a password reset: the backend emails the user a reset code/link. */
export async function forgotPassword({ email }) {
  const res = await api.post('/api/v1/enterprise/initiate-forgot-password', { email }, { auth: false })

  // TODO: an unknown email comes back as success: true with message "Email does not exist".
  // Matching the message is fragile; drop this once the backend sends success: false.
  if (/not exist|invalid|error/i.test(res?.message ?? '')) {
    throw new ApiError(200, res.message, res)
  }

  return { email }
}
