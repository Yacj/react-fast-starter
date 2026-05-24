import { useEffect, type ReactNode } from 'react'
import { useThemeStore, resolveTheme } from '@/stores/theme'
import { applyResolvedToDom } from '@/app/theme/transition'
import { notifyThemeAdapters } from '@/app/theme/adapter'

interface ThemeProviderProps {
  children: ReactNode
}

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const mode = useThemeStore((state) => state.mode)
  const resolved = useThemeStore((state) => state.resolved)
  const setResolved = useThemeStore((state) => state.setResolved)

  useEffect(() => {
    applyResolvedToDom(resolved)
    notifyThemeAdapters(resolved)
  }, [resolved])

  useEffect(() => {
    if (mode !== 'system' || typeof window === 'undefined' || !window.matchMedia) {
      return
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => {
      setResolved(resolveTheme('system'))
    }
    media.addEventListener('change', handler)
    return () => {
      media.removeEventListener('change', handler)
    }
  }, [mode, setResolved])

  return <>{children}</>
}

export default ThemeProvider