/**
 * Ask the backend to email a password reset link.
 *
 * TODO: there is no forgot-password endpoint yet. This stub waits briefly and pretends
 * the email was sent. When the API is ready, replace the body with the real call, e.g.
 *   return api.post('<endpoint>', { email }, { auth: false })
 */
export async function forgotPassword({ email }) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return { email }
}
