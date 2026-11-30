import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './theme.js'

/**
 * Dark-mode-first theme provider.
 * - Defaults to dark, honours a previously saved `light` preference.
 * - Persists every change to localStorage("theme").
 * - The inline script in index.html applies the class before first paint,
 *   this effect keeps <html> in sync afterwards.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme

    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#020617' : '#2563eb')
    }

    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable — theme simply won't persist */
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
