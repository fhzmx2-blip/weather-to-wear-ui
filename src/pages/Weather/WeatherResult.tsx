
import { useEffect, useState } from 'react'
import {
    getTodayRecommendation,
    getClosetRecommendation
} from '../../api/weatherApi'
import useAuthStore from '../../stores/authStore'

function WeatherResult() {
    const isLoggedIn = useAuthStore(state => state.isLoggedIn)
    const regionCode = useAuthStore(state => state.regionCode)

    const [selectedRegion, setSelectedRegion] = useState('11')

    const [recommendation, setRecommendation] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const [userPrompt, setUserPrompt] = useState('')
    const [closetRecommendation, setClosetRecommendation] = useState('')
    const [closetLoading, setClosetLoading] = useState(false)
    const [closetError, setClosetError] = useState('')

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

    // 내 옷장 기반 의상 추천 요청
    const handleClosetRecommendation = async () => {
        if (!isLoggedIn) {
            setClosetError('로그인 후 이용할 수 있는 기능입니다.')
            return
        }

        setClosetLoading(true)
        setClosetError('')
        setClosetRecommendation('')

        try {
            const result = await getClosetRecommendation(
                selectedRegion,
                userPrompt.trim() || undefined
            )
            setClosetRecommendation(result)
        } catch {
            setClosetError('의상 추천을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
        } finally {
            setClosetLoading(false)
        }
    }

    return (
        <div className="main-content">

            {/* 오늘의 의상 추천 */}
            <div className="content-box">
                <h2 className="section-title">오늘의 의상 추천</h2>

                <p>
                    오늘의 날씨를 기반으로 하여 의상을 추천합니다.
                </p>

                <div className="box">
                    <div>
                        <label htmlFor="region">지역 선택</label>
                        <br />
                        <select
                            id="region"
                            className="select-field"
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

                    <div style={{ marginTop: '20px' }}>
                        <button
                            type="button"
                            className="button"
                            onClick={handleRecommendation}
                            disabled={loading}
                        >
                            {loading ? '추천 생성 중...' : '의상 추천받기'}
                        </button>
                    </div>
                </div>

                {loading && (
                    <div className="box box-primary">
                        <p>날씨를 분석하고 의상을 추천하고 있습니다.</p>
                    </div>
                )}

                {error && (
                    <div className="box">
                        <p>{error}</p>
                    </div>
                )}

                {recommendation && (
                    <div className="box box-primary">
                        <h3 className="box-title">오늘의 추천</h3>
                        <p style={{ whiteSpace: 'pre-line' }}>
                            {recommendation}
                        </p>
                    </div>
                )}
            </div>

            {/* 내 옷장 기반 의상 추천 */}
            <div className="content-box">
                <h2 className="section-title">당신의 의상 추천</h2>

                <p>
                    오늘의 날씨와 당신이 가진 의상을 기반으로 하여 의상을 추천합니다.
                </p>

                {isLoggedIn ? (
                    <>
                        <div className="box">
                            <label htmlFor="userPrompt">
                                원하는 옷차림 조건 (선택)
                            </label>

                            <textarea
                                id="userPrompt"
                                className="input-field"
                                value={userPrompt}
                                onChange={(e) => setUserPrompt(e.target.value)}
                                placeholder="예: 오늘은 하얀색 옷을 입고 싶어. 많이 돌아다닐 거니까 편한 복장이 좋겠어. (300자 이내로 입력해주세요.)"
                                rows={3}
                                maxLength={300}
                                style={{
                                    display: 'block',
                                    width: '100%',
                                    boxSizing: 'border-box',
                                    marginTop: '10px',
                                    resize: 'none',
                                    fontFamily: 'inherit'
                                }}
                            />
                            <p className="small-text" style={{ textAlign: 'right' }}>
                                {userPrompt.length} / 300자
                            </p>

                            <div style={{ marginTop: '20px' }}>
                                <button
                                    type="button"
                                    className="button"
                                    onClick={handleClosetRecommendation}
                                    disabled={closetLoading}
                                >
                                    {closetLoading ? '추천 생성 중...' : '내 옷으로 추천받기'}
                                </button>
                            </div>
                        </div>

                        {closetLoading && (
                            <div className="box box-primary">
                                <p>날씨와 보유 의류를 분석하고 있습니다.</p>
                            </div>
                        )}

                        {closetError && (
                            <div className="box">
                                <p>{closetError}</p>
                            </div>
                        )}

                        {closetRecommendation && (
                            <div className="box box-primary">
                                <h3 className="box-title">나만의 추천</h3>
                                <p style={{ whiteSpace: 'pre-line' }}>
                                    {closetRecommendation}
                                </p>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="box">
                        <p>로그인 후 이용할 수 있습니다.</p>
                    </div>
                )}
            </div>

        </div>
    )
}

export default WeatherResult
