export interface UserInfo {
  id: string
  username: string
  nickname: string
  email: string
  avatar?: string
}

export interface UserState {
  userInfo: UserInfo | null
  token: string
  setUserInfo: (userInfo: UserInfo | null) => void
  setToken: (token: string) => void
  clearUser: () => void
}