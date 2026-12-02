
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBoardList, type BoardData } from '../../api/boardApi'
import useAuthStore from '../../stores/authStore'

function BoardListPage() {
    const navigate = useNavigate()

    const isLoggedIn = useAuthStore((state) => state.isLoggedIn)

    const [boardList, setBoardList] = useState<BoardData[]>([])

    const [searchType, setSearchType] = useState('all')
    const [keyword, setKeyword] = useState('')
    const [searchSearchType, setSearchSearchType] = useState('all')
    const [searchKeyword, setSearchKeyword] = useState('')

    const [currentPage, setCurrentPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    const [startPage, setStartPage] = useState(1)
    const [endPage, setEndPage] = useState(1)

    useEffect(() => {
        const fetchBoardList = async () => {
            try {
                const data = await getBoardList(
                    searchSearchType,
                    searchKeyword,
                    currentPage
                )

                setStartPage(data.startPage)
                setEndPage(data.endPage)
                setBoardList(data.list)
                setTotalPage(data.totalPage)
            } catch (error) {
                console.error('게시글 목록을 불러오지 못했습니다.', error)
            }
        }

        fetchBoardList()
    }, [searchSearchType, searchKeyword, currentPage])

    const handleSearch = () => {
        setCurrentPage(1)
        setSearchSearchType(searchType)
        setSearchKeyword(keyword)
    }

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    return (
        <div className="content-box">
            <h2 className="section-title">게시판</h2>

            <form
                className="form-row board-search"
                onSubmit={(e) => {
                    e.preventDefault()
                    handleSearch()
                }}
            >
                <select
                    className="select-field"
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                >
                    <option value="all">전체</option>
                    <option value="title">제목</option>
                    <option value="content">내용</option>
                    <option value="writer">작성자</option>
                </select>

                <input
                    className="input-field"
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="검색어를 입력하세요."
                />

                <button className="button" type="submit">
                    검색
                </button>
            </form>

            <table className="common-table">
                <thead>
                <tr>
                    <th>번호</th>
                    <th>제목</th>
                    <th>작성자</th>
                    <th>작성일</th>
                </tr>
                </thead>
                <tbody>
                {boardList.length > 0 ? (
                    boardList.map((board) => (
                        <tr
                            key={board.board_id}
                            onClick={() => navigate(`/board/${board.board_id}`)}
                            style={{ cursor: 'pointer' }}
                        >
                            <td>{board.board_number}</td>
                            <td>{board.title}</td>
                            <td>{board.nickname}</td>
                            <td>
                                {new Date(board.created_at).toLocaleDateString() === new Date().toLocaleDateString()
                                    ? new Date(board.created_at).toLocaleTimeString('ko-KR', {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hour12: false,
                                    })
                                    : new Date(board.created_at).toLocaleDateString('ko-KR', {
                                        year: 'numeric',
                                        month: '2-digit',
                                        day: '2-digit',
                                    })
                                }
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={4}>게시글이 없습니다.</td>
                    </tr>
                )}
                </tbody>
            </table>

            <div>
                <button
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
                        onClick={() => handlePageChange(page)}
                        disabled={currentPage === page}
                    >
                        {page}
                    </button>
                ))}

                <button
                    onClick={() => handlePageChange(endPage + 1)}
                    disabled={endPage === totalPage}
                >
                    다음
                </button>
            </div>

            {isLoggedIn && (
                <div>
                    <button onClick={() => navigate('/board/write')}>
                        글쓰기
                    </button>
                </div>
            )}
        </div>
    )
}

export default BoardListPage
