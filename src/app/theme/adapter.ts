import type { ResolvedTheme } from '@/stores/theme'

export interface ThemeChangePayload {
  resolved: ResolvedTheme
  previous: ResolvedTheme | null
}

export type ThemeAdapter = (payload: ThemeChangePayload) => void

const adapters = new Map<string, ThemeAdapter>()
let lastResolved: ResolvedTheme | null = null

export const registerThemeAdapter = (name: string, adapter: ThemeAdapter) => {
  adapters.set(name, adapter)
  if (lastResolved) {
    adapter({ resolved: lastResolved, previous: null })
  }
  return () => {
    adapters.delete(name)
  }
}

export const unregisterThemeAdapter = (name: string) => {
  adapters.delete(name)
}

export const notifyThemeAdapters = (resolved: ResolvedTheme) => {
  const previous = lastResolved
  lastResolved = resolved
  adapters.forEach((adapter) => {
    try {
      adapter({ resolved, previous })
    } catch (error) {
      console.warn('[theme adapter error]', error)
    }
  })
}

export const getCurrentResolvedTheme = () => lastResolved