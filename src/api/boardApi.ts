import api from './axiosInstance'

export interface BoardData {
    board_id: number
    board_number: number
    member_id: string
    nickname: string
    title: string
    content: string
    view_count: number
    image_url: string | null
    image_public_id: string | null
    image_size: number | null
    created_at: string
    updated_at: string
}

export interface BoardListResponse {
    list: BoardData[]
    currentPage: number
    totalPage: number
    startPage: number
    endPage: number
}

export const getBoardList = async (
    searchType: string = 'all',
    keyword: string = '',
    page: number = 1
): Promise<BoardListResponse> => {
    const response = await api.get<BoardListResponse>('/api/board', {
        params: { searchType, keyword, page },
    })

    return response.data
}

export const getMyBoardList = async (
    searchType: string = 'all',
    keyword: string = '',
    page: number = 1
): Promise<BoardListResponse> => {
    const response = await api.get<BoardListResponse>('/api/board/my/posts', {
        params: { searchType, keyword, page },
    })

    return response.data
}

export const getBoardDetail = async (
    boardId: number
): Promise<BoardData> => {
    const response = await api.get<BoardData>(`/api/board/${boardId}`)
    return response.data
}

export const writeBoard = async (
    title: string,
    content: string,
    file?: File
): Promise<void> => {
    const formData = new FormData()

    formData.append(
        'board',
        new Blob(
            [JSON.stringify({ title, content })],
            { type: 'application/json' }
        )
    )

    if (file) {
        formData.append('file', file)
    }

    await api.post('/api/board', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    })
}

export const updateBoard = async (
    boardId: number,
    memberId: string,
    title: string,
    content: string,
    file?: File
): Promise<void> => {
    const formData = new FormData()

    formData.append(
        'board',
        new Blob(
            [JSON.stringify({ title, content })],
            { type: 'application/json' }
        )
    )

    if (file) {
        formData.append('file', file)
    }

    await api.put(`/api/board/${boardId}`, formData, {
        params: { memberId },
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    })
}

export const deleteBoard = async (
    boardId: number,
    memberId: string
): Promise<void> => {
    await api.delete(`/api/board/${boardId}`, {
        params: { memberId },
    })
}







export interface CommentData {
    comment_id: number
    board_id: number
    member_id: string
    nickname: string
    content: string
    created_at: string
}

export interface CommentListResponse {
    list: CommentData[]
    currentPage: number
    totalPage: number
    startPage: number
    endPage: number
}

export const getCommentList = async (
    boardId: number,
    commentPage: number = 1
): Promise<CommentListResponse> => {
    const response = await api.get<CommentListResponse>(
        `/api/board/${boardId}/comments`,
        {
            params: { page: commentPage },
        }
    )

    return response.data
}

export const getMyCommentList = async (
    page: number = 1
): Promise<CommentListResponse> => {
    const response = await api.get<CommentListResponse>(
        '/api/board/my/comments',
        {
            params: { page },
        }
    )

    return response.data
}

export const writeComment = async (
    boardId: number,
    content: string
): Promise<void> => {
    await api.post(`/api/board/${boardId}/comments`, {
        content,
    })
}

export const deleteComment = async (
    commentId: number,
    memberId: string
): Promise<void> => {
    await api.delete(`/api/board/comments/${commentId}`, {
        params: { memberId },
    })
}