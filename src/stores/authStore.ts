
import { create } from 'zustand'

interface AuthState {
    accessToken: string | null
    nickname: string | null
    regionCode: string | null
    isLoggedIn: boolean

    login: (accessToken: string, nickname: string, regionCode: string) => void
    logout: () => void
}

const useAuthStore = create<AuthState>((set) => ({
    accessToken: null,
    nickname: null,
    regionCode: null,
    isLoggedIn: false,

    login: (accessToken, nickname, regionCode) => set({
        accessToken,
        nickname,
        regionCode,
        isLoggedIn: true,
    }),

    logout: () => set({
        accessToken: null,
        nickname: null,
        regionCode: null,
        isLoggedIn: false,
    }),
}))

export default useAuthStore
