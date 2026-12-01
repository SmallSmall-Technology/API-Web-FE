import FieldError from '@/components/ui/FieldError.jsx'

/**
 * "Request body" label and a JSON text area. Long lines scroll sideways instead of wrapping.
 * 12 rows of 16px + padding + border give the 229px Figma height.
 */
export default function RequestBodyEditor({ id, value, onChange, error }) {
  const errorId = error ? `${id}-error` : undefined

  return (
    <div>
      <label htmlFor={id} className="block pl-[11px] text-[14px]/[18px] font-semibold text-ink-soft">
        Request body
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={12}
        wrap="off"
        spellCheck={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        className="mt-[11px] block w-full resize-y rounded-[15px] border border-edge bg-[#fbfbfb] px-5 pt-[18px] pb-[17px] font-mono text-[12px]/[16px] font-medium text-ink outline-none focus:border-ink"
      />
      <FieldError id={errorId} message={error} />
    </div>
  )
}
