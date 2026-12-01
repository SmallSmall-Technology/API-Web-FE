/** White bordered panel used for dashboard content. */
export function Card({ className = "", children, ...props }) {
  return (
    <section className={`flex flex-col rounded-[15px] border border-edge bg-white ${className}`} {...props}>
      {children}
    </section>
  );
}

/**
 * Card title row with an optional subtitle, an optional action on the right and a divider underneath.
 * Padding is set so both versions are 59px tall, as in the design.
 * `className` adds classes to the row, e.g. different padding for another height.
 */
export function CardHeader({ title, subtitle, action, className = "" }) {
  return (
    <header
      className={`flex items-center justify-between gap-3 border-b border-edge-strong px-7.5 ${subtitle ? "py-2.5" : "py-5"} ${className}`}
    >
      <div className="flex min-w-0 flex-col gap-1.25">
        <h2 className="text-[14px]/[18px] font-semibold text-ink">{title}</h2>
        {subtitle && <p className="text-[12px]/[15px] text-ink-soft">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
