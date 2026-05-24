import request from '@/services/request'
import type { ApiResponse } from '@/types/request'
import type { UserInfo } from '@/types/user'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  userInfo: UserInfo
}

export const login = (data: LoginParams): Promise<ApiResponse<LoginResult>> => {
  return request.post<LoginResult, LoginParams>('/user/login', data)
}

export const getUserInfo = (): Promise<ApiResponse<UserInfo>> => {
  return request.get<UserInfo>('/user/profile')
}

export const logout = (): Promise<ApiResponse<null>> => {
  return request.post<null>('/user/logout')
}