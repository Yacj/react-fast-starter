/// <reference types="vite/client" />
/// <reference types="vite-plugin-svg-icons/client" />

declare module 'virtual:svg-icons-register'

interface ImportMetaEnv {
  readonly VITE_APP_ENV: 'dev' | 'test' | 'production'
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_TITLE: string
  readonly VITE_AUTH_GUARD?: 'on' | 'off'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare const __APP_ENV__: ImportMetaEnv['VITE_APP_ENV']