import axios from 'axios'
import useAuthStore from '../stores/authStore'

const api = axios.create({
    baseURL: 'http://localhost:8090',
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


export default api