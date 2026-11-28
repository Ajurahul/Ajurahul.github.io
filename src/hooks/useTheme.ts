import { useCallback, useState } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this visit.
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0c0d10' : '#fafaf9')
    setDark(next)
  }, [])

  return { dark, toggle }
}
