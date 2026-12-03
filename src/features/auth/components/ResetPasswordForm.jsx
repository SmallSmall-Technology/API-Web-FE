import { useMutation } from '@tanstack/react-query'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router'
import Button from '@/components/ui/Button.jsx'
import FieldError from '@/components/ui/FieldError.jsx'
import TextField from '@/components/ui/TextField.jsx'
import { formatCountdown, useCountdown } from '@/hooks/useCountdown.js'
import { forgotPassword } from '../api/forgotPassword.js'
import { resetPassword } from '../api/resetPassword.js'
import { meetsPasswordRules, OTP_LENGTH, resetPasswordSchema } from '../schemas.js'
import OtpInput from './OtpInput.jsx'
import PasswordChecklist from './PasswordChecklist.jsx'

// TODO: confirm how long reset codes last on the backend.
const CODE_LIFETIME_SECONDS = 10 * 60
import { clearErrorsOnFocus } from '../clearErrorsOnFocus.js'

export default function ResetPasswordForm({ email }) {
  const navigate = useNavigate()
  const {
    control,
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm({
    // Focusing a field clears its error, so don't auto-focus the first invalid field on submit.
    shouldFocusError: false,
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { code: '', password: '', confirmPassword: '' },
  })

  // Reset stays disabled until the new password passes every rule, as on sign-up.
  const password = useWatch({ control, name: 'password' })
  const passwordValid = meetsPasswordRules(password)
  const showPasswordRules = password.length > 0 && !passwordValid

  const { remaining, restart } = useCountdown(CODE_LIFETIME_SECONDS)

  const reset = useMutation({
    mutationFn: resetPassword,
    onSuccess: () =>
      navigate('/login', {
        replace: true,
        state: { email, notice: 'Password reset. Sign in with your new password.' },
      }),
  })

  const resend = useMutation({ mutationFn: forgotPassword, onSuccess: restart })


  // Focusing a field hides its error and any server error under the form.
  const clearOnFocus = clearErrorsOnFocus(clearErrors, reset)
  return (
    <>
      <h1 className="mt-[41px] text-center text-[20px]/[26px] font-semibold text-ink">Reset password</h1>

      <p className="mt-[29px] text-[14px]/[18px] text-muted">
        Enter the code sent to <span className="break-all text-ink">{email}</span> to reset your password.
      </p>

      <form onSubmit={handleSubmit((values) => reset.mutate({ email, ...values }))} noValidate className="mt-6">
        <label htmlFor="otp" className="sr-only">
          Verification code
        </label>
        <div className="flex justify-center">
          <Controller
            name="code"
            control={control}
            render={({ field }) => (
              <OtpInput
                id="otp"
                ref={field.ref}
                name={field.name}
                value={field.value}
                onChange={(next) => {
                  field.onChange(next)
                  if (reset.isError) reset.reset()
                }}
                onBlur={field.onBlur}
                onFocus={clearOnFocus('code')}
                length={OTP_LENGTH}
                autoFocus
                aria-invalid={errors.code ? true : undefined}
                aria-describedby={errors.code ? 'otp-error' : undefined}
              />
            )}
          />
        </div>
        <div className="text-center">
          <FieldError id="otp-error" message={errors.code?.message} />
        </div>

        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-1.5 text-[13px]/[17px]">
          {remaining > 0 ? (
            <>
              <span className="text-muted">OTP expires in:</span>
              <span className="font-semibold text-ink tabular-nums">{formatCountdown(remaining)}</span>
            </>
          ) : (
            <>
              <span className="text-muted">Code expired.</span>
              <button
                type="button"
                onClick={() => resend.mutate({ email })}
                disabled={resend.isPending}
                className="cursor-pointer font-semibold text-ink hover:underline disabled:cursor-not-allowed disabled:opacity-60"
              >
                {resend.isPending ? 'Sending…' : 'Send a new code'}
              </button>
            </>
          )}
        </p>

        <hr className="mt-6 border-field" />

        <TextField
          id="new-password"
          type="password"
          label="New password"
          autoComplete="new-password"
          className="mt-6"
          aria-describedby={showPasswordRules ? 'password-rules' : undefined}
          error={errors.password?.message}
          onFocus={clearOnFocus('password')}
          {...register('password')}
        />
        {showPasswordRules && <PasswordChecklist id="password-rules" password={password} />}

        <TextField
          id="confirm-password"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          className="mt-[19px]"
          error={errors.confirmPassword?.message}
          onFocus={clearOnFocus('confirmPassword')}
          {...register('confirmPassword')}
        />

        {reset.isError && (
          <p role="alert" className="mt-3 text-[13px] text-red-600">
            {reset.error.message || 'Something went wrong. Please try again.'}
          </p>
        )}

        <div className="mt-[29px] flex gap-3">
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Cancel
          </Button>
          <Button type="submit" disabled={!passwordValid || reset.isPending}>
            {reset.isPending ? 'Resetting…' : 'Reset password'}
          </Button>
        </div>
      </form>
    </>
  )
}
