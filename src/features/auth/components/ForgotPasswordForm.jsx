import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useLocation, useNavigate } from 'react-router'
import TextField from '@/components/ui/TextField.jsx'
import Button from '@/components/ui/Button.jsx'
import { forgotPassword } from '../api/forgotPassword.js'
import { forgotPasswordSchema } from '../schemas.js'
import { clearErrorsOnFocus } from '../clearErrorsOnFocus.js'

export default function ForgotPasswordForm() {
  const navigate = useNavigate()
  // The sign-in page passes along any email the user already typed.
  const { email: initialEmail = '' } = useLocation().state ?? {}
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm({
    // Focusing a field clears its error, so don't auto-focus the first invalid field on submit.
    shouldFocusError: false,
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: initialEmail },
  })

  const mutation = useMutation({
    mutationFn: forgotPassword,
    // Next step: enter the emailed code and a new password.
    onSuccess: (_data, { email }) => navigate('/forgot-password/reset', { state: { email } }),
  })


  // Focusing a field hides its error and any server error under the form.
  const clearOnFocus = clearErrorsOnFocus(clearErrors, mutation)
  return (
    <>
      <h1 className="mt-[41px] text-center text-[20px]/[26px] font-semibold text-ink">Forgot password?</h1>

      <p className="mt-[29px] max-w-[299px] text-[14px]/[18px] text-muted">
        Fill in your email and we’ll send you a link to reset your password
      </p>

      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} noValidate className="mt-[14px]">
        <TextField
          id="email"
          label="Email address"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          onFocus={clearOnFocus('email')}
          {...register('email')}
        />

        {mutation.isError && (
          <p role="alert" className="mt-3 text-[13px] text-red-600">
            {mutation.error.message || 'Something went wrong. Please try again.'}
          </p>
        )}

        <Button type="submit" disabled={mutation.isPending} className="mt-[17px]">
          {mutation.isPending ? 'Sending…' : 'Reset'}
        </Button>
      </form>

      <Link
        to="/login"
        className="mx-auto mt-10 block w-fit text-[14px]/[18px] font-semibold text-ink hover:underline"
      >
        Back to Login
      </Link>
    </>
  )
}
