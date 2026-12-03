import { useCallback, useEffect, useState } from 'react'

export function useTheme() {
  // Server and first client render both assume dark (the site default), then sync with the real class.
  const [dark, setDark] = useState(true)
  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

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
