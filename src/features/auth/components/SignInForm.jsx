import { useMutation } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useLocation, useNavigate } from 'react-router'
import FieldError from '@/components/ui/FieldError.jsx'
import PasswordInput from '@/components/ui/PasswordInput.jsx'
import { login } from '../api/login.js'
import { signInSchema } from '../schemas.js'

const inputClass =
  'h-[38px] w-full rounded-[5px] border border-field bg-white px-4 text-[13px] text-ink placeholder:text-placeholder outline-none focus:border-ink'
import { clearErrorsOnFocus } from '../clearErrorsOnFocus.js'

export default function SignInForm() {
  const navigate = useNavigate()
  // Set after sign-up: the verified email and a short message.
  const { email: verifiedEmail = '', notice } = useLocation().state ?? {}
  const {
    register,
    handleSubmit,
    clearErrors,
    control,
    formState: { errors },
  } = useForm({
    // Focusing a field clears its error, so don't auto-focus the first invalid field on submit.
    shouldFocusError: false,
    resolver: zodResolver(signInSchema),
    defaultValues: { email: verifiedEmail, password: '' },
  })

  // Passed to the forgot-password page so the user doesn't retype it.
  const email = useWatch({ control, name: 'email' })

  const mutation = useMutation({
    mutationFn: login,
    // Verified accounts go straight in. Unverified ones get a fresh OTP and finish verifying first.
    onSuccess: (result) =>
      result.status === 'unverified'
        ? navigate('/verify-email', { state: { email: result.email, from: '/login' } })
        : navigate('/dashboard', { replace: true }),
  })


  // Focusing a field hides its error and any server error under the form.
  const clearOnFocus = clearErrorsOnFocus(clearErrors, mutation)
  return (
    <div className="w-full max-w-[430px]">
      <h2 className="text-[24px] font-semibold leading-normal text-ink">
        Sign in to your developer account
      </h2>

      {notice && (
        <p role="status" className="mt-2 text-[14px] leading-normal text-positive">
          {notice}
        </p>
      )}

      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} noValidate className="mt-[34px]">
        <label htmlFor="email" className="block text-[13px] leading-normal text-ink">
          Email address
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={`${inputClass} mt-[11px]`}
          onFocus={clearOnFocus('email')}
          {...register('email')}
        />
        <FieldError id="email-error" message={errors.email?.message} />

        <label htmlFor="password" className="mt-[19px] block text-[13px] leading-normal text-ink">
          Password
        </label>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          placeholder="Password"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? 'password-error' : undefined}
          wrapperClassName="mt-[11px]"
          className={inputClass}
          onFocus={clearOnFocus('password')}
          {...register('password')}
        />
        <FieldError id="password-error" message={errors.password?.message} />

        {mutation.isError && (
          <p role="alert" className="mt-3 text-[13px] text-red-600">
            {/* The backend answers INVALID_CREDENTIALS for both a wrong password and an email
                with no account (so the form can't be used to find accounts), so cover both. */}
            {mutation.error.data?.code === 'INVALID_CREDENTIALS' ? (
              <>
                Email or password is incorrect. Check your details, or{' '}
                <Link to="/signup" className="font-semibold underline">
                  sign up
                </Link>{' '}
                if you don’t have an account yet.
              </>
            ) : (
              mutation.error.message || 'Sign in failed. Please try again.'
            )}
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="mt-[29px] h-12 w-full cursor-pointer rounded-[6px] bg-ink text-[14px] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <Link
        to="/forgot-password"
        state={{ email }}
        className="mt-[19px] inline-block text-[16px] leading-normal text-ink underline"
      >
        Forgot password?
      </Link>

      <p className="mt-[23px] text-[16px] leading-normal text-ink">
        Don’t have an account?{' '}
        <Link to="/signup" className="font-semibold underline">
          Sign up
        </Link>
      </p>

      <p className="mt-[23px] max-w-[424px] text-[14px] leading-normal text-ink">
        Access to the SmallSmall API Gateway is restricted to authorized enterprise partners.
      </p>
    </div>
  )
}
