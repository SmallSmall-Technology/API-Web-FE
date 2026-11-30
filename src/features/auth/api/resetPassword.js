/**
 * Set a new password using the code emailed by `forgotPassword`.
 *
 * TODO: there is no reset-password endpoint yet. This stub waits briefly and pretends
 * the password was changed. When the API is ready, replace the body with the real call, e.g.
 *   return api.post('<endpoint>', { email, otp: Number(code), password }, { auth: false })
 */
export async function resetPassword({ email }) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return { email }
}
