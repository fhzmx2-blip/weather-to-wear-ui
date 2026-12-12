import { NavLink } from 'react-router-dom'
import { getWeather, getTodayRecommendation, type WeatherData } from '../../api/weatherApi'
import { getWeatherDescription, getWeatherEmoji } from '../../layout/WeatherIcon'
import { useEffect, useState } from 'react'
import useAuthStore from '../../stores/authStore'

const regions = [
    { code: '11', name: '서울특별시' },
    { code: '21', name: '부산광역시' },
    { code: '22', name: '대구광역시' },
    { code: '23', name: '인천광역시' },
    { code: '24', name: '광주광역시' },
    { code: '25', name: '대전광역시' },
    { code: '26', name: '울산광역시' },
    { code: '29', name: '세종특별자치시' },
    { code: '31', name: '경기도' },
    { code: '32', name: '강원특별자치도' },
    { code: '33', name: '충청북도' },
    { code: '34', name: '충청남도' },
    { code: '35', name: '전북특별자치도' },
    { code: '36', name: '전라남도' },
    { code: '37', name: '경상북도' },
    { code: '38', name: '경상남도' },
    { code: '39', name: '제주특별자치도' },
]

function WeatherMain() {

    const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
    const regionCode = useAuthStore((state) => state.regionCode)

    const [selectedRegion, setSelectedRegion] = useState(
        isLoggedIn && regionCode ? regionCode : '11'
    )

    const [weatherData, setWeatherData] = useState<WeatherData[]>([])

    const handleRegionChange = (code: string) => {
        setSelectedRegion(code)
    }

    const [recommendation, setRecommendation] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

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

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const data = await getWeather(selectedRegion)
                setWeatherData(data)
            } catch (error) {
                console.error('날씨 정보를 불러오지 못했습니다.', error)
            }
        }

        fetchWeather()
    }, [selectedRegion])

    return (
        <div className="main-content">

            {/* 메인 소개 영역 */}
            <section className="intro-section">
                <div className="intro-label">WEATHER TO WEAR</div>

                <h1>
                    오늘의 날씨,<br />
                    어떤 옷을 입을까요?
                </h1>

                <p>
                    날씨에 딱 맞는 옷차림을 추천해 드려요.
                </p>
            </section>


            {/* 오늘의 의상 추천 */}
            <section className="content-box">
                <h2 className="section-title">오늘의 의상 추천</h2>

                <p>
                    오늘의 날씨를 기반으로 하여 의상을 추천합니다.
                </p>

                <div className="box">
                    <div>
                        <label htmlFor="recommendRegion">지역 선택</label>
                        <br />
                        <select
                            id="recommendRegion"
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
                <br/>
                <p>
                    회원가입을 하시면 오늘의 의상 페이지에서 더 상세한 의상 추천을 받으실 수 있습니다.
                </p>

                <div style={{ textAlign: 'right', marginTop: '10px' }}>
                    <NavLink to="/weather/result" className="text-link">
                        오늘의 의상 상세 페이지로 이동 &gt;&gt;
                    </NavLink>
                </div>
            </section>


            {/* 시간별 날씨 */}
            <section className="content-box">
                <h2 className="section-title">오늘의 날씨</h2>

                <div style={{marginBottom: '5px', textAlign: 'right'}}>
                    <label htmlFor="region" className="small-text"> 지역 선택 &ensp; </label>

                    <select
                        id="region"
                        className="select-field"
                        value={selectedRegion}
                        onChange={(e) => handleRegionChange(e.target.value)}
                    >
                        {regions.map((region) => (
                            <option key={region.code} value={region.code}>
                                {region.name}
                            </option>
                        ))}
                    </select>
                </div>
                <table className="common-table">
                    <table className="common-table">
                        <thead>
                        <tr>
                            <th>시간</th>
                            <th>날씨</th>
                            <th>기온</th>
                            <th>강수확률</th>
                        </tr>
                        </thead>

                        <tbody>
                        {weatherData.slice(0, 5).map((weather) => (
                            <tr key={weather.time}>
                                <td
                                    style={{
                                        color: new Date(weather.time).getHours() === 0
                                            ? 'var(--color-accent)'
                                            : 'inherit',
                                    }}
                                >
                                    {new Date(weather.time).toLocaleTimeString(
                                        'ko-KR',
                                        {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                            hour12: false,
                                        }
                                    )}
                                </td>
                                <td>
                                    {getWeatherEmoji(weather.weather_code)}{' '}
                                    <span className="small-text">
                                        {getWeatherDescription(weather.weather_code)}
                                    </span>
                                </td>
                                <td>{weather.temperature}℃</td>
                                <td>{weather.precipitation_probability}%</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </table>

                <p className="small-text" style={{ textAlign: 'right' }}>
                    Weather data by{' '}
                    <a href="https://open-meteo.com/"
                       target="_blank"
                       rel="noopener noreferrer">
                        Open-Meteo
                    </a>
                    {' '}·{' '}
                    <a href="https://creativecommons.org/licenses/by/4.0/"
                       target="_blank"
                       rel="noopener noreferrer">
                        CC BY 4.0
                    </a>
                </p>

                <div style={{ textAlign: 'right', marginTop: '10px' }}>
                    <NavLink to="/weather/weather" className="text-link">
                        날씨 상세 페이지로 이동 &gt;&gt;
                    </NavLink>
                </div>
            </section>

        </div>
    )
}

export default WeatherMain
