import { useId } from 'react'
import Button from '@/components/ui/Button.jsx'
import { Card, CardHeader } from '@/components/ui/Card.jsx'
import FieldError from '@/components/ui/FieldError.jsx'
import { EnvironmentBadge } from '@/features/credentials'
import playIcon from '@/assets/icons/play.svg'
import HeaderRow from './HeaderRow.jsx'
import MethodSelect from './MethodSelect.jsx'
import RequestBodyEditor from './RequestBodyEditor.jsx'

/**
 * "Build request" card: method, path, Send, the sandbox headers and the request body.
 * `request` is { method, path, body }; `onChange` receives the fields that changed.
 * `errors` is { path, body } validation messages.
 */
export default function RequestBuilderCard({ host, headers, request, errors = {}, onChange, onSend, isSending }) {
  const id = useId()
  const pathErrorId = errors.path ? `${id}-path-error` : undefined

  function handleSubmit(event) {
    event.preventDefault()
    onSend()
  }

  return (
    <Card>
      {/* 64px tall in the design, with the badge 21px from the edge. */}
      <CardHeader
        title="Build request"
        subtitle={<span className="font-mono">{host}</span>}
        action={<EnvironmentBadge environment="sandbox" size="sm" />}
        className="py-[12.5px]! sm:pr-[21px]!"
      />

      <form noValidate onSubmit={handleSubmit} className="px-4 pt-7 pb-[35px] sm:px-7.5">
        <div className="flex flex-wrap items-start gap-2">
          <MethodSelect id={`${id}-method`} value={request.method} onChange={(method) => onChange({ method })} />

          <label htmlFor={`${id}-path`} className="sr-only">
            Endpoint path
          </label>
          <input
            id={`${id}-path`}
            value={request.path}
            onChange={(event) => onChange({ path: event.target.value })}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={errors.path ? true : undefined}
            aria-describedby={pathErrorId}
            className="min-w-[180px] flex-1 rounded-[7px] border border-edge bg-white py-[9.5px] pr-3 pl-[27px] font-mono text-[12px]/[15px] text-ink outline-none focus:border-ink"
          />

          <Button type="submit" size="compact" disabled={isSending} className="w-[93px] gap-[7px]! px-0!">
            <img src={playIcon} alt="" width="20" height="20" />
            {isSending ? 'Sending' : 'Send'}
          </Button>
        </div>
        <FieldError id={pathErrorId} message={errors.path} />

        <dl className="mt-2 flex flex-col gap-[11px]">
          {headers.map((header) => (
            <HeaderRow key={header.name} name={header.name} value={header.value} />
          ))}
        </dl>

        <div className="mt-[23px]">
          <RequestBodyEditor
            id={`${id}-body`}
            value={request.body}
            onChange={(body) => onChange({ body })}
            error={errors.body}
          />
        </div>
      </form>
    </Card>
  )
}
