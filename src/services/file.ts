import type { AxiosProgressEvent, AxiosResponse } from 'axios'
import request from '@/services/request'
import type { ApiResponse, DownloadOptions, UploadOptions } from '@/types/request'
import { FALLBACK_ERROR_MESSAGE, getErrorMessage } from '@/constants/errorCode'

const buildProgressHandler = (
  handler?: (percent: number, loaded: number, total: number) => void,
) => {
  if (!handler) {
    return undefined
  }
  return (event: AxiosProgressEvent) => {
    const total = event.total ?? 0
    const loaded = event.loaded ?? 0
    const percent = total > 0 ? Math.round((loaded / total) * 100) : 0
    handler(percent, loaded, total)
  }
}

const parseFilenameFromHeader = (header?: string) => {
  if (!header) {
    return ''
  }
  const utf8Match = /filename\*=UTF-8''([^;]+)/i.exec(header)
  if (utf8Match?.[1]) {
    try {
      return decodeURIComponent(utf8Match[1].trim().replace(/^"|"$/g, ''))
    } catch {
      return utf8Match[1]
    }
  }
  const asciiMatch = /filename="?([^";]+)"?/i.exec(header)
  return asciiMatch?.[1] ?? ''
}

export const saveBlob = (blob: Blob, filename: string) => {
  const objectUrl = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = objectUrl
  anchor.download = filename
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
  setTimeout(() => URL.revokeObjectURL(objectUrl), 0)
}

export const uploadFile = <T = { url: string }>(options: UploadOptions) => {
  const {
    url,
    file,
    filename,
    fieldName = 'file',
    data,
    headers,
    onProgress,
    signal,
    timeout,
  } = options

  const formData = new FormData()
  if (file instanceof File && !filename) {
    formData.append(fieldName, file)
  } else {
    formData.append(fieldName, file, filename ?? (file instanceof File ? file.name : 'blob'))
  }
  if (data) {
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value)
    })
  }

  return request.post<T, FormData>(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      ...headers,
    },
    onUploadProgress: buildProgressHandler(onProgress),
    signal,
    timeout,
    dedupe: false,
  })
}

export interface DownloadResult {
  blob: Blob
  filename: string
}

export const downloadFile = async (options: DownloadOptions): Promise<DownloadResult> => {
  const {
    url,
    method = 'GET',
    params,
    data,
    headers,
    filename,
    onProgress,
    signal,
    timeout,
    saveAs = true,
  } = options

  let response: AxiosResponse<Blob | ApiResponse<unknown>>
  try {
    response = await request.raw.request<Blob | ApiResponse<unknown>>({
      url,
      method,
      params,
      data,
      headers,
      responseType: 'blob',
      signal,
      timeout,
      onDownloadProgress: buildProgressHandler(onProgress),
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : FALLBACK_ERROR_MESSAGE
    throw new Error(message, { cause: error })
  }

  const payload = response.data

  if (payload instanceof Blob && payload.type.includes('application/json')) {
    const text = await payload.text()
    try {
      const parsed = JSON.parse(text) as ApiResponse<unknown>
      throw new Error(getErrorMessage(parsed.code, parsed.message))
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error(FALLBACK_ERROR_MESSAGE, { cause: error })
    }
  }

  const blob = payload as Blob
  const finalName =
    filename ||
    parseFilenameFromHeader(response.headers?.['content-disposition'] as string | undefined) ||
    'download'

  if (saveAs) {
    saveBlob(blob, finalName)
  }

  return { blob, filename: finalName }
}