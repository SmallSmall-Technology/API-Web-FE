import { useCallback, useEffect, useState } from 'react'

/**
 * Seconds left until a deadline `seconds` from now, updated every second.
 * `restart()` starts the countdown again, e.g. after a new code is sent.
 */
export function useCountdown(seconds) {
  const [endsAt, setEndsAt] = useState(() => Date.now() + seconds * 1000)
  const [now, setNow] = useState(() => Date.now())

  const remaining = Math.max(0, Math.ceil((endsAt - now) / 1000))
  const done = remaining === 0

  useEffect(() => {
    if (done) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [done])

  const restart = useCallback(() => {
    const start = Date.now()
    setNow(start)
    setEndsAt(start + seconds * 1000)
  }, [seconds])

  return { remaining, restart }
}

/** 559 → "09:19" */
export function formatCountdown(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const secs = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${secs}`
}
