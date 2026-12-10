import { useMutation } from '@tanstack/react-query'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router'
import pencil from '@/assets/icons/pencil.svg'
import { resendOtp, verifyOtp } from '../api/verifyOtp.js'
import { OTP_LENGTH, otpSchema } from '../schemas.js'
import OtpInput from './OtpInput.jsx'
import { clearErrorsOnFocus } from '../clearErrorsOnFocus.js'

export default function OtpForm({ email, changeEmailHref = '/signup' }) {
  const navigate = useNavigate()
  const {
    control,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm({
    // Focusing a field clears its error, so don't auto-focus the first invalid field on submit.
    shouldFocusError: false,
    resolver: zodResolver(otpSchema),
    defaultValues: { code: '' },
  })

  const verify = useMutation({
    mutationFn: verifyOtp,
    // If verifying doesn't return a token, the user signs in with their new account.
    onSuccess: ({ signedIn }) =>
      signedIn
        ? navigate('/dashboard', { replace: true })
        : navigate('/login', { replace: true, state: { email, notice: 'Email verified. Sign in to continue.' } }),
  })

  const resend = useMutation({ mutationFn: resendOtp })

  const error =
    errors.code?.message || (verify.isError && (verify.error.message || 'Verification failed. Please try again.'))

  // Each action starts clean: drop every earlier message (field, verify and resend)
  // so an old error never shows next to, or in place of, the new result.
  function clearMessages() {
    clearErrors()
    if (!verify.isPending) verify.reset()
    if (!resend.isPending) resend.reset()
  }

  function handleVerify(event) {
    clearMessages()
    return handleSubmit(({ code }) => verify.mutate({ email, code }))(event)
  }

  function handleResend() {
    clearMessages()
    resend.mutate({ email })
  }

  // Focusing a field hides its error and any server error under the form.
  const clearOnFocus = clearErrorsOnFocus(clearErrors, verify)
  return (
    <div className="w-full max-w-[430px]">
      <h2 className="text-[24px] font-semibold leading-normal text-ink">We emailed you a code</h2>

      <p className="mt-2 text-[14px] leading-normal text-muted">Enter the verification code sent to:</p>
      <div className="mt-1 flex items-center gap-[7px]">
        <span className="-ml-1 bg-highlight px-[7px] text-[14px] leading-[22px] text-ink">{email}</span>
        <Link to={changeEmailHref} aria-label="Change email address" className="shrink-0 hover:opacity-70">
          <img src={pencil} alt="" width="12" height="12" />
        </Link>
      </div>

      <form onSubmit={handleVerify} noValidate className="mt-3">
        <label htmlFor="otp" className="block text-[13px] leading-normal text-ink">
          OTP
        </label>
        <div className="mt-[11px]">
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
                  // Clear a stale "Invalid OTP" message once the user edits the code.
                  if (verify.isError) verify.reset()
                }}
                onBlur={field.onBlur}
                onFocus={clearOnFocus('code')}
                length={OTP_LENGTH}
                autoFocus
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'otp-error' : undefined}
              />
            )}
          />
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-1.5 text-[13px] leading-normal">
          <span className="text-muted">Didnt get your code?</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={resend.isPending}
            className="cursor-pointer font-semibold text-ink hover:underline disabled:cursor-not-allowed disabled:opacity-60"
          >
            {resend.isPending ? 'Sending…' : 'Send a new code'}
          </button>
          {resend.isSuccess && !resend.isPending && (
            <span role="status" className="text-success">
              New code sent.
            </span>
          )}
          {resend.isError && !resend.isPending && (
            <span role="alert" className="text-red-600">
              {resend.error.message || "Couldn't send a new code. Please try again."}
            </span>
          )}
        </p>

        {error && (
          <p id="otp-error" role="alert" className="mt-3 text-[13px] text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={verify.isPending}
          className="mt-[41px] h-12 w-full cursor-pointer rounded-[6px] bg-ink text-[14px] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {verify.isPending ? 'Verifying…' : 'Verify'}
        </button>
      </form>
    </div>
  )
}
