/**
 * Checks a request before it is sent. Returns { path, body } error messages;
 * a field with no problem has no entry.
 */
export function validateRequest({ path, body }) {
  const errors = {}

  if (!path.trim().startsWith('/')) errors.path = 'Enter a path that starts with "/", e.g. /v1/checkout/sessions.'

  // An empty body is fine (e.g. for GET); anything else must be JSON.
  if (body.trim()) {
    try {
      JSON.parse(body)
    } catch {
      errors.body = 'Request body must be valid JSON.'
    }
  }

  return errors
}
