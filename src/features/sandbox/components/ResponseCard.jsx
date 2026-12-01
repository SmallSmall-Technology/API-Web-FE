import { Card, CardHeader } from '@/components/ui/Card.jsx'
import CodeBlock from '@/components/ui/CodeBlock.jsx'
import sparklesIcon from '@/assets/icons/sparkles.svg'

/**
 * "Response" card. Shows a prompt until a request is sent, then the sandbox's answer.
 * `response` is { status, statusText, durationMs, body }; `error` is a failed send.
 */
export default function ResponseCard({ response, error, isPending }) {
  const summary = response && (
    <span className="font-mono text-[12px]/[15px] text-ink-soft">
      {response.status} {response.statusText} · {response.durationMs} ms
    </span>
  )

  return (
    <Card aria-busy={isPending}>
      {/* 49px tall in the design. */}
      <CardHeader title="Response" action={summary} className="py-[15px]!" />

      {isPending && <p className="px-4 py-6 text-[14px]/[18px] text-ink-soft sm:px-7.5">Sending request…</p>}

      {!isPending && error && (
        <p role="alert" className="px-4 py-6 text-[14px]/[18px] text-red-600 sm:px-7.5">
          {error.message || 'Could not send the request. Please try again.'}
        </p>
      )}

      {!isPending && !error && response && (
        <div className="px-4 py-6 sm:px-7.5">
          <CodeBlock code={response.body} language="JSON" />
        </div>
      )}

      {!isPending && !error && !response && (
        <div className="flex flex-col items-center gap-[13px] px-4 pt-[68px] pb-[83px] text-center">
          <img src={sparklesIcon} alt="" width="22" height="22" />
          <p className="text-[14px]/[18px] text-ink-soft">Send a request to see the sandbox response.</p>
        </div>
      )}
    </Card>
  )
}
