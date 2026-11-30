/** Validation message under a form field. Renders nothing without a message. */
export default function FieldError({ id, message }) {
  if (!message) return null

  return (
    <p id={id} role="alert" className="mt-1.5 text-[12px]/[16px] text-red-600">
      {message}
    </p>
  )
}
