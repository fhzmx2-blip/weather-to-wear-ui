
import api from './axiosInstance'

// 회원가입 요청 데이터
export interface SignupRequest {
    member_id: string
    password: string
    nickname: string
    gender: string
    region_code: string
}

// 회원가입 응답 데이터
export interface SignupResponse {
    message: string
}

// 로그인 요청 데이터
export interface LoginRequest {
    member_id: string
    password: string
}

// 로그인 응답 데이터
export interface LoginResponse {
    accessToken: string
    member_id: string
    nickname: string
    region_code: string
}

// 회원정보 조회 응답 데이터
export interface MyInfo {
    member_id: string
    nickname: string
    gender: string
    region_code: string
    created_at: string
}

// 회원정보 수정 요청 데이터
export interface UpdateMyInfoRequest {
    nickname: string
    gender: string
    region_code: string
    currentPassword?: string
    newPassword?: string
}

// 회원가입
export const signup = async (
    data: SignupRequest
): Promise<SignupResponse> => {
    const response = await api.post<SignupResponse>(
        '/api/auth/signup',
        data
    )
    return response.data
}

// 로그인
export const login = async (
    data: LoginRequest
): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(
        '/api/auth/login',
        data
    )
    return response.data
}

// 내 회원정보 조회
export const getMyInfo = async (): Promise<MyInfo> => {
    const response = await api.get<MyInfo>('/api/auth/me')
    return response.data
}

// 내 회원정보 수정
export const updateMyInfo = async (
    data: UpdateMyInfoRequest
): Promise<void> => {
    await api.put('/api/auth/me', data)
}

// 회원 탈퇴
export const withdraw = async (): Promise<void> => {
    await api.delete('/api/auth/withdraw')
}
