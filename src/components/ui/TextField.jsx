import FieldError from './FieldError.jsx'
import PasswordInput from './PasswordInput.jsx'
import { fieldSizes } from './fieldStyles.js'

/**
 * Label + text input. Extra props (type, value, onChange, required, ref…) go to the <input>,
 * so it works with react-hook-form's `register()`. `type="password"` adds a show/hide eye button.
 * `size` is "sm" (default, auth forms) or "md" (dashboard dialogs).
 * `error` is an optional validation message shown under the input.
 * `className` styles the wrapper; `inputClassName` adds classes to the <input> itself.
 */
export default function TextField({ id, label, size = 'sm', error, className = '', inputClassName = '', ...inputProps }) {
  const classes = fieldSizes[size] ?? fieldSizes.sm
  const errorId = error ? `${id}-error` : undefined
  const fieldProps = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': errorId,
    ...inputProps,
  }

  return (
    <div className={className}>
      <label htmlFor={id} className={classes.label}>
        {label}
      </label>
      {inputProps.type === 'password' ? (
        <PasswordInput
          {...fieldProps}
          wrapperClassName={classes.offset}
          className={`${classes.box} ${inputClassName}`}
        />
      ) : (
        <input {...fieldProps} className={`${classes.box} ${classes.offset} ${inputClassName}`} />
      )}
      <FieldError id={errorId} message={error} />
    </div>
  )
}
