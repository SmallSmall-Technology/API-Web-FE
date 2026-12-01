import { useEffect, useState } from 'react'
import duplicateIcon from '@/assets/icons/duplicate-20.svg'

/**
 * Grey code panel with a language label, a Copy button and the code underneath.
 * Long lines scroll sideways instead of wrapping.
 */
export default function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      // Clipboard can be blocked (e.g. insecure context); nothing else to do.
    }
  }

  return (
    <div className="rounded-[15px] border border-edge bg-[#fbfbfb]">
      <div className="flex items-center justify-between border-b border-edge-strong py-4 pr-6 pl-5">
        <span className="font-mono text-[12px]/[15px] font-bold text-subtle">{language}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${language}`}
          className="inline-flex cursor-pointer items-center gap-1.25 rounded-[3px] text-[14px]/[18px] text-ink transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <img src={duplicateIcon} alt="" width="20" height="20" />
          {copied ? 'Copied' : 'Copy'}
        </button>
        <span role="status" className="sr-only">
          {copied ? `${language} copied` : ''}
        </span>
      </div>
      <pre className="overflow-x-auto px-5 pt-5 pb-14.5 font-mono text-[12px]/[16px] font-bold text-ink">
        <code>{code}</code>
      </pre>
    </div>
  )
}
