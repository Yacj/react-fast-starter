export const APP_ENV = import.meta.env.VITE_APP_ENV
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
export const APP_TITLE = import.meta.env.VITE_APP_TITLE

export const isDev = APP_ENV === 'dev'
export const isTest = APP_ENV === 'test'
export const isProduction = APP_ENV === 'production'

export const AUTH_GUARD_ENABLED = (import.meta.env.VITE_AUTH_GUARD ?? 'on') !== 'off'