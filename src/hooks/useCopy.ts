import { useCallback, useEffect, useRef, useState } from 'react'

export function useCopy(text: string) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this address:', text)
    }
  }, [text])

  return { copied, copy }
}
