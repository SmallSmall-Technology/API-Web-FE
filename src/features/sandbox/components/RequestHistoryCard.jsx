import { Card, CardHeader } from '@/components/ui/Card.jsx'
import HistoryRow from './HistoryRow.jsx'

/** "Request history" card. `onSelect` receives the entry that was clicked. */
export default function RequestHistoryCard({ history, isPending, error, onSelect }) {
  return (
    <Card>
      {/* 64px tall in the design, with the title 20px from the edge. */}
      <CardHeader title="Request history" className="px-5! py-[22.5px]!" />

      <div className="px-[13px] pt-[14px] pb-3">
        {isPending && <p className="px-1 text-[14px]/[18px] text-muted">Loading…</p>}

        {error && (
          <p role="alert" className="px-1 text-[14px]/[18px] text-red-600">
            {error.message || 'Could not load the request history.'}
          </p>
        )}

        {history?.length === 0 && <p className="px-1 text-[14px]/[18px] text-ink-soft">No requests yet.</p>}

        {history?.length > 0 && (
          <ul className="flex flex-col gap-[9px]">
            {history.map((entry) => (
              <HistoryRow key={entry.id} entry={entry} onSelect={onSelect} />
            ))}
          </ul>
        )}
      </div>
    </Card>
  )
}
