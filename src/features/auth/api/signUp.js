import { api, ApiError } from '@/lib/api.js'

/** Create a partner developer account. The backend then emails an OTP to verify it. */
export async function signUp({ companyName, email, industry, password }) {
  const res = await api.post(
    '/api/v1/enterprise/register',
    { email, company_name: companyName, industry, password },
    { auth: false },
  )

  // TODO: the backend may report failures with success: true, so check for the new account.
  if (!res?.data?.id) {
    throw new ApiError(200, res?.message || 'Sign up failed. Please try again.', res)
  }

  return { id: String(res.data.id), email: res.data.email, companyName: res.data.company_name }
}
