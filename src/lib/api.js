import { getToken } from './session.js'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export class ApiError extends Error {
  constructor(status, message, data) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

// The backend sends JSON with a text/html content type, so parse by content, not header.
function parseBody(text) {
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

/**
 * `auth: false` skips the Authorization header. Use it for sign-in/sign-up calls,
 * which need no token (and the server's CORS rules don't allow that header yet).
 */
async function request(path, { body, headers, auth = true, ...options } = {}) {
  const token = auth ? getToken() : null

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const data = parseBody(await res.text())

  // Errors can arrive as HTTP 200, so the body's `success` flag counts too.
  if (!res.ok || data?.success === false) {
    throw new ApiError(res.status, data?.message ?? res.statusText, data)
  }
  return data
}

export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options) => request(path, { ...options, method: 'PATCH', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
}
