/** Sandbox host shown under "Build request". */
export const sandboxHost = 'api.sandbox.payflow.dev'

/** Headers sent with every sandbox request, as in the Figma design. The key is masked. */
export const sandboxHeaders = [
  { name: 'Authorization', value: 'Bearer sk_sandbox_••••••••' },
  { name: 'PayFlow-Version', value: '2024-06-15' },
]

export const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']

/**
 * Request the builder starts with (and returns to on Reset), as in the design.
 * The body is preformatted text so the `plan` line stays on one line like the design.
 */
export const defaultRequest = {
  method: 'POST',
  path: '/v1/checkout/sessions',
  body: `{
  "id": "evt_8f21aa",
  "type": "order.confirmed",
  "created": 1730485331,
  "data": {
    "order_id": "NR-10241",
    "checkout_session": "cs_7Kd92m",
    "amount": 24000,
    "plan": { "type": "pay_in_4", "installments": 4, "first_due": "2025-11-15" }
  },
  "signature": "t=1730485331,v1=5f7a…c391"
}`,
}
