/**
 * One read-only request header, e.g. "Authorization  Bearer sk_sandbox_…".
 * Use inside a <dl>. Padding + border + 15px line height give the 30px Figma height.
 */
export default function HeaderRow({ name, value }) {
  return (
    <div className="flex gap-3 rounded-[7px] border border-edge bg-[#fbfbfb] px-[10px] py-[6.5px] font-mono text-[12px]/[15px]">
      <dt className="w-[112px] shrink-0 text-ink">{name}</dt>
      <dd className="min-w-0 truncate text-ink-soft">{value}</dd>
    </div>
  )
}
