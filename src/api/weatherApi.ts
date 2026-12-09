
import api from './axiosInstance'

export interface WeatherData {
    region_code: string
    time: string
    temperature: number
    apparent_temperature: number
    relative_humidity: number
    precipitation_mm: number
    precipitation_probability: number
    weather_code: number
    wind_speed: number
}

export const getWeather = async (
    regionCode: string
): Promise<WeatherData[]> => {
    const response = await api.get<WeatherData[]>('/api/weather', {
        params: {
            regionCode,
        },
    })

    return response.data
}



export const getTodayRecommendation = async (
    regionCode: string
): Promise<string> => {
    const response = await api.get<string>('/api/recommend/weather', {
        params: {
            regionCode,
        },
    })

    return response.data
}

export const getClosetRecommendation = async (
    regionCode: string,
    userPrompt?: string
): Promise<string> => {
    const response = await api.get<string>('/api/recommend/closet', {
        params: {
            regionCode,
            userPrompt,
        },
    })

    return response.data
}

