import { z } from 'zod'

// TODO: TEMPORARY — the backend still sends 4-digit codes. Set back to 6 (as in the design)
// once the backend switches to 6-digit OTPs.
export const OTP_LENGTH = 4

const email = z.string().trim().min(1, 'Enter your email address.').pipe(z.email('Enter a valid email address.'))

export const signInSchema = z.object({
  email,
  password: z.string().min(1, 'Enter your password.'),
})

export const forgotPasswordSchema = z.object({ email })

/** Sign-up password rules. Shared by the schema and the live checklist under the field. */
export const PASSWORD_RULES = [
  { id: 'length', label: 'At least 5 characters', test: (value) => value.length >= 5 },
  { id: 'upper', label: 'At least one uppercase letter', test: (value) => /[A-Z]/.test(value) },
  { id: 'lower', label: 'At least one lowercase letter', test: (value) => /[a-z]/.test(value) },
  { id: 'number', label: 'At least one number', test: (value) => /[0-9]/.test(value) },
  { id: 'special', label: 'At least one special character', test: (value) => /[!@#$%^&*(),.?":{}|<>]/.test(value) },
]

export const meetsPasswordRules = (value) => PASSWORD_RULES.every((rule) => rule.test(value))

export const signUpSchema = z.object({
  companyName: z.string().trim().min(1, 'Enter your company name.'),
  email,
  industry: z.string().min(1, 'Select your industry.'),
  password: z.string().refine(meetsPasswordRules, 'Password does not meet all the requirements.'),
})

const otpCode = z.string().regex(new RegExp(`^\\d{${OTP_LENGTH}}$`), `Enter the ${OTP_LENGTH}-digit code from your email.`)

export const otpSchema = z.object({ code: otpCode })

export const resetPasswordSchema = z
  .object({
    code: otpCode,
    password: z.string().refine(meetsPasswordRules, 'Password does not meet all the requirements.'),
    confirmPassword: z.string().min(1, 'Confirm your new password.'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords don’t match.',
    path: ['confirmPassword'],
  })
