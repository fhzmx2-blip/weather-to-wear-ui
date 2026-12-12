import { useEffect, useState } from 'react'
import { getWeather, type WeatherData } from '../../api/weatherApi'
import useAuthStore from '../../stores/authStore'
import {
    getWeatherDescription,
    getWeatherEmoji,
} from '../../layout/WeatherIcon'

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

function WeatherOnly() {
    const isLoggedIn = useAuthStore((state) => state.isLoggedIn)
    const regionCode = useAuthStore((state) => state.regionCode)

    const [selectedRegion, setSelectedRegion] = useState(
        isLoggedIn && regionCode ? regionCode : '11'
    )

    const [weatherData, setWeatherData] = useState<WeatherData[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleRegionChange = (code: string) => {
        setSelectedRegion(code)
    }

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                setLoading(true)
                setError('')

                const data = await getWeather(selectedRegion)
                setWeatherData(data)
            } catch (error) {
                console.error(error)
                setError('날씨 정보를 불러오지 못했습니다.')
            } finally {
                setLoading(false)
            }
        }

        fetchWeather()
    }, [selectedRegion])

    const currentWeather = weatherData[0]

    return (
        <div className="main-content">

            <div>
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

            {loading && <p>날씨 정보를 불러오는 중입니다.</p>}
            {error && <p>{error}</p>}

            {!loading && !error && currentWeather && (
                <>
                    <section>
                        <section className="content-box">
                            <h3 className="section-title">현재 날씨</h3>

                            <div className="layout-split">
                                {/* 왼쪽: 대표 날씨 */}
                                <div className="layout-item box box-primary">
                                    <div
                                        style={{
                                            minHeight: 260,
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: 28,
                                        }}
                                    >
                                        {/* 날씨 아이콘과 기온 */}
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: 32,
                                            }}
                                        >
                                            <span style={{ fontSize: 72, lineHeight: 1 }}>
                                                {getWeatherEmoji(currentWeather.weather_code)}
                                            </span>

                                            <span className="box-value" style={{ fontSize: 42 }}>
                                                {currentWeather.temperature}°C
                                            </span>
                                        </div>

                                        {/* 날씨 설명 */}
                                        <p className="box-description"
                                            style={{
                                                margin: 0,
                                                fontSize: 22,
                                            }}
                                        >
                                            {getWeatherDescription(currentWeather.weather_code)}
                                        </p>
                                    </div>
                                </div>

                                {/* 오른쪽: 날씨 세부 정보 */}
                                <div className="layout-item layout-grid">
                                    <div className="box">
                                        <p className="box-description">체감온도</p>
                                        <p className="box-value">
                                            {currentWeather.apparent_temperature}°C
                                        </p>
                                    </div>

                                    <div className="box">
                                        <p className="box-description">습도</p>
                                        <p className="box-value">
                                            {currentWeather.relative_humidity}%
                                        </p>
                                    </div>

                                    <div className="box">
                                        <p className="box-description">풍속</p>
                                        <p className="box-value">
                                            {currentWeather.wind_speed}m/s
                                        </p>
                                    </div>

                                    <div className="box">
                                        <p className="box-description">강수량</p>
                                        <p className="box-value">
                                            {currentWeather.precipitation_mm}mm
                                        </p>
                                    </div>

                                    <div className="box">
                                        <p className="box-description">강수확률</p>
                                        <p className="box-value">
                                            {currentWeather.precipitation_probability}%
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </section>

                    <section className="content-box">
                        <h3 className="section-title">시간별 날씨</h3>
                        <div className="weather-table-scroll">
                            <table className="common-table">
                                <thead>
                                    <tr>
                                        <th>시간</th>
                                        <th>날씨</th>
                                        <th>기온</th>
                                        <th>체감온도</th>
                                        <th>습도</th>
                                        <th>강수량</th>
                                        <th>강수확률</th>
                                        <th>풍속</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {weatherData.map((weather) => (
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
                                            <td>{weather.temperature}°C</td>
                                            <td>{weather.apparent_temperature}°C</td>
                                            <td>{weather.relative_humidity}%</td>
                                            <td>{weather.precipitation_mm}mm</td>
                                            <td>{weather.precipitation_probability}%</td>
                                            <td>{weather.wind_speed}m/s</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </>
            )}

            {!loading && !error && weatherData.length === 0 && (
                <p>표시할 날씨 정보가 없습니다.</p>
            )}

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
        </div>
    )
}

export default WeatherOnly