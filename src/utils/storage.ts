export const STORAGE_KEYS = {
  TOKEN: 'REACT_FAST_STARTER_TOKEN',
  HOME_NOTE: 'REACT_FAST_STARTER_HOME_NOTE',
  THEME_MODE: 'REACT_FAST_STARTER_THEME_MODE',
} as const

export const getStorage = <T>(key: string, fallbackValue?: T): T | null => {
  try {
    const value = window.localStorage.getItem(key)

    if (value === null) {
      return fallbackValue ?? null
    }

    return JSON.parse(value) as T
  } catch {
    return fallbackValue ?? null
  }
}

export const setStorage = <T>(key: string, value: T) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    return
  }
}

export const removeStorage = (key: string) => {
  try {
    window.localStorage.removeItem(key)
  } catch {
    return
  }
}

export const clearStorage = () => {
  try {
    window.localStorage.clear()
  } catch {
    return
  }
}