/** "POST" → "Post", as in the design. */
function formatMethod(method) {
  return method.charAt(0) + method.slice(1).toLowerCase()
}

/**
 * One past request: method pill, path and status code. Clicking it loads the request into the builder.
 * Padding + border + the 22px pill give the 30px Figma height.
 */
export default function HistoryRow({ entry, onSelect }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(entry)}
        aria-label={`Load ${entry.method} ${entry.path} (status ${entry.status})`}
        className="flex w-full cursor-pointer items-center gap-3 rounded-[7px] border border-edge bg-[#fbfbfb] py-[3px] pr-[18px] pl-1 text-left transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <span className="w-[44px] shrink-0 rounded-[10px] bg-[#f5f5f5] py-1 text-center font-mono text-[10px]/[14px] text-ink">
          {formatMethod(entry.method)}
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-[11px]/[14px] text-ink-soft">{entry.path}</span>
        <span className="shrink-0 font-mono text-[11px]/[14px] text-ink">{entry.status}</span>
      </button>
    </li>
  )
}
