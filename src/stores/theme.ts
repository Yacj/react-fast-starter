import { create } from 'zustand'
import { getStorage, setStorage, STORAGE_KEYS } from '@/utils/storage'

export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

interface ThemeState {
  mode: ThemeMode
  resolved: ResolvedTheme
  setMode: (mode: ThemeMode) => void
  setResolved: (resolved: ResolvedTheme) => void
  toggle: () => void
}

const readSystemPrefersDark = () => {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const resolveTheme = (mode: ThemeMode): ResolvedTheme => {
  if (mode === 'system') {
    return readSystemPrefersDark() ? 'dark' : 'light'
  }
  return mode
}

const initialMode = (getStorage<ThemeMode>(STORAGE_KEYS.THEME_MODE, 'system') ?? 'system') as ThemeMode

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: initialMode,
  resolved: resolveTheme(initialMode),
  setMode: (mode) => {
    setStorage(STORAGE_KEYS.THEME_MODE, mode)
    set({ mode, resolved: resolveTheme(mode) })
  },
  setResolved: (resolved) => {
    set({ resolved })
  },
  toggle: () => {
    const next: ResolvedTheme = get().resolved === 'dark' ? 'light' : 'dark'
    setStorage(STORAGE_KEYS.THEME_MODE, next)
    set({ mode: next, resolved: next })
  },
}))