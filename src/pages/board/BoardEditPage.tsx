import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    getBoardDetail,
    updateBoard,
    type BoardData,
} from '../../api/boardApi'
import useAuthStore from '../../stores/authStore'

function BoardEditPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const memberId = useAuthStore((state) => state.memberId)
    const isLoggedIn = useAuthStore((state) => state.isLoggedIn)

    const boardId = Number(id)

    const [board, setBoard] = useState<BoardData | null>(null)
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [file, setFile] = useState<File | undefined>()

    useEffect(() => {
        if (!isLoggedIn) {
            alert('로그인이 필요한 서비스입니다.')
            navigate('/login')
            return
        }

        const fetchBoard = async () => {
            try {
                if (!id) return

                const data = await getBoardDetail(boardId)

                if (data.member_id !== memberId) {
                    alert('게시글 수정 권한이 없습니다.')
                    navigate(`/board/${boardId}`)
                    return
                }

                setBoard(data)
                setTitle(data.title)
                setContent(data.content)
            } catch (error) {
                console.error('게시글을 불러오지 못했습니다.', error)
                alert('게시글을 불러오지 못했습니다.')
                navigate('/board')
            }
        }

        fetchBoard()
    }, [id, isLoggedIn, memberId, navigate])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!title.trim() || !content.trim()) {
            alert('제목과 내용을 입력해 주세요.')
            return
        }

        if (!memberId) {
            alert('로그인이 필요합니다.')
            return
        }

        if (!board || board.member_id !== memberId) {
            alert('게시글 수정 권한이 없습니다.')
            navigate('/board')
            return
        }

        try {
            await updateBoard(
                boardId,
                memberId,
                title,
                content,
                file
            )

            alert('게시글이 수정되었습니다.')
            navigate(`/board/${boardId}`)
        } catch (error) {
            console.error('게시글 수정에 실패했습니다.', error)
            alert('게시글 수정에 실패했습니다.')
        }
    }

    if (!board) {
        return <div>게시글을 불러오는 중입니다.</div>
    }

    return (
        <div className="main-content">
            <div className="content-box">
                <h2 className="section-title">게시글 수정</h2>

                <form onSubmit={handleSubmit}>
                    <div className="board-form">
                        <input
                            type="text"
                            className="input-field"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="제목을 입력하세요."
                        />

                        <textarea
                            className="input-field board-content-input"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="내용을 입력하세요."
                            rows={10}
                        />

                        {board.image_url && (
                            <div>
                                <p className="small-text">현재 첨부 이미지</p>
                                <img
                                    src={board.image_url}
                                    alt="현재 첨부 이미지"
                                    style={{ maxWidth: '300px' }}
                                />
                            </div>
                        )}

                        <div>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    setFile(e.target.files?.[0])
                                }
                            />
                            <p className="small-text">
                                8MB 이하의 이미지 파일만 등록해주세요.
                            </p>
                        </div>

                        <div className="board-form-actions">
                            <button type="submit" className="button">
                                수정
                            </button>
                            <button
                                type="button"
                                className="button"
                                onClick={() => navigate(`/board/${boardId}`)}
                            >
                                취소
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default BoardEditPage