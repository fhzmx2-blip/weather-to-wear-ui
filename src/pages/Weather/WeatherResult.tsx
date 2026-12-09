
import { useEffect, useState } from 'react'
import { getTodayRecommendation } from '../../api/weatherApi'
import useAuthStore from '../../stores/authStore'

function WeatherResult() {
    const isLoggedIn = useAuthStore(state => state.isLoggedIn)
    const regionCode = useAuthStore(state => state.regionCode)

    const [selectedRegion, setSelectedRegion] = useState('11')
    const [recommendation, setRecommendation] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const regions = [
        { code: '00', name: '전국' },
        { code: '11', name: '서울' },
        { code: '21', name: '부산' },
        { code: '22', name: '대구' },
        { code: '23', name: '인천' },
        { code: '24', name: '광주' },
        { code: '25', name: '대전' },
        { code: '26', name: '울산' },
        { code: '29', name: '세종' },
        { code: '31', name: '경기' },
        { code: '32', name: '강원' },
        { code: '33', name: '충북' },
        { code: '34', name: '충남' },
        { code: '35', name: '전북' },
        { code: '36', name: '전남' },
        { code: '37', name: '경북' },
        { code: '38', name: '경남' },
        { code: '39', name: '제주' },
    ]

    // 로그인 사용자는 회원 기본 지역, 비로그인은 서울을 기본값으로 설정
    useEffect(() => {
        if (isLoggedIn && regionCode) {
            setSelectedRegion(regionCode)
        } else {
            setSelectedRegion('11')
        }
    }, [isLoggedIn, regionCode])

    // 오늘의 의상 추천 요청
    const handleRecommendation = async () => {
        setLoading(true)
        setError('')
        setRecommendation('')

        try {
            const result = await getTodayRecommendation(selectedRegion)
            setRecommendation(result)
        } catch {
            setError('의상 추천을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <h1>의상 추천</h1>

            <section>
                <h2>오늘의 의상 추천</h2>
                <p>오늘의 날씨를 기반으로 하여 의상을 추천합니다.</p>

                <div>
                    <label htmlFor="region">지역 선택</label>
                    <select
                        id="region"
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                    >
                        {regions.map(region => (
                            <option key={region.code} value={region.code}>
                                {region.name}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={handleRecommendation}
                    disabled={loading}
                >
                    {loading ? '추천 생성 중...' : '의상 추천받기'}
                </button>

                {loading && <p>날씨를 분석하고 의상을 추천하고 있습니다.</p>}

                {error && <p>{error}</p>}

                {recommendation && (
                    <div>
                        <h3>오늘의 추천</h3>
                        <p style={{ whiteSpace: 'pre-line' }}>{recommendation}</p>
                    </div>
                )}
            </section>

            <section>
                <h2>당신의 의상 추천</h2>
                <p>오늘의 날씨와 당신이 가진 의상을 기반으로 하여 의상을 추천합니다.</p>

                <div>
                    회원 추천 기능이 들어갈 공간입니다
                </div>
            </section>
        </div>
    )
}

export default WeatherResult
