import { PASSWORD_RULES } from '../schemas.js'

/**
 * Live list of the sign-up password rules: green with a tick once a rule
 * passes, red with a cross until then.
 */
export default function PasswordChecklist({ id, password }) {
  return (
    <ul id={id} aria-label="Password requirements" className="mt-2.5 space-y-1 text-[12px]/[16px]">
      {PASSWORD_RULES.map((rule) => {
        const met = rule.test(password)
        return (
          <li key={rule.id} className={`flex items-center gap-1.5 ${met ? 'text-positive' : 'text-red-600'}`}>
            <span aria-hidden className="w-3 shrink-0 text-center font-bold">
              {met ? '✓' : '✕'}
            </span>
            {rule.label}
            <span className="sr-only">{met ? '(met)' : '(not met)'}</span>
          </li>
        )
      })}
    </ul>
  )
}
