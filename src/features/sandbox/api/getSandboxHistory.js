// import { api } from '@/lib/api.js'
import { mockHistory } from './mockSandbox.js'

/**
 * Requests sent from the sandbox, newest first.
 *
 * Each entry has the HTTP method, path, request body and the status code the
 * sandbox answered with.
 *
 * TODO: there is no backend endpoint yet. This stub returns the data shown in
 * the Figma design. Replace it with a call through `api` once the endpoint is
 * confirmed.
 */
export async function getSandboxHistory() {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockHistory.map((entry) => ({ ...entry }))
}
