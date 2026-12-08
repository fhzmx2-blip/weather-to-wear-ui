
import api from './axiosInstance'

export interface ClothingData {
    closet_id: number
    member_id: string
    category_code: string
    clothing_name: string
    description: string | null
    created_at: string
}

export interface ClothingRequest {
    category_code: string
    clothing_name: string
    description: string
}

export const getMyClothing = async (
    sort: string = 'date'
): Promise<ClothingData[]> => {
    const response = await api.get<ClothingData[]>('/api/closet', {
        params: { sort },
    })

    return response.data
}

export const insertClothing = async (
    clothing: ClothingRequest
): Promise<void> => {
    await api.post('/api/closet', clothing)
}

export const deleteClothing = async (
    closetId: number
): Promise<void> => {
    await api.delete(`/api/closet/${closetId}`)
}
