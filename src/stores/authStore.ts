import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
    accessToken: string | null
    memberId: string | null
    nickname: string | null
    regionCode: string | null
    isLoggedIn: boolean

    login: (
        accessToken: string,
        memberId: string,
        nickname: string,
        regionCode: string
    ) => void

    logout: () => void
}

const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            accessToken: null,
            memberId: null,
            nickname: null,
            regionCode: null,
            isLoggedIn: false,

            login: (accessToken, memberId, nickname, regionCode) =>
                set({
                    accessToken,
                    memberId,
                    nickname,
                    regionCode,
                    isLoggedIn: true,
                }),

            logout: () =>
                set({
                    accessToken: null,
                    memberId: null,
                    nickname: null,
                    regionCode: null,
                    isLoggedIn: false,
                }),
        }),
        {
            name: 'weather-to-wear-auth',
        }
    )
)

export default useAuthStore