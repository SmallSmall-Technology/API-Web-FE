import { Navigate, useLocation } from 'react-router'
import { ResetPasswordForm } from '@/features/auth'

/** Second forgot-password step: enter the emailed code and a new password. */
export default function ResetPassword() {
  const { email } = useLocation().state ?? {}

  // This step only makes sense after the forgot-password step sent a code.
  if (!email) return <Navigate to="/forgot-password" replace />

  return <ResetPasswordForm email={email} />
}
