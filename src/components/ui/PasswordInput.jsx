import { useState } from 'react'

// Paths from assets/icons/eye.svg, inlined so a slash can be added for the "hide" state.
function EyeIcon({ slashed }) {
  return (
    <svg width="16" height="16" viewBox="-1 -3.125 15.0188 15" fill="none" aria-hidden>
      <path
        d="M6.50625 0C3.80625 0 1.50625 2.08125 0.21875 4.03125L0 4.375L0.225 4.71875C1.50625 6.66875 3.80625 8.75 6.50625 8.75C9.20625 8.75 11.5062 6.66875 12.7937 4.71875L13.0188 4.375L12.7937 4.03125C11.5062 2.08125 9.20625 0 6.50625 0ZM6.50625 7.5C4.45625 7.5 2.625 5.94375 1.50625 4.375C2.63125 2.80625 4.4625 1.25 6.50625 1.25C8.55 1.25 10.3875 2.80625 11.5063 4.375C10.3875 5.94375 8.55625 7.5 6.50625 7.5Z"
        fill="currentColor"
      />
      <path
        d="M6.50625 1.875C5.12554 1.875 4.00625 2.99429 4.00625 4.375C4.00625 5.75571 5.12554 6.875 6.50625 6.875C7.88696 6.875 9.00625 5.75571 9.00625 4.375C9.00625 2.99429 7.88696 1.875 6.50625 1.875ZM6.50625 5.625C5.81589 5.625 5.25625 5.06536 5.25625 4.375C5.25625 3.68464 5.81589 3.125 6.50625 3.125C7.19661 3.125 7.75625 3.68464 7.75625 4.375C7.75625 5.06536 7.19661 5.625 6.50625 5.625Z"
        fill="currentColor"
      />
      {slashed && <path d="M1 -1.5L12 10.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />}
    </svg>
  )
}

/**
 * Password <input> with an eye button that shows or hides what was typed.
 * Extra props (id, value, onChange, ref from react-hook-form's `register()`…) go to the <input>.
 * `className` styles the <input>; `wrapperClassName` styles the box around it (e.g. margins).
 */
export default function PasswordInput({ id, className = '', wrapperClassName = '', ...inputProps }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className={`relative ${wrapperClassName}`}>
      <input id={id} {...inputProps} type={visible ? 'text' : 'password'} className={`${className} pr-10`} />
      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-controls={id}
        className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center rounded-r-[5px] text-ink transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
      >
        <EyeIcon slashed={visible} />
      </button>
    </div>
  )
}
