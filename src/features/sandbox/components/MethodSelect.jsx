import angleSmallDown from '@/assets/icons/angle-small-down-15.svg'
import { httpMethods } from '../examples.js'

/** HTTP method dropdown. Padding + border + 20px line height give the 40px Figma height. */
export default function MethodSelect({ id, value, onChange }) {
  return (
    <div className="relative w-[128px] shrink-0">
      <label htmlFor={id} className="sr-only">
        HTTP method
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full cursor-pointer appearance-none rounded-[7px] border border-edge bg-white py-[9px] pr-9 pl-[14px] font-mono text-[16px]/[20px] text-ink-soft outline-none focus:border-ink"
      >
        {httpMethods.map((method) => (
          <option key={method} value={method}>
            {method}
          </option>
        ))}
      </select>
      <img
        src={angleSmallDown}
        alt=""
        width="15"
        height="15"
        className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2"
      />
    </div>
  )
}
