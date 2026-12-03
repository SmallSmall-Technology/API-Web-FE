/**
 * Builds `onFocus` handlers that hide error messages as soon as the user goes back to a field:
 * the field's own validation error, plus the server error under the form (e.g. "Invalid OTP").
 *
 *   const clearOnFocus = clearErrorsOnFocus(clearErrors, mutation)
 *   <input onFocus={clearOnFocus('email')} {...register('email')} />
 *
 * `clearErrors` comes from react-hook-form's useForm(); `mutations` are TanStack useMutation results.
 */
export function clearErrorsOnFocus(clearErrors, ...mutations) {
  return (name) => () => {
    clearErrors(name)
    // Only reset failed mutations: resetting a pending one would re-enable its submit button.
    for (const mutation of mutations) {
      if (mutation.isError) mutation.reset()
    }
  }
}
