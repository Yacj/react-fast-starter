export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

export interface PaginationParams {
  page: number
  pageSize: number
}

export interface PaginationResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

export interface UploadOptions {
  url: string
  file: File | Blob
  filename?: string
  fieldName?: string
  data?: Record<string, string | Blob>
  headers?: Record<string, string>
  onProgress?: (percent: number, loaded: number, total: number) => void
  signal?: AbortSignal
  timeout?: number
}

export interface DownloadOptions {
  url: string
  method?: 'GET' | 'POST'
  params?: Record<string, unknown>
  data?: unknown
  headers?: Record<string, string>
  filename?: string
  onProgress?: (percent: number, loaded: number, total: number) => void
  signal?: AbortSignal
  timeout?: number
  saveAs?: boolean
}