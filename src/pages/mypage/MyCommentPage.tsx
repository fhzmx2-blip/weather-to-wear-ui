import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyCommentList, type CommentData } from '../../api/boardApi'

function MyCommentPage() {
    const navigate = useNavigate()

    const [commentList, setCommentList] = useState<CommentData[]>([])

    const [currentPage, setCurrentPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    const [startPage, setStartPage] = useState(1)
    const [endPage, setEndPage] = useState(1)

    useEffect(() => {
        const fetchCommentList = async () => {
            try {
                const data = await getMyCommentList(currentPage)

                setStartPage(data.startPage)
                setEndPage(data.endPage)
                setCommentList(data.list)
                setTotalPage(data.totalPage)
            } catch (error) {
                console.error('내 댓글 목록을 불러오지 못했습니다.', error)
            }
        }

        fetchCommentList()
    }, [currentPage])

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    return (
        <div className="main-content">
            <div className="content-box">
                <h2 className="section-title">내가 작성한 댓글</h2>

                <table className="common-table board-table">
                    <colgroup>
                        <col style={{ width: '65%' }} />
                        <col style={{ width: '35%' }} />
                    </colgroup>

                    <thead>
                        <tr>
                            <th>댓글 내용</th>
                            <th>작성일</th>
                        </tr>
                    </thead>

                    <tbody>
                        {commentList.length > 0 ? (
                            commentList.map((comment) => (
                                <tr
                                    key={comment.comment_id}
                                    onClick={() =>
                                        navigate(`/board/${comment.board_id}`)
                                    }
                                    style={{ cursor: 'pointer' }}
                                >
                                    <td
                                        style={{
                                            textAlign: 'left',
                                            maxWidth: '0',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                        }}
                                        title={comment.content}
                                    >
                                        {comment.content.length > 20
                                            ? `${comment.content.slice(0, 20)}...`
                                            : comment.content}
                                    </td>

                                    <td>
                                        <span className="small-text">
                                            {new Date(comment.created_at).toLocaleDateString() ===
                                            new Date().toLocaleDateString()
                                                ? new Date(comment.created_at).toLocaleTimeString(
                                                    'ko-KR',
                                                    {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                        hour12: false,
                                                    }
                                                )
                                                : new Date(comment.created_at).toLocaleDateString(
                                                    'ko-KR',
                                                    {
                                                        year: 'numeric',
                                                        month: '2-digit',
                                                        day: '2-digit',
                                                    }
                                                )}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={3}>작성한 댓글이 없습니다.</td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <br />

                <div className="pagination">
                    <button
                        className="pagination-button"
                        onClick={() => handlePageChange(startPage - 1)}
                        disabled={startPage === 1}
                    >
                        이전
                    </button>

                    {Array.from(
                        { length: endPage - startPage + 1 },
                        (_, index) => startPage + index
                    ).map((page) => (
                        <button
                            key={page}
                            className={`pagination-button ${
    currentPage === page ? 'active' : ''
}`}
                            onClick={() => handlePageChange(page)}
                            disabled={currentPage === page}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        className="pagination-button"
                        onClick={() => handlePageChange(endPage + 1)}
                        disabled={endPage === totalPage}
                    >
                        다음
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MyCommentPage