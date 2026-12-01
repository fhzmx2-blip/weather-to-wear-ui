import { create } from 'zustand'

interface AuthState {
    accessToken: string | null
    nickname: string | null
    isLoggedIn: boolean

    login: (accessToken: string, nickname: string) => void
    logout: () => void
}

const useAuthStore = create<AuthState>((set) => ({
    accessToken: null,
    nickname: null,
    isLoggedIn: false,

    login: (accessToken, nickname) => set({
        accessToken,
        nickname,
        isLoggedIn: true,
    }),

    logout: () => set({
        accessToken: null,
        nickname: null,
        isLoggedIn: false,
    }),
}))

export default useAuthStore