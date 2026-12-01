// import { api } from '@/lib/api.js'
import { mockHistory } from './mockSandbox.js'

/**
 * Sends a request to the sandbox with sandbox credentials.
 *
 * Resolves with the response: `status`, `statusText`, `durationMs` and the
 * response `body` as formatted JSON text.
 *
 * TODO: there is no backend endpoint yet. This stub answers every request with
 * a mock 200 that echoes the request back, and adds it to the request history.
 * Replace it with a call through `api` once the endpoint is confirmed.
 */
export async function sendSandboxRequest({ method, path, body }) {
  const startedAt = performance.now()
  await new Promise((resolve) => setTimeout(resolve, 400))

  const status = 200
  mockHistory.unshift({ id: `req_${Date.now()}`, method, path, body, status })

  return {
    status,
    statusText: 'OK',
    durationMs: Math.round(performance.now() - startedAt),
    body: JSON.stringify(
      {
        object: 'sandbox.echo',
        livemode: false,
        method,
        path,
        received_at: new Date().toISOString(),
        body: body.trim() ? JSON.parse(body) : null,
      },
      null,
      2,
    ),
  }
}
