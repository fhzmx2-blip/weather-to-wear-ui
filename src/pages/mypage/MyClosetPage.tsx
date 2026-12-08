
import { useEffect, useState } from 'react'
import {
    getMyClothing,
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

    const [loading, setLoading] = useState(false)

    // 의류 목록 조회
    const fetchClothingList = async () => {
        try {
            const data = await getMyClothing(sort)
            setClothingList(data)
        } catch (error) {
            console.error('옷장 목록을 불러오지 못했습니다.', error)
            alert('옷장 목록을 불러오지 못했습니다.')
        }
    }

    useEffect(() => {
        fetchClothingList()
    }, [sort])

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

            alert('의류가 등록되었습니다.')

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

                {/* 의류 등록 */}
                <form onSubmit={handleInsertClothing}>

                    <div>
                        <label>카테고리</label>

                        <select
                            value={categoryCode}
                            onChange={(e) => setCategoryCode(e.target.value)}
                        >
                            <option value="01">상의</option>
                            <option value="02">하의</option>
                            <option value="03">외투</option>
                            <option value="04">그 외</option>
                        </select>
                    </div>

                    <div>
                        <label>의류 이름</label>

                        <input
                            type="text"
                            value={clothingName}
                            onChange={(e) => setClothingName(e.target.value)}
                            placeholder="예: 흰색 셔츠"
                            maxLength={100}
                        />
                    </div>

                    <div>
                        <label>설명</label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="색상, 소재, 핏, 두께, 스타일 등을 입력하세요."
                        />
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? '등록 중...' : '의류 등록'}
                    </button>

                </form>

                <hr />

                {/* 정렬 */}
                <div>
                    <label>정렬</label>

                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="date">등록 날짜순</option>
                        <option value="category">대분류순</option>
                        <option value="name">이름순</option>
                    </select>
                </div>

                {/* 의류 목록 */}
                <table>
                    <thead>
                    <tr>
                        <th>카테고리</th>
                        <th>의류 이름</th>
                        <th>설명</th>
                        <th>등록 날짜</th>
                        <th>삭제</th>
                    </tr>
                    </thead>

                    <tbody>
                    {clothingList.length > 0 ? (
                        clothingList.map((clothing) => (
                            <tr key={clothing.closet_id}>
                                <td>
                                    {getCategoryName(clothing.category_code)}
                                </td>

                                <td>{clothing.clothing_name}</td>

                                <td>{clothing.description || '-'}</td>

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
                                        삭제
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

            </div>
        </div>
    )
}

export default MyClosetPage
