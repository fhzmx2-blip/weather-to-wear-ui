
function WeatherMain() {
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

                <table>
                    <thead>
                    <tr>
                        <th>시간</th>
                        <th>날씨</th>
                        <th>기온</th>
                        <th>강수확률</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr>
                        <td>09:00</td>
                        <td>맑음</td>
                        <td>18℃</td>
                        <td>10%</td>
                    </tr>

                    <tr>
                        <td>12:00</td>
                        <td>구름 조금</td>
                        <td>22℃</td>
                        <td>20%</td>
                    </tr>
                    </tbody>
                </table>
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
