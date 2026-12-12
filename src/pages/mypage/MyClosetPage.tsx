
import { useEffect, useState } from 'react'
import {
    getMyClothingPage,
    insertClothing,
    deleteClothing,
    type ClothingData,
} from '../../api/closetApi'

function MyClosetPage() {

    const [clothingList, setClothingList] = useState<ClothingData[]>([])

    const [categoryCode, setCategoryCode] = useState('01')
    const [clothingName, setClothingName] = useState('')
    const [description, setDescription] = useState('')

    const [sort, setSort] = useState('date')
    const [page, setPage] = useState(1)

    const [currentPage, setCurrentPage] = useState(1)
    const [totalPage, setTotalPage] = useState(0)
    const [startPage, setStartPage] = useState(1)
    const [endPage, setEndPage] = useState(0)

    const [loading, setLoading] = useState(false)

    // 의류 목록 조회
    const fetchClothingList = async () => {
        try {
            const data = await getMyClothingPage(page, sort)

            setClothingList(data.list)
            setCurrentPage(data.currentPage)
            setTotalPage(data.totalPage)
            setStartPage(data.startPage)
            setEndPage(data.endPage)

            // 삭제 등으로 현재 페이지가 변경된 경우 반영
            if (page !== data.currentPage) {
                setPage(data.currentPage)
            }

        } catch (error) {
            console.error('옷장 목록을 불러오지 못했습니다.', error)
            alert('옷장 목록을 불러오지 못했습니다.')
        }
    }

    useEffect(() => {
        fetchClothingList()
    }, [sort, page])

    // 의류 등록
    const handleInsertClothing = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!clothingName.trim()) {
            alert('의류 이름을 입력해 주세요.')
            return
        }

        try {
            setLoading(true)

            await insertClothing({
                category_code: categoryCode,
                clothing_name: clothingName.trim(),
                description: description.trim(),
            })

            setClothingName('')
            setDescription('')

            await fetchClothingList()

        } catch (error) {
            console.error('의류 등록에 실패했습니다.', error)
            alert('의류 등록에 실패했습니다.')
        } finally {
            setLoading(false)
        }
    }

    // 의류 삭제
    const handleDeleteClothing = async (closetId: number) => {

        if (!confirm('해당 의류를 삭제하시겠습니까?')) {
            return
        }

        try {
            await deleteClothing(closetId)

            alert('의류가 삭제되었습니다.')

            await fetchClothingList()

        } catch (error) {
            console.error('의류 삭제에 실패했습니다.', error)
            alert('의류 삭제에 실패했습니다.')
        }
    }

    const getCategoryName = (categoryCode: string) => {
        const categories: Record<string, string> = {
            '01': '상의',
            '02': '하의',
            '03': '외투',
            '04': '그 외',
        }

        return categories[categoryCode] ?? '기타'
    }

    return (
        <div className="main-content">
            <div className="content-box">
                <h2 className="section-title">내 옷장</h2>

                <div className="closet-table-scroll">
                    <form onSubmit={handleInsertClothing}>
                        <div className="closet-register-layout">
                            <label className="form-label" htmlFor="categoryCode">
                                카테고리
                            </label>
                            <select
                                id="categoryCode"
                                className="select-field"
                                value={categoryCode}
                                onChange={(e) => setCategoryCode(e.target.value)}
                            >
                                <option value="01">상의</option>
                                <option value="02">하의</option>
                                <option value="03">외투</option>
                                <option value="04">그 외</option>
                            </select>

                            <label className="form-label" htmlFor="clothingName">
                                의류명
                            </label>
                            <input
                                id="clothingName"
                                type="text"
                                className="input-field"
                                style={{ minWidth: '80px' }}
                                value={clothingName}
                                onChange={(e) => setClothingName(e.target.value)}
                                placeholder="예: 흰색 셔츠"
                                maxLength={100}
                            />

                            <label className="form-label" htmlFor="description">
                                의류 상세
                            </label>
                            <textarea
                                id="description"
                                className="input-field"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault()
                                        e.currentTarget.form?.requestSubmit()
                                    }
                                }}
                                placeholder="색상, 소재, 핏, 두께, 스타일 등을 입력하세요."
                            />
                        </div>

                        <br />

                        <div>
                            <button type="submit" className="button" disabled={loading}>
                                {loading ? '등록 중...' : '의류 등록'}
                            </button>
                        </div>
                    </form>

                    <br />

                    <hr />

                    <div style={{ marginBottom: '5px', textAlign: 'right' }}>
                        <label>정렬</label>

                        <select
                            className="select-field"
                            value={sort}
                            onChange={(e) => {
                                setSort(e.target.value)
                                setPage(1)
                            }}
                        >
                            <option value="date">등록 날짜순</option>
                            <option value="category">대분류순</option>
                            <option value="name">이름순</option>
                        </select>
                    </div>

                    <table>
                        <thead>
                        <tr>
                            <th style={{ width: '10%' }}>종류</th>
                            <th>의류명</th>
                            <th>설명</th>
                            <th>등록일</th>
                            <th style={{ width: '10%' }}>삭제</th>
                        </tr>
                        </thead>

                        <tbody>
                        {clothingList.length > 0 ? (
                            clothingList.map((clothing) => (
                                <tr key={clothing.closet_id}>
                                    <td>
                                        {getCategoryName(clothing.category_code)}
                                    </td>

                                    <td style={{minWidth: '80px'}}>{clothing.clothing_name}</td>

                                    <td>
                                        <div style={{
                                            display: '-webkit-box',
                                            WebkitBoxOrient: 'vertical',
                                            WebkitLineClamp: 4,
                                            overflow: 'hidden',
                                            overflowWrap: 'break-word',
                                            minWidth: '120px'
                                        }}>
                                            {clothing.description || '-'}
                                        </div>
                                    </td>

                                    <td>
                                        {new Date(clothing.created_at).toLocaleDateString('ko-KR')}
                                    </td>

                                    <td>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDeleteClothing(clothing.closet_id)
                                            }
                                        >
                                            ✕
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5}>
                                    등록된 의류가 없습니다.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>

                    {/* 페이지네이션 */}
                    {totalPage > 0 && (
                        <div className="pagination">
                            <button
                                type="button"
                                className="pagination-button"
                                disabled={startPage === 1}
                                onClick={() => setPage(startPage - 1)}
                            >
                                이전
                            </button>

                            {Array.from(
                                { length: endPage - startPage + 1 },
                                (_, index) => startPage + index
                            ).map((pageNum) => (
                                <button
                                    key={pageNum}
                                    type="button"
                                    className={`pagination-button ${
                                        currentPage === pageNum ? 'active' : ''
                                    }`}
                                    disabled={currentPage === pageNum}
                                    onClick={() => setPage(pageNum)}
                                >
                                    {pageNum}
                                </button>
                            ))}

                            <button
                                type="button"
                                className="pagination-button"
                                disabled={endPage === totalPage}
                                onClick={() => setPage(endPage + 1)}
                            >
                                다음
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MyClosetPage
