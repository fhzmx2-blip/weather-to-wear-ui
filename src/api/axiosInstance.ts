import axios from 'axios'
import useAuthStore from '../stores/authStore'

const api = axios.create({
    //로컬 돌릴 땐 이 주소로
    baseURL: 'http://localhost:8090',

    // 배포 시 사용
    // baseURL: '/',
    headers: {
        'Content-Type': 'application/json',
    },
})


api.interceptors.request.use((config) => {
    const accessToken = useAuthStore.getState().accessToken
    const method = config.method?.toLowerCase()
    const url = config.url ?? ''

    const isPublicGet =
        method === 'get' &&
        (
            url === '/api/weather' ||
            url === '/api/recommend/weather' ||
            url === '/api/board' ||
            /^\/api\/board\/\d+$/.test(url) ||
            /^\/api\/board\/\d+\/comments$/.test(url)
        )

    if (isPublicGet) {
        delete config.headers.Authorization
        return config
    }

    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
    }

    return config
})

// 응답 인터셉터
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status
        const accessToken = useAuthStore.getState().accessToken

        if (status === 401 && accessToken) {
            useAuthStore.getState().logout()
        }

        return Promise.reject(error)
    }
)


export default api