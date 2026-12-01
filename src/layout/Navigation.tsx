
import { NavLink } from 'react-router-dom'

function Navigation() {
    return (
        <nav className="navigation">
            <NavLink to="/weather/weather">날씨</NavLink>
            <NavLink to="/weather/result">오늘의 의상</NavLink>
            <NavLink to="/board">게시판</NavLink>
        </nav>
    )
}

export default Navigation
