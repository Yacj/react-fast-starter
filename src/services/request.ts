import axios, {
  AxiosError,
  AxiosHeaders,
  CanceledError,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import type { ApiResponse } from '@/types/request'
import { useUserStore } from '@/stores/user'
import { API_BASE_URL } from '@/utils/env'
import {
  FALLBACK_ERROR_MESSAGE,
  SUCCESS_CODES,
  getErrorAction,
  getErrorMessage,
} from '@/constants/errorCode'

type RequestConfig<D = unknown> = AxiosRequestConfig<D> & {
  dedupe?: boolean
  requestKey?: string
}

type InternalRequestConfig<D = unknown> = InternalAxiosRequestConfig<D> & {
  dedupe?: boolean
  requestKey?: string
}

const pendingRequestMap = new Map<string, AbortController>()

const buildLoginRedirect = () => {
  const { pathname, search, hash } = window.location
  if (pathname === '/login') {
    return '/login'
  }
  const target = `${pathname}${search}${hash}` || '/'
  const params = new URLSearchParams()
  params.set('redirect', target)
  return `/login?${params.toString()}`
}

const redirectToLogin = () => {
  if (window.location.pathname === '/login') {
    return
  }
  window.location.href = buildLoginRedirect()
}

const clearUserAndRedirect = () => {
  useUserStore.getState().clearUser()
  redirectToLogin()
}

const serializeValue = (value: unknown) => {
  if (value === undefined || value === null) {
    return ''
  }

  if (typeof value === 'string') {
    return value
  }

  try {
    return JSON.stringify(value)
  } catch {
    return String(value)
  }
}

const buildRequestKey = (config: Pick<RequestConfig, 'method' | 'url' | 'params' | 'data'>) => {
  return [
    config.method?.toUpperCase() ?? 'GET',
    config.url ?? '',
    serializeValue(config.params),
    serializeValue(config.data),
  ].join('&')
}

const removePendingRequest = (requestKey?: string) => {
  if (!requestKey) {
    return
  }

  pendingRequestMap.delete(requestKey)
}

const cancelPendingRequest = (requestKey: string, reason: string) => {
  const controller = pendingRequestMap.get(requestKey)

  if (!controller) {
    return
  }

  controller.abort(reason)
  pendingRequestMap.delete(requestKey)
}

const unwrapResponse = <T>(response: AxiosResponse<ApiResponse<T>>) => {
  const payload = response.data

  if (SUCCESS_CODES.has(payload.code)) {
    return payload
  }

  const action = getErrorAction(payload.code)
  const message = getErrorMessage(payload.code, payload.message)

  if (action === 'redirectLogin' || action === 'logout' || payload.code === 401) {
    clearUserAndRedirect()
  }

  throw new Error(message)
}

const service = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

service.interceptors.request.use((config: InternalRequestConfig) => {
  const token = useUserStore.getState().token
  const headers = AxiosHeaders.from(config.headers)
  const requestKey = buildRequestKey(config)
  const enableDedupe = config.dedupe !== false

  config.requestKey = requestKey
  config.headers = headers

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  if (enableDedupe) {
    cancelPendingRequest(requestKey, `duplicate-request:${requestKey}`)
  }

  const controller = new AbortController()
  config.signal = controller.signal
  pendingRequestMap.set(requestKey, controller)

  return config
})

service.interceptors.response.use(
  (response) => {
    const config = response.config as InternalRequestConfig
    removePendingRequest(config.requestKey)
    return response
  },
  (error: AxiosError<ApiResponse<unknown>>) => {
    const config = error.config as InternalRequestConfig | undefined
    removePendingRequest(config?.requestKey)

    if (error instanceof CanceledError || error.code === 'ERR_CANCELED') {
      return Promise.reject(new Error(error.message || '请求已取消'))
    }

    const status = error.response?.status
    const bizCode = error.response?.data?.code
    const action = getErrorAction(bizCode) ?? getErrorAction(status)

    if (status === 401 || action === 'redirectLogin' || action === 'logout') {
      clearUserAndRedirect()
    }

    const message =
      getErrorMessage(bizCode, error.response?.data?.message) ||
      getErrorMessage(status, error.message) ||
      FALLBACK_ERROR_MESSAGE
    return Promise.reject(new Error(message))
  },
)

const request = {
  raw: service,
  get<T>(url: string, config?: RequestConfig) {
    return service.get<ApiResponse<T>>(url, config).then(unwrapResponse)
  },
  post<T, D = unknown>(url: string, data?: D, config?: RequestConfig<D>) {
    return service.post<ApiResponse<T>, AxiosResponse<ApiResponse<T>>, D>(url, data, config).then(unwrapResponse)
  },
  put<T, D = unknown>(url: string, data?: D, config?: RequestConfig<D>) {
    return service.put<ApiResponse<T>, AxiosResponse<ApiResponse<T>>, D>(url, data, config).then(unwrapResponse)
  },
  delete<T>(url: string, config?: RequestConfig) {
    return service.delete<ApiResponse<T>>(url, config).then(unwrapResponse)
  },
  cancelAll(reason = 'manual-cancel') {
    pendingRequestMap.forEach((controller) => {
      controller.abort(reason)
    })
    pendingRequestMap.clear()
  },
  cancelByKey(requestKey: string, reason = 'manual-cancel') {
    cancelPendingRequest(requestKey, reason)
  },
  buildRequestKey,
}

export default request