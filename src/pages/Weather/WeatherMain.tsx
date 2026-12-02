import { NavLink } from 'react-router-dom'
import { getWeather, type WeatherData } from '../../api/weatherApi'
import {
    getWeatherDescription,
    getWeatherEmoji,
} from '../../layout/WeatherIcon'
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

            {/* 오늘의 날씨 안내 */}
            <section className="content-box">
                <h2 className="section-title">오늘의 날씨 안내</h2>

                <p>
                    오늘은 대체로 맑고 따뜻한 날씨가 예상됩니다.
                    오후에는 구름이 조금 늘어날 수 있으니
                    외출하실 때 참고해 주세요.
                </p>
            </section>

            {/* 옷차림 추천 */}
            <section className="content-box">
                <h2 className="section-title">이런 분께 추천해요!</h2>

                <div className="recommendation-list">

                    <article className="recommendation-card">
                        <h3>얇은 옷을 준비하세요</h3>
                        <p>
                            오늘은 기온이 오르니
                            가벼운 옷차림이 좋아요.
                        </p>
                    </article>

                    <article className="recommendation-card">
                        <h3>가벼운 겉옷을 챙기세요</h3>
                        <p>
                            아침저녁으로는 쌀쌀하니
                            얇은 겉옷이 유용해요.
                        </p>
                    </article>

                    <article className="recommendation-card">
                        <h3>우산을 준비하세요</h3>
                        <p>
                            오후에 비가 올 수 있으니
                            우산을 챙기세요.
                        </p>
                    </article>

                </div>
            </section>

        </div>
    )
}

export default WeatherMain
