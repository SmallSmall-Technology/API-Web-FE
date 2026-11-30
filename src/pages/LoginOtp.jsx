import { Navigate, useLocation } from 'react-router'
import { OtpForm } from '@/features/auth'

/** OTP step after sign-up. `from` is the page that sent the user here. */
export default function LoginOtp() {
  const { email, from = '/signup' } = useLocation().state ?? {}

  // The OTP step only makes sense after the sign-up step.
  if (!email) return <Navigate to={from} replace />

  return <OtpForm email={email} changeEmailHref={from} />
}
