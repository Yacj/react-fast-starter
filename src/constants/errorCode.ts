export type ErrorCodeAction = 'silent' | 'toast' | 'redirectLogin' | 'logout' | 'forbidden'

export interface ErrorCodeEntry {
  message: string
  action?: ErrorCodeAction
}

export const SUCCESS_CODES = new Set<number>([0, 200])

export const ERROR_CODE_MAP: Record<number, ErrorCodeEntry> = {
  400: { message: '请求参数有误', action: 'toast' },
  401: { message: '登录状态已失效，请重新登录', action: 'redirectLogin' },
  403: { message: '没有访问权限', action: 'forbidden' },
  404: { message: '资源不存在', action: 'toast' },
  408: { message: '请求超时，请稍后重试', action: 'toast' },
  409: { message: '资源冲突，请刷新后重试', action: 'toast' },
  422: { message: '提交内容校验失败', action: 'toast' },
  429: { message: '操作过于频繁，请稍后再试', action: 'toast' },
  500: { message: '服务器开了个小差，请稍后重试', action: 'toast' },
  502: { message: '网关异常', action: 'toast' },
  503: { message: '服务暂不可用', action: 'toast' },
  504: { message: '网关超时', action: 'toast' },

  10001: { message: '账号或密码错误', action: 'toast' },
  10002: { message: '账号已被禁用', action: 'logout' },
  10003: { message: '验证码错误或已过期', action: 'toast' },
  10100: { message: '文件类型不被允许', action: 'toast' },
  10101: { message: '文件大小超出限制', action: 'toast' },
  10102: { message: '文件上传失败', action: 'toast' },
  10103: { message: '文件下载失败', action: 'toast' },
}

export const FALLBACK_ERROR_MESSAGE = '请求失败，请稍后再试'

export const getErrorEntry = (code: number | undefined): ErrorCodeEntry | undefined => {
  if (code === undefined || code === null) {
    return undefined
  }

  return ERROR_CODE_MAP[code]
}

export const getErrorMessage = (code: number | undefined, fallback?: string) => {
  const entry = getErrorEntry(code)

  if (entry?.message) {
    return entry.message
  }

  return fallback || FALLBACK_ERROR_MESSAGE
}

export const getErrorAction = (code: number | undefined): ErrorCodeAction | undefined => {
  return getErrorEntry(code)?.action
}