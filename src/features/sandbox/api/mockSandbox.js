import { defaultRequest } from '../examples.js'

/**
 * In-memory request history shared by the sandbox API stubs, so a sent request
 * shows up when the history is refetched. Resets on page reload.
 *
 * TODO: delete this file once the sandbox endpoints exist.
 */
export const mockHistory = Array.from({ length: 4 }, (_, index) => ({
  id: `req_${index + 1}`,
  ...defaultRequest,
  status: 200,
}))
