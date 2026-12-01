import { Link } from 'react-router-dom'
import Navigation from './Navigation'
import useAuthStore from '../stores/authStore'

function Header() {
    const accessToken = useAuthStore((state) => state.accessToken)
    const nickname = useAuthStore((state) => state.nickname)
    const logout = useAuthStore((state) => state.logout)

    const isLoggedIn = !!accessToken

    const handleLogout = () => {
        logout()
    }

    return (
        <header className="site-header">
            <div className="header-inner">
                <div className="header-top">
                    <Link to="/" className="logo">
                        WeatherToWear
                    </Link>

                    <div className="account-menu">
                        {isLoggedIn ? (
                            <>
                                <span>{nickname}님</span>
                                <Link to="/mypage">마이페이지</Link>
                                <button onClick={handleLogout}>
                                    로그아웃
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login">로그인</Link>
                                <Link to="/signup">회원가입</Link>
                            </>
                        )}
                    </div>
                </div>

                <Navigation />
            </div>
        </header>
    )
}

export default Header