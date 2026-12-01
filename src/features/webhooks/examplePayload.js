/**
 * Example signed webhook payload shown on the Payload tab, as in the Figma design.
 * Kept as preformatted text (not an object) so the `plan` line stays on one line like the design.
 */
export const examplePayload = `{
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
}`
