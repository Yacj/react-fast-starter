import { create } from 'zustand'
import type { UserState } from '@/types/user'
import { getStorage, removeStorage, setStorage, STORAGE_KEYS } from '@/utils/storage'

const initialToken = getStorage<string>(STORAGE_KEYS.TOKEN, '') ?? ''

export const useUserStore = create<UserState>((set) => ({
  userInfo: null,
  token: initialToken,
  setUserInfo: (userInfo) => {
    set({ userInfo })
  },
  setToken: (token) => {
    setStorage(STORAGE_KEYS.TOKEN, token)
    set({ token })
  },
  clearUser: () => {
    removeStorage(STORAGE_KEYS.TOKEN)
    set({ token: '', userInfo: null })
  },
}))