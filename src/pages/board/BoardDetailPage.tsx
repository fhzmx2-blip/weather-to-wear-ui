import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    getBoardDetail,
    deleteBoard,
    getCommentList,
    writeComment,
    deleteComment,
    type BoardData,
    type CommentData,
} from '../../api/boardApi'
import useAuthStore from '../../stores/authStore'

function BoardDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const memberId = useAuthStore((state) => state.memberId)
    const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
    const boardId = Number(id)

    const [board, setBoard] = useState<BoardData | null>(null)
    const [commentList, setCommentList] = useState<CommentData[]>([])
    const [commentContent, setCommentContent] = useState('')

    const [commentPage, setCommentPage] = useState(1)
    const [commentTotalPage, setCommentTotalPage] = useState(1)
    const [commentStartPage, setCommentStartPage] = useState(1)
    const [commentEndPage, setCommentEndPage] = useState(1)

    const [boardError, setBoardError] = useState(false)
    const [commentError, setCommentError] = useState(false)

    // 게시글 조회
    useEffect(() => {
        const fetchBoardDetail = async () => {
            try {
                if (!id) return

                const data = await getBoardDetail(boardId)
                setBoard(data)
                setBoardError(false)
            } catch (error) {
                console.error('게시글을 불러오지 못했습니다.', error)
                setBoardError(true)
            }
        }

        fetchBoardDetail()
    }, [id])

    // 댓글 목록 조회
    useEffect(() => {
        const fetchCommentList = async () => {
            try {
                if (!id) return

                const data = await getCommentList(boardId, commentPage)

                setCommentList(data.list)
                setCommentTotalPage(data.totalPage)
                setCommentStartPage(data.startPage)
                setCommentEndPage(data.endPage)
                setCommentError(false)
            } catch (error) {
                console.error('댓글을 불러오지 못했습니다.', error)
                setCommentError(true)
            }
        }

        fetchCommentList()
    }, [id, commentPage])

    // 게시글 삭제
    const handleDeleteBoard = async (boardId: number) => {
        if (!memberId) return
        if (!confirm('게시글을 삭제하시겠습니까?')) return

        try {
            await deleteBoard(boardId, memberId)
            alert('게시글이 삭제되었습니다.')
            navigate('/board')
        } catch (error) {
            console.error('게시글 삭제에 실패했습니다.', error)
            alert('게시글 삭제에 실패했습니다.')
        }
    }

    // 댓글 작성
    const handleWriteComment = async () => {
        if (!isLoggedIn) {
            alert('로그인이 필요한 서비스입니다.')
            navigate('/login')
            return
        }

        if (!commentContent.trim()) {
            alert('댓글 내용을 입력해 주세요.')
            return
        }

        try {
            await writeComment(boardId, commentContent)
            setCommentContent('')

            if (commentPage === 1) {
                const data = await getCommentList(boardId, 1)

                setCommentList(data.list)
                setCommentTotalPage(data.totalPage)
                setCommentStartPage(data.startPage)
                setCommentEndPage(data.endPage)
                setCommentError(false)
            } else {
                setCommentPage(1)
            }
        } catch (error) {
            console.error('댓글 작성에 실패했습니다.', error)
            alert('댓글 작성에 실패했습니다.')
        }
    }

    // 댓글 삭제
    const handleDeleteComment = async (commentId: number) => {
        if (!memberId) return
        if (!confirm('댓글을 삭제하시겠습니까?')) return

        try {
            await deleteComment(commentId, memberId)

            let targetPage = commentPage
            let data = await getCommentList(boardId, targetPage)

            if (data.list.length === 0 && targetPage > 1) {
                targetPage -= 1
                setCommentPage(targetPage)
                data = await getCommentList(boardId, targetPage)
            }

            setCommentList(data.list)
            setCommentTotalPage(data.totalPage)
            setCommentStartPage(data.startPage)
            setCommentEndPage(data.endPage)
            setCommentError(false)
        } catch (error) {
            console.error('댓글 삭제에 실패했습니다.', error)
            alert('댓글 삭제에 실패했습니다.')
        }
    }

    return (
        <div className="content-box">
            <h2 className="section-title">게시글 상세</h2>

            {/* 게시글 영역 */}
            {boardError ? (
                <p>게시글을 불러오지 못했습니다.</p>
            ) : !board ? (
                <p>게시글을 불러오는 중입니다.</p>
            ) : (
                <>
                    <div>
                        <h3>{board.title}</h3>
                        <p>작성자: {board.nickname}</p>
                        <p>
                            작성일: {new Date(board.created_at).toLocaleString()}
                        </p>

                        {board.image_url && (
                            <div>
                                <img
                                    src={board.image_url}
                                    alt="게시글 첨부 이미지"
                                    style={{ maxWidth: '100%' }}
                                />
                            </div>
                        )}

                        <div>{board.content}</div>
                    </div>

                    <div>
                        <button onClick={() => navigate('/board')}>
                            목록
                        </button>

                        {isLoggedIn && memberId === board.member_id && (
                            <>
                                <button
                                    onClick={() =>
                                        navigate(`/board/edit/${board.board_id}`)
                                    }
                                >
                                    수정
                                </button>

                                <button
                                    onClick={() =>
                                        handleDeleteBoard(board.board_id)
                                    }
                                >
                                    삭제
                                </button>
                            </>
                        )}
                    </div>
                </>
            )}

            <hr />

            {/* 댓글 영역 */}
            <h3>댓글</h3>

            {isLoggedIn ? (
                <div>
                    <textarea
                        value={commentContent}
                        onChange={(e) => setCommentContent(e.target.value)}
                        placeholder="댓글을 입력하세요."
                    />
                    <button onClick={handleWriteComment}>
                        댓글 작성
                    </button>
                </div>
            ) : (
                <p>댓글을 작성하려면 로그인이 필요합니다.</p>
            )}

            {/* 댓글 목록 */}
            <div>
                {commentError ? (
                    <p>댓글을 불러오지 못했습니다.</p>
                ) : commentList.length > 0 ? (
                    commentList.map((comment) => (
                        <div key={comment.comment_id}>
                            <p>{comment.nickname}</p>
                            <p>{comment.content}</p>
                            <p>
                                {new Date(comment.created_at).toLocaleString()}
                            </p>

                            {isLoggedIn && memberId === comment.member_id && (
                                <button
                                    onClick={() =>
                                        handleDeleteComment(comment.comment_id)
                                    }
                                >
                                    삭제
                                </button>
                            )}
                        </div>
                    ))
                ) : (
                    <p>등록된 댓글이 없습니다.</p>
                )}
            </div>

            {/* 댓글 페이지네이션 */}
            {!commentError && (
                <div>
                    <button
                        onClick={() =>
                            setCommentPage(commentStartPage - 1)
                        }
                        disabled={commentStartPage === 1}
                    >
                        이전
                    </button>

                    {Array.from(
                        {
                            length:
                                commentEndPage - commentStartPage + 1,
                        },
                        (_, index) => commentStartPage + index
                    ).map((page) => (
                        <button
                            key={page}
                            onClick={() => setCommentPage(page)}
                            disabled={commentPage === page}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        onClick={() =>
                            setCommentPage(commentEndPage + 1)
                        }
                        disabled={commentEndPage === commentTotalPage}
                    >
                        다음
                    </button>
                </div>
            )}
        </div>
    )
}

export default BoardDetailPage